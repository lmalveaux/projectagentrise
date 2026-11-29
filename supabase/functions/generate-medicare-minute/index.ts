import { createClient } from "npm:@supabase/supabase-js@2";

const ELEVENLABS_MODEL_ID = "eleven_turbo_v2_5";
const ELEVENLABS_CHARACTER_LIMIT = 40_000;
const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Expose-Headers": "X-ElevenLabs-Model, X-Script-Characters",
};

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

function plainSpeechText(value: unknown) {
  return String(value ?? "")
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, " ")
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/```(?:\w+)?\s*([\s\S]*?)```/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/^\s{0,3}#{1,6}\s+/gm, "")
    .replace(/^\s*[-*+]\s+/gm, "")
    .replace(/^\s*>\s?/gm, "")
    .replace(/^\s*[-=_]{3,}\s*$/gm, " ")
    .replace(/\|/g, " ")
    .replace(/[*_~]/g, "")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, " and ")
    .replace(/&lt;/gi, " less than ")
    .replace(/&gt;/gi, " greater than ")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/\s+/g, " ")
    .trim();
}

Deno.serve(async (request) => {
  if (request.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (request.method !== "POST") return json({ error: "Method not allowed" }, 405);

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL") ?? "";
    const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "";
    // The project originally stored this secret with a trailing space in its name.
    // Accept that legacy name so production works until the secret is re-saved cleanly.
    const elevenLabsKey = Deno.env.get("ELEVENLABS_API_KEY") ?? Deno.env.get("ELEVENLABS_API_KEY ") ?? "";
    const voiceId = (Deno.env.get("ELEVENLABS_VOICE_ID") ?? "").trim();
    if (!elevenLabsKey) throw new Error("Missing ELEVENLABS_API_KEY");
    if (!voiceId) throw new Error("Missing ELEVENLABS_VOICE_ID");
    // These two values are supplied automatically by the Supabase Edge runtime.
    // They remain required for entitlement verification and Storage publishing.
    if (!supabaseUrl) throw new Error("Supabase runtime is missing SUPABASE_URL");
    if (!serviceKey) throw new Error("Supabase runtime is missing SUPABASE_SERVICE_ROLE_KEY");

    const authorization = request.headers.get("Authorization") ?? "";
    const token = authorization.replace(/^Bearer\s+/i, "");
    if (!token) return json({ error: "Sign in is required." }, 401);

    const admin = createClient(supabaseUrl, serviceKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const { data: userData, error: userError } = await admin.auth.getUser(token);
    if (userError || !userData.user) return json({ error: "Your session has expired." }, 401);

    const [adminResult, entitlementResult] = await Promise.all([
      admin.from("admins").select("user_id").eq("user_id", userData.user.id).maybeSingle(),
      admin.from("account_entitlements").select("tier,status,current_period_end").eq("user_id", userData.user.id).maybeSingle(),
    ]);
    if (adminResult.error) throw adminResult.error;
    if (entitlementResult.error) throw entitlementResult.error;

    const entitlement = entitlementResult.data;
    const periodActive = !entitlement?.current_period_end || Date.parse(entitlement.current_period_end) > Date.now();
    const paidTier = ["pro", "pro-plus", "agency", "owner"].includes(entitlement?.tier ?? "");
    const activeTrial = Boolean(entitlement?.current_period_end && periodActive &&
      (entitlement.status === "trialing" || (entitlement.tier === "trial" && entitlement.status === "active")));
    const allowed = Boolean(adminResult.data || activeTrial || (entitlement?.status === "active" && paidTier && periodActive));
    if (!allowed) return json({ error: "Voice generation requires an active Pro subscription or free trial." }, 403);

    const body = await request.json();
    const script = plainSpeechText(body?.text ?? body?.script ?? "");
    if (!script) return json({ error: "Text is required." }, 400);
    if (body?.publish === true && !adminResult.data) return json({ error: "Owner access is required to publish The 121 Brief." }, 403);
    if (script.length > ELEVENLABS_CHARACTER_LIMIT) {
      throw new Error(`Script exceeds ${ELEVENLABS_CHARACTER_LIMIT} character limit. Current length: ${script.length}`);
    }
    console.info("Medicare Minute generation", {
      modelId: ELEVENLABS_MODEL_ID,
      characterCount: script.length,
    });

    const speechResponse = await fetch(
      `https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(voiceId)}`,
      {
        method: "POST",
        headers: {
          "xi-api-key": elevenLabsKey,
          "Content-Type": "application/json",
          Accept: "audio/mpeg",
        },
        body: JSON.stringify({
          text: script,
          model_id: ELEVENLABS_MODEL_ID,
          output_format: "mp3_44100_128",
          voice_settings: { stability: 0.48, similarity_boost: 0.78, style: 0.18, use_speaker_boost: true },
        }),
      },
    );
    if (!speechResponse.ok) {
      const detail = await speechResponse.text();
      throw new Error(`Voice generation failed (${speechResponse.status}): ${detail.slice(0, 300)}`);
    }
    const audio = new Uint8Array(await speechResponse.arrayBuffer());

    if (body?.publish === true) {
      const date = /^\d{4}-\d{2}-\d{2}$/.test(String(body?.date ?? ""))
        ? String(body.date)
        : new Date().toISOString().slice(0, 10);
      const brief = body?.brief && typeof body.brief === "object" ? body.brief : {};
      await admin.storage.createBucket("medicare-minute", { public: true }).catch(() => undefined);
      const audioPath = `daily/${date}.mp3`;
      const record = {
        ...brief,
        date,
        script,
        audioPath,
        publishedAt: new Date().toISOString(),
      };
      const audioUpload = await admin.storage.from("medicare-minute").upload(audioPath, audio, {
        contentType: "audio/mpeg",
        upsert: true,
        cacheControl: "300",
      });
      if (audioUpload.error) throw audioUpload.error;
      const recordBytes = new TextEncoder().encode(JSON.stringify({ medicareMinute: record }, null, 2));
      for (const path of [`daily/${date}.json`, "latest.json", "assets/data/news.json"]) {
        const result = await admin.storage.from("medicare-minute").upload(path, recordBytes, {
          contentType: "application/json",
          upsert: true,
          cacheControl: "60",
        });
        if (result.error) throw result.error;
      }
      const publicUrl = admin.storage.from("medicare-minute").getPublicUrl(audioPath).data.publicUrl;
      return json({ ok: true, date, audioUrl: publicUrl, record, modelId: ELEVENLABS_MODEL_ID, characterCount: script.length });
    }

    return new Response(audio, {
      status: 200,
      headers: {
        ...corsHeaders,
        "Content-Type": "audio/mpeg",
        "Content-Length": String(audio.byteLength),
        "Cache-Control": "no-store",
        "X-ElevenLabs-Model": ELEVENLABS_MODEL_ID,
        "X-Script-Characters": String(script.length),
      },
    });
  } catch (error) {
    console.error("generate-medicare-minute", error);
    return json({ error: error instanceof Error ? error.message : String(error) }, 500);
  }
});

