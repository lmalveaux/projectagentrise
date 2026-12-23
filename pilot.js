/* Core workspace, previously embedded in index.html. */
      const STORAGE_KEY = "agentRiseProspectsV1";
      const TRAINING_STORAGE_KEY = "agentRiseTrainingAppointmentsV1";
      const SCHEMA_VERSION = 2;
      const STATUSES = ["New Lead", "Contacted", "Quoted", "Application", "Pending", "Client", "Closed"];
      const RESOURCE_POOL = "Resource Contacts";
      const LEAD_POOLS = [
        "Active Journey",
        "New Lead Pool",
        "Old Lead Pool",
        "Needs Nurture",
        "Not Ready Yet",
        "Do Not Contact",
        "Contact Review Pool",
        "Client Service & Review",
        RESOURCE_POOL,
      ];
      const EMAIL_DOMAINS = ["gmail.com", "yahoo.com", "aol.com", "outlook.com", "icloud.com", "Other"];
      const PRODUCTS = [
        "Medicare Advantage",
        "Final Expense",
        "Dental/Vision/Hearing",
        "Notary",
        "Other",
      ];
      const FILTERS = ["All Contacts", "New Leads", "Active Journey", "Clients", "Resource Contacts", "Do Not Contact", "Permission Lapsing"];
      const MENU_ITEMS = [...FILTERS, "Import Contacts"];

      const QUALIFICATION_STATUSES = ["Review Needed", "Potential Prospect", "Existing Client", "Personal Contact", "Business Contact", "Do Not Market", "Duplicate", "Ready for Journey"];
      const SOURCES = ["Phone Contacts", "Phone Contacts CSV", "Beacons", "Facebook Ad", "Website", "Referral", "Event", "Purchased Lead", "Manual Entry", "Other"];
      const MARKETING_ELIGIBILITY = ["Review Needed", "Educational Mailing Eligible", "Active Insurance Prospect", "Do Not Market"];
      const CLIENT_STATUSES = ["Prospect", "Active Client", "Former Client", "Personal Contact", "Business Contact", "Not Interested", "Do Not Contact"];
      const POLICY_STATUSES = ["None", "Submitted", "Pending", "Active", "Lapsed", "Replaced", "Cancelled", "Declined", "Withdrawn", "Unknown"];

      const fields = [
        "ptcSource", "ptcSignedDate", "ptcExpirationDate", "soaCompleted", "soaDate", "soaMethod", "appointmentDate",
        "firstName",
        "lastName",
        "phone",
        "emailUsername",
        "emailDomain",
        "customEmailDomain",
        "product",
        "customProduct",
        "nextFollowUp",
        "contactOutcome",
        "contactNote",
        "status",
        "leadPool",
        "qualificationStatus",
        "relationshipCategory",
        "source",
        "marketingEligibility",
        "clientStatus",
        "policyStatus",
        "carrierProvider",
        "effectiveDate",
        "closingDate",
        "reasonClosed",
        "serviceHistory",
        "futureOpportunity",
        "notes",
      ];

      const state = {
        prospects: [],
        activeFilter: "All Contacts",
        internalFilter: "",
        search: "",
        editingId: null,
        mode: "add",
        csvHeaders: [],
        csvRows: [],
        importRows: [],
        savedImportScope: null,
        removedImportRows: [],
        resourceGroups: [],
        appearanceTheme: "sky-view-day",
        preferredAgentName: "",
        settingsOriginalTheme: "default",
        settingsOpener: null,
        skipRemoveImportWarning: false,
        pendingImportRemovalIds: [],
        importSource: "Phone Contacts CSV",
      };

      const elements = {
        date: document.querySelector("#todayDate"),
        settingsButton: document.querySelector("#settingsButton"),
        settingsPanel: document.querySelector("#settingsPanel"),
        settingsBackdrop: document.querySelector("#settingsBackdrop"),
        closeSettings: document.querySelector("#closeSettingsButton"),
        saveSettings: document.querySelector("#saveSettingsButton"),
        cancelSettings: document.querySelector("#cancelSettingsButton"),
        clearContactsAndGroups: document.querySelector("#clearContactsAndGroupsButton"),
        preferredAgentName: document.querySelector("#preferredAgentName"),
        openTrainingButton: document.querySelector("#openTrainingButton"),
        trainingBackdrop: document.querySelector("#trainingBackdrop"),
        closeTrainingButton: document.querySelector("#closeTrainingButton"),
        cancelTrainingButton: document.querySelector("#cancelTrainingButton"),
        trainingForm: document.querySelector("#trainingForm"),
        trainingType: document.querySelector("#trainingType"),
        trainingTitleInput: document.querySelector("#trainingTitleInput"),
        trainingDate: document.querySelector("#trainingDate"),
        trainingTime: document.querySelector("#trainingTime"),
        trainingDuration: document.querySelector("#trainingDuration"),
        trainingLocation: document.querySelector("#trainingLocation"),
        trainingNotes: document.querySelector("#trainingNotes"),
        trainingList: document.querySelector("#trainingList"),
        openYahooCalendarButton: document.querySelector("#openYahooCalendarButton"),
        openScriptsButton: document.querySelector("#openScriptsButton"),
        scriptsBackdrop: document.querySelector("#scriptsBackdrop"),
        closeScriptsButton: document.querySelector("#closeScriptsButton"),
        cancelScriptsButton: document.querySelector("#cancelScriptsButton"),
        scriptProduct: document.querySelector("#scriptProduct"),
        scriptFormat: document.querySelector("#scriptFormat"),
        scriptContext: document.querySelector("#scriptContext"),
        customizeScriptButton: document.querySelector("#customizeScriptButton"),
        scriptCustomizePanel: document.querySelector("#scriptCustomizePanel"),
        scriptAgentName: document.querySelector("#scriptAgentName"),
        scriptAgencyName: document.querySelector("#scriptAgencyName"),
        scriptProspectName: document.querySelector("#scriptProspectName"),
        scriptReferrerName: document.querySelector("#scriptReferrerName"),
        scriptOutputWrap: document.querySelector("#scriptOutputWrap"),
        scriptOutputTitle: document.querySelector("#scriptOutputTitle"),
        scriptOutput: document.querySelector("#scriptOutput"),
        copyScriptButton: document.querySelector("#copyScriptButton"),
        downloadScriptButton: document.querySelector("#downloadScriptButton"),
        workspaceGreeting: document.querySelector("#workspaceGreeting"),
        addButton: document.querySelector("#addProspectButton"),
        importPanel: document.querySelector("#importPanel"),
        closeImport: document.querySelector("#closeImportButton"),
        csvFileInput: document.querySelector("#csvFileInput"),
        mappingGrid: document.querySelector("#mappingGrid"),
        mapFirstName: document.querySelector("#mapFirstName"),
        mapLastName: document.querySelector("#mapLastName"),
        mapPhone: document.querySelector("#mapPhone"),
        mapEmail: document.querySelector("#mapEmail"),
        importSummary: document.querySelector("#importSummary"),
        importCounts: document.querySelector("#importCounts"),
        previewWrap: document.querySelector("#previewWrap"),
        previewHead: document.querySelector("#previewHead"),
        previewBody: document.querySelector("#previewBody"),
        importActions: document.querySelector("#importActions"),
        savedImportActions: document.querySelector("#savedImportActions"),
        deleteSavedImportContacts: document.querySelector("#deleteSavedImportContacts"),
        deleteAllSavedImportContacts: document.querySelector("#deleteAllSavedImportContacts"),
        exportSavedImportCsv: document.querySelector("#exportSavedImportCsv"),
        importSelected: document.querySelector("#importSelectedButton"),
        masterSelectWrap: document.querySelector("#masterSelectWrap"),
        masterImportSelection: document.querySelector("#masterImportSelection"),
        masterImportAction: document.querySelector("#masterImportAction"),
        masterResourceSelectWrap: document.querySelector("#masterResourceSelectWrap"),
        masterResourceSelection: document.querySelector("#masterResourceSelection"),
        removeSelectedRows: document.querySelector("#removeSelectedRowsButton"),
        removedImportArea: document.querySelector("#removedImportArea"),
        removedImportList: document.querySelector("#removedImportList"),
        restoreAllRows: document.querySelector("#restoreAllRowsButton"),
        restoreSelectedRows: document.querySelector("#restoreSelectedRowsButton"),
        removeImportBackdrop: document.querySelector("#removeImportBackdrop"),
        skipRemoveImportWarning: document.querySelector("#skipRemoveImportWarning"),
        continueRemoveImport: document.querySelector("#continueRemoveImportButton"),
        cancelRemoveImport: document.querySelector("#cancelRemoveImportButton"),
        importDestination: document.querySelector("#importDestination"),
        importResourceGroupField: document.querySelector("#importResourceGroupField"),
        importResourceGroup: document.querySelector("#importResourceGroup"),
        createImportResourceGroup: document.querySelector("#createImportResourceGroupButton"),
        exportGroup: document.querySelector("#exportGroup"),
        resourcePanel: document.querySelector("#resourcePanel"),
        exportContactList: document.querySelector("#exportContactList"),
        resourceGroupCount: document.querySelector("#resourceGroupCount"),
        resourceGroupLimit: document.querySelector("#resourceGroupLimit"),
        createResourceGroup: document.querySelector("#createResourceGroupButton"),
        renameResourceGroup: document.querySelector("#renameResourceGroupButton"),
        removeResourceGroup: document.querySelector("#removeResourceGroupButton"),
        addSelectedToGroup: document.querySelector("#addSelectedToGroupButton"),
        removeSelectedFromGroup: document.querySelector("#removeSelectedFromGroupButton"),
        exportGroupButton: document.querySelector("#exportGroupButton"),
        exportSelectedButton: document.querySelector("#exportSelectedButton"),
        resourceExportFormat: document.querySelector("#resourceExportFormat"),
        list: document.querySelector("#prospectList"),
        followUpQueue: document.querySelector("#followUpQueue"),
        filters: document.querySelector("#filters"),
        internalFilters: document.querySelector("#internalFilters"),
        search: document.querySelector("#searchInput"),
        modal: document.querySelector("#prospectModal"),
        modalTitle: document.querySelector("#modalTitle"),
        form: document.querySelector("#prospectForm"),
        formActions: document.querySelector("#formActions"),
        closeModal: document.querySelector("#closeModalButton"),
        cancelForm: document.querySelector("#cancelFormButton"),
        status: document.querySelector("#status"),
        leadPool: document.querySelector("#leadPool"),
        product: document.querySelector("#product"),
        emailDomain: document.querySelector("#emailDomain"),
        emailUsername: document.querySelector("#emailUsername"),
        customEmailDomain: document.querySelector("#customEmailDomain"),
        emailPreview: document.querySelector("#emailPreview"),
        customEmailDomainField: document.querySelector("#customEmailDomainField"),
        customProductField: document.querySelector("#customProductField"),
        contactOutcome: document.querySelector("#contactOutcome"),
        contactNote: document.querySelector("#contactNote"),
        phone: document.querySelector("#phone"),
        phoneDisplayLink: document.querySelector("#phoneDisplayLink"),
        qualificationStatus: document.querySelector("#qualificationStatus"),
        source: document.querySelector("#source"),
        marketingEligibility: document.querySelector("#marketingEligibility"),
        clientStatus: document.querySelector("#clientStatus"),
        policyStatus: document.querySelector("#policyStatus"),
      };

      function eraseAllContactsAndGroups() {
        if (window.prompt("Type ERASE to erase all contacts and groups from this account.") !== "ERASE") return;

        state.prospects = [];
        state.resourceGroups = [];
        state.csvHeaders = [];
        state.csvRows = [];
        state.importRows = [];
        state.savedImportScope = null;
        state.removedImportRows = [];
        state.activeFilter = "All Contacts";
        state.internalFilter = "";
        state.search = "";
        elements.search.value = "";
        saveProspects();

        renderResourceGroups();
        renderFilters();
        renderFollowUpQueue();
        renderList();
        renderImportSession("All temporary import rows have been cleared.");
        elements.mappingGrid.classList.add("hidden");
        elements.savedImportActions.classList.add("hidden");
        elements.previewWrap.classList.add("hidden");
        elements.masterSelectWrap.classList.add("hidden");
        elements.importActions.classList.add("hidden");
        elements.importCounts.classList.add("hidden");
        closeSettings(false);
        window.alert("Contact removal queued. Check the save indicator for confirmation.");
      }

      function loadProspects() { /* Loaded through the account data layer. */ }

      function normalizeStatus(status) {
        if (status === "Lead") return "New Lead";
        return STATUSES.includes(status) ? status : "New Lead";
      }

      function normalizeProspect(prospect) {
        return {
          ...prospect,
          ptcSource: prospect.ptcSource || "Not on File",
          ptcSignedDate: prospect.ptcSignedDate || "",
          ptcExpirationDate: permissionExpiry(prospect.ptcSignedDate),
          soaCompleted: prospect.soaCompleted || "No",
          soaDate: prospect.soaDate || "",
          soaMethod: prospect.soaMethod || "Not Applicable",
          status: normalizeStatus(prospect.status),
          leadPool: prospect.archived ? "Old Lead Pool" : prospect.leadPool || "Contact Review Pool",
          archived: false,
          qualificationStatus: prospect.qualificationStatus || (prospect.leadPool === "Contact Review Pool" ? "Review Needed" : ""),
          relationshipCategory: prospect.relationshipCategory || "",
          source: prospect.source || "",
          marketingEligibility: prospect.marketingEligibility || "Review Needed",
          clientStatus: prospect.clientStatus || (prospect.status === "Client" ? "Active Client" : "Prospect"),
          policyStatus: prospect.policyStatus || "None",
          resourceGroupIds: Array.isArray(prospect.resourceGroupIds) ? prospect.resourceGroupIds : [],
        };
      }

      function saveProspects() { return persistWorkspace(); }
      function normalizeAppearanceTheme(theme) {
        const aliases={light:"plain-light",dark:"plain-dark","sky-view":"sky-view-day"};
        const normalized=aliases[theme]||theme;
        return ["plain-dark","plain-light","sky-view-day","sky-view-night"].includes(normalized)?normalized:"sky-view-day";
      }
      function applyTheme(theme) {
        state.appearanceTheme = normalizeAppearanceTheme(theme);
        document.body.dataset.theme=state.appearanceTheme;
        document.querySelectorAll('input[name="appearanceTheme"]').forEach(input=>input.checked=input.value===state.appearanceTheme);
        document.dispatchEvent(new CustomEvent('agent-rise-theme-change',{detail:{theme:state.appearanceTheme}}));
      }
      function agentDisplayName() { return state.preferredAgentName.trim()||"Agent"; }
      function updateAgentLabels() {
        const storedName=agentDisplayName();
        const demoMode=typeof pilot!=="undefined"&&pilot.demo===true;
        const name=!demoMode&&/^demo(?:\s+agent)?$/i.test(storedName)?"Agent":storedName;
        const parts=name.split(/\s+/).filter(Boolean);
        const firstName=parts[0]||"Agent";
        const lastInitial=(parts.length>1?parts[parts.length-1][0]:firstName[0]||"A").toUpperCase();
        const info=typeof pilot!=="undefined"?(pilot.workspaceData?.agentInfo||{}):{};
        elements.workspaceGreeting.textContent=demoMode?'Demo Mode':(info.greeting||(typeof timeAwareGreeting==='function'?timeAwareGreeting(info.timezone):'Good morning, superstar'));
        const title=document.querySelector("#agentTitle"); if(title) title.textContent=`${name} Dashboard`;
        const monogram=document.querySelector("#agentAvatarChoice"); if(monogram) monogram.textContent=name.split(/\s+/).map(part=>part[0]).join("").slice(0,2).toUpperCase()||"AR";
        const settings=document.querySelector("#settingsButton"); if(settings) settings.textContent=lastInitial;
      }
      function openSettings() {
        state.settingsOpener=document.activeElement;
        state.settingsOriginalTheme=state.appearanceTheme;
        elements.preferredAgentName.value=state.preferredAgentName;
        applyTheme(state.appearanceTheme);
        elements.settingsBackdrop.classList.add("is-visible");
        document.body.style.overflow="hidden";
        elements.preferredAgentName.focus();
      }
      async function closeSettings(save=false) {
        if(save) {
          state.preferredAgentName=elements.preferredAgentName.value.trim();
          const saved=await saveProspects(); updateAgentLabels(); renderFollowUpQueue();
          if(saved) window.AgentRiseSettingsSaved?.();
        } else applyTheme(state.settingsOriginalTheme);
        elements.settingsBackdrop.classList.remove("is-visible");
        document.body.style.overflow="";
        const opener=state.settingsOpener; state.settingsOpener=null;
        if(opener&&typeof opener.focus==="function") opener.focus();
      }

      let scriptsOpener = null;

      const SCRIPT_SITUATION_LABELS = {
        "phone-call": "Phone Call",
        introduction: "Introduction",
        "in-field": "In the Field",
        referral: "Referral",
      };

      const MEDICARE_ADVANTAGE_SCRIPTS = {
        "phone-call": `Hello, may I speak with {prospect}?

Hi {prospect}, this is {agent}, a licensed insurance agent with {agency}. You asked to receive information about Medicare plan options. Is now still a good time for a brief conversation?

I help people compare Medicare Advantage choices available in their service area. I’m not calling from Medicare, and I won’t assume one plan fits everyone.

Before we look at any plan, what matters most to you right now—keeping your doctors, checking prescriptions, understanding costs, or simply knowing what choices are available?

Thank you. The next step is a short review using current approved plan information. Would you prefer to do that now, or schedule a specific time?`,
        introduction: `Hello, I’m {agent}, a licensed insurance agent with {agency}. I help people understand Medicare Advantage and Medicare Supplement choices available where they live.

I’m not affiliated with Medicare. My job is to slow the information down, check the details that matter to you, and explain the differences clearly.

If you have Medicare questions, I can help you review your priorities and decide whether a full plan comparison would be useful.`,
        "in-field": `Hello, I’m {agent}, a licensed insurance agent with {agency}. I’m available today to answer general Medicare questions and arrange private plan reviews for people who request one.

I’m not with Medicare, and I don’t begin by assuming Medicare Advantage is right for everyone.

Would it be alright if I ask two quick questions: are you mainly trying to understand your current coverage, or are you preparing for an upcoming enrollment decision? And would you prefer information now or a scheduled appointment?

If you choose a review, we’ll use current approved plan information for your service area before discussing any specific option.`,
        referral: `Hello, may I speak with {prospect}?

Hi {prospect}, this is {agent}, a licensed insurance agent with {agency}. {referrer} suggested that you may have questions about Medicare coverage.

A referral is only an introduction, so before I continue: is it alright to speak for a minute?

I help people compare Medicare Advantage choices using current approved information for their service area. I’m not calling from Medicare, and there is no obligation to make a change.

Would you like to ask a quick question now, or schedule a short review at a better time?`,
      };

      function genericPreloadedScript(product, situation) {
        const scripts = {
          "phone-call": `Hello, may I speak with {prospect}?\n\nHi {prospect}, this is {agent}, a licensed insurance agent with {agency}. You asked to receive information about {product}. Is now a good time for a brief conversation?\n\nI’d like to understand what prompted your interest, answer your immediate questions, and decide whether a fuller review would be useful. What is the main concern you would like help with?\n\nThank you. Would you prefer to continue now or schedule a specific time?`,
          introduction: `Hello, I’m {agent}, a licensed insurance agent with {agency}. I help people understand {product} and compare appropriate choices without rushing the decision.\n\nIf you have questions, I can help you identify what matters most and decide whether a full review would be useful.`,
          "in-field": `Hello, I’m {agent}, a licensed insurance agent with {agency}. I’m available today to answer general questions about {product} and arrange a private review when requested.\n\nWould it be alright if I ask what brought you here and whether you prefer information now or a scheduled appointment?`,
          referral: `Hello, may I speak with {prospect}?\n\nHi {prospect}, this is {agent}, a licensed insurance agent with {agency}. {referrer} suggested that you may have questions about {product}.\n\nA referral is only an introduction, so is it alright to speak for a minute? I can answer a quick question now or schedule a short review at a better time.`,
        };
        return scripts[situation] || scripts["phone-call"];
      }

      function scriptPersonalization() {
        return {
          agent: elements.scriptAgentName.value.trim() || agentDisplayName() || "[Agent Name]",
          agency: elements.scriptAgencyName.value.trim() || "[Agency]",
          prospect: elements.scriptProspectName.value.trim() || "[First Name]",
          referrer: elements.scriptReferrerName.value.trim() || "[Referral Source]",
          product: elements.scriptProduct.value,
        };
      }

      function fillPreloadedScript(template) {
        const values = scriptPersonalization();
        let script = template;
        Object.entries(values).forEach(([key, value]) => {
          script = script.replaceAll(`{${key}}`, value);
        });
        const note = elements.scriptContext.value.trim();
        return note ? `${script}\n\nQUICK NOTE\n${note}` : script;
      }

      function renderPreloadedScript() {
        const product = elements.scriptProduct.value;
        const situation = elements.scriptFormat.value;
        const template = product === "Medicare Advantage"
          ? MEDICARE_ADVANTAGE_SCRIPTS[situation]
          : genericPreloadedScript(product, situation);
        elements.scriptOutputTitle.textContent = `${product} — ${SCRIPT_SITUATION_LABELS[situation] || "Script"}`;
        const renderedScript = fillPreloadedScript(template) + tpmoDisclaimer();
        elements.scriptOutput.innerHTML = escapeHtml(renderedScript).replaceAll("TPMO", '<span class="tpmo-term" title="Third-Party Marketing Organization. Per CMS rules, agents must disclose their TPMO status before discussing plan-specific benefits.">TPMO</span>');
        window.AgentRiseApplySavedScript?.(product,situation);
      }

      function toggleScriptCustomization() {
        const willOpen = elements.scriptCustomizePanel.classList.contains("hidden");
        elements.scriptCustomizePanel.classList.toggle("hidden", !willOpen);
        elements.customizeScriptButton.setAttribute("aria-expanded", String(willOpen));
        elements.customizeScriptButton.textContent = willOpen ? "Hide Customization" : "Customize";
        if (willOpen) elements.scriptAgentName.focus();
      }

      function openScripts() {
        scriptsOpener = document.activeElement;
        renderPreloadedScript();
        elements.scriptsBackdrop.classList.add("is-visible");
        elements.scriptsBackdrop.setAttribute("aria-hidden", "false");
        document.body.classList.add("scroll-lock");
        document.body.style.overflow = "hidden";
        elements.scriptProduct.focus();
      }

      function closeScripts() {
        elements.scriptsBackdrop.classList.remove("is-visible");
        elements.scriptsBackdrop.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
        document.body.classList.remove("scroll-lock", "modal-open", "no-scroll");
        elements.scriptsBackdrop.dispatchEvent(new Event("close"));
        const opener = scriptsOpener; scriptsOpener = null;
        if (opener && typeof opener.focus === "function") opener.focus();
      }

      async function copyScriptToClipboard() {
        const text = elements.scriptOutput.textContent;
        if (!text) return;
        let copied = false;
        if (navigator.clipboard && window.isSecureContext) {
          try {
            await navigator.clipboard.writeText(text);
            copied = true;
          } catch {}
        }
        if (!copied) {
          const helper = document.createElement("textarea");
          helper.value = text;
          helper.setAttribute("readonly", "");
          helper.style.position = "fixed";
          helper.style.opacity = "0";
          document.body.appendChild(helper);
          helper.select();
          try { copied = document.execCommand("copy"); } catch {}
          helper.remove();
        }
        if (copied) {
          const original = elements.copyScriptButton.textContent;
          elements.copyScriptButton.textContent = "Copied!";
          setTimeout(() => { elements.copyScriptButton.textContent = original; }, 1500);
        } else {
          window.alert("Copy was blocked by the browser. Select the script text and copy it manually.");
        }
      }

      function downloadScriptAsText() {
        const text = elements.scriptOutput.textContent;
        if (!text) return;
        const product = elements.scriptProduct.value.replace(/[^a-z0-9]+/gi, "-");
        const format = elements.scriptFormat.value;
        const blob = new Blob([text], { type: "text/plain" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = `${product}-${format}-script.txt`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
      }

      let trainingAppointments = [];
      let trainingOpener = null;

      function localDateValue(date = new Date()) {
        const offsetDate = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
        return offsetDate.toISOString().slice(0, 10);
      }

      function loadTrainingAppointments() { renderTrainingAppointments(); }
      function saveTrainingAppointments() { return persistWorkspace(); }

      function openTraining() {
        trainingOpener = document.activeElement;
        if (!elements.trainingDate.value) elements.trainingDate.value = localDateValue();
        if (!elements.trainingTime.value) elements.trainingTime.value = "09:00";
        renderTrainingAppointments();
        elements.trainingBackdrop.classList.add("is-visible");
        document.body.style.overflow = "hidden";
        elements.trainingTitleInput.focus();
      }

      function closeTraining() {
        elements.trainingBackdrop.classList.remove("is-visible");
        document.body.style.overflow = "";
        const opener = trainingOpener;
        trainingOpener = null;
        if (opener && typeof opener.focus === "function") opener.focus();
      }

      function trainingStart(appointment) {
        return new Date(`${appointment.date}T${(appointment.time || "09:00").slice(0,5)}:00`);
      }

      function trainingEnd(appointment) {
        return new Date(trainingStart(appointment).getTime() + Number(appointment.duration || 60) * 60000);
      }

      function compactCalendarDate(date) {
        const pad = (value) => String(value).padStart(2, "0");
        return `${date.getFullYear()}${pad(date.getMonth() + 1)}${pad(date.getDate())}T${pad(date.getHours())}${pad(date.getMinutes())}00`;
      }

      function yahooCalendarUrl(appointment) {
        const params = new URLSearchParams({
          v: "60",
          view: "d",
          type: "20",
          title: appointment.title,
          st: compactCalendarDate(trainingStart(appointment)),
          et: compactCalendarDate(trainingEnd(appointment)),
          desc: [appointment.type, appointment.notes].filter(Boolean).join(" — "),
          in_loc: appointment.location || "",
        });
        return `https://calendar.yahoo.com/?${params.toString()}`;
      }

      function openAppointmentInYahoo(appointment) {
        window.open(yahooCalendarUrl(appointment), "_blank", "noopener,noreferrer");
      }

      function escapeIcs(value) {
        return String(value || "")
          .replaceAll("\\", "\\\\")
          .replaceAll(";", "\\;")
          .replaceAll(",", "\\,")
          .replace(/\r?\n/g, "\\n");
      }

      function downloadAppointmentIcs(appointment) {
        const now = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
        const ics = [
          "BEGIN:VCALENDAR",
          "VERSION:2.0",
          "PRODID:-//Agent Rise//Training Appointments//EN",
          "CALSCALE:GREGORIAN",
          "BEGIN:VEVENT",
          `UID:${escapeIcs(appointment.id)}@agent-rise.local`,
          `DTSTAMP:${now}`,
          `DTSTART:${compactCalendarDate(trainingStart(appointment))}`,
          `DTEND:${compactCalendarDate(trainingEnd(appointment))}`,
          `SUMMARY:${escapeIcs(appointment.title)}`,
          `DESCRIPTION:${escapeIcs([appointment.type, appointment.notes].filter(Boolean).join(" — "))}`,
          `LOCATION:${escapeIcs(appointment.location)}`,
          "END:VEVENT",
          "END:VCALENDAR",
          "",
        ].join("\r\n");
        const url = URL.createObjectURL(new Blob([ics], { type: "text/calendar;charset=utf-8" }));
        const link = document.createElement("a");
        link.href = url;
        link.download = `${appointment.title.replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "") || "training"}.ics`;
        document.body.appendChild(link);
        link.click();
        link.remove();
        URL.revokeObjectURL(url);
      }

      function renderTrainingAppointments() {
        if (!elements.trainingList) return;
        const upcoming = [...trainingAppointments].sort((a, b) => trainingStart(a) - trainingStart(b));
        if (!upcoming.length) {
          elements.trainingList.innerHTML = '<p class="training-empty">No training appointments saved yet.</p>';
          return;
        }
        elements.trainingList.innerHTML = upcoming.map((appointment) => {
          const when = trainingStart(appointment).toLocaleString([], { weekday:"short", month:"short", day:"numeric", year:"numeric", hour:"numeric", minute:"2-digit" });
          const details = [appointment.type, when, appointment.location].filter(Boolean).map(escapeHtml).join(" · ");
          return `<article class="training-card" data-training-id="${escapeHtml(appointment.id)}">
            <div class="training-card-head"><div><h3 class="training-card-title">${escapeHtml(appointment.title)}</h3><p class="training-meta">${details}</p></div></div>
            <div class="training-actions">
              <button class="button button-primary training-yahoo" type="button">Add to Yahoo</button>
              <button class="button button-secondary training-ics" type="button">Download .ics</button>
              <button class="button button-danger training-delete" type="button">Delete</button>
            </div>
          </article>`;
        }).join("");
      }

      function saveTrainingAppointment(event) {
        event.preventDefault();
        const appointment = {
          id: createId(),
          createdAt: new Date().toISOString(),
          type: elements.trainingType.value,
          title: elements.trainingTitleInput.value.trim(),
          date: elements.trainingDate.value,
          time: elements.trainingTime.value,
          duration: Number(elements.trainingDuration.value),
          location: elements.trainingLocation.value.trim(),
          notes: elements.trainingNotes.value.trim(),
        };
        if (!appointment.title || !appointment.date || !appointment.time) return;
        trainingAppointments.push(appointment);
        saveTrainingAppointments();
        renderTrainingAppointments();
        elements.trainingForm.reset();
        elements.trainingDate.value = localDateValue();
        elements.trainingTime.value = "09:00";
        elements.trainingDuration.value = "60";
        elements.trainingTitleInput.focus();
      }

      function handleTrainingListClick(event) {
        const card = event.target.closest("[data-training-id]");
        if (!card) return;
        const appointment = trainingAppointments.find((item) => item.id === card.dataset.trainingId);
        if (!appointment) return;
        if (event.target.closest(".training-yahoo")) openAppointmentInYahoo(appointment);
        if (event.target.closest(".training-ics")) downloadAppointmentIcs(appointment);
        if (event.target.closest(".training-delete")) {
          if (!window.confirm(`Delete the training appointment “${appointment.title}”?`)) return;
          trainingAppointments = trainingAppointments.filter((item) => item.id !== appointment.id);
          saveTrainingAppointments();
          renderTrainingAppointments();
        }
      }

      function createId() {
        return crypto.randomUUID();
      }

      function formatDate(value) {
        if (!value) return "-";
        const [year, month, day] = value.split("-");
        if (!year || !month || !day) return value;
        return `${month}/${day}/${year}`;
      }

      function todayIsoDate() {
        const now = new Date();
        const offset = now.getTimezoneOffset() * 60000;
        return new Date(now.getTime() - offset).toISOString().slice(0, 10);
      }

      function todayLabel() {
        const now=new Date();
        const timeZone=localStorage.getItem("agentRiseTimeZone")||Intl.DateTimeFormat().resolvedOptions().timeZone;
        return new Intl.DateTimeFormat("en-US",{
          timeZone,weekday:"long",month:"long",day:"numeric",year:"numeric",
          hour:"numeric",minute:"2-digit",timeZoneName:"short"
        }).format(now);
      }

      function fullName(prospect) {
        return `${prospect.firstName || ""} ${prospect.lastName || ""}`.trim() || "Unnamed Prospect";
      }

      function splitEmail(email = "") {
        email = String(email ?? "").trim();
        const atIndex = email.indexOf("@");
        if (atIndex < 1) {
          return { username: email, domain: "gmail.com", customDomain: "" };
        }

        const username = email.slice(0, atIndex);
        const domain = email.slice(atIndex + 1).toLowerCase();
        const savedDomain = EMAIL_DOMAINS.includes(domain) ? domain : "Other";
        return {
          username,
          domain: savedDomain,
          customDomain: savedDomain === "Other" ? domain : "",
        };
      }

      function finalEmail(values) {
        const username = values.emailUsername.trim().replace(/^@+/, "").replace(/\s+/g, "");
        if (!username) return "";

        const rawDomain =
          values.emailDomain === "Other"
            ? values.customEmailDomain.trim()
            : values.emailDomain.trim();
        const domain = rawDomain.replace(/^@+/, "").replace(/\s+/g, "");
        if (!domain) return username;
        return `${username}@${domain}`;
      }

      function syncEmailPreview() {
        const email = finalEmail({
          emailUsername: elements.emailUsername.value,
          emailDomain: elements.emailDomain.value,
          customEmailDomain: elements.customEmailDomain.value,
        });
        elements.emailPreview.textContent = email || "Add a username and choose a domain.";
      }

      function finalProduct(values) {
        return values.product === "Other" ? values.customProduct.trim() : values.product;
      }

      function escapeHtml(value) {
        return String(value || "")
          .replaceAll("&", "&amp;")
          .replaceAll("<", "&lt;")
          .replaceAll(">", "&gt;")
          .replaceAll('"', "&quot;")
          .replaceAll("'", "&#039;");
      }

      function visibleProspects() {
        const term = state.search.trim().toLowerCase();
        return state.prospects.filter((prospect) => {
          if (isExcludedDemoContact(prospect)) return false;
          const protectedContact=prospect.leadPool==="Do Not Contact"||prospect.clientStatus==="Do Not Contact"||prospect.marketingEligibility==="Do Not Market";
          const mainMatches={
            "All Contacts":true,
            "New Leads":["New Lead Pool","Contact Review Pool","Needs Nurture","Not Ready Yet","Old Lead Pool"].includes(prospect.leadPool),
            "Active Journey":prospect.leadPool==="Active Journey"||["Contacted","Quoted","Application","Pending"].includes(prospect.status),
            "Clients":prospect.status==="Client"||prospect.status==="Closed"||prospect.leadPool==="Client Service & Review",
            "Resource Contacts":prospect.leadPool===RESOURCE_POOL,
            "Do Not Contact":protectedContact,
            "Permission Lapsing":permissionDays(prospect) !== null && permissionDays(prospect)>=0 && permissionDays(prospect)<=30,
          };
          if(!mainMatches[state.activeFilter]) return false;
          if(state.internalFilter){
            const internalMatches={
              "Unreviewed":prospect.leadPool==="Contact Review Pool"||prospect.qualificationStatus==="Review Needed",
              "Nurture":["Needs Nurture","Not Ready Yet"].includes(prospect.leadPool),
              "Ready to Contact":prospect.leadPool==="New Lead Pool",
              "Contacted":prospect.status==="Contacted","Quoted":prospect.status==="Quoted","Application":prospect.status==="Application","Pending":prospect.status==="Pending",
              "Active Client":prospect.clientStatus==="Active Client"||prospect.status==="Client",
              "Service Needed":prospect.leadPool==="Client Service & Review",
              "Review Due":prospect.clientStatus==="Active Client"&&Boolean(prospect.nextFollowUp),
              "Closed Client":prospect.status==="Closed"||prospect.clientStatus==="Former Client",
              "Review Before Use":prospect.leadPool===RESOURCE_POOL&&!prospect.resourceGroupIds?.length,
              "Do Not Market":prospect.marketingEligibility==="Do Not Market",
              "Do Not Call":prospect.leadPool==="Do Not Contact"||prospect.clientStatus==="Do Not Contact",
              "Personal Only":prospect.clientStatus==="Personal Contact"||prospect.relationshipCategory==="Personal Only",
            };
            const groupId=state.internalFilter.startsWith("group:")?state.internalFilter.slice(6):"";
            if(groupId?!prospect.resourceGroupIds?.includes(groupId):!internalMatches[state.internalFilter]) return false;
          }
          if (!term) return true;
          return [fullName(prospect), prospect.phone, prospect.email, prospect.product, prospect.carrierProvider, prospect.notes, prospect.contactHistory]
            .join(" ")
            .toLowerCase()
            .includes(term);
        });
      }

      function renderFilters() {
        elements.filters.innerHTML = MENU_ITEMS.map(
          (filter) => `
            <button
              class="filter ${filter === state.activeFilter ? "is-active" : ""}"
              type="button"
              ${filter==="Import Contacts"?'data-menu-import="true"':`data-filter="${filter}"`}
            >
              ${filter==="Import Contacts"?"⇧ Import Contacts":filter}
            </button>
          `,
        ).join("");
        const internalBySection={
          "New Leads":["Unreviewed","Nurture","Ready to Contact"],
          "Active Journey":["Contacted","Quoted","Application","Pending"],
          "Clients":["Active Client","Service Needed","Review Due","Closed Client"],
          "Resource Contacts":["Review Before Use",...state.resourceGroups.map(group=>({label:group.name,value:`group:${group.id}`}))],
          "Do Not Contact":["Do Not Market","Do Not Call","Personal Only"],
        };
        const choices=internalBySection[state.activeFilter]||[];
        elements.internalFilters.innerHTML=choices.map(choice=>{const value=typeof choice==="string"?choice:choice.value;const label=typeof choice==="string"?choice:choice.label;return `<button class="filter ${value===state.internalFilter?"is-active":""}" type="button" data-internal-filter="${escapeHtml(value)}">${escapeHtml(label)}</button>`;}).join("");
        elements.internalFilters.classList.toggle("hidden",!choices.length);
        elements.resourcePanel.classList.toggle("hidden",state.activeFilter!=="Resource Contacts");
      }

      function phoneDisplay(value) {
        const original = String(value || "").trim();
        if (!original) return { text: "-", dial: "" };

        const digits = original.replace(/\D/g, "");
        if (digits.length === 10) {
          return {
            text: `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`,
            dial: digits,
          };
        }

        const dial = original.replace(/[^0-9+*#,;pPwWxX.-]/g, "");
        return { text: original, dial: /\d/.test(dial) ? dial : "" };
      }

      function phoneLink(value) {
        const phone = phoneDisplay(value);
        return phone.dial
          ? `<a class="phone-link" href="tel:${escapeHtml(phone.dial)}">${escapeHtml(phone.text)}</a>`
          : escapeHtml(phone.text);
      }

      function detail(label, value, displayType = "text") {
        return `
          <div class="detail">
            <p class="label">${label}</p>
            <p class="value">${displayType === "phone" ? phoneLink(value) : escapeHtml(value || "-")}</p>
          </div>
        `;
      }

      function nextAction(status) {
        const actions = {
          "New Lead": "Make first contact",
          Contacted: "Follow up",
          Quoted: "Review quote",
          Application: "Check application",
          Pending: "Check status",
          Client: "Client check-in",
        };
        return actions[normalizeStatus(status)] || "Follow up";
      }

      function contactMethod(prospect) {
        const hasPhone = Boolean(prospect.phone);
        const hasEmail = Boolean(prospect.email);
        if (hasPhone && hasEmail) return "Phone / Email";
        if (hasPhone) return "Phone";
        if (hasEmail) return "Email";
        return "Not set";
      }

      function queueItem(label, value) {
        return `
          <div class="queue-item">
            <p class="queue-label">${label}</p>
            <p class="queue-value">${escapeHtml(value || "-")}</p>
          </div>
        `;
      }

      function followUpProspects() {
        return state.prospects
          .filter((prospect) => prospect.nextFollowUp && normalizeStatus(prospect.status) !== "Closed" && prospect.leadPool !== "Contact Review Pool" && prospect.leadPool !== "Do Not Contact" && prospect.leadPool !== RESOURCE_POOL)
          .sort((firstProspect, secondProspect) =>
            firstProspect.nextFollowUp.localeCompare(secondProspect.nextFollowUp),
          );
      }

      function followUpPriorityCounts(queue, today) {
        return queue.reduce(
          (counts, prospect) => {
            if (prospect.nextFollowUp < today) counts.overdue += 1;
            if (prospect.nextFollowUp === today) counts.dueToday += 1;
            if (prospect.nextFollowUp > today) counts.upcoming += 1;
            return counts;
          },
          { overdue: 0, dueToday: 0, upcoming: 0 },
        );
      }

      function renderFollowUpQueue() {
        const queue = followUpProspects();
        if (!queue.length) {
          elements.followUpQueue.classList.remove("is-visible");
          elements.followUpQueue.innerHTML = "";
          return;
        }

        const today = todayIsoDate();
        const priorityCounts = followUpPriorityCounts(queue, today);
        elements.followUpQueue.classList.add("is-visible");
        elements.followUpQueue.innerHTML = `
          <div class="queue-head">
            <h2 class="queue-title">${escapeHtml(agentDisplayName())}’s Follow-Up Queue</h2>
            <span class="queue-count">${queue.length} ${queue.length === 1 ? "lead" : "leads"}</span>
          </div>
          <div class="queue-summary" aria-label="Follow-up priority summary">
            <div class="queue-summary-item">
              <p class="queue-summary-label">Overdue</p>
              <p class="queue-summary-value">${priorityCounts.overdue}</p>
            </div>
            <div class="queue-summary-item">
              <p class="queue-summary-label">Due Today</p>
              <p class="queue-summary-value">${priorityCounts.dueToday}</p>
            </div>
            <div class="queue-summary-item">
              <p class="queue-summary-label">Upcoming</p>
              <p class="queue-summary-value">${priorityCounts.upcoming}</p>
            </div>
          </div>
          <div class="queue-list">
            ${queue
              .map(
                (prospect) => `
                  <article class="queue-row" data-prospect-id="${escapeHtml(prospect.id)}">
                    <div class="queue-main">
                      <h3 class="queue-name">${escapeHtml(fullName(prospect))}</h3>${permissionBadge(prospect)}
                      ${
                        prospect.nextFollowUp === today
                          ? `<span class="due-badge">Due Today</span>`
                          : ""
                      }
                    </div>
                    <div class="queue-meta">
                      ${queueItem("Product", prospect.product)}
                      ${queueItem("Status", prospect.status)}
                      ${queueItem("Next Action", nextAction(prospect.status))}
                      ${queueItem("Follow-up Date", formatDate(prospect.nextFollowUp))}
                      ${queueItem("Contact Method", contactMethod(prospect))}
                    </div>
                    <button
                      class="button button-secondary queue-action"
                      type="button"
                      data-action="edit"
                      data-id="${prospect.id}"
                    >
                      Open
                    </button>
                  </article>
                `,
              )
              .join("")}
          </div>
        `;
      }

      function renderList() {
        const prospects = visibleProspects();

        if (!prospects.length) {
          elements.list.innerHTML = `
            <article class="empty-card">
              <h2>${state.prospects.length ? "No contacts match these filters." : "No prospects yet."}</h2>
              <button class="button button-primary" type="button" data-action="${state.prospects.length ? 'clear-filters' : 'add-first'}">
                ${state.prospects.length ? "Clear filters" : "Add Your First Prospect"}
              </button>
            </article>
          `;
          return;
        }

        elements.list.innerHTML = prospects
          .map(
            (prospect) => `
              <article class="prospect-card" data-prospect-id="${escapeHtml(prospect.id)}">
                <div class="card-head">
                  <h2 class="name">${escapeHtml(fullName(prospect))}</h2>
                  <span class="status">${escapeHtml(prospect.status || "Lead")}</span>
                </div>
                <div class="details">
                  ${detail("Phone", prospect.phone, "phone")}
                  ${detail("Email", prospect.email)}
                  ${detail("Product", prospect.product)}
                  ${detail("Status", prospect.status)}
                  ${detail("Lead Pool", prospect.leadPool)}
                  ${detail("Qualification", prospect.qualificationStatus)}
                  ${detail("Source", prospect.source)}
                  ${detail("Next Follow-up Date", formatDate(prospect.nextFollowUp))}
                  ${detail("Last Contact", formatDate(prospect.lastContact))}
                  ${normalizeStatus(prospect.status)==="Closed"?`${detail("Carrier / Provider",prospect.carrierProvider)}${detail("Effective Date",formatDate(prospect.effectiveDate))}${detail("Closing Date",formatDate(prospect.closingDate))}${detail("Reason Closed",prospect.reasonClosed)}${detail("Future Opportunity",prospect.futureOpportunity)}`:""}
                </div>
                <div class="card-actions">
                  ${prospectActions(prospect)}
                  <button class="button button-secondary" type="button" data-action="view" data-id="${prospect.id}">
                    View
                  </button>
                  <button class="button button-secondary" type="button" data-action="edit" data-id="${prospect.id}">
                    Edit
                  </button>
                  ${prospect.leadPool === "Contact Review Pool"
                    ? `<button class="button button-primary" type="button" data-action="move-new" data-id="${prospect.id}">Move to New Lead Pool</button><button class="button button-secondary" type="button" data-action="do-not-market" data-id="${prospect.id}">Mark Do Not Market</button><button class="button button-danger" type="button" data-action="delete-imported" data-id="${prospect.id}">Delete Imported Contact</button>`
                    : ["Active Journey", "New Lead Pool", "Needs Nurture", "Not Ready Yet"].includes(prospect.leadPool)
                      ? `<button class="button button-quiet" type="button" data-action="move-old" data-id="${prospect.id}">Move to Old Lead Pool</button>`
                      : ""}
                  ${
                    state.activeFilter === "Clients" && state.internalFilter === "Closed Client" && normalizeStatus(prospect.status) === "Closed"
                      ? `<button class="button button-danger" type="button" data-action="delete-permanently" data-id="${prospect.id}">
                          Delete Permanently
                        </button>`
                      : ""
                  }
                </div>
              </article>
            `,
          )
          .join("");
      }

      function populateStatusOptions() {
        elements.status.innerHTML = STATUSES.map(
          (status) => `<option value="${status}">${status}</option>`,
        ).join("");
      }

      function populateLeadPoolOptions() {
        elements.leadPool.innerHTML = LEAD_POOLS.map(
          (leadPool) => `<option value="${leadPool}">${leadPool}</option>`,
        ).join("");
      }

      function populateEmailDomainOptions() {
        elements.emailDomain.innerHTML = EMAIL_DOMAINS.map(
          (domain) => `<option value="${domain}">${domain}</option>`,
        ).join("");
      }

      function populateProductOptions() {
        elements.product.innerHTML = [
          '<option value="">Select product</option>',
          ...PRODUCTS.map((product) => `<option value="${product}">${product}</option>`),
        ].join("");
      }

      function populateSourceOptions() {
        elements.source.innerHTML = [
          '<option value="">Select source</option>',
          ...SOURCES.map((source) => `<option value="${source}">${source}</option>`),
        ].join("");
      }

      function populateSimpleOptions(element, values) {
        element.innerHTML = values.map((value) => `<option value="${value}">${value}</option>`).join("");
      }

      function syncConditionalFields() {
        elements.customEmailDomainField.classList.toggle(
          "hidden",
          elements.emailDomain.value !== "Other",
        );
        elements.customProductField.classList.toggle("hidden", elements.product.value !== "Other");
        syncEmailPreview();
      }

      function setFormReadonly(isReadonly) {
        fields.forEach((field) => {
          const element = document.querySelector(`#${field}`);
          if (element.tagName === "SELECT") {
            element.disabled = isReadonly;
          } else {
            element.readOnly = isReadonly;
          }
        });
        document.getElementById("ptcExpirationDate").readOnly=true;
        elements.formActions.classList.toggle("hidden", isReadonly);
        elements.closeModal.textContent = isReadonly ? "Close" : "Cancel";
      }

      function fillForm(prospect = {}) {
        const isNewProspect = state.mode === "add";
        fields.forEach((field) => {
          document.querySelector(`#${field}`).value = "";
        });
        const emailParts = splitEmail(prospect.email);
        document.querySelector("#firstName").value = prospect.firstName || "";
        document.querySelector("#lastName").value = prospect.lastName || "";
        elements.phone.value = prospect.phone || "";
        const phone = phoneDisplay(prospect.phone);
        elements.phoneDisplayLink.textContent = phone.text;
        if (phone.dial) {
          elements.phoneDisplayLink.href = `tel:${phone.dial}`;
        } else {
          elements.phoneDisplayLink.removeAttribute("href");
        }
        elements.phone.classList.toggle("hidden", state.mode === "view");
        elements.phoneDisplayLink.classList.toggle("hidden", state.mode !== "view");
        document.querySelector("#emailUsername").value = emailParts.username;
        elements.emailDomain.value = emailParts.domain;
        document.querySelector("#customEmailDomain").value = emailParts.customDomain;
        elements.product.value = prospect.product
          ? PRODUCTS.includes(prospect.product)
            ? prospect.product
            : "Other"
          : "";
        document.querySelector("#customProduct").value =
          elements.product.value === "Other" ? prospect.product || "" : "";
        document.querySelector("#nextFollowUp").value = prospect.nextFollowUp || "";
        elements.contactOutcome.value = prospect.contactOutcome || "";
        elements.contactNote.value = "";
        elements.status.value = prospect.status ? normalizeStatus(prospect.status) : "New Lead";
        elements.leadPool.value = prospect.leadPool || (isNewProspect ? "Contact Review Pool" : "Contact Review Pool");
        elements.qualificationStatus.value = prospect.qualificationStatus || (prospect.leadPool === "Contact Review Pool" ? "Review Needed" : "Review Needed");
        document.querySelector("#relationshipCategory").value = prospect.relationshipCategory || "";
        elements.source.value = prospect.source ? (SOURCES.includes(prospect.source) ? prospect.source : "Other") : "";
        elements.marketingEligibility.value = prospect.marketingEligibility || "Review Needed";
        elements.clientStatus.value = prospect.clientStatus || (prospect.status === "Client" ? "Active Client" : "Prospect");
        elements.policyStatus.value = prospect.policyStatus || "None";
        ["carrierProvider","effectiveDate","closingDate","reasonClosed","serviceHistory","futureOpportunity"].forEach(field=>document.querySelector(`#${field}`).value=prospect[field]||"");
        document.querySelector("#notes").value = prospect.notes || "";
        ["ptcSource","ptcSignedDate","soaCompleted","soaDate","soaMethod","appointmentDate"].forEach(k=>document.getElementById(k).value=prospect[k]||({ptcSource:"Not on File",soaCompleted:"No",soaMethod:"Not Applicable"}[k]||""));
        document.getElementById("ptcExpirationDate").value=permissionExpiry(prospect.ptcSignedDate);
        syncConditionalFields();
      }

      function openModal(mode, prospectId = null) {
        const prospect = state.prospects.find((item) => item.id === prospectId);
        state.mode = mode;
        state.editingId = prospectId;
        elements.modalTitle.textContent =
          mode === "view" ? fullName(prospect || {}) : mode === "edit" ? "Edit Prospect" : "New Prospect";
        setFormReadonly(mode === "view");
        fillForm(prospect);
        elements.modal.classList.add("is-open");
        document.body.style.overflow = "hidden";
        document.querySelector(mode === "view" ? "#closeModalButton" : "#firstName").focus();
      }

      function closeModal() {
        elements.modal.classList.remove("is-open");
        document.body.style.overflow = "";
        elements.form.reset();
        setFormReadonly(false);
        state.editingId = null;
        state.mode = "add";
      }

      function formValues() {
        const values = fields.reduce((currentValues, field) => {
          currentValues[field] = document.querySelector(`#${field}`).value.trim();
          return currentValues;
        }, {});
        return {
          ...Object.fromEntries(["ptcSource","ptcSignedDate","soaCompleted","soaDate","soaMethod","appointmentDate"].map(k=>[k,values[k]])),
          ptcExpirationDate: permissionExpiry(values.ptcSignedDate),
          firstName: values.firstName,
          lastName: values.lastName,
          phone: values.phone,
          email: finalEmail(values),
          product: finalProduct(values),
          nextFollowUp: values.nextFollowUp,
          contactOutcome: values.contactOutcome,
          contactNote: values.contactNote,
          status: values.status || "New Lead",
          leadPool: values.leadPool || "Active Journey",
          qualificationStatus: values.qualificationStatus,
          relationshipCategory: values.relationshipCategory,
          source: values.source,
          marketingEligibility: values.marketingEligibility,
          clientStatus: values.clientStatus,
          policyStatus: values.policyStatus,
          carrierProvider: values.carrierProvider,
          effectiveDate: values.effectiveDate,
          closingDate: values.closingDate,
          reasonClosed: values.reasonClosed,
          serviceHistory: values.serviceHistory,
          futureOpportunity: values.futureOpportunity,
          notes: values.notes,
        };
      }

      function saveForm(event) {
        event.preventDefault();
        const values = formValues();
        if (values.leadPool === "New Lead Pool" && !allowContact(values)) return;
        const now = todayIsoDate();
        const { contactNote, contactOutcome, ...leadValues } = values;

        if (state.mode === "edit" && state.editingId) {
          state.prospects = state.prospects.map((prospect) => {
            if (prospect.id !== state.editingId) return prospect;

            const existingOutcome = prospect.contactOutcome || "";
            const outcomeRecorded = Boolean(contactOutcome && contactOutcome !== existingOutcome);
            const noteEntered = Boolean(contactNote);
            const noteLabel = contactOutcome || "Contact note";
            const appendedNote = noteEntered ? `[${now}] ${noteLabel} — ${contactNote}` : "";
            const updatedProspect = {
              ...prospect,
              ...leadValues,
              notes: [leadValues.notes, appendedNote].filter(Boolean).join("\n"),
            };

            if (contactOutcome) updatedProspect.contactOutcome = contactOutcome;
            if (outcomeRecorded || noteEntered) updatedProspect.lastContact = now;
            return updatedProspect;
          });
        } else {
          const newProspect = {
            id: createId(),
            createdAt: new Date().toISOString(),
            ...leadValues,
            notes: [leadValues.notes, contactNote ? `[${now}] ${contactOutcome || "Contact note"} — ${contactNote}` : ""]
              .filter(Boolean)
              .join("\n"),
            status: leadValues.status || "New Lead",
            leadPool: leadValues.leadPool || "Contact Review Pool",
            lastContact: contactOutcome || contactNote ? now : "",
            archived: false,
          };
          if (contactOutcome) newProspect.contactOutcome = contactOutcome;
          state.prospects.unshift(newProspect);
        }

        saveProspects();
        closeModal();
        renderFollowUpQueue();
        renderList();
      }

      function moveToOldLeadPool(id) {
        const current = state.prospects.find((prospect) => prospect.id === id);
        if (!current || String(current.leadPool ?? "") === "Old Lead Pool") return false;
        state.prospects = state.prospects.map((prospect) =>
          prospect.id === id ? { ...prospect, leadPool: "Old Lead Pool", archived: false } : prospect,
        );
        saveProspects();
        renderFollowUpQueue();
        renderList();
        return true;
      }

      async function deleteClosedProspect(id) {
        const prospect = state.prospects.find((item) => item.id === id);
        if (!prospect || normalizeStatus(prospect.status) !== "Closed") return;
        if (!window.confirm(`Permanently delete ${fullName(prospect)}? This cannot be undone.`)) return;

        state.prospects = state.prospects.filter((item) => item.id !== id);
        await persistClientJourneyDeletion('Contact deleted.');
      }

      function leadNameParts(name = "") {
        const parts = String(name).trim().split(/\s+/).filter(Boolean);
        return { firstName: parts.shift() || "", lastName: parts.join(" ") };
      }

      function captureLead(lead = {}) {
        const name = leadNameParts(lead.name || "");
        const email = String(lead.email || "").trim().toLowerCase();
        const phone = String(lead.phone || "").trim();
        if (!email && !phone) return { saved: false, reason: "An email address or phone number is required." };

        const existing = state.prospects.find(
          (prospect) =>
            (email && prospect.email?.toLowerCase() === email) ||
            (phone && prospect.phone === phone),
        );
        const sourceNote = lead.source ? `Lead source: ${lead.source}` : "";
        const leadValues = {
          firstName: lead.firstName || name.firstName,
          lastName: lead.lastName || name.lastName,
          phone,
          email,
          product: lead.product || "Not selected",
          nextFollowUp: lead.nextFollowUp || "",
          status: "New Lead",
          leadPool: "Contact Review Pool",
          notes: [sourceNote, lead.notes].filter(Boolean).join("\n"),
          lastContact: "",
          createdAt: new Date().toISOString(),
          archived: false,
        };

        if (existing) {
          Object.assign(existing, {
            ...leadValues,
            firstName: leadValues.firstName || existing.firstName,
            lastName: leadValues.lastName || existing.lastName,
            phone: leadValues.phone || existing.phone,
            email: leadValues.email || existing.email,
            notes: [existing.notes, leadValues.notes].filter(Boolean).join("\n"),
          });
        } else {
          state.prospects.unshift({ id: createId(), ...leadValues });
        }

        saveProspects();
        renderFollowUpQueue();
        renderList();
        return { saved: true, updated: Boolean(existing) };
      }

      // Integration hook for a future download or quote form on the same Agent Rise site.
      // Example: window.AgentRise.captureLead({ name, email, phone, product, source: "Free Download" })
      window.AgentRise = { captureLead };

      function handleListClick(event) {
        const button = event.target.closest("button[data-action]");
        if (!button) return;

        const { action, id } = button.dataset;
        if (action === "add-first") openModal("add");
        if (action === "clear-filters") { state.activeFilter="All Contacts"; state.internalFilter=""; state.search=""; elements.search.value=""; renderFilters(); renderList(); }
        if (action === "log-call") openCallLog(id);
        if (action === "call-e") startAutomatedCall(id, button.dataset.task);
        if (action === "ringcentral") dialRingCentral(id);
        if (action === "view") openModal("view", id);
        if (action === "edit") openModal("edit", id);
        if (action === "move-old") moveToOldLeadPool(id);
        if (action === "delete-permanently") deleteClosedProspect(id);
        if (action === "move-new") moveToNewLeadPool(id);
        if (action === "do-not-market") markDoNotMarket(id);
        if (action === "delete-imported") deleteImportedContact(id);
      }


      function normalizePhoneForMatch(value) { return String(value || "").replace(/\D/g, "").slice(-10); }
      function findDuplicateContact(phone, email) {
        const p = normalizePhoneForMatch(phone); const e = String(email || "").trim().toLowerCase();
        return state.prospects.find((prospect) => (p && normalizePhoneForMatch(prospect.phone) === p) || (e && String(prospect.email || "").trim().toLowerCase() === e));
      }
      function parseCsv(text) {
        const rows=[]; let row=[], cell="", quoted=false;
        for (let i=0;i<text.length;i++) { const c=text[i], n=text[i+1];
          if (c==='"' && quoted && n==='"') { cell+='"'; i++; }
          else if (c==='"') quoted=!quoted;
          else if (c===',' && !quoted) { row.push(cell); cell=""; }
          else if ((c==='\n' || c==='\r') && !quoted) { if (c==='\r' && n==='\n') i++; row.push(cell); if (row.some(v=>String(v).trim())) rows.push(row); row=[]; cell=""; }
          else cell+=c;
        }
        row.push(cell); if (row.some(v=>String(v).trim())) rows.push(row); return rows;
      }
      function decodeVcardValue(value='') {
        return String(value)
          .replace(/\\n/gi, ' ')
          .replace(/\\,/g, ',')
          .replace(/\\;/g, ';')
          .replace(/\\\\/g, '\\')
          .trim();
      }
      function parseVcard(text) {
        const unfolded=String(text).replace(/\r?\n[ \t]/g, '');
        const blocks=unfolded.split(/BEGIN:VCARD/i).slice(1).map(block=>block.split(/END:VCARD/i)[0]);
        const rows=[];
        blocks.forEach(block=>{
          const lines=block.split(/\r?\n/).filter(Boolean);
          let firstName='', lastName='', fullName=''; const phones=[], emails=[];
          lines.forEach(line=>{
            const colon=line.indexOf(':'); if(colon<0) return;
            const key=line.slice(0,colon).toUpperCase();
            const value=decodeVcardValue(line.slice(colon+1));
            if(key==='FN' || key.startsWith('FN;')) fullName=value;
            if(key==='N' || key.startsWith('N;')) {
              const parts=value.split(';'); lastName=decodeVcardValue(parts[0]||''); firstName=decodeVcardValue(parts[1]||'');
            }
            if(key.startsWith('TEL') && value && !phones.includes(value)) phones.push(value);
            if(key.startsWith('EMAIL') && value && !emails.includes(value.toLowerCase())) emails.push(value.toLowerCase());
          });
          if((!firstName && !lastName) && fullName) {
            const parts=fullName.trim().split(/\s+/); firstName=parts.shift()||''; lastName=parts.join(' ');
          }
          if(firstName||lastName||phones.length||emails.length) rows.push([firstName,lastName,phones[0]||'',emails[0]||'',phones,emails]);
        });
        return [['First Name','Last Name','Phone','Email'], ...rows];
      }
      function guessHeader(headers, terms) { const lower=headers.map(h=>h.toLowerCase().replace(/[^a-z0-9]/g,'')); const i=lower.findIndex(h=>terms.some(t=>h.includes(t))); return i>=0?String(i):""; }
      function renderMapping() {
        const options=['<option value="">Not mapped</option>',...state.csvHeaders.map((h,i)=>`<option value="${i}">${escapeHtml(h || `Column ${i+1}`)}</option>`)].join('');
        [elements.mapFirstName,elements.mapLastName,elements.mapPhone,elements.mapEmail].forEach(el=>el.innerHTML=options);
        elements.mapFirstName.value=guessHeader(state.csvHeaders,['firstname','givenname','first']);
        elements.mapLastName.value=guessHeader(state.csvHeaders,['lastname','surname','familyname','last']);
        elements.mapPhone.value=guessHeader(state.csvHeaders,['phone','mobile','telephone','cell']);
        elements.mapEmail.value=guessHeader(state.csvHeaders,['email','emailaddress']);
        elements.mappingGrid.classList.remove('hidden'); buildImportSession();
      }
      function mappedValue(row, select) { const i=select.value; return i===''?'':String(row[Number(i)] || '').trim(); }
      function buildImportSession() {
        state.removedImportRows=[];
        state.importRows=state.csvRows.map((row,index)=>{
          const phones=Array.isArray(row[4]) ? row[4] : [mappedValue(row,elements.mapPhone)].filter(Boolean);
          const emails=Array.isArray(row[5]) ? row[5] : [mappedValue(row,elements.mapEmail).toLowerCase()].filter(Boolean);
          const item={id:`import-${index}-${Date.now()}`,firstName:mappedValue(row,elements.mapFirstName),lastName:mappedValue(row,elements.mapLastName),phones,emails,primaryPhone:phones[0]||'',primaryEmail:emails[0]||'',selected:true,duplicateAction:'keep'};
          item.duplicate=findDuplicateContact(item.primaryPhone,item.primaryEmail);
          return item;
        }).filter(item=>item.firstName||item.lastName||item.primaryPhone||item.primaryEmail);
        state.importRows.forEach((item,index)=>{
          if(item.duplicate) return;
          item.duplicate=state.importRows.slice(0,index).find(previous=>{
            const samePhone=item.primaryPhone && normalizePhoneForMatch(previous.primaryPhone)===normalizePhoneForMatch(item.primaryPhone);
            const sameEmail=item.primaryEmail && previous.primaryEmail.toLowerCase()===item.primaryEmail.toLowerCase();
            return samePhone||sameEmail;
          });
        });
        renderImportSession();
      }
      function optionList(values,current) { return values.map(value=>`<option value="${escapeHtml(value)}" ${value===current?'selected':''}>${escapeHtml(value)}</option>`).join(''); }
      function updateImportCounts(message='') {
        const selected=state.importRows.filter(row=>row.selected).length;
        const duplicates=state.importRows.filter(row=>row.duplicate).length;
        elements.importCounts.innerHTML=`<span class="import-count">Total loaded: ${state.importRows.length+state.removedImportRows.length}</span><span class="import-count">Selected: ${selected}</span><span class="import-count">Unselected: ${state.importRows.length-selected}</span><span class="import-count">Removed from this import: ${state.removedImportRows.length}</span><span class="import-count">Possible duplicates: ${duplicates}</span>`;
        elements.importCounts.classList.remove('hidden');
        if(message) elements.importSummary.textContent=message;
        const destination=elements.importDestination.value;
        const resourceGroup=state.resourceGroups.find(group=>group.id===elements.importResourceGroup.value);
        const destinationLabels={"New Lead Pool":"New Leads","Client Service & Review":"Clients"};
        const target=destination===RESOURCE_POOL?(resourceGroup?.name||'Review Before Use'):(destinationLabels[destination]||destination);
        elements.importSelected.textContent=destination?`Transfer ${selected} Selected to ${target}`:`Choose a Destination`;
        elements.importSelected.disabled=!destination||!selected;
        elements.masterImportSelection.checked=Boolean(state.importRows.length)&&selected===state.importRows.length;
        elements.masterImportSelection.indeterminate=selected>0&&selected<state.importRows.length;
        elements.masterImportSelection.disabled=!state.importRows.length;
        elements.masterImportAction.textContent = elements.masterImportSelection.checked ? 'Select None' : 'Select All';
        elements.deleteSavedImportContacts.disabled = !selected;
        elements.deleteAllSavedImportContacts.disabled = !state.importRows.length;
        elements.exportSavedImportCsv.disabled = !state.importRows.length;
        elements.removeSelectedRows.disabled=!selected;
      }
      function renderImportSession(message='') {
        const hasDuplicates=state.importRows.some(item=>item.duplicate);
        const rowAction = !state.savedImportScope ? 'Remove from This Import' :
          state.savedImportScope.groupId ? 'Remove from Group' : 'Delete Contact';
        elements.previewHead.innerHTML=`<tr><th scope="col">Select</th><th>Name</th><th>Primary phone</th><th>Primary email</th>${hasDuplicates?'<th>Duplicate Review</th>':''}<th>Remove</th></tr>`;
        elements.previewBody.innerHTML=state.importRows.map(item=>`<tr data-import-id="${escapeHtml(item.id)}"><td><input type="checkbox" class="import-row circle-toggle" id="cj-select-${escapeHtml(item.id)}" name="cj_contact_select" ${item.selected?'checked':''} aria-label="Select ${escapeHtml(`${item.firstName} ${item.lastName}`.trim()||'contact')}"></td><td>${escapeHtml(`${item.firstName} ${item.lastName}`.trim()||'Unnamed')}</td><td>${item.phones.length>1?`<select class="import-primary-phone import-row-select" id="cj-phone-${escapeHtml(item.id)}" name="cj_phone" aria-label="Primary phone">${optionList(item.phones,item.primaryPhone)}</select>`:escapeHtml(item.primaryPhone||'-')} ${item.phones.length>1?`<small>${item.phones.length} numbers</small>`:''}</td><td>${item.emails.length>1?`<select class="import-primary-email import-row-select" id="cj-email-${escapeHtml(item.id)}" name="cj_email" aria-label="Primary email">${optionList(item.emails,item.primaryEmail)}</select>`:escapeHtml(item.primaryEmail||'-')} ${item.emails.length>1?`<small>${item.emails.length} addresses</small>`:''}</td>${hasDuplicates?`<td class="${item.duplicate?'duplicate-warning':''}">${item.duplicate?`Matches ${escapeHtml(fullName(item.duplicate))}<br><select class="duplicate-action import-row-select" id="cj-duplicate-${escapeHtml(item.id)}" name="cj_duplicate" aria-label="Duplicate action"><option value="keep" ${item.duplicateAction==='keep'?'selected':''}>Keep Existing</option><option value="incoming" ${item.duplicateAction==='incoming'?'selected':''}>Use Incoming</option><option value="merge" ${item.duplicateAction==='merge'?'selected':''}>Merge</option></select>`:'No match found'}</td>`:''}<td><button class="button button-danger remove-import-row" type="button">${rowAction}</button></td></tr>`).join('');
        elements.importSummary.textContent=message||'Review this temporary list. Nothing is saved until you transfer selected contacts.';
        elements.removedImportList.innerHTML=state.removedImportRows.map(item=>`<div class="import-row-actions"><input class="restore-import-check" id="cj-restore-${escapeHtml(item.id)}" name="cj_restore_contact" type="checkbox" aria-label="Select ${escapeHtml(fullName(item))} to restore" value="${escapeHtml(item.id)}" /><span>${escapeHtml(`${item.firstName} ${item.lastName}`.trim()||'Unnamed')}</span><button class="button button-secondary restore-import-row" type="button" data-import-id="${item.id}">Restore</button></div>`).join('');
        elements.removedImportArea.classList.toggle('hidden',!state.removedImportRows.length);
        elements.masterSelectWrap.classList.remove('hidden');
        elements.importSummary.classList.remove('hidden');
        elements.previewWrap.classList.remove('hidden');
        elements.importActions.classList.toggle('hidden', Boolean(state.savedImportScope));
        elements.savedImportActions.classList.toggle('hidden', !state.savedImportScope);
        if (state.savedImportScope && !state.importRows.length) {
          elements.previewBody.innerHTML = '<tr><td colspan="5">No contacts remain in this list.</td></tr>';
        }
        updateImportCounts();
      }
      function clearSavedImportPreview() {
        document.getElementById('deleteResourceGroupDialog')?.close();
        if (!state.savedImportScope) return;
        state.savedImportScope = null;
        state.importRows = [];
        state.removedImportRows = [];
        renderImportSession();
        elements.importPanel.classList.remove('is-visible');
        for (const panel of [elements.importCounts, elements.importSummary, elements.previewWrap, elements.importActions]) {
          panel.classList.add('hidden');
        }
      }

      function openSavedContactsImport() {
        if (!pilot.loaded || pilot.demo || !pilot.user) return requestDemoSignIn();
        const groupId = state.internalFilter.startsWith('group:') ? state.internalFilter.slice(6) : '';
        state.savedImportScope = { ownerId: pilot.user.id, groupId };
        state.removedImportRows = [];
        state.importRows = visibleProspects().map(contact => ({
          id: contact.id,
          firstName: contact.firstName,
          lastName: contact.lastName,
          phones: [],
          emails: [],
          primaryPhone: contact.phone || '',
          primaryEmail: contact.email || '',
          selected: false,
        }));
        elements.csvFileInput.value = '';
        elements.mappingGrid.classList.add('hidden');
        elements.importPanel.classList.add('is-visible');
        renderImportSession('Review saved contacts from the current Client Journey list.');
        elements.importPanel.scrollIntoView({ block: 'start' });
        (elements.masterImportSelection.disabled ? elements.closeImport : elements.masterImportSelection).focus({ preventScroll: true });
      }

      function savedImportContacts(ids) {
        const scope = state.savedImportScope;
        if (!scope || !pilot.loaded || pilot.demo || pilot.user?.id !== scope.ownerId) return [];
        const previewIds = new Set(state.importRows.map(row => row.id));
        return state.prospects.filter(contact => previewIds.has(contact.id) &&
          (!ids || ids.has(contact.id)) &&
          (!scope.groupId || contact.resourceGroupIds?.includes(scope.groupId)));
      }

      async function deleteSavedImportContacts({ ids, all = false, removeMembership = false } = {}) {
        const selected = new Set(ids || state.importRows.filter(row => row.selected).map(row => row.id));
        const contacts = savedImportContacts(all ? undefined : selected);
        if (!contacts.length) return;
        if (pilot.saving) {
          notify('A save is in progress. Try Delete again when it finishes.', true);
          return;
        }
        const { groupId } = state.savedImportScope;
        const count = contacts.length;
        const noun = count === 1 ? 'contact' : 'contacts';
        if (removeMembership && groupId) {
          if (!window.confirm('Remove ' + count + ' ' + noun + ' from this group?')) return;
          for (const contact of contacts) {
            contact.resourceGroupIds = contact.resourceGroupIds.filter(id => id !== groupId);
          }
          await persistClientJourneyDeletion('Contacts removed from this group.');
          return;
        }
        if (all) {
          const answer = window.prompt('Permanently delete all ' + count + ' ' + noun +
            ' in this view from Agent Rise? This cannot be undone. Type DELETE to confirm.');
          if (answer !== 'DELETE') return;
        } else if (!window.confirm('Permanently delete ' + count + ' selected ' + noun +
          ' from Agent Rise? This cannot be undone.')) return;

        const deleting = new Set(contacts.map(contact => contact.id));
        state.prospects = state.prospects.filter(contact => !deleting.has(contact.id));
        await persistClientJourneyDeletion('Deleted ' + count + ' ' + noun + '.');
      }

      async function persistClientJourneyDeletion(message) {
        if (state.savedImportScope) {
          const remaining = new Set(savedImportContacts().map(contact => contact.id));
          state.importRows = state.importRows.filter(row => remaining.has(row.id));
          renderImportSession('Remaining saved contacts in the current list.');
        }
        renderFilters();
        renderFollowUpQueue();
        renderList();
        renderExportContacts();
        if (await saveProspects()) notify(message);
      }

      function exportSavedImportContacts() {
        const contacts = savedImportContacts();
        if (!contacts.length) return;
        const csv = ['Email,First Name,Last Name,Phone', ...contacts.map(contact =>
          [contact.email, contact.firstName, contact.lastName, contact.phone].map(csvCell).join(',')
        )].join('\r\n');
        download('agent-rise-current-contacts.csv', '\uFEFF' + csv, 'text/csv;charset=utf-8');
      }

      function removeImportRows(ids) {
        state.removedImportRows.push(...state.importRows.filter(row=>ids.includes(row.id)));
        state.importRows=state.importRows.filter(row=>!ids.includes(row.id));
        renderImportSession();
      }
      function requestImportRemoval(ids) {
        if (state.savedImportScope) {
          const inGroup = Boolean(state.savedImportScope.groupId);
          void deleteSavedImportContacts({ ids, removeMembership: inGroup });
          return;
        }
        if(!ids.length) return;
        if(state.skipRemoveImportWarning){ removeImportRows(ids); return; }
        state.pendingImportRemovalIds=ids;
        elements.skipRemoveImportWarning.checked=false;
        elements.removeImportBackdrop.classList.add("is-visible");
        document.body.style.overflow="hidden";
        elements.continueRemoveImport.focus();
      }
      function closeImportRemoval(continueRemoval=false) {
        if(continueRemoval){
          if(elements.skipRemoveImportWarning.checked){ state.skipRemoveImportWarning=true; saveProspects(); }
          removeImportRows(state.pendingImportRemovalIds);
        }
        state.pendingImportRemovalIds=[];
        elements.removeImportBackdrop.classList.remove("is-visible");
        document.body.style.overflow="";
      }
      function restoreImportRows(ids) {
        const restored=state.removedImportRows.filter(row=>ids.includes(row.id)).map(row=>({...row,selected:true}));
        state.importRows.push(...restored);
        state.removedImportRows=state.removedImportRows.filter(row=>!ids.includes(row.id));
        renderImportSession();
      }
      function mergeSources(existingSource,incomingSource) {
        return [...new Set([existingSource,incomingSource].flatMap(value=>String(value||'').split(' + ')).filter(Boolean))].join(' + ');
      }
      function protections(record) {
        return record.leadPool==='Do Not Contact'||record.clientStatus==='Do Not Contact'||record.marketingEligibility==='Do Not Market';
      }
      function incomingRecord(item,destination,resourceGroupId='') {
        const doNotContact=destination==='Do Not Contact';
        return {id:createId(),firstName:item.firstName,lastName:item.lastName,phone:item.primaryPhone,email:item.primaryEmail,alternatePhones:item.phones.filter(value=>value!==item.primaryPhone),alternateEmails:item.emails.filter(value=>value!==item.primaryEmail),product:'Not selected',nextFollowUp:'',status:'New Lead',leadPool:destination,resourceGroupIds:resourceGroupId?[resourceGroupId]:[],qualificationStatus:doNotContact?'Do Not Market':destination==='Contact Review Pool'?'Review Needed':'',relationshipCategory:'',source:state.importSource,marketingEligibility:doNotContact?'Do Not Market':'Review Needed',clientStatus:doNotContact?'Do Not Contact':'Prospect',policyStatus:'None',notes:destination==='Contact Review Pool'?'Imported for review. Not approved for marketing or sales follow-up.':'Imported contact.',lastContact:'',archived:false};
      }
      function transferSelectedContacts() {
        if (state.savedImportScope) return;
        const chosen=state.importRows.filter(row=>row.selected); if(!chosen.length){alert('Select at least one contact to transfer.');return;}
        const destination=elements.importDestination.value; if(!destination){alert('Choose a destination before transferring.');return;}
        const resourceGroupId=destination===RESOURCE_POOL?elements.importResourceGroup.value:'';
        if(destination===RESOURCE_POOL&&resourceGroupId&&!state.resourceGroups.some(group=>group.id===resourceGroupId)){alert('Choose a valid Resource Group before transferring.');return;}
        let count=0; const transferred=[];
        chosen.forEach(item=>{
          const incoming=incomingRecord(item,destination,resourceGroupId); const existing=findDuplicateContact(item.primaryPhone,item.primaryEmail)||(state.prospects.includes(item.duplicate)?item.duplicate:null);
          if(existing && item.duplicateAction==='keep') {
            if(destination!==RESOURCE_POOL) return;
            existing.resourceGroupIds=resourceGroupId?[...new Set([...(existing.resourceGroupIds||[]),resourceGroupId])]:(existing.resourceGroupIds||[]);
            if(!protections(existing)) { existing.leadPool=RESOURCE_POOL; existing.nextFollowUp=''; }
          }
          if(existing && item.duplicateAction==='merge') {
            const protectedRecord=protections(existing);
            Object.keys(incoming).forEach(key=>{ if(!['id','notes','policyStatus','source','leadPool','clientStatus','marketingEligibility','qualificationStatus'].includes(key) && !existing[key]) existing[key]=incoming[key]; });
            existing.source=mergeSources(existing.source,incoming.source);
            existing.resourceGroupIds=[...new Set([...(existing.resourceGroupIds||[]),...(incoming.resourceGroupIds||[])])];
            if(!protectedRecord && destination==='Do Not Contact') Object.assign(existing,{leadPool:'Do Not Contact',clientStatus:'Do Not Contact',marketingEligibility:'Do Not Market',qualificationStatus:'Do Not Market',nextFollowUp:''});
          } else if(existing && item.duplicateAction==='incoming') {
            const index=state.prospects.findIndex(record=>record.id===existing.id);
            const protectedRecord=protections(existing);
            state.prospects[index]={...existing,...incoming,id:existing.id,resourceGroupIds:[...new Set([...(existing.resourceGroupIds||[]),...(incoming.resourceGroupIds||[])])],notes:existing.notes||incoming.notes,policyStatus:existing.policyStatus||incoming.policyStatus,source:mergeSources(existing.source,incoming.source)};
            if(protectedRecord) Object.assign(state.prospects[index],{leadPool:existing.leadPool,clientStatus:existing.clientStatus,marketingEligibility:existing.marketingEligibility,qualificationStatus:existing.qualificationStatus,nextFollowUp:existing.nextFollowUp});
          } else if(!existing) state.prospects.unshift(incoming);
          count++; transferred.push(item.id);
        });
        if(!count){ updateImportCounts('No contacts transferred. Duplicate rows set to Keep Existing remain in the temporary list.'); return; }
        saveProspects(); state.importRows=state.importRows.filter(row=>!transferred.includes(row.id));
        state.activeFilter=destination===RESOURCE_POOL?"Resource Contacts":destination==="Do Not Contact"?"Do Not Contact":destination==="Client Service & Review"?"Clients":destination==="Active Journey"?"Active Journey":"New Leads";
        state.internalFilter=destination===RESOURCE_POOL&&resourceGroupId?`group:${resourceGroupId}`:"";
        renderFilters(); renderFollowUpQueue(); renderList(); renderImportSession(`Transferred ${count} contact${count===1?'':'s'} to ${destination}.`); renderExportContacts();
      }
      function renderResourceGroups(selectedId='') {
        const options=state.resourceGroups.map(group=>`<option value="${group.id}">${escapeHtml(group.name)}</option>`).join('');
        elements.exportGroup.innerHTML=options||'<option value="">No groups created</option>';
        elements.importResourceGroup.innerHTML=`<option value="">Review Before Use</option>${options}`;
        if(selectedId&&state.resourceGroups.some(group=>group.id===selectedId)){ elements.exportGroup.value=selectedId; elements.importResourceGroup.value=selectedId; }
        elements.resourceGroupCount.textContent=`${state.resourceGroups.length} of 5 groups created.`;
        const atLimit=state.resourceGroups.length>=5;
        elements.createResourceGroup.disabled=atLimit; elements.createImportResourceGroup.disabled=atLimit;
        elements.resourceGroupLimit.classList.toggle('hidden',!atLimit);
        renderExportContacts(); updateImportCounts(); renderFilters();
      }
      function createResourceGroup() {
        if(state.resourceGroups.length>=5){alert('Rename or remove an unused group before creating another.');return;}
        const name=prompt('Name this Resource Group:')?.trim(); if(!name) return;
        if(state.resourceGroups.some(group=>group.name.toLowerCase()===name.toLowerCase())){alert('A Resource Group already uses that name.');return;}
        const group={id:createId(),name,createdAt:new Date().toISOString()}; state.resourceGroups.push(group); saveProspects(); renderResourceGroups(group.id);
      }
      function renameResourceGroup() {
        const group=state.resourceGroups.find(item=>item.id===elements.exportGroup.value); if(!group) return;
        const name=prompt('Rename this Resource Group:',group.name)?.trim(); if(!name) return;
        if(state.resourceGroups.some(item=>item.id!==group.id&&item.name.toLowerCase()===name.toLowerCase())){alert('A Resource Group already uses that name.');return;}
        group.name=name; saveProspects(); renderResourceGroups(group.id);
      }
      function openRemoveResourceGroup() {
        if (!pilot.loaded || pilot.demo || !pilot.user) return requestDemoSignIn();
        const group = state.resourceGroups.find(item => item.id === elements.exportGroup.value);
        if (!group) return;
        const dialog = document.getElementById('deleteResourceGroupDialog');
        dialog.dataset.groupId = group.id;
        dialog.dataset.ownerId = pilot.user.id;
        document.getElementById('deleteResourceGroupContacts').checked = false;
        const count = state.prospects.filter(contact => contact.resourceGroupIds?.includes(group.id)).length;
        const noun = count === 1 ? 'contact' : 'contacts';
        document.getElementById('deleteResourceGroupMessage').textContent =
          group.name + ' contains ' + count + ' ' + noun + '. Leave the checkbox clear to keep them in your contact bank.';
        dialog.showModal();
      }

      async function confirmRemoveResourceGroup() {
        const dialog = document.getElementById('deleteResourceGroupDialog');
        if (!dialog.open || !pilot.loaded || pilot.demo || pilot.user?.id !== dialog.dataset.ownerId) return;
        const id = dialog.dataset.groupId;
        if (!state.resourceGroups.some(group => group.id === id)) {
          dialog.close();
          return;
        }
        if (pilot.saving) {
          notify('A save is in progress. Try Delete Group again when it finishes.', true);
          return;
        }
        const deleteContacts = document.getElementById('deleteResourceGroupContacts').checked;
        const inGroup = contact => contact.resourceGroupIds?.includes(id);
        if (deleteContacts) {
          state.prospects = state.prospects.filter(contact => !inGroup(contact));
        } else {
          for (const contact of state.prospects.filter(inGroup)) {
            contact.resourceGroupIds = contact.resourceGroupIds.filter(groupId => groupId !== id);
          }
        }
        state.resourceGroups = state.resourceGroups.filter(group => group.id !== id);
        if (state.internalFilter === 'group:' + id) state.internalFilter = '';
        dialog.close();
        renderResourceGroups();
        await persistClientJourneyDeletion(deleteContacts ? 'Group and its contacts deleted.' : 'Group deleted. Contacts kept in your contact bank.');
      }
      function resourceMasterContacts() { return state.prospects; }
      function renderExportContacts() {
        const groupId=elements.exportGroup.value;
        const contacts=resourceMasterContacts();
        elements.exportContactList.innerHTML=contacts.length?contacts.map(record=>`<label class="master-select"><input class="export-contact circle-toggle" id="cj-export-${escapeHtml(record.id)}" name="cj_export_contact" type="checkbox" value="${escapeHtml(record.id)}" ${record.resourceGroupIds?.includes(groupId)?'checked':''} /> ${escapeHtml(fullName(record))}${record.resourceGroupIds?.includes(groupId)?' — in group':''}</label>`).join(''):'<span class="import-help">No Resource Contacts saved yet.</span>';
        elements.masterResourceSelectWrap.classList.toggle('hidden',!contacts.length);
        updateResourceMasterSelection();
      }
      function updateResourceMasterSelection() {
        const checkboxes = [...elements.exportContactList.querySelectorAll('.export-contact')];
        const checked = checkboxes.filter(input => input.checked).length;
        const groupId = elements.exportGroup.value;
        const hasGroup = state.resourceGroups.some(group => group.id === groupId);
        elements.masterResourceSelection.checked = checkboxes.length > 0 && checked === checkboxes.length;
        elements.masterResourceSelection.indeterminate = checked > 0 && checked < checkboxes.length;
        elements.masterResourceSelection.disabled = !checkboxes.length;
        elements.renameResourceGroup.disabled = !hasGroup;
        elements.removeResourceGroup.disabled = !hasGroup;
        elements.addSelectedToGroup.disabled = !hasGroup || !checked;
        elements.removeSelectedFromGroup.disabled = !hasGroup || !checked;
        elements.exportGroupButton.disabled = !hasGroup || !state.prospects.some(contact => contact.resourceGroupIds?.includes(groupId));
        elements.exportSelectedButton.disabled = !checked;
      }
      function updateSelectedGroupMembership(remove=false) {
        const groupId=elements.exportGroup.value; if(!groupId) return;
        const ids=[...document.querySelectorAll('.export-contact:checked')].map(input=>input.value);
        state.prospects.forEach(record=>{ if(!ids.includes(record.id)) return; const groups=record.resourceGroupIds||[]; record.resourceGroupIds=remove?groups.filter(id=>id!==groupId):[...new Set([...groups,groupId])]; });
        saveProspects(); renderExportContacts();
      }
      function csvCell(value) { return `"${String(value||'').replaceAll('"','""')}"`; }
      function exportSelectedContacts(format,wholeGroup=false) {
        const groupId=elements.exportGroup.value; const ids=[...document.querySelectorAll('.export-contact:checked')].map(input=>input.value);
        const contacts=resourceMasterContacts().filter(record=>wholeGroup?record.resourceGroupIds?.includes(groupId):ids.includes(record.id));
        if(!contacts.length){alert('Select at least one saved resource contact to export.');return;}
        let content,mime,extension;
        const group=state.resourceGroups.find(item=>item.id===groupId);
        if(format==='csv'){ content=['First Name,Last Name,Phone,Email,Group,Source',...contacts.map(record=>[record.firstName,record.lastName,record.phone,record.email,group?.name||'',record.source].map(csvCell).join(','))].join('\r\n'); mime='text/csv'; extension='csv'; }
        else { content=contacts.map(record=>`BEGIN:VCARD\r\nVERSION:3.0\r\nN:${record.lastName||''};${record.firstName||''};;;\r\nFN:${fullName(record)}\r\n${record.phone?`TEL:${record.phone}\r\n`:''}${record.email?`EMAIL:${record.email}\r\n`:''}CATEGORIES:${group?.name||'Resource Contacts'}\r\nNOTE:Source: ${record.source||''}\r\nEND:VCARD`).join('\r\n'); mime='text/vcard'; extension='vcf'; }
        const url=URL.createObjectURL(new Blob([content],{type:mime})); const link=document.createElement('a'); link.href=url; link.download=`agent-rise-${(group?.name||'resource-contacts').toLowerCase().replace(/[^a-z0-9]+/g,'-')}.${extension}`; link.click(); URL.revokeObjectURL(url);
      }
      function moveToNewLeadPool(id) {
        const prospect=state.prospects.find(p=>p.id===id); if(!prospect) return false;
        if(String(prospect.leadPool ?? '') === 'New Lead Pool') return false;
        if(prospect.clientStatus==='Active Client' || prospect.policyStatus==='Active'){ alert('This record appears to be an existing client or active policy. Move it to Client Service & Review instead of New Lead Pool.'); return false; }
        state.prospects=state.prospects.map(p=>p.id===id?{...p,leadPool:'New Lead Pool',qualificationStatus:'Ready for Journey',marketingEligibility:'Active Insurance Prospect',status:'New Lead'}:p); saveProspects(); renderFollowUpQueue(); renderList(); return true;
      }
      function markDoNotMarket(id) {
        const prospect=state.prospects.find(p=>p.id===id); if(!prospect || String(prospect.leadPool ?? '') === 'Do Not Contact') return false;
        state.prospects=state.prospects.map(p=>p.id===id?{...p,leadPool:'Do Not Contact',qualificationStatus:'Do Not Market',marketingEligibility:'Do Not Market',clientStatus:'Do Not Contact',nextFollowUp:''}:p); saveProspects(); renderFollowUpQueue(); renderList(); return true;
      }
      async function deleteImportedContact(id) {
        const contact = state.prospects.find(item => item.id === id);
        if (!contact || contact.leadPool !== 'Contact Review Pool') return;
        if (!window.confirm('Delete imported contact ' + fullName(contact) + '?')) return;
        state.prospects = state.prospects.filter(item => item.id !== id);
        await persistClientJourneyDeletion('Imported contact deleted.');
      }

      function bindEvents() {
        elements.openTrainingButton?.addEventListener("click", openTraining);
        elements.closeTrainingButton.addEventListener("click", closeTraining);
        elements.cancelTrainingButton.addEventListener("click", closeTraining);
        elements.trainingForm.addEventListener("submit", saveTrainingAppointment);
        elements.trainingList.addEventListener("click", handleTrainingListClick);
        elements.openYahooCalendarButton.addEventListener("click", () => window.open("https://calendar.yahoo.com/", "_blank", "noopener,noreferrer"));
        elements.trainingBackdrop.addEventListener("click", event => { if (event.target === elements.trainingBackdrop) closeTraining(); });
        elements.settingsButton.addEventListener("click",()=>window.AgentRiseToggleAccountMenu?.());
        elements.closeSettings.addEventListener("click",()=>closeSettings(false));
        elements.cancelSettings.addEventListener("click",()=>closeSettings(false));
        elements.saveSettings.addEventListener("click",()=>closeSettings(true));
        elements.clearContactsAndGroups.addEventListener("click",eraseAllContactsAndGroups);
        elements.settingsBackdrop.addEventListener("click",event=>{if(event.target===elements.settingsBackdrop) closeSettings(false);});
        elements.openScriptsButton.addEventListener("click", openScripts);
        elements.closeScriptsButton.addEventListener("click", closeScripts);
        elements.cancelScriptsButton.addEventListener("click", closeScripts);
        document.getElementById("saveScriptTop").addEventListener("click",()=>document.getElementById("saveScriptBottom").click());
        document.getElementById("saveScriptBottom").addEventListener("click",()=>{ window.AgentRiseSaveScriptNow?.(); closeScripts(); });
        document.getElementById("exitScriptTop").addEventListener("click",closeScripts);
        document.getElementById("exitScriptBottom").addEventListener("click",closeScripts);
        elements.customizeScriptButton.addEventListener("click", toggleScriptCustomization);
        elements.scriptProduct.addEventListener("change", renderPreloadedScript);
        elements.scriptFormat.addEventListener("change", renderPreloadedScript);
        [elements.scriptAgentName,elements.scriptAgencyName,elements.scriptProspectName,elements.scriptReferrerName,elements.scriptContext]
          .forEach(input=>input.addEventListener("input",renderPreloadedScript));
        elements.copyScriptButton.addEventListener("click", copyScriptToClipboard);
        elements.downloadScriptButton.addEventListener("click", downloadScriptAsText);
        elements.scriptsBackdrop.addEventListener("click", event => { if (event.target === elements.scriptsBackdrop) closeScripts(); });
        elements.scriptsBackdrop.addEventListener("close", () => {
          document.body.style.overflow = "";
          document.body.classList.remove("scroll-lock", "modal-open", "no-scroll");
        });
        document.addEventListener("keydown",event=>{
          if(event.key!=="Escape") return;
          if(elements.removeImportBackdrop.classList.contains("is-visible")) closeImportRemoval(false);
          else if(elements.trainingBackdrop.classList.contains("is-visible")) closeTraining();
          else if(elements.settingsBackdrop.classList.contains("is-visible")) closeSettings(false);
          else if(elements.scriptsBackdrop.classList.contains("is-visible")) closeScripts();
          else if(elements.modal.classList.contains("is-open")) closeModal();
        });
        document.querySelectorAll('input[name="appearanceTheme"]').forEach(input=>input.addEventListener("change",event=>applyTheme(event.target.value)));
        elements.addButton.addEventListener("click", () => openModal("add"));
        elements.closeImport.addEventListener("click", () => elements.importPanel.classList.remove("is-visible"));
        elements.continueRemoveImport.addEventListener("click",()=>closeImportRemoval(true));
        elements.cancelRemoveImport.addEventListener("click",()=>closeImportRemoval(false));
        elements.removeImportBackdrop.addEventListener("click",event=>{if(event.target===elements.removeImportBackdrop) closeImportRemoval(false);});
        elements.csvFileInput.addEventListener("change", async (event) => {
          const file=event.target.files[0]; if(!file) return;
          const name=file.name.toLowerCase();
          if(!name.endsWith('.csv') && !name.endsWith('.vcf')) { alert('Please choose a .csv or .vcf file.'); event.target.value=''; return; }
          const text=await file.text();
          const rows=name.endsWith('.vcf') ? parseVcard(text) : parseCsv(text);
          if(rows.length<2){ alert(name.endsWith('.vcf') ? 'This vCard file does not contain readable contacts.' : 'This CSV does not contain data rows.'); return; }
          state.savedImportScope = null;
          state.importSource=name.endsWith('.vcf') ? 'Phone Contacts' : 'Phone Contacts CSV';
          state.csvHeaders=rows[0].map(v=>String(v).trim()); state.csvRows=rows.slice(1); renderMapping();
        });
        [elements.mapFirstName,elements.mapLastName,elements.mapPhone,elements.mapEmail].forEach(el=>el.addEventListener('change',buildImportSession));
        elements.masterImportSelection.addEventListener('change',event=>{
          const selected=event.target.checked;
          state.importRows.forEach(row=>{row.selected=selected;});
          elements.previewBody.querySelectorAll('.import-row').forEach(input=>{input.checked=selected;});
          updateImportCounts();
        });
        elements.removeSelectedRows.addEventListener('click',()=>requestImportRemoval(state.importRows.filter(row=>row.selected).map(row=>row.id)));
        elements.importDestination.addEventListener('change',()=>{
          elements.importResourceGroupField.classList.toggle('hidden',elements.importDestination.value!==RESOURCE_POOL);
          updateImportCounts();
        });
        elements.importResourceGroup.addEventListener('change',updateImportCounts);
        elements.importSelected.addEventListener('click',transferSelectedContacts);
        elements.restoreAllRows.addEventListener('click',()=>restoreImportRows(state.removedImportRows.map(row=>row.id)));
        elements.restoreSelectedRows.addEventListener('click',()=>restoreImportRows([...document.querySelectorAll(".restore-import-check:checked")].map(input=>input.value)));
        elements.removedImportList.addEventListener('click',event=>{ const button=event.target.closest('.restore-import-row'); if(button) restoreImportRows([button.dataset.importId]); });
        elements.exportGroup.addEventListener('change',renderExportContacts);
        elements.masterResourceSelection.addEventListener('change',event=>{
          elements.exportContactList.querySelectorAll('.export-contact').forEach(input=>input.checked=event.target.checked);
          updateResourceMasterSelection();
        });
        elements.exportContactList.addEventListener('change',event=>{
          if(event.target.classList.contains('export-contact')) updateResourceMasterSelection();
        });
        elements.createResourceGroup.addEventListener('click',createResourceGroup);
        elements.createImportResourceGroup.addEventListener('click',createResourceGroup);
        elements.renameResourceGroup.addEventListener('click',renameResourceGroup);
        elements.addSelectedToGroup.addEventListener('click',()=>updateSelectedGroupMembership(false));
        elements.removeSelectedFromGroup.addEventListener('click',()=>updateSelectedGroupMembership(true));
        elements.exportGroupButton.addEventListener('click',()=>exportSelectedContacts(elements.resourceExportFormat.value,true));
        elements.exportSelectedButton.addEventListener('click',()=>exportSelectedContacts(elements.resourceExportFormat.value,false));
        document.getElementById('prospectsWorkspace').addEventListener('click', event => {
          const action = event.target.closest('button[data-action]')?.dataset.action;
          if (action === 'back-to-import') openSavedContactsImport();
          if (action === 'delete-saved-import') void deleteSavedImportContacts();
          if (action === 'delete-all-saved-import') void deleteSavedImportContacts({all:true});
          if (action === 'remove-resource-group') openRemoveResourceGroup();
          if (action === 'confirm-resource-group-delete') void confirmRemoveResourceGroup();
          if (action === 'cancel-resource-group-delete') document.getElementById('deleteResourceGroupDialog').close();
          if (action === 'export-saved-import') exportSavedImportContacts();
        });
        elements.previewBody.addEventListener('change',(event)=>{
          const tableRow=event.target.closest('tr[data-import-id]'); if(!tableRow) return;
          const item=state.importRows.find(row=>row.id===tableRow.dataset.importId); if(!item) return;
          if(event.target.classList.contains('import-row')){
            item.selected=event.target.checked;
            updateImportCounts();
            return;
          }
          if(event.target.classList.contains('import-primary-phone')) { item.primaryPhone=event.target.value; item.duplicate=findDuplicateContact(item.primaryPhone,item.primaryEmail); }
          if(event.target.classList.contains('import-primary-email')) { item.primaryEmail=event.target.value; item.duplicate=findDuplicateContact(item.primaryPhone,item.primaryEmail); }
          if(event.target.classList.contains('duplicate-action')) item.duplicateAction=event.target.value;
          renderImportSession();
        });
        elements.previewBody.addEventListener('click',(event)=>{
          const button=event.target.closest('.remove-import-row'); if(!button) return;
          const tableRow=button.closest('tr[data-import-id]'); requestImportRemoval([tableRow.dataset.importId]);
        });
        elements.closeModal.addEventListener("click", closeModal);
        elements.cancelForm.addEventListener("click", closeModal);
        elements.form.addEventListener("submit", saveForm);
        elements.list.addEventListener("click", handleListClick);
        elements.followUpQueue.addEventListener("click", handleListClick);
        elements.emailDomain.addEventListener("change", syncConditionalFields);
        elements.emailUsername.addEventListener("input", syncEmailPreview);
        elements.customEmailDomain.addEventListener("input", syncEmailPreview);
        elements.product.addEventListener("change", syncConditionalFields);
        elements.search.addEventListener("input", (event) => {
          state.search = event.target.value;
          renderFollowUpQueue();
          renderList();
        });
        elements.filters.addEventListener("click", (event) => {
          const importButton=event.target.closest("button[data-menu-import]");
          if(importButton){ elements.importPanel.classList.add("is-visible"); elements.closeImport.focus(); return; }
          const button = event.target.closest("button[data-filter]");
          if (!button) return;
          state.activeFilter = button.dataset.filter;
          state.internalFilter = "";
          renderFilters();
          renderFollowUpQueue();
          renderList();
        });
        elements.internalFilters.addEventListener("click",(event)=>{
          const button=event.target.closest("button[data-internal-filter]"); if(!button) return;
          state.internalFilter=state.internalFilter===button.dataset.internalFilter?"":button.dataset.internalFilter;
          renderFilters(); renderList();
        });
        elements.modal.addEventListener("click", (event) => {
          if (event.target === elements.modal) closeModal();
        });
      }

      function init() {
        // Non-destructive migrations run after account loading.
        elements.date.textContent = todayLabel();
        elements.date.hidden = false;
        setInterval(()=>{ elements.date.textContent=todayLabel(); },60000);
        populateStatusOptions();
        populateLeadPoolOptions();
        populateEmailDomainOptions();
        populateProductOptions();
        populateSimpleOptions(elements.qualificationStatus, QUALIFICATION_STATUSES);
        populateSourceOptions();
        populateSimpleOptions(elements.marketingEligibility, MARKETING_ELIGIBILITY);
        populateSimpleOptions(elements.clientStatus, CLIENT_STATUSES);
        populateSimpleOptions(elements.policyStatus, POLICY_STATUSES);
        elements.importDestination.innerHTML=`<option value="Contact Review Pool">Contact Review Pool</option><option value="Client Service & Review">Clients</option><option value="${RESOURCE_POOL}">Resource Contacts</option><option value="Do Not Contact">Do Not Contact</option>`;
        elements.importDestination.value='Contact Review Pool';
        elements.importResourceGroupField.classList.remove("hidden");
        loadProspects();
        loadTrainingAppointments();
        applyTheme(state.appearanceTheme);
        updateAgentLabels();
        renderResourceGroups();
        renderFilters();
        renderFollowUpQueue();
        renderList();
        renderExportContacts();
        bindEvents();
      }

      // Initialization is deferred until pilot extensions are installed.

      /* ---------- Fresh Pour break room ---------- */
      // Fresh Pour media is packaged beside the app for dependable browser playback.
      // The audio layers stay separate so room sound can be gently lowered during a conversation.
      const BREAKROOM_MEDIA = {
        entryVideo: "",
        loopVideo: "assets/video/fresh-pour-room-loop 16-9.mp4",
        loopVideoMobile: "assets/video/fresh-pour-room-loop-mobile.mp4",
        exitVideo: "assets/video/fresh-pour-exit.mp4",
        ambience: "",
        music: "assets/audio/rise-instrumental-1.mp3"
      };
      // Entry/exit clips play a bit faster than recorded so the open and close feel snappy.
      // 1 = original speed. Raise toward 1.6–1.8 for an even quicker transition.
      const BREAKROOM_TRANSITION_SPEED = 1.4;
      const BREAKROOM_TABLES = [
        {
          id: "medicare-advantage",
          name: "Medicare Advantage",
          tag: "Plans, field guidance + JIT",
          desc: "Medicare Advantage training, field guidance, and just-in-time contracting resources.",
          audioSrc: "assets/audio/medicare-advantage-jit-contracting.m4a",
        },
        {
          id: "pdp",
          name: "PDP",
          tag: "Prescription drug plans",
          desc: "A quiet work area for PDP training, plan-year changes, and approved carrier resources.",
          audioSrc: ""
        },
        {
          id: "turning-65",
          name: "Turning 65",
          tag: "New-to-Medicare preparation",
          desc: "Resources and training for clients approaching Medicare eligibility.",
          audioSrc: ""
        }];

      const POT_LINES = [
        "First rule of the pot: nobody remembers who made it, everybody remembers if it was empty.",
        "Twenty-five years in and the coffee still lies to you about how awake you are.",
        "Fun fact: 'quick question' has never once been quick.",
        "The client didn't ask a trick question. You just haven't had your first sip yet.",
        "Every agent who's ever said 'I'll just do one more call' is still doing calls.",
        "Nobody warns you that the hardest part of this job is the hold music."
      ];

      const breakroomElements = {
        view: document.querySelector("#breakroomView"),
        openButton: document.querySelector("#openBreakroomButton"),
        closeButton: document.querySelector("#closeBreakroomButton"),
        panel: document.querySelector("#breakroomPanel"),
        media: document.querySelector(".breakroom-media"),
        toggleMenuButton: document.querySelector("#toggleBreakroomMenuButton"),
        entryVideo: document.querySelector("#breakroomEntryVideo"),
        loopVideo: document.querySelector("#breakroomLoopVideo"),
        exitVideo: document.querySelector("#breakroomExitVideo"),
        floor: document.querySelector("#tableFloor"),
        seat: document.querySelector("#tableSeat"),
        seatTitle: document.querySelector("#seatTitle"),
        seatDesc: document.querySelector("#seatDesc"),
        seatTrackTitle: document.querySelector("#seatTrackTitle"),
        leaveTableButton: document.querySelector("#leaveTableButton"),
        seatToDeskButton: document.querySelector("#seatToDeskButton"),
        playToggle: document.querySelector("#seatPlayToggle"),
        playIcon: document.querySelector("#seatPlayIcon"),
        playFill: document.querySelector("#seatPlayFill"),
        seatAudio: document.querySelector("#seatAudio"),
        seatNote: document.querySelector("#seatNote"),
        seatResource: document.querySelector("#seatResource"),
        seatResourceLocked: document.querySelector("#seatResourceLocked"),
        seatResourceLink: document.querySelector("#seatResourceLink"),
        ambienceToggle: document.querySelector("#ambienceToggle"),
        ambienceLabel: document.querySelector("#ambienceLabel"),
        ambienceAudio: document.querySelector("#ambienceAudio"),
        musicAudio: document.querySelector("#breakroomMusicAudio")
      };

      let breakroomOpener = null;
      let breakroomIsClosing = false;
      let breakroomMediaInitialized = false;
      let currentBreakroomTable = null;
      const reduceBreakroomMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const mobileBreakroomMedia = window.matchMedia && window.matchMedia("(max-width: 720px)");

      function selectedBreakroomLoop() {
        return mobileBreakroomMedia?.matches && BREAKROOM_MEDIA.loopVideoMobile
          ? BREAKROOM_MEDIA.loopVideoMobile
          : BREAKROOM_MEDIA.loopVideo;
      }

      function renderBreakroomTables() {
        breakroomElements.floor.innerHTML = BREAKROOM_TABLES.map(
          (table) => `
            <button class="table-card" type="button" data-table-id="${table.id}">
              <span class="table-name">${table.name}</span>
              <span class="table-tag">${table.tag}</span>
              <span class="table-seats">Tap to sit in</span>
            </button>
          `
        ).join("");
      }

      function sitAtTable(tableId) {
        const table = BREAKROOM_TABLES.find((t) => t.id === tableId);
        if (!table) return;
        stopConversationAudio(true);
        currentBreakroomTable = table;
        breakroomElements.seatTitle.textContent = table.name;
        breakroomElements.seatDesc.textContent = table.desc;
        if (table.audioSrc) {
          breakroomElements.seatAudio.src = table.audioSrc;
          breakroomElements.playToggle.disabled = false;
          breakroomElements.playToggle.setAttribute("aria-label", `Play ${table.name} conversation`);
          breakroomElements.seatTrackTitle.textContent = `Ready to play — ${table.name}`;
          breakroomElements.seatNote.hidden = true;
        } else {
          breakroomElements.seatAudio.removeAttribute("src");
          breakroomElements.seatAudio.load();
          breakroomElements.playToggle.disabled = true;
          breakroomElements.playToggle.setAttribute("aria-label", `${table.name} conversation not loaded`);
          breakroomElements.seatTrackTitle.textContent = `Conversation coming soon — ${table.name}`;
          breakroomElements.seatNote.hidden = false;
          breakroomElements.seatNote.textContent = "This Fresh Pour workspace is ready for its approved training, media, or state-specific resources.";
        }
        setupSeatResource(table);
        breakroomElements.seat.classList.remove("hidden");
        breakroomElements.playFill.style.width = "0%";
        breakroomElements.playIcon.textContent = "▶";
        breakroomElements.seat.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }

      function setupSeatResource(table) {
        const { seatResource, seatResourceLocked, seatResourceLink } = breakroomElements;
        if (!table.resource) {
          seatResource.classList.add("hidden");
          return;
        }
        seatResource.classList.remove("hidden");
        seatResourceLocked.classList.remove("hidden");
        seatResourceLink.href = table.resource.url;
        if (table.resource.filename) {
          seatResourceLink.setAttribute("download", table.resource.filename);
        }
        seatResourceLink.textContent = table.resource.label;
        seatResourceLink.classList.add("hidden");
      }

      function stopConversationAudio(reset = false) {
        breakroomElements.seatAudio.pause();
        if (reset) {
          try { breakroomElements.seatAudio.currentTime = 0; } catch {}
          breakroomElements.playFill.style.width = "0%";
        }
        breakroomElements.playIcon.textContent = "▶";
        restoreRoomMix();
      }

      async function toggleSeatPlayback() {
        if (!breakroomElements.seatAudio.getAttribute("src")) return;
        if (!breakroomElements.seatAudio.paused) {
          stopConversationAudio(false);
          return;
        }
        try {
          await breakroomElements.seatAudio.play();
          breakroomElements.playIcon.textContent = "❚❚";
        } catch {
          breakroomElements.playIcon.textContent = "▶";
          breakroomElements.seatTrackTitle.textContent = "This audio could not be played. Check the file path and format.";
        }
      }

      function roomAudioTracks() {
        return [breakroomElements.ambienceAudio, breakroomElements.musicAudio]
          .filter((track) => track.getAttribute("src"));
      }

      function restoreRoomMix() {
        const conversationIsPlaying = !breakroomElements.seatAudio.paused;
        const selectedMusicVolume = Number(document.querySelector("#freshMusicVolume")?.value || 0.25);
        breakroomElements.ambienceAudio.volume = conversationIsPlaying ? 0.18 : 0.55;
        breakroomElements.musicAudio.volume = conversationIsPlaying ? selectedMusicVolume * 0.25 : selectedMusicVolume;
      }

      function pauseRoomSound() {
        roomAudioTracks().forEach((track) => track.pause());
        breakroomElements.ambienceToggle.setAttribute("aria-pressed", "false");
        breakroomElements.ambienceLabel.textContent = "Sound";
      }

      async function toggleAmbience() {
        const tracks = roomAudioTracks();
        if (!tracks.length) return;
        if (breakroomElements.ambienceToggle.getAttribute("aria-pressed") === "true") {
          pauseRoomSound();
          return;
        }
        restoreRoomMix();
        const results = await Promise.allSettled(tracks.map((track) => track.play()));
        if (results.some((result) => result.status === "fulfilled")) {
          breakroomElements.ambienceToggle.setAttribute("aria-pressed", "true");
          breakroomElements.ambienceLabel.textContent = "Sound";
        } else {
          breakroomElements.ambienceToggle.setAttribute("aria-pressed", "false");
          breakroomElements.ambienceLabel.textContent = "Sound unavailable";
        }
      }

      window.AgentRisePauseRoomSoundForSpeech = () => {
        if (breakroomElements.ambienceToggle.getAttribute("aria-pressed") === "true") {
          pauseRoomSound();
        }
      };

      function allBreakroomVideos() {
        return [breakroomElements.entryVideo, breakroomElements.loopVideo, breakroomElements.exitVideo];
      }

      function resetBreakroomVideo(video) {
        video.pause();
        try { video.currentTime = 0; } catch {}
      }

      function showBreakroomVideo(activeVideo = null) {
        allBreakroomVideos().forEach((video) => video.classList.toggle("is-active", video === activeVideo));
        breakroomElements.media.classList.toggle("has-active-video", Boolean(activeVideo));
      }

      function revealBreakroomMenu() {
        breakroomElements.panel.classList.remove("is-waiting");
      }

      async function startBreakroomLoop() {
        revealBreakroomMenu();
        if (!breakroomElements.loopVideo.getAttribute("src")) {
          showBreakroomVideo();
          return;
        }
        showBreakroomVideo(breakroomElements.loopVideo);
        try {
          await breakroomElements.loopVideo.play();
        } catch {
          showBreakroomVideo();
        }
      }

      async function startBreakroomVisuals() {
        allBreakroomVideos().forEach(resetBreakroomVideo);
        if (BREAKROOM_MEDIA.entryVideo && !reduceBreakroomMotion) {
          breakroomElements.panel.classList.add("is-waiting");
          showBreakroomVideo(breakroomElements.entryVideo);
          breakroomElements.entryVideo.playbackRate = BREAKROOM_TRANSITION_SPEED;
          try {
            await breakroomElements.entryVideo.play();
            return;
          } catch {}
        }
        await startBreakroomLoop();
      }

      function toggleBreakroomMenu() {
        const menuWillBeHidden = !breakroomElements.panel.classList.contains("is-hidden");
        breakroomElements.panel.classList.toggle("is-hidden", menuWillBeHidden);
        pilot.workspaceData.freshPourMenuOpen = !menuWillBeHidden;
        breakroomElements.toggleMenuButton.textContent = menuWillBeHidden ? "Menu" : "Hide Menu";
        breakroomElements.toggleMenuButton.setAttribute("aria-expanded", String(!menuWillBeHidden));
        if (!pilot.demo) persistWorkspace();
      }

      function hideBreakroomMenu() {
        breakroomElements.panel.classList.add("is-hidden");
        const dailyPour = document.querySelector("#dailyPourPanel");
        if (dailyPour) dailyPour.hidden = true;
        pilot.workspaceData.freshPourMenuOpen = false;
        breakroomElements.toggleMenuButton.textContent = "Menu";
        breakroomElements.toggleMenuButton.setAttribute("aria-expanded", "false");
        if (!pilot.demo) persistWorkspace();
      }

      function openBreakroom() {
        breakroomOpener = document.activeElement;
        breakroomIsClosing = false;
        document.body.classList.add("fresh-pour-open");
        initializeBreakroomMedia();
        breakroomElements.view.hidden = false;
        pilot.workspaceData.freshPourMenuOpen = false;
        pilot.workspaceData.agentNotesOpen = false;
        pilot.workspaceData.musicPanelOpen = false;
        renderAgentNotesOpen();
        renderFreshMusicPanel();
        window.AgentRiseFreshPourMusic?.open();
        breakroomElements.seat.classList.add("hidden");
        breakroomElements.panel.classList.remove("is-waiting");
        breakroomElements.panel.classList.add("is-hidden");
        const dailyPour = document.querySelector("#dailyPourPanel");
        if (dailyPour) dailyPour.hidden = true;
        breakroomElements.toggleMenuButton.textContent = "Menu";
        breakroomElements.toggleMenuButton.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "hidden";
        startBreakroomVisuals();
        breakroomElements.closeButton.focus();
      }

      function finishClosingBreakroom() {
        allBreakroomVideos().forEach(resetBreakroomVideo);
        showBreakroomVideo();
        breakroomElements.view.hidden = true;
        breakroomElements.view.classList.remove("is-closing");
        breakroomIsClosing = false;
        document.body.classList.remove("fresh-pour-open");
        document.body.style.overflow = "";
        window.AgentRiseReturnToDashboard?.();
        breakroomOpener = null;
      }

      async function closeBreakroom({skipTransition=false}={}) {
        if (breakroomElements.view.hidden || breakroomIsClosing) return;
        pilot.workspaceData.freshPourMenuOpen = false;
        pilot.workspaceData.agentNotesOpen = false;
        pilot.workspaceData.musicPanelOpen = false;
        renderAgentNotesOpen();
        renderFreshMusicPanel();
        breakroomElements.panel.classList.add("is-hidden");
        const dailyPour = document.querySelector("#dailyPourPanel");
        if (dailyPour) dailyPour.hidden = true;
        breakroomElements.view.classList.add("is-closing");
        window.AgentRiseFreshPourMusic?.close();
        stopConversationAudio(true);
        pauseRoomSound();
        if (!skipTransition && BREAKROOM_MEDIA.exitVideo && !reduceBreakroomMotion) {
          breakroomIsClosing = true;
          breakroomElements.panel.classList.add("is-waiting");
          allBreakroomVideos().forEach(resetBreakroomVideo);
          showBreakroomVideo(breakroomElements.exitVideo);
          breakroomElements.exitVideo.playbackRate = BREAKROOM_TRANSITION_SPEED;
          try {
            await breakroomElements.exitVideo.play();
            return;
          } catch {}
        }
        finishClosingBreakroom();
      }

      function resolvePackagedMediaUrl(source) {
        return typeof source === "string" ? source : "";
      }

      function setMediaSource(element, mediaPath) {
        const source = resolvePackagedMediaUrl(mediaPath);
        if (!source) {
          element.removeAttribute("src");
          return;
        }
        element.src = source;
      }

      function initializeBreakroomMedia() {
        if (breakroomMediaInitialized) return;
        setMediaSource(breakroomElements.entryVideo, BREAKROOM_MEDIA.entryVideo);
        setMediaSource(breakroomElements.loopVideo, selectedBreakroomLoop());
        setMediaSource(breakroomElements.exitVideo, BREAKROOM_MEDIA.exitVideo);
        setMediaSource(breakroomElements.ambienceAudio, BREAKROOM_MEDIA.ambience);
        setMediaSource(breakroomElements.musicAudio, BREAKROOM_MEDIA.music);
        restoreRoomMix();
        const hasRoomSound = Boolean(BREAKROOM_MEDIA.ambience || BREAKROOM_MEDIA.music);
        breakroomElements.ambienceToggle.disabled = !hasRoomSound;
        breakroomElements.ambienceLabel.textContent = hasRoomSound ? "Sound" : "Sound unavailable";
        breakroomMediaInitialized = true;
      }

      function bindBreakroomEvents() {
        breakroomElements.openButton.addEventListener("click", openBreakroom);
        breakroomElements.closeButton.addEventListener("click", closeBreakroom);
        breakroomElements.ambienceToggle.addEventListener("click", toggleAmbience);
        breakroomElements.toggleMenuButton.addEventListener("click", toggleBreakroomMenu);
        breakroomElements.leaveTableButton.addEventListener("click", () => {
          breakroomElements.seat.classList.add("hidden");
          stopConversationAudio(true);
          currentBreakroomTable = null;
        });
        breakroomElements.seatToDeskButton.addEventListener("click", closeBreakroom);
        breakroomElements.floor.addEventListener("click", (event) => {
          const card = event.target.closest(".table-card");
          if (!card) return;
          sitAtTable(card.dataset.tableId);
        });
        breakroomElements.playToggle.addEventListener("click", toggleSeatPlayback);
        breakroomElements.seatAudio.addEventListener("play", () => {
          breakroomElements.playIcon.textContent = "❚❚";
          restoreRoomMix();
        });
        breakroomElements.seatAudio.addEventListener("pause", () => {
          breakroomElements.playIcon.textContent = "▶";
          restoreRoomMix();
        });
        breakroomElements.seatAudio.addEventListener("timeupdate", () => {
          const { currentTime, duration } = breakroomElements.seatAudio;
          const progress = Number.isFinite(duration) && duration > 0 ? (currentTime / duration) * 100 : 0;
          breakroomElements.playFill.style.width = `${Math.min(100, Math.max(0, progress))}%`;
        });
        breakroomElements.seatAudio.addEventListener("ended", () => {
          if(currentBreakroomTable?.resource){breakroomElements.seatResourceLocked.classList.add("hidden");breakroomElements.seatResourceLink.classList.remove("hidden");}
          stopConversationAudio(true);
        });
        document.querySelector("#freshStripClose")?.addEventListener("click", hideBreakroomMenu);
        breakroomElements.musicAudio.addEventListener("play", () => {
          breakroomElements.ambienceToggle.setAttribute("aria-pressed", "true");
          breakroomElements.ambienceLabel.textContent = "Sound";
        });
        breakroomElements.musicAudio.addEventListener("pause", () => {
          breakroomElements.ambienceToggle.setAttribute("aria-pressed", "false");
          breakroomElements.ambienceLabel.textContent = "Sound";
        });
        breakroomElements.entryVideo.addEventListener("ended", () => {
          if (!breakroomIsClosing && !breakroomElements.view.hidden) startBreakroomLoop();
        });
        breakroomElements.entryVideo.addEventListener("error", () => {
          if (!breakroomIsClosing && !breakroomElements.view.hidden) startBreakroomLoop();
        });
        breakroomElements.loopVideo.addEventListener("error", () => showBreakroomVideo());
        breakroomElements.exitVideo.addEventListener("ended", () => {
          if (breakroomIsClosing) finishClosingBreakroom();
        });
        breakroomElements.exitVideo.addEventListener("error", () => {
          if (breakroomIsClosing) finishClosingBreakroom();
        });
        document.addEventListener("keydown", (event) => {
          if (event.key === "Escape" && !event.defaultPrevented && !document.querySelector("dialog[open]") && !breakroomElements.view.hidden) closeBreakroom();
        });
      }

      renderBreakroomTables();
      bindBreakroomEvents();
      mobileBreakroomMedia?.addEventListener?.("change", () => {
        if (!breakroomMediaInitialized) return;
        const roomIsOpen = !breakroomElements.view.hidden && !breakroomIsClosing;
        resetBreakroomVideo(breakroomElements.loopVideo);
        setMediaSource(breakroomElements.loopVideo, selectedBreakroomLoop());
        breakroomElements.loopVideo.load();
        if (roomIsOpen) startBreakroomLoop();
      });

      // Version 2: connect captureLead to a secure form/webhook endpoint so downloads and quote requests flow in across devices.

console.log('Jazz interface loaded');
/* Agent Rise pilot extensions. Supabase stores account data; the Agent Rise
   platform owns the application, integrations, and provider callbacks. */
const FMO_IMO_STARTERS=['Integrity Marketing Group','Ritter Insurance Marketing','HealthMarkets','NABIP','Precision Senior Marketing','New Horizons Insurance Marketing'];
const JAZZ_STARTER_QUESTIONS=['Do I have an appointment today?','What is on my calendar today?','Help me write a follow-up email.'];
const safeArray=value=>Array.isArray(value)?value:[];
const JAZZ_MEMORY_PREVIEW_MESSAGE='My full long-term memory unlocks in the Pro version at Christmas. Right now, I can help you with basic questions and drafting.';
const JAZZ_PRO_MEMORY_ENABLED=false;
const BETA_TRIAL_END=Date.parse('2027-01-01T00:00:00-06:00');
function syncSignupTrialCopy(now=Date.now()){
  const days=now<BETA_TRIAL_END?30:7;
  const copy={
    button:`Start ${days}-Day Free Trial.`,
    heading:`${days}-Day Free Trial`,
    note:`${days}-day free trial. No card required. No automatic charge.`
  };
  document.querySelectorAll('[data-signup-trial-copy]').forEach(element=>{
    element.textContent=copy[element.dataset.signupTrialCopy];
  });
}
const INDUSTRY_NEWS_FEED='https://www.kff.org/topic/medicare/feed/';
const INDUSTRY_NEWS_API='https://api.rss2json.com/v1/api.json';
const DEFAULT_JAZZ_VOICE_VOLUME = 75;
const pilot = { db:null,user:null,demo:false,trialActive:false,loaded:false,revision:0,calls:[],carriers:[],events:[],soaRecords:[],soaCarrierForms:[],demoProspects:[],demoCalls:[],demoCarriers:[],demoTraining:[],demoTripIncentives:[],jitMasterCarriers:[],serverEntitlements:{tier:'trial',status:'inactive',proAccess:false,isAdmin:false},calendarErrors:{},workspaceData:{appearanceTheme:'sky-view-day',dailyGoal:5,goalTargets:{leads:5,calls:10,closes:1,incentiveName:'',incentiveCloses:10},campaigns:[],referrals:[],jitState:'',jitPersonal:{},jitPersonalCarriers:[],freshPourNotes:{},agentNotes:[],dailyTasks:[],tomorrowPlans:[],fmoImoEntries:[],offTimeEntries:[],agentNotesOpen:false,musicPanelOpen:false,freshPourMenuOpen:false,freshPourTrack:'instrumental-1',freshPourMuted:false,showQuickQuestions:true,userRssFeeds:[],aiSilenceSeconds:5,jazzVoiceVolume:DEFAULT_JAZZ_VOICE_VOLUME,aiResponseStyle:'contextual',calendarUrls:[],calendarEvents:[],hiddenCalendarEvents:[],notificationBatchId:'',notificationBatchStartedAt:'',notificationReminderDismissedBatch:'',notificationStatus:'read',notificationMessageWaiting:false,notificationUrgent:false,latestRssPublishedAt:'',tripIncentives:[],agentInfo:{},scriptProfiles:{},libraryPreferences:{voice:'',speed:1},signaturePhrases:["I smell opportunity.","Stay in the game.","Don't leave money on the table."]},dirty:false,saving:false,saveAgain:false,rcReady:false,rcAuthorized:false,rcCalls:new Map(),seenCalls:new Set(),pendingLogs:[],lastSaved:null };
const config = {...window.AGENT_RISE_CONFIG};
const OWNER_EMAILS = ['lisasjazz@gmail.com', '121media.info@gmail.com'];
function isOwner(email){return OWNER_EMAILS.includes((email||'').trim().toLowerCase());}
const SUPABASE_CONFIG_ROTATION_MIGRATION = "agentRiseSupabaseKeyRotation20260919";
if (localStorage.getItem(SUPABASE_CONFIG_ROTATION_MIGRATION) !== "complete") {
  localStorage.removeItem("agentRisePublicConfig");
  localStorage.setItem(SUPABASE_CONFIG_ROTATION_MIGRATION, "complete");
}
const $ = id => document.getElementById(id);
function guardClick(element){return element||{set onclick(handler){void handler;}};}
const html = escapeHtml;
function generateUUID(){
  if(globalThis.crypto?.randomUUID)return globalThis.crypto.randomUUID();
  if(globalThis.crypto?.getRandomValues){
    const bytes=new Uint8Array(16);globalThis.crypto.getRandomValues(bytes);bytes[6]=(bytes[6]&15)|64;bytes[8]=(bytes[8]&63)|128;
    const hex=Array.from(bytes,value=>value.toString(16).padStart(2,'0'));
    return `${hex.slice(0,4).join('')}-${hex.slice(4,6).join('')}-${hex.slice(6,8).join('')}-${hex.slice(8,10).join('')}-${hex.slice(10).join('')}`;
  }
  return `ar-${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}-${Math.random().toString(36).slice(2)}`;
}
const uid = generateUUID;
const iso = () => new Date().toISOString();
const LAUNCH_KIT_PDF = 'assets/docs/medicare-advantage-launch-kit.pdf';
const MEDICARE_LAUNCH_KIT_PDF = 'assets/docs/medicare-launch-kit.pdf';
const LIBRARY_DOCUMENTS = [
  {title:'Medicare Agent Blueprint',path:'assets/docs/medicare-advantage-launch-kit.pdf',description:'The complete roadmap for launching your Medicare Advantage practice.'},
  {title:'Medicare Advantage Launch Kit',path:'assets/docs/medicare-launch-kit.pdf',description:'The full launch kit — licensing, certification, carriers, and a 30-day readiness plan.'},
  {title:'Turning 65 — Medicare Basics',path:'assets/docs/turning65-medicare-overview.pdf',description:'Everything a new agent needs to walk a Turning 65 prospect through Medicare Parts A, B, C, and D.'},
  {title:'Medicare Supplement (Medigap)',path:'assets/docs/medicare-supplement-medigap.pdf',description:'Medigap plan types, standardized benefits, open enrollment protections, and underwriting rules.'},
  {title:'DVH — Dental, Vision, Hearing',path:'assets/docs/dvh-dental-vision-hearing.pdf',description:'DVH coverage gaps in Original Medicare, how MA fills them, and standalone DVH plan options.'},
  {title:'Final Expense Life Insurance',path:'assets/docs/final-expense-life-insurance.pdf',description:'Product types, underwriting classes, client profiling, objection handling, and compliance.'},
  {title:'PDP — Prescription Drug Plan',path:'assets/docs/pdp-prescription-drug-plan.pdf',description:'Eligibility, enrollment windows, plan structure, late enrollment penalties, and key talking points.'}
];
const US_STATES=[['AL','Alabama'],['AK','Alaska'],['AZ','Arizona'],['AR','Arkansas'],['CA','California'],['CO','Colorado'],['CT','Connecticut'],['DE','Delaware'],['FL','Florida'],['GA','Georgia'],['HI','Hawaii'],['ID','Idaho'],['IL','Illinois'],['IN','Indiana'],['IA','Iowa'],['KS','Kansas'],['KY','Kentucky'],['LA','Louisiana'],['ME','Maine'],['MD','Maryland'],['MA','Massachusetts'],['MI','Michigan'],['MN','Minnesota'],['MS','Mississippi'],['MO','Missouri'],['MT','Montana'],['NE','Nebraska'],['NV','Nevada'],['NH','New Hampshire'],['NJ','New Jersey'],['NM','New Mexico'],['NY','New York'],['NC','North Carolina'],['ND','North Dakota'],['OH','Ohio'],['OK','Oklahoma'],['OR','Oregon'],['PA','Pennsylvania'],['RI','Rhode Island'],['SC','South Carolina'],['SD','South Dakota'],['TN','Tennessee'],['TX','Texas'],['UT','Utah'],['VT','Vermont'],['VA','Virginia'],['WA','Washington'],['WV','West Virginia'],['WI','Wisconsin'],['WY','Wyoming'],['DC','District of Columbia']];
const launchKitSpeech = {text:''};
let launchKitRenderPromise=null;
let feedbackPreviewUrl='';
let softProtectionController=null;
function revisionValue(value) {
    if (typeof value === "number" && Number.isFinite(value) && value >= 0) return value;
    if (typeof value === "string" && /^\d+$/.test(value)) return Number(value);
    return 0;
}
function permissionExpiry(value) {
  if(!/^\d{4}-\d{2}-\d{2}$/.test(value||'')) return '';
  const [y,m,d]=value.split('-').map(Number);
  const original=new Date(Date.UTC(y,m-1,d));
  if(original.toISOString().slice(0,10)!==value) return '';
  const end=new Date(Date.UTC(y+1,m,0)).getUTCDate();
  return `${y+1}-${String(m).padStart(2,'0')}-${String(Math.min(d,end)).padStart(2,'0')}`;
}
function permissionDays(p){const end=permissionExpiry(p.ptcSignedDate);return end?Math.round((Date.parse(end)-Date.parse(todayIsoDate()))/86400000):null;}
function permissionBadge(p){const d=permissionDays(p);return d!==null&&d>=0&&d<=30?`<span class="due-badge">PTC expires in ${d} days</span>`:'';}
const SOA_METHODS=['In-Person Written Form','Phone — Same Call','Video — Same Session','Educational Event Collection','Electronic Record','Not Applicable'];
const SOA_PRODUCTS=['Medicare Advantage HMO','Medicare Advantage PPO','Medicare Advantage SNP (D-SNP, C-SNP, I-SNP)','Medicare Advantage MA-PD','Medicare Part D (PDP)','Medicare Supplement (Medigap)','Ancillary products (dental, vision, hearing)','Hospital Indemnity','Final Expense'];
function isMedicareAdvantageProduct(value){return /medicare\s+advantage|\bma-pd\b|\bma\s+(?:hmo|ppo|snp)\b|\b(?:d|c|i)-snp\b/i.test(String(value||''));}
function soaRecordFor(prospectId){return pilot.soaRecords.find(record=>record.prospect_id===prospectId&&record.method!=='Not Applicable'&&record.signed_at&&Date.parse(record.retain_until||record.signed_at)>Date.now());}
function soaStatus(p){if(!isMedicareAdvantageProduct(p?.product)||(p.soaCompleted==='Not Required'&&p.soaMethod==='Not Applicable'))return {kind:'na',label:'SOA: Not Applicable'};if(soaRecordFor(p.id)||(p.soaCompleted==='Yes'&&p.soaDate))return {kind:'on-file',label:'SOA: On file'};return {kind:'required',label:'SOA: Required'};}
function soaBadge(p){const status=soaStatus(p);return `<button class="soa-badge soa-${status.kind}" type="button" data-action="soa" data-id="${html(p.id)}" title="Open Scope of Appointment">${html(status.label)}</button>`;}
function contactBlock(p,{automated=false}={}) {
  if(!p) return 'Select a saved prospect first.';
  if(p.leadPool==='Do Not Contact'||p.clientStatus==='Do Not Contact'||p.marketingEligibility==='Do Not Market'||p.qualificationStatus==='Do Not Market')return 'This contact is marked Do Not Contact / Do Not Market.';
  if(!p.ptcSource||p.ptcSource==='Not on File'||permissionDays(p)===null||permissionDays(p)<0||p.ptcSignedDate>todayIsoDate())return 'Record a valid, unexpired permission to contact (PTC) before proceeding.';
  if(/medicare|\bpdp\b|turning 65/i.test(p.product||'')&&(p.soaCompleted!=='Yes'||!p.soaDate||p.soaDate>todayIsoDate()||!p.soaMethod||p.soaMethod==='Not Applicable'))return 'This Medicare-related prospect needs a completed, dated SOA and its recording method before proceeding.';
  if(automated&&p.marketingEligibility!=='Active Insurance Prospect')return 'Call-E requires Active Insurance Prospect marketing eligibility.';
  return '';
}
function allowContact(p,options){const reason=contactBlock(p,options);if(reason){alert(reason);return false;}return true;}
function medicareComparisonUrl(prospect){const params=new URLSearchParams(),add=(key,value)=>{const clean=String(value||'').trim();if(clean)params.set(key,clean);};if(prospect){add('clientName',[prospect.firstName,prospect.lastName].filter(Boolean).join(' '));add('clientDOB',prospect.dob||prospect.dateOfBirth||prospect.birthDate);add('clientState',prospect.state||prospect.stateRegion);add('clientCounty',prospect.county||prospect.countyName);}const query=params.toString();return `assets/tools/medicare-comparison.html${query?`?${query}`:''}`;}
function openMedicareComparison(prospect){window.open(medicareComparisonUrl(prospect),'_blank','noopener,noreferrer');}
function prospectActions(p){const star='<span class="tier-star gold-star" title="Pro">★</span>',gate=hasPremiumAccess()?'':' data-premium-locked="true" aria-disabled="true" title="Pro feature"';return `${soaBadge(p)}<button class="button button-secondary" type="button" data-action="medicare-comparison" data-id="${html(p.id)}">Medicare Comparison</button><button class="button button-secondary" type="button" data-action="log-call" data-id="${html(p.id)}">Log Call</button>${pilot.rcAuthorized&&pilot.rcReady?`<button class="button button-secondary" type="button" data-action="ringcentral" data-id="${html(p.id)}"${gate}>RingCentral ${star}</button>`:''}${p.appointmentDate?`<button class="button button-secondary" type="button" data-action="call-e" data-task="confirm" data-id="${html(p.id)}"${gate}>Confirm Appointment ${star}</button>`:''}${p.leadPool==='New Lead Pool'?`<button class="button button-secondary" type="button" data-action="call-e" data-task="screen" data-id="${html(p.id)}"${gate}>Screen New Lead ${star}</button>`:''}${p.nextFollowUp?`<button class="button button-secondary" type="button" data-action="call-e" data-task="follow-up" data-id="${html(p.id)}"${gate}>Follow Up ${star}</button>`:''}`;}
function dialog(id,title,body,wide=false){document.body.insertAdjacentHTML('beforeend',`<dialog id="${id}" class="pilot-dialog ${wide?'pilot-wide':''}" aria-labelledby="${id}Title"><h2 id="${id}Title">${title}</h2>${body}</dialog>`);return $(id);}
function closeButton(id){return `<button type="button" class="button button-secondary" data-close="${id}">Exit</button>`;}
function renderAccountBar(){
  const status=$('saveState'),action=$('footerAccountAction');
  if(!status||!action)return;
  const connected=Boolean(pilot.user);
  status.textContent=connected?`Connected • ${pilot.user.email}`:'Not connected';
  action.textContent=connected?'Sign Out':'Sign In';
  action.hidden=false;
  $('pilotStatus').dataset.error='false';
}
function notify(message,error=false){
  const status=$('saveState');
  if(!status)return;
  status.textContent=message;
  $('pilotStatus').dataset.error=String(error);
  clearTimeout(notify.accountBarTimer);
  notify.accountBarTimer=setTimeout(renderAccountBar,2500);
}
function settingsSavedToast(){let toast=$('settingsSavedToast');if(!toast){toast=document.createElement('div');toast.id='settingsSavedToast';toast.className='settings-saved-toast';toast.setAttribute('role','status');document.body.appendChild(toast);}toast.textContent='Saved ✓';toast.classList.add('is-visible');clearTimeout(settingsSavedToast.timer);settingsSavedToast.timer=setTimeout(()=>toast.classList.remove('is-visible'),2000);}
function profileIncompleteLink(){const info=pilot.workspaceData.agentInfo||{},incomplete=!info.npn||!info.states;const credentials=document.querySelector('.agent-credentials');if(!credentials)return;credentials.hidden=!incomplete;credentials.innerHTML=incomplete?'<button type="button" class="complete-profile-link">Complete your profile →</button>':'';credentials.querySelector('button')?.addEventListener('click',()=>{setAccountMenu(true);document.querySelector('#accountMenu details[data-settings-section="agent-info"]')?.setAttribute('open','');});}
let demoSignInTimer=null;
const DEMO_SAVE_MESSAGE='Sign in to save your work. Demo mode does not save changes.';
function requestDemoSignIn(){
  $('accountState').textContent=DEMO_SAVE_MESSAGE;
  notify(DEMO_SAVE_MESSAGE,true);
  showAuthView('signin');
  return false;
}
function scheduleDemoSignInPrompt(){clearTimeout(demoSignInTimer);const button=$('demoFloatingSignIn');if(button)button.hidden=true;demoSignInTimer=setTimeout(()=>{if(pilot.demo&&$('demoFloatingSignIn'))$('demoFloatingSignIn').hidden=false;},60000);}
function clearDemoSignInPrompt(){clearTimeout(demoSignInTimer);demoSignInTimer=null;if($('demoFloatingSignIn'))$('demoFloatingSignIn').hidden=true;}
function setMarketingLandingVisible(visible){if(visible||!pilot.demo)removeDashboardJazzReply($('dashboardJazzReply'));const landing=$('marketingLanding'),app=document.querySelector('main.app'),status=$('pilotStatus');if(landing)landing.hidden=!visible;if(app)app.hidden=visible;if(status)status.hidden=visible;document.body.classList.toggle('marketing-mode',visible);}
function showMarketingLanding(){clearDemoSignInPrompt();pilot.loaded=false;pilot.demo=false;document.body.classList.remove('is-demo','is-signed-in');setMarketingLandingVisible(true);if($('accountDialog')?.open)$('accountDialog').close();}
function premiumGate(){if(hasPremiumAccess())return false;if(pilot.demo){requestDemoSignIn();return true;}$('premiumGateDialog').showModal();return true;}
function closeGoalTracker(){const panel=document.querySelector('.fresh-goal-tracker'),button=$('freshGoalTrackerButton');if(panel)panel.hidden=true;if(button){button.setAttribute('aria-expanded','false');button.classList.remove('is-active');}document.body.classList.remove('scroll-lock','modal-open','no-scroll');document.body.style.overflow='';}
function scrubErrorText(value){return String(value??'').replace(/sb_secret_[A-Za-z0-9_-]+/g,'[redacted Supabase secret]').replace(/(authorization\s*[:=]\s*bearer\s+)[^\s,"']+/gi,'$1[redacted]').replace(/\beyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\b/g,'[redacted token]');}
function errorDetail(error){if(!error)return '(no details supplied)';if(typeof error==='string')return scrubErrorText(error);const values={message:error.message,code:error.code,details:error.details,hint:error.hint,status:error.status,source:error.source};return Object.entries(values).filter(([,v])=>v!==undefined&&v!==null&&v!=='').map(([k,v])=>`${k}: ${scrubErrorText(v)}`).join('\n')||scrubErrorText(String(error));}
function reportError(title,error){const tray=$('ar-error-tray'),textEl=$('ar-error-text');if(!tray||!textEl)return;pilot.lastErrorReport=`--- AGENT RISE ERROR REPORT ---\nTime: ${iso()}\nWhere: ${scrubErrorText(title)}\nDetail:\n${errorDetail(error)}\n--------------------------------`;textEl.textContent=pilot.lastErrorReport;tray.hidden=false;}
function field(id,label,type='text',options=null){return `<div class="field"><label for="${id}">${label}</label>${options?`<select id="${id}">${options.map(v=>`<option>${html(v)}</option>`).join('')}</select>`:`<input id="${id}" type="${type}" ${id==='ptcExpirationDate'?'readonly':''}>`}</div>`;}
function passwordField(id,label='Password'){return `<div class="field password-field"><label for="${id}">${label}</label><span class="password-input-wrap"><input id="${id}" type="password" autocomplete="${id==='loginPassword'?'current-password':'new-password'}"><button class="password-visibility-toggle" type="button" data-password-toggle aria-controls="${id}" aria-pressed="false" aria-label="Show password" title="Show password"><span class="password-eye-open" aria-hidden="true"><svg viewBox="0 0 24 24" focusable="false"><path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z"/><circle cx="12" cy="12" r="2.75"/></svg></span><span class="password-eye-closed" aria-hidden="true"><svg viewBox="0 0 24 24" focusable="false"><path d="M3 3l18 18M10.6 6.15A10.8 10.8 0 0 1 12 6c6 0 9.5 6 9.5 6a17 17 0 0 1-2.3 3.05M6.15 7.25C3.8 9.05 2.5 12 2.5 12s3.5 6 9.5 6c1.25 0 2.4-.26 3.42-.68M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg></span></button></span></div>`;}
function accountDetail(label){return [...document.querySelectorAll('#accountMenu details')].find(detail=>detail.querySelector('summary')?.textContent.trim()===label);}
function enhanceAccountSettings(){
  const agent=accountDetail('Agent Info');if(agent){agent.dataset.settingsSection='agent-info';agent.innerHTML=`<summary>Agent Info</summary><div class="profile-choice"><span class="account-photo" data-agent-profile-avatar aria-label="Current profile monogram">Pro</span><div><strong>Monogram</strong><p class="pilot-muted">Uses the first letter of your name, or Pro when the name is blank.</p></div></div><label>Name (Preferred Agent Name)<input id="agentPreferredName"></label><label>NPN<input id="agentNpn"></label><label>States Contracted<input id="agentStates" placeholder="TX, LA"></label><label>About<textarea id="agentAbout" rows="4" placeholder="Specialization and what you want to achieve"></textarea></label>`;}
  const permissions=accountDetail('Permissions / Visibility');if(permissions)permissions.innerHTML='<summary>Permissions / Visibility</summary><label class="settings-toggle"><input id="showDemoName" type="checkbox"> Show my name in demo mode</label><label class="settings-toggle"><input id="allowFeedbackEmails" type="checkbox"> Allow feedback emails</label><label class="settings-toggle"><input id="showTipsPrompts" type="checkbox"> Show tips and prompts</label>';
  const theme=accountDetail('Theme');if(theme)theme.insertAdjacentHTML('beforeend','<label class="settings-toggle"><input id="showQuickQuestions" type="checkbox"> Show Quick Questions</label>');
  const plans=accountDetail('Plans');if(plans)plans.innerHTML='<summary>Plans</summary><button class="button button-primary" data-signup-trial-copy="button" id="startTrialLink" type="button" hidden>Start 30-Day Free Trial.</button><p id="subscriptionStatus">No active plan</p><button class="button button-secondary" id="openUpgradePlans" type="button">Upgrade Now</button><p class="pilot-muted">You are using Version 1.4.</p><section class="settings-billing"><h3>Cancel Subscription / Billing</h3><p class="pilot-muted">Manage billing where you purchased Agent Rise Pro. Canceling billing does not erase your workspace.</p><div class="form-actions"><a class="button button-primary" href="https://payhip.com/AgentRisePro" target="_blank" rel="noopener noreferrer">Open Billing</a><a class="button button-secondary" href="mailto:support@agentrisepro.com?subject=Agent%20Rise%20Pro%20billing">Contact Billing Support</a></div></section><p><a class="settings-legal-link" href="/legal">Terms, Privacy & Acceptable Use</a></p>';
}
function injectUI(){
  elements.form.insertAdjacentHTML('afterbegin',`<fieldset class="settings-section"><legend>Permission & appointments</legend><div class="pilot-grid">${field('ptcSource','PTC source','text',['Not on File','BRC','Beneficiary Initiated','Referral with Consent','Carrier Lead','Other'])}${field('ptcSignedDate','PTC signed date','date')}${field('ptcExpirationDate','PTC expires (12 months)','date')}${field('soaCompleted','SOA completed','text',['No','Yes','Not Required'])}${field('soaDate','SOA date','date')}${field('soaMethod','SOA method','text',SOA_METHODS)}${field('appointmentDate','Prospect appointment','datetime-local')}</div><p class="import-help">The SOA must be completed prior to the personal marketing appointment. Same-day collection is allowed.</p><p class="import-help">New contacts start in Contact Review Pool. Confirm permission before moving them to New Lead Pool.</p><div id="modalCallActions" class="pilot-call-actions"></div></fieldset>`);
  $('ptcSignedDate').addEventListener('change',()=>$('ptcExpirationDate').value=permissionExpiry($('ptcSignedDate').value));
  $('scriptOutputWrap').insertAdjacentHTML('beforebegin',`<div class="settings-section">${field('tpmoStatus','<span class="tpmo-term" title="Third-Party Marketing Organization. Per CMS rules, agents must disclose their TPMO status before discussing plan-specific benefits.">TPMO</span> representation','text',['Fewer Than All Plans','All Plans Represented','Not Applicable'])}<div class="pilot-grid">${field('tpmoOrganizations','Organizations represented','number')}${field('tpmoPlans','Plans available in this area','number')}</div><p class="import-help">Use the applicable <span class="tpmo-term" title="Third-Party Marketing Organization. Per CMS rules, agents must disclose their TPMO status before discussing plan-specific benefits.">TPMO</span> disclaimer in Medicare marketing materials and covered communications. Sales-call disclosures must be spoken before discussing benefits; a personal appointment is not a blanket exemption.</p><a href="https://www.ecfr.gov/current/title-42/section-422.2267" target="_blank" rel="noopener noreferrer">CMS disclaimer requirements</a></div>`);
  $('scriptOutputWrap').insertAdjacentHTML('afterend','<footer class="script-compliance-footer">Sales-call disclosures must be spoken before discussing benefits. Personal appointments are not a blanket exemption. <span class="tpmo-term" title="Third-Party Marketing Organization. Per CMS rules, agents must disclose their TPMO status before discussing plan-specific benefits.">TPMO</span> disclaimers required. <a href="https://www.cms.gov/medicare/health-drug-plans/managed-care-marketing" target="_blank" rel="noopener">CMS Marketing Guidelines</a> apply. <a href="https://www.hhs.gov/hipaa" target="_blank" rel="noopener">HIPAA privacy rules</a> apply to all client interactions.</footer>');
  ['tpmoStatus','tpmoOrganizations','tpmoPlans'].forEach(id=>$(id).addEventListener('input',renderPreloadedScript));
  ['tpmoOrganizations','tpmoPlans'].forEach(id=>{$(id).min='1';$(id).step='1';});
  document.body.insertAdjacentHTML('beforeend',`<aside id="accountMenu" class="account-menu" hidden><div class="account-menu-head"><button class="account-menu-signout" type="button" id="menuSignOut">Sign Out</button><button class="account-settings-title" type="button" id="openWorkspaceSettings">Account Settings</button><div class="settings-menu-top-actions"><button class="button action-save" id="saveAccountMenuTop" type="button">Save</button><button class="button action-exit" id="closeAccountMenu" type="button">Exit</button></div></div><details open><summary>App Account</summary><div class="account-profile-row"><span class="account-photo" data-agent-profile-avatar aria-hidden="true">Pro</span><div><p id="menuAccountState">Sign in to save across devices.</p><p class="pilot-muted">Your account and secure workspace</p></div></div><button class="button button-primary" id="accountConnectButton" type="button">Sign in / create account</button></details><details><summary>Agent Info</summary></details><details><summary>Plans</summary><p>Plans</p></details><details><summary>Permissions / Visibility</summary><p>Contact permissions and workspace visibility.</p></details><details><summary>Theme</summary><label>Appearance<select id="menuTheme"><option value="plain-dark">Plain Dark</option><option value="plain-light">Plain Light</option><option value="sky-view-day">Sky-view Day</option><option value="sky-view-night">Sky-view Night</option></select></label></details><details><summary>Password Reset</summary><button class="button button-secondary" id="menuResetPassword" type="button">Send reset email</button></details><div class="edit-action-pair settings-menu-actions"><button class="button action-save" id="saveAccountMenuBottom" type="button">Save</button><button class="button action-exit" id="closeAccountMenuBottom" type="button">Exit</button></div></aside>`);
  enhanceAccountSettings();
  $('clearContactsAndGroupsButton').insertAdjacentHTML('beforebegin','<button class="button button-secondary" id="backupJson" type="button">Export full backup (JSON)</button><button class="button button-secondary" id="backupCsv" type="button">Export all contacts (CSV)</button><label for="restoreFile">Import backup (JSON or CSV)</label><input id="restoreFile" type="file" accept=".json,.csv"><p class="import-help">JSON preserves contacts, calls, carriers, appointments, groups and profile. CSV restores contacts. Import merges by record ID and never erases other records.</p>');
  elements.followUpQueue.insertAdjacentHTML('beforebegin','<section id="activityStrip" class="pilot-strip" aria-label="This week activity"></section>');
  (document.querySelector('.jazz-command-bar')||document.querySelector('.topbar'))?.insertAdjacentHTML('afterend','<section id="demoBanner" class="demo-banner" hidden><span>You\'re in demo mode — Sign in to save your work.</span><button class="auth-link" id="demoSignIn" type="button">Sign In</button></section>');
  document.body.insertAdjacentHTML('beforeend','<button id="demoFloatingSignIn" class="demo-floating-signin" type="button" hidden>Sign In to Save</button><footer id="pilotStatus" class="pilot-status" role="status"><span id="saveState">Not connected</span><a class="pilot-legal-link" href="/legal">Legal</a><button id="footerAccountAction" class="button button-secondary" type="button">Sign In</button></footer><aside id="rcPanel" class="pilot-rc" hidden><button id="hideRc" type="button" class="button button-secondary">Collapse phone</button><p id="rcStatus">RingCentral phone</p><div id="rcHost"></div></aside>');
  const jazzField=document.querySelector('.jazz-command-field');if(jazzField&&!$('jazzResponseStyle'))jazzField.insertAdjacentHTML('afterend',jazzInlineControlsMarkup('jazzResponseStyle','jazzStopButton'));
  const jazzBar=document.querySelector('.jazz-command-bar'),quickQuestions=$('jazzQuickQuestions');
  if(jazzBar&&quickQuestions){
    quickQuestions.replaceChildren();
    JAZZ_STARTER_QUESTIONS.forEach(question=>{
      const chip=document.createElement('button');
      chip.type='button';
      chip.dataset.jazzQuestion=question;
      chip.textContent=question;
      quickQuestions.append(chip);
    });
    quickQuestions.classList.add('jazz-quick-questions-dashboard');
    jazzBar.insertAdjacentElement('afterend',quickQuestions);
  }
  dialog('accountDialog','Agent Rise Pro',`<button class="auth-modal-close" id="closeAuthDialog" type="button" aria-label="Close sign in">×</button><p class="auth-subhead">Medicare Advantage Agent Operating System</p><div id="authSignIn" class="auth-view"><h3>Welcome back</h3><div id="accountState" class="pilot-notice"></div><form id="connectionForm">${field('loginEmail','Email','email')}${passwordField('loginPassword')}<button class="button button-primary" id="signInSubmit" type="submit">Sign In</button></form><button class="auth-link" id="magicLinkSignIn" type="button">Email me a sign-in link</button><button class="auth-link" id="showSignup" type="button">Create account</button><a class="auth-link" href="/legal">Legal</a><button class="auth-link" id="showForgot" type="button">Forgot password?</button></div><div id="authSignup" class="auth-view" hidden><h3>Create your account</h3><p class="pilot-muted" data-signup-trial-copy="note">30-day free trial. No card required. No automatic charge.</p><form id="signupForm">${field('signupEmail','Email','email')}${passwordField('signupPassword')}<ul class="password-rules" data-password-rules="signup"><li data-rule="length">✓ At least 12 characters</li><li data-rule="upper">✓ One uppercase letter</li><li data-rule="lower">✓ One lowercase letter</li><li data-rule="number">✓ One number</li><li data-rule="symbol">✓ One symbol (!@#$%^&amp;*)</li></ul><button class="button button-primary" id="createAccountSubmit" type="submit">Create account</button></form><button class="auth-link" data-auth-view="signin" type="button">Already have an account? Sign in</button></div><div id="authForgot" class="auth-view" hidden><h3>Reset your password</h3><form id="forgotForm">${field('forgotEmail','Email','email')}<button class="button button-primary" type="submit">Send reset link</button></form><p id="forgotState" class="pilot-notice" hidden></p><button class="auth-link" data-auth-view="signin" type="button">Back to Sign In</button></div><div id="authRecovery" class="auth-view" hidden><h3>Choose a new password</h3><form id="recoveryForm">${field('recoveryPassword','New password','password')}<ul class="password-rules" data-password-rules="recovery"><li data-rule="length">✓ At least 12 characters</li><li data-rule="upper">✓ One uppercase letter</li><li data-rule="lower">✓ One lowercase letter</li><li data-rule="number">✓ One number</li><li data-rule="symbol">✓ One symbol (!@#$%^&amp;*)</li></ul><button class="button button-primary" type="submit">Update password</button></form><p id="recoveryState" class="pilot-notice" hidden></p><button class="auth-link" id="recoveryRetry" type="button" hidden>Request another reset link</button></div>`);

  $('signupEmail').placeholder='name@example.com';
  if(location.hash==='#admin') dialog('adminDialog','Agent Rise administration',`<p>Technical connection settings are restricted to this admin route.</p>${field('adminSupabaseUrl','Supabase URL','url')}${field('adminSupabaseAnonKey','Supabase publishable key')}${field('adminRcClientId','RingCentral client ID')}${field('adminRcRedirect','RingCentral redirect URL','url')}${field('adminCallEUrl','Call-E endpoint','url')}<button class="button button-primary" id="saveAdminConnections" type="button">Save technical settings</button>${closeButton('adminDialog')}`);

  dialog('callDialog','Log Call',`<p id="callPerson"></p><form id="callForm">${field('callOutcome','Outcome','text',['','Reached','No Answer','Voicemail','Callback Requested','Appointment Set','Appointment Confirmed','Appointment Held','Application Submitted','Declined','Wrong Number'])}${field('callNextDate','Next follow-up (optional)','date')}<div id="callAppointmentWrap" hidden>${field('callAppointment','Appointment date and time','datetime-local')}</div><label for="callNote">Note (optional)</label><textarea id="callNote" rows="2"></textarea><button class="button button-primary" type="submit">Save call</button>${closeButton('callDialog')}</form>`);
  dialog('statsDialog','Performance',`<label for="statsRange">Period</label><select id="statsRange"><option value="week">This week</option><option value="month">This month</option></select><div id="statsContent"></div>${closeButton('statsDialog')}`,true);
  dialog('carriersDialog','Carrier & contracting desk',`<p>Keep your own contracts, writing numbers and rates here. Estimates use your entered rates; missing rates are shown as missing.</p><p class="pilot-muted">CMS 2026 reference (initial / renewal): MA national $694 / $347; CT, PA and DC $781 / $391; CA and NJ $864 / $432; PR and USVI $474 / $237. PDP $114 / $57. Actual carrier rates govern your estimates. <a href="https://www.cms.gov/medicare/health-drug-plans/managed-care-marketing/medicare-marketing-guidelines/agent-broker-compensation" target="_blank" rel="noopener noreferrer">Check current CMS data and regional limits</a>. <a href="https://22041182.fs1.hubspotusercontent-na1.net/hubfs/22041182/3_Miscellaneous/Official_CMS_Documents/memo-agent-broker-compensation-and-training-and-testing-requirements-cy2026.pdf" target="_blank" rel="noopener noreferrer">CMS 2026 rate memo (June 18, 2025)</a>.</p><form id="carrierForm"><input id="carrierId" type="hidden"><div class="pilot-grid">${field('carrierName','Carrier name')}${field('carrierProducts','Products (MA, PDP, Supplement, Ancillary)')}${field('carrierStates','States available')}${field('carrierPath','Contracting path','text',['Direct','FMO','IMO'])}${field('carrierWriting','Writing number')}${field('carrierInitial','Initial commission ($)','number')}${field('carrierRenewal','Renewal commission ($)','number')}${field('carrierDeadline','Appointment deadline','date')}${field('carrierJit','JIT available','text',['No','Yes'])}${field('carrierPortal','Your portal URL','url')}</div><label for="carrierNotes">Notes</label><textarea id="carrierNotes" rows="2"></textarea><button class="button button-primary" type="submit">Save carrier</button><button class="button button-secondary" id="clearCarrier" type="button">New carrier</button></form><div id="carrierRows" class="pilot-scroll"></div>${closeButton('carriersDialog')}`,true);
  dialog('jitContractingDialog','JIT Contracting',`<p>Just-in-time contracting resources for new agents building revenue across Medicare Advantage and complementary insurance lines. This area is separate from your personal contracted-carrier records.</p><div class="jit-audio-library"><article class="jit-audio-card"><h3>Medicare JIT Contracting and Daily Pay</h3><p class="pilot-muted">Field guidance for Medicare Advantage just-in-time contracting and daily-pay opportunities.</p><audio controls preload="metadata" src="assets/audio/medicare-advantage-jit-contracting.m4a">Your browser does not support audio playback.</audio></article><article class="jit-audio-card"><h3>JIT Contracting and Daily Pay Shortcuts</h3><p class="pilot-muted">A concise guide to contracting and daily-pay shortcuts for agents building their business.</p><audio controls preload="metadata" src="assets/audio/jit-contracting-daily-pay-shortcuts.m4a">Your browser does not support audio playback.</audio></article></div><section class="jit-provider-directory"><h3>JIT provider directory</h3><p class="pilot-muted">Provider, carrier, line-of-business, state, application, contracting, and payment-turnaround details will appear here from the supplied carrier files.</p></section>${closeButton('jitContractingDialog')}`,true);
  $('carrierName').required=true;['carrierInitial','carrierRenewal'].forEach(id=>{$(id).min='0';$(id).step='0.01';});
  dialog('migrationDialog','Existing browser contacts found',`<p id="migrationSummary"></p><p>Your original browser data will remain unchanged.</p><button id="acceptMigration" class="button button-primary" type="button">Import to this account</button><button id="declineMigration" class="button button-secondary" type="button">Leave in browser</button>`);
  dialog('comingSoonDialog','Coming soon',`<p id="comingSoonText"></p>${closeButton('comingSoonDialog')}`);
  dialog('agentNotesDialog','Daily Discipline Center',`<div id="agentDisciplineMount"></div>${closeButton('agentNotesDialog')}`,true);
  dialog('calendarSetupDialog','Add Calendars',`<p>Add up to seven private Google or Outlook iCal feeds. Agent Rise reads them only to build your daily view; it never changes the original calendar.</p><button class="calendar-help-link" id="calendarHelpToggle" type="button" aria-expanded="false">How to find your URL</button><div id="calendarHelpPanel" class="calendar-help-panel" hidden><h3>Google Calendar</h3><ol><li>Open Google Calendar on a computer.</li><li>Choose Settings, then select the calendar.</li><li>Under Integrate calendar, copy the Secret address in iCal format.</li></ol><h3>Outlook</h3><ol><li>Open Outlook Settings, then Calendar → Shared calendars.</li><li>Under Publish a calendar, choose the calendar and select Can view all details.</li><li>Publish and copy the ICS link.</li></ol><p class="pilot-muted">Treat a secret iCal URL like a password. Anyone with the URL may be able to read that calendar.</p></div><form id="calendarSetupForm"><div id="calendarUrlFields" class="calendar-url-fields">${Array.from({length:7},(_,index)=>`<div class="calendar-url-row"><label for="calendarUrl${index}">Calendar URL (Google or Outlook iCal feed)<input id="calendarUrl${index}" data-calendar-url="${index}" type="url" inputmode="url" autocomplete="off" placeholder="https://…/calendar.ics"></label><button class="button button-secondary" type="button" data-calendar-test="${index}">Test URL</button><span id="calendarTestStatus${index}" class="calendar-test-status" role="status"></span></div>`).join('')}</div><div class="form-actions"><button class="button button-primary" type="submit">Save Calendars</button>${closeButton('calendarSetupDialog')}</div></form>`,true);
  dialog('rssFeedDialog','Add RSS Feed',`<p>Paste a public RSS or Atom feed URL to add its latest headlines to Industry News.</p><form id="rssFeedForm"><label for="rssFeedUrl">RSS URL<input id="rssFeedUrl" type="url" inputmode="url" autocomplete="off" placeholder="https://example.com/feed.xml" required></label><p id="rssFeedStatus" class="pilot-muted" role="status"></p><div class="form-actions"><button class="button button-primary" type="submit">Add RSS Feed</button>${closeButton('rssFeedDialog')}</div></form><div id="rssFeedManager"></div>`,true);
  dialog('premiumGateDialog','Upgrade Now',`
    <div class="upgrade-plan-table-wrap" role="region" aria-label="Plan comparison" tabindex="0">
      <table class="upgrade-plan-table" aria-label="Compare Agent Rise Pro plans">
        <thead>
          <tr>
            <th scope="col">Pilot</th>
            <th scope="col">Pro</th>
            <th scope="col">Founding Member <small>(Beta Only)</small></th>
            <th scope="col">Premium</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>$48.63/month</strong></td>
            <td><strong>$78.63/month</strong></td>
            <td><strong>$463.56/year</strong></td>
            <td><strong>Custom Pricing</strong></td>
          </tr>
          <tr>
            <td>CRM, Scripts, Last-Question Memory</td>
            <td>Full Memory, Voice, Deep Context</td>
            <td>12 months of Pro, one-time payment. No auto-renewal.</td>
            <td>
              <p>Requires a consultation for agency customization.</p>
              <a class="button button-secondary" href="mailto:support@agentrisepro.com?subject=Agency%20Custom%20Consultation">Contact Us</a>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <div class="form-actions">
      <a class="button button-primary" href="https://payhip.com/AgentRisePro" target="_blank" rel="noopener noreferrer">Open Billing</a>
      ${closeButton('premiumGateDialog')}
    </div>`,true);
  dialog('policyDialog','Information',`<div id="policyDialogText"><p>Placeholder text — this policy will be replaced before public release.</p></div>${closeButton('policyDialog')}`);
  dialog('cancelPlanDialog','Cancel Plan',`<p>Are you sure you want to cancel your plan? This will delete your workspace and all saved contacts, calls, and client data. This cannot be undone.</p><label for="cancelPlanEmail">Type your email address to confirm.</label><input id="cancelPlanEmail" type="email" autocomplete="off"><div class="form-actions"><button class="button cancel-plan-confirm" id="confirmCancelPlan" type="button" disabled>Cancel Plan</button>${closeButton('cancelPlanDialog')}</div>`);
  dialog('launchKitDialog','Medicare Advantage Agent Launch Kit',`<p class="launch-kit-intro">Read the Medicare Advantage Agent Launch Kit here, listen at your preferred pace, or save a copy to your device.</p><div class="launch-kit-controls"><label for="launchKitVoice">Voice<select id="launchKitVoice"><option value="">Browser default</option></select></label><label for="launchKitSpeed">Reading speed<select id="launchKitSpeed"><option value="0.75">0.75×</option><option value="1" selected>1×</option><option value="1.25">1.25×</option><option value="1.5">1.5×</option><option value="2">2×</option></select></label><button class="button button-primary" id="readLaunchKit" type="button">🔊 Read aloud</button><button class="button button-secondary" id="stopLaunchKit" type="button">Stop</button><a class="button button-secondary launch-kit-download" href="${LAUNCH_KIT_PDF}" download>Download PDF</a>${closeButton('launchKitDialog')}</div><p id="launchKitSpeechStatus" class="pilot-muted" role="status">Choose a voice and speed, then select Read aloud.</p><div id="launchKitPages" class="launch-kit-pages" aria-label="Medicare Advantage Agent Launch Kit PDF"><p class="pilot-muted">Preparing the Launch Kit…</p></div>`,true);
  dialog('medicareLaunchKitDialog','Medicare Advantage Launch Kit',`<div id="medicareLaunchKitMount"></div>${closeButton('medicareLaunchKitDialog')}`,true);
  dialog('lettersDialog','Letters/Marketing',`<p>Client mail generation — coming in a future update.</p><p class="pilot-muted">Upgrade tier</p>${closeButton('lettersDialog')}`);
  dialog('soaReminderDialog','Scope of Appointment required',`<p>This is a Medicare Advantage lead. Complete the Scope of Appointment form.</p><button class="button button-primary" id="openSoaForm" type="button">Open SOA form</button>${closeButton('soaReminderDialog')}`);
  dialog('infographicsDialog','Infographics',`<div class="fresh-page-top"><button type="button" class="button fresh-get-up" data-close="infographicsDialog">Get Up</button></div><p>Visual Medicare references for quick field review.</p><div id="infographicRows" class="library-grid"><p class="pilot-muted">Loading infographics…</p></div>${closeButton('infographicsDialog')}`,true);
  dialog('infographicViewerDialog','Infographic',`<figure class="infographic-reader"><img id="infographicViewerImage" alt=""><figcaption id="infographicViewerCaption"></figcaption></figure><div class="infographic-reader-actions"><a id="infographicViewerDownload" class="button button-primary" download>Download infograph</a>${closeButton('infographicViewerDialog')}</div>`,true);
  dialog('resourcesDialog','Library',`<p>Read, listen to, or download the complete Agent Rise training collection.</p><section class="resource-audio-section"><h3>Audio field training</h3><div class="resource-audio-grid"><article class="resource-audio-card"><h4>Sell Final Expense With Medicare Part D</h4><p class="pilot-muted">A field conversation about pairing Final Expense opportunities with Medicare Part D client service.</p><audio controls preload="metadata" src="assets/audio/sell-final-expense-with-medicare-part-d.m4a">Your browser does not support audio playback.</audio><a class="button button-secondary" href="assets/audio/sell-final-expense-with-medicare-part-d.m4a" download>Download audio</a></article><article class="resource-audio-card"><h4>Avoid Medicare Penalties and COBRA Traps</h4><p class="pilot-muted">Practical guidance on common Medicare enrollment penalties and COBRA transition concerns.</p><audio controls preload="metadata" src="assets/audio/avoid-medicare-penalties-and-cobra-traps.m4a">Your browser does not support audio playback.</audio><a class="button button-secondary" href="assets/audio/avoid-medicare-penalties-and-cobra-traps.m4a" download>Download audio</a></article><article class="resource-audio-card"><h4>Surviving Life Insurance Commissions and Chargebacks</h4><p class="pilot-muted">Business guidance for understanding commissions, persistency, and chargeback risk.</p><audio controls preload="metadata" src="assets/audio/surviving-life-insurance-commissions-and-chargebacks.m4a">Your browser does not support audio playback.</audio><a class="button button-secondary" href="assets/audio/surviving-life-insurance-commissions-and-chargebacks.m4a" download>Download audio</a></article></div></section><div class="document-library-controls"><label for="libraryVoice">Voice<select id="libraryVoice"><option value="">Browser default</option></select></label><label for="librarySpeed">Reading speed<select id="librarySpeed"><option value="0.75">0.75×</option><option value="1">1×</option><option value="1.25">1.25×</option><option value="1.5">1.5×</option><option value="2">2×</option></select></label><button class="button button-secondary" id="stopLibrarySpeech" type="button">Stop listening</button></div><p id="librarySpeechStatus" class="pilot-muted" role="status">Choose a document when you are ready.</p><div id="documentLibraryGrid" class="document-library-grid"></div><section class="lead-suggestions"><h3>Where to find leads</h3><ul><li>Local senior centers and community events</li><li>Speaking opportunities at churches, libraries, and civic clubs</li><li>Tradeshows and festivals in your service area</li><li>Referral partnerships with financial advisors, CPAs, and estate attorneys</li><li>Educational workshops on Turning 65 topics</li></ul></section>${closeButton('resourcesDialog')}`,true);
  dialog('pilotFeedbackDialog','Pilot Feedback',`<div id="feedbackOwnerMount"></div><form id="pilotFeedbackForm" class="feedback-form" novalidate><div class="edit-action-pair"><button class="button action-save" type="submit">Save</button><button class="button action-exit" type="button" data-close="pilotFeedbackDialog">Exit</button></div><label for="feedbackDoing">What were you doing?</label><input id="feedbackDoing" type="text" placeholder="e.g. Adding a new prospect"><label for="feedbackHappened">What happened?</label><textarea id="feedbackHappened" rows="4" placeholder="e.g. The save button didn't respond" required></textarea><p id="feedbackValidation" class="feedback-message" role="alert" hidden></p><fieldset class="feedback-feeling"><legend>How did it feel?</legend><div class="feedback-emoji-row" role="radiogroup" aria-label="How did it feel?"><button type="button" data-feedback-feeling="loved" aria-label="Loved it" aria-pressed="false">😍</button><button type="button" data-feedback-feeling="good" aria-label="Good" aria-pressed="false">🙂</button><button type="button" data-feedback-feeling="neutral" aria-label="Neutral" aria-pressed="false">😐</button><button type="button" data-feedback-feeling="off" aria-label="Felt off" aria-pressed="false">😕</button><button type="button" data-feedback-feeling="frustrated" aria-label="Frustrated" aria-pressed="false">😤</button></div></fieldset><label for="feedbackScreenshot">Attach a screenshot (optional)</label><input id="feedbackScreenshot" type="file" accept="image/*"><div id="feedbackScreenshotPreview" class="feedback-upload-preview" hidden><span id="feedbackScreenshotName"></span><img id="feedbackScreenshotImage" alt="Screenshot preview"></div><p id="feedbackUploadNote" class="feedback-message" role="status" hidden></p><p id="feedbackConfirmation" class="feedback-confirmation" role="status" hidden></p><div class="edit-action-pair"><button class="button action-save" id="sendPilotFeedback" type="submit">Save</button><button class="button action-exit" type="button" data-close="pilotFeedbackDialog">Exit</button></div></form>`,true);
  dialog('downloadTrialDialog','Downloads locked',`<p>${TRIAL_DOWNLOAD_MESSAGE}</p><div class="form-actions"><button class="button button-primary" id="upgradeFromDownloads" type="button">Upgrade Now</button><button class="button button-secondary" type="button" data-close="downloadTrialDialog">Not now</button></div>`,true);
  dialog('learningLibraryDialog','Learning Library',`<p>Browse the Agent Rise PDF collection, open a document, listen, download, or save a reference to Agent Notes.</p><label class="learning-library-search" for="learningLibrarySearch">Search the library<input id="learningLibrarySearch" type="search" placeholder="Search title or topic"></label><div id="learningLibraryGrid" class="document-library-grid"></div>${closeButton('learningLibraryDialog')}`,true);
  dialog('jitCarriersDialog','JIT Carriers',`<p>Search the Agent Rise master carrier reference, then save your own contracting details.</p><div class="jit-master-toolbar"><label for="jitState">Enter your state<select id="jitState"><option value="">All states</option>${US_STATES.map(([code,name])=>`<option value="${code}">${name} (${code})</option>`).join('')}</select></label><label for="jitTypeFilter">Product Type<select id="jitTypeFilter"><option value="">All</option>${['MA','PDP','MS','FE','Life','DVH'].map(value=>`<option>${value}</option>`).join('')}</select></label><label for="jitAvailableFilter">JIT Available<select id="jitAvailableFilter"><option value="">All</option><option>Yes</option><option>No</option><option>Varies</option></select></label><label for="jitPathFilter">Contracting Path<select id="jitPathFilter"><option value="">All</option><option>Direct</option><option>FMO</option><option>IMO</option><option>FMO/IMO</option></select></label><label for="jitCarrierSearch">Search<input id="jitCarrierSearch" type="search" placeholder="Carrier name or FMO"></label><button class="button button-secondary" id="resetJitFilters" type="button">Reset</button><button class="button button-primary" id="showJitCarrierForm" type="button">+ Add Carrier</button></div><form id="jitCarrierForm" class="jit-carrier-form" hidden><input id="jitCarrierId" type="hidden"><div class="pilot-grid">${field('jitCarrierName','Carrier name')}${field('jitCarrierType','Product type','text',['MA','PDP','MS','FE','Life','DVH'])}${field('jitCarrierJit','JIT available','text',['Yes','No','Varies'])}${field('jitCarrierPath','Contracting path','text',['Direct','FMO','IMO','FMO/IMO'])}${field('jitCarrierInitial','Initial commission')}${field('jitCarrierRenewal','Renewal commission')}${field('jitCarrierStates','States (comma-separated abbreviations)')}${field('jitCarrierFmo','FMO / IMO')}${field('jitCarrierPortal','Portal link','url')}</div><div class="form-actions"><button class="button button-primary" type="submit">Save carrier</button><button class="button button-secondary" id="cancelJitCarrier" type="button">Cancel</button></div></form><div class="jit-table-wrap"><table class="jit-master-table"><thead><tr><th>Carrier</th><th>Type</th><th>JIT</th><th>Path</th><th>Initial Commission</th><th>Renewal Commission</th><th>States</th><th>FMO / IMO</th><th>Portal</th></tr></thead><tbody id="jitCarrierRows"></tbody></table></div><p id="jitCarrierEmpty" class="empty-library-message" hidden>No carriers match this filter. Try a different state or product type.</p><p class="jit-disclaimer">Commission rates shown are CMS 2026 maximums or common FMO/IMO tiers. Actual rates depend on your contract level. JIT availability changes — verify with carrier before appointment.</p>${closeButton('jitCarriersDialog')}`,true);
  dialog('moreProFeaturesDialog','More Pro Features',`<div class="fresh-page-top"><button type="button" class="button fresh-get-up" data-close="moreProFeaturesDialog">Get Up</button></div><div class="more-pro-list">${[['Lead Manager','Review new leads, follow-ups, campaigns, and referrals.'],['Call Recording','Automatically record calls for compliance and store them for retention.'],['SOA with Carrier Uploads','Sign and store Scope of Appointment forms digitally, using your own carrier forms.'],['GPT Voice','Ask questions, get answers. Voice in, voice out.'],['Wins Wall','Share wins with the Agent Rise Pro community.'],['Drop a Win','Submit your win for a chance to be featured in the Medicare Minute.'],['Agency Tools','Team dashboards, shared resources, and compliance tracking for downline leaders.'],['Offline Mode','Use the app without signal. Syncs when you reconnect.'],['Google Play App','Coming soon — Agent Rise Pro on Android.']].map(([title,description])=>`<article><div><h3>${title}</h3><p>${description}</p></div><a class="button button-secondary" href="#more-pro-feature" data-pro-feature="${title}">${title==='Lead Manager'?'Open':'Learn more'}</a></article>`).join('')}</div>${closeButton('moreProFeaturesDialog')}`,true);
  dialog('libraryReaderDialog','Document reader',`<h3 id="libraryReaderTitle"></h3><div id="libraryDocumentPages" class="document-library-pages"><p class="pilot-muted">Preparing document…</p></div>${closeButton('libraryReaderDialog')}`,true);
  dialog('contractsDialog','Contracts',`<p>Current clients who successfully purchased a policy.</p><div id="contractsRows" class="pilot-scroll"></div>${closeButton('contractsDialog')}`,true);
  dialog('leadDeskDialog','Lead Desk',`<p>A consent-first view of the same contacts in Client Journey. Nothing is stored in a separate lead list.</p><div class="lead-desk-head"><div><strong>Today’s lead goal</strong><label for="leadGoal">Daily goal</label><input id="leadGoal" type="number" min="0" step="1"><p id="leadGoalProgress" class="pilot-muted"></p></div><div><strong>Waiting for review</strong><p id="leadPendingCount"></p></div><div><strong>Next best action</strong><p id="leadNextAction"></p></div></div><div class="lead-desk-tabs"><button class="button button-secondary" type="button" data-lead-tab="capture">Quick capture</button><button class="button button-secondary" type="button" data-lead-tab="review">Review pool</button><button class="button button-secondary" type="button" data-lead-tab="scoreboard">Scoreboard</button><button class="button button-secondary" type="button" data-lead-tab="campaigns">Campaigns & referrals</button></div><section id="leadCaptureSection" class="lead-desk-section"><form id="leadCaptureForm"><fieldset><legend>Quick lead capture</legend><p class="pilot-muted">Contact details are stored only when permission to contact is recorded.</p><div class="pilot-grid">${field('leadFirst','First name')}${field('leadLast','Last name')}${field('leadState','State')}${field('leadInterest','General protection interest')}${field('leadMethod','Preferred contact method','text',['Phone','Email','Text','Mail'])}${field('leadSource','Lead source','text',['Festival','Facebook','QR Code','Personal Network','Imported Contact','Referral','Other'])}${field('leadCampaign','Campaign')}${field('leadPhone','Phone','tel')}${field('leadEmail','Email','email')}</div><label><input id="leadPermission" type="checkbox"> Permission to contact given today</label><button class="button button-primary" type="submit">Add to Contact Review Pool</button></fieldset></form></section><section id="leadReviewSection" class="lead-desk-section" hidden><h3>Contact Review Pool</h3><div id="leadReviewRows"></div></section><section id="leadScoreboardSection" class="lead-desk-section" hidden><h3>Lead-source scoreboard</h3><div id="leadScoreboard" class="pilot-scroll"></div></section><section id="leadCampaignsSection" class="lead-desk-section" hidden><fieldset><legend>Campaign builder</legend><form id="campaignForm"><div class="pilot-grid">${field('campaignName','Campaign name')}${field('campaignChannel','Channel','text',['Festival','Facebook','QR Code','Personal Network','Imported Contact','Referral','Other'])}</div><button class="button button-secondary" type="submit">Add campaign</button></form><div id="campaignRows"></div></fieldset><fieldset><legend>Referral request tracker</legend><form id="referralForm"><div class="pilot-grid">${field('referralFrom','Referred by')}${field('referralName','Referral name')}${field('referralStatus','Status','text',['Requested','Received','Contacted','Converted'])}</div><button class="button button-secondary" type="submit">Add referral</button></form><div id="referralRows"></div></fieldset></section>${closeButton('leadDeskDialog')}`,true);
  mountDailyDiscipline();
  const seat=document.getElementById('tableSeat');if(seat)seat.insertAdjacentHTML('beforeend','<section class="fresh-notebook"><strong>My Fresh Pour notebook</strong><p class="pilot-muted">Notes save with your Agent Rise account.</p><textarea id="freshPourNote" placeholder="Write what you want to remember or use in the field."></textarea><button class="button button-secondary" id="saveFreshPourNote" type="button">Save note</button><button class="button button-secondary" id="downloadFreshPourNote" type="button">Download note</button><span id="freshPourNoteStatus" class="pilot-muted"></span></section>');
}

function injectSoaUI(){
  document.body.insertAdjacentHTML('beforeend',`
    <dialog id="soaTriggerDialog" class="pilot-dialog" aria-labelledby="soaTriggerTitle">
      <h2 id="soaTriggerTitle">Scope of Appointment required</h2>
      <p>This is a Medicare Advantage prospect. Choose the SOA form to use before discussing plan-specific benefits.</p>
      <div class="soa-choice-grid"><button class="button button-primary" id="sendSoaClient" type="button">Use Agent Rise Pro Standard SOA</button><div class="soa-carrier-choice"><label>Use a Carrier-Specific Form<select id="soaCarrierFormSelect"><option value="">Select an uploaded form</option></select></label><button class="button button-secondary" id="useCarrierSoa" type="button">Use selected form</button></div><button class="button button-secondary" id="showCarrierSoaUpload" type="button">Upload New Carrier Form</button><div id="soaCarrierUploadPanel" hidden><label>Carrier/form name<input id="soaCarrierFormName" placeholder="UnitedHealthcare 2026 SOA"></label><label>PDF file<input id="soaCarrierFormFile" type="file" accept="application/pdf,.pdf"></label><button class="button button-primary" id="uploadCarrierSoa" type="button">Upload carrier form</button><p id="soaCarrierUploadStatus" class="pilot-muted"></p></div></div>
      <div class="pilot-dialog-actions"><button class="button button-secondary" id="markSoaNA" type="button">Skip — Mark as Not Applicable</button>${closeButton('soaTriggerDialog')}</div>
    </dialog>
    <dialog id="soaDialog" class="pilot-dialog pilot-wide soa-dialog" aria-labelledby="soaTitle">
      <div class="soa-form-head"><div><h2 id="soaTitle">Scope of Appointment</h2><p>The SOA must be completed prior to the personal marketing appointment. Same-day collection is allowed.</p></div><div><button class="button button-primary" type="submit" form="soaForm">Save</button>${closeButton('soaDialog')}</div></div>
      <form id="soaForm">
        <input id="soaProspectId" type="hidden"><input id="soaCarrierFormId" type="hidden">
        <section id="soaCarrierPreview" class="soa-carrier-preview" hidden><h3 id="soaCarrierPreviewTitle">Carrier-specific SOA</h3><iframe id="soaCarrierPreviewFrame" title="Carrier-specific Scope of Appointment form"></iframe><p class="pilot-muted">The beneficiary signature and audit trail will be placed on the final page of this carrier form.</p></section>
        <fieldset><legend>Beneficiary</legend><div class="pilot-grid"><label>Full name *<input id="soaBeneficiaryName" required></label><label>Address<input id="soaAddress"></label><label>Phone<input id="soaPhone" type="tel"></label><label>Email<input id="soaEmail" type="email"></label></div></fieldset>
        <fieldset><legend>Products the beneficiary agrees to discuss</legend><div class="soa-product-grid">${SOA_PRODUCTS.map((product,index)=>`<label><input type="checkbox" name="soaProduct" value="${html(product)}" ${index===0?'checked':''}> ${html(product)}</label>`).join('')}</div></fieldset>
        <fieldset><legend>Agent</legend><div class="pilot-grid"><label>Agent full name<input id="soaAgentName" readonly></label><label>NPN<input id="soaAgentNpn" readonly></label><label>Phone<input id="soaAgentPhone" readonly></label><label>State of licensure<input id="soaAgentState" readonly></label><label>Carrier represented<select id="soaCarrier"></select></label><label>Method of SOA<select id="soaFormMethod">${SOA_METHODS.filter(item=>item!=='Not Applicable').map(item=>`<option>${html(item)}</option>`).join('')}</select></label></div></fieldset>
        <fieldset><legend>Signature</legend><div class="pilot-grid"><label>Type beneficiary signature<input id="soaSignatureTyped" placeholder="Type full legal name"></label><label>Upload signature image<input id="soaSignatureUpload" type="file" accept="image/*"></label></div><canvas id="soaSignatureCanvas" width="720" height="180" aria-label="Draw beneficiary signature"></canvas><button class="button button-secondary" id="clearSoaSignature" type="button">Clear drawing</button><p>Signature date: <strong id="soaSignatureDate"></strong></p><p>Agent signature: <strong id="soaAgentSignature"></strong></p></fieldset>
        <div class="soa-delivery"><button class="button button-secondary" id="createSoaLink" type="button">Create secure signing link</button><p id="soaDeliveryStatus" class="pilot-muted"></p><div id="soaShareActions" hidden><a class="button button-secondary" id="soaEmailLink">Email link</a><a class="button button-secondary" id="soaSmsLink">Text link</a><button class="button button-secondary" id="copySoaLink" type="button">Copy link</button></div></div>
        <div class="pilot-dialog-actions"><button class="button button-primary" type="submit">Save signed SOA</button>${closeButton('soaDialog')}</div>
      </form>
    </dialog>`);
  setupSoaSignatureCanvas();
}
function setupSoaSignatureCanvas(){const canvas=$('soaSignatureCanvas');if(!canvas)return;const ctx=canvas.getContext('2d');ctx.lineWidth=2;ctx.lineCap='round';ctx.strokeStyle='#172033';let drawing=false;const point=event=>{const rect=canvas.getBoundingClientRect(),source=event.touches?.[0]||event;return {x:(source.clientX-rect.left)*(canvas.width/rect.width),y:(source.clientY-rect.top)*(canvas.height/rect.height)};};const start=event=>{drawing=true;const p=point(event);ctx.beginPath();ctx.moveTo(p.x,p.y);event.preventDefault();};const move=event=>{if(!drawing)return;const p=point(event);ctx.lineTo(p.x,p.y);ctx.stroke();event.preventDefault();};const stop=()=>{drawing=false;};canvas.addEventListener('pointerdown',start);canvas.addEventListener('pointermove',move);window.addEventListener('pointerup',stop);canvas.addEventListener('touchstart',start,{passive:false});canvas.addEventListener('touchmove',move,{passive:false});canvas.dataset.blank=canvas.toDataURL();}
function clearSoaSignature(){const canvas=$('soaSignatureCanvas');canvas.getContext('2d').clearRect(0,0,canvas.width,canvas.height);}
function soaSignatureData(){const canvas=$('soaSignatureCanvas'),typed=$('soaSignatureTyped').value.trim(),file=$('soaSignatureUpload').files?.[0];if(file)return new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(String(reader.result));reader.onerror=reject;reader.readAsDataURL(file);});const drawing=canvas.toDataURL();return Promise.resolve(drawing!==canvas.dataset.blank?drawing:typed?`typed:${typed}`:'');}
async function loadSoaRecords(){if(!pilot.user||!pilot.db){pilot.soaRecords=[];pilot.soaCarrierForms=[];return;}const [records,forms]=await Promise.all([pilot.db.from('soa_records').select('*').order('created_at',{ascending:false}),pilot.db.from('soa_carrier_forms').select('*').order('carrier_name')]);if(records.error){reportError('SOA records could not be loaded',records.error);pilot.soaRecords=[];}else pilot.soaRecords=records.data||[];if(forms.error){reportError('Carrier SOA forms could not be loaded',forms.error);pilot.soaCarrierForms=[];}else pilot.soaCarrierForms=forms.data||[];renderSoaCarrierForms();}
function renderSoaCarrierForms(){const select=$('soaCarrierFormSelect');if(!select)return;select.innerHTML='<option value="">Select an uploaded form</option>'+pilot.soaCarrierForms.map(form=>`<option value="${html(form.id)}">${html(form.carrier_name)}</option>`).join('');}
function carrierSlug(value){return String(value||'carrier-form').toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,80)||'carrier-form';}
async function uploadCarrierSoa(){const name=$('soaCarrierFormName').value.trim(),file=$('soaCarrierFormFile').files?.[0],status=$('soaCarrierUploadStatus');try{if(!pilot.user||!pilot.db)throw Error('Sign in to upload a carrier SOA.');if(!name)throw Error('Name the carrier form.');if(!file||file.type!=='application/pdf')throw Error('Choose a PDF file.');status.textContent='Uploading…';const path=`${pilot.user.id}/${carrierSlug(name)}.pdf`,upload=await pilot.db.storage.from('soa-forms').upload(path,file,{contentType:'application/pdf',upsert:true});if(upload.error)throw upload.error;const existing=pilot.soaCarrierForms.find(item=>item.file_url===path),query=existing?pilot.db.from('soa_carrier_forms').update({carrier_name:name,uploaded_at:new Date().toISOString()}).eq('id',existing.id):pilot.db.from('soa_carrier_forms').insert({agent_id:pilot.user.id,carrier_name:name,file_url:path});const result=await query.select().single();if(result.error)throw result.error;await loadSoaRecords();$('soaCarrierFormSelect').value=result.data.id;status.textContent='Carrier form uploaded and ready to reuse.';}catch(error){status.textContent=error.message;reportError('Carrier SOA upload failed',error);}}
async function previewCarrierSoa(formId){const section=$('soaCarrierPreview'),frame=$('soaCarrierPreviewFrame');if(!formId){section.hidden=true;frame.removeAttribute('src');return;}const form=pilot.soaCarrierForms.find(item=>item.id===formId);if(!form)return;const result=await pilot.db.storage.from('soa-forms').createSignedUrl(form.file_url,900);if(result.error){reportError('Carrier SOA preview failed',result.error);return;}section.hidden=false;$('soaCarrierPreviewTitle').textContent=form.carrier_name;frame.src=result.data.signedUrl;}
function fillSoaForm(prospect,method='Electronic Record',carrierFormId=''){$('soaForm').reset();$('soaProspectId').value=prospect.id;$('soaCarrierFormId').value=carrierFormId;$('soaBeneficiaryName').value=fullName(prospect);$('soaAddress').value=prospect.address||'';$('soaPhone').value=prospect.phone||'';$('soaEmail').value=prospect.email||'';const info=pilot.workspaceData.agentInfo||{};$('soaAgentName').value=state.preferredAgentName||pilot.user?.user_metadata?.preferred_name||pilot.user?.email?.split('@')[0]||'';$('soaAgentNpn').value=info.npn||'';$('soaAgentPhone').value=info.phone||'';$('soaAgentState').value=info.homeState||info.states||'';$('soaAgentSignature').textContent=info.signature||$('soaAgentName').value;$('soaSignatureDate').textContent=new Date().toLocaleDateString();$('soaFormMethod').value=SOA_METHODS.includes(method)&&method!=='Not Applicable'?method:'Electronic Record';$('soaCarrier').innerHTML='<option value="">Select carrier</option>'+pilot.carriers.map(carrier=>`<option>${html(carrier.carrierName)}</option>`).join('');$('soaCarrier').value=prospect.carrierProvider||'';clearSoaSignature();$('soaDeliveryStatus').textContent='';$('soaShareActions').hidden=true;previewCarrierSoa(carrierFormId);}
function openSoaForm(prospect,method='Electronic Record',carrierFormId=''){if(!prospect)return;fillSoaForm(prospect,method,carrierFormId);$('soaTriggerDialog').close();$('soaDialog').showModal();}
function openSoaTrigger(prospect){if(!prospect)return;$('soaTriggerDialog').dataset.prospectId=prospect.id;$('soaTriggerDialog').showModal();}
async function markSoaNotApplicable(){const prospect=state.prospects.find(item=>item.id===$('soaTriggerDialog').dataset.prospectId);if(!prospect)return;prospect.soaCompleted='Not Required';prospect.soaMethod='Not Applicable';prospect.soaDate=todayIsoDate();await persistWorkspace();$('soaTriggerDialog').close();redraw();}
async function soaSession(){if(!pilot.user||!pilot.db)throw Error('Sign in to create or save an SOA.');const {data,error}=await pilot.db.auth.getSession();if(error||!data.session)throw(error||Error('Sign in again.'));return data.session;}
function soaPayload(){const prospect=state.prospects.find(item=>item.id===$('soaProspectId').value),products=[...document.querySelectorAll('[name="soaProduct"]:checked')].map(input=>input.value);if(!prospect)throw Error('Select a saved prospect.');if(!products.length)throw Error('Select at least one product to discuss.');return {prospect_id:prospect.id,beneficiary_name:$('soaBeneficiaryName').value.trim(),address:$('soaAddress').value.trim(),phone:$('soaPhone').value.trim(),email:$('soaEmail').value.trim(),products_discussed:products,method:$('soaFormMethod').value,carrier:$('soaCarrier').value,carrier_form_id:$('soaCarrierFormId').value||null,agent:{name:$('soaAgentName').value,npn:$('soaAgentNpn').value,phone:$('soaAgentPhone').value,state:$('soaAgentState').value,signature:$('soaAgentSignature').textContent}};}
async function callSoaFunction(body){const session=await soaSession(),response=await fetch(`${config.supabaseUrl}/functions/v1/soa-public`,{method:'POST',headers:{'Content-Type':'application/json',Authorization:`Bearer ${session.access_token}`,apikey:config.supabaseAnonKey},body:JSON.stringify(body)}),result=await response.json().catch(()=>({}));if(!response.ok)throw Error(result.error||'The SOA service is unavailable.');return result;}
async function createSoaSigningLink(){try{const payload=soaPayload();if(!payload.email&&!payload.phone)throw Error('Add an email or phone number before sending digitally.');const result=await callSoaFunction({action:'create-link',...payload}),link=result.signing_url;$('soaDeliveryStatus').textContent='Secure signing link ready. It expires in 7 days.';$('soaShareActions').hidden=false;$('soaEmailLink').href=`mailto:${encodeURIComponent(payload.email)}?subject=${encodeURIComponent('Scope of Appointment')}&body=${encodeURIComponent(`Please review and sign your Scope of Appointment: ${link}`)}`;$('soaSmsLink').href=`sms:${encodeURIComponent(payload.phone)}?&body=${encodeURIComponent(`Please review and sign your Scope of Appointment: ${link}`)}`;$('copySoaLink').dataset.link=link;notify('SOA signing link created. Choose Email, Text, or Copy link.');}catch(error){reportError('SOA signing link failed',error);$('soaDeliveryStatus').textContent=error.message;}}
async function saveSignedSoa(event){event.preventDefault();try{const payload=soaPayload(),signature=await soaSignatureData();if(!signature)throw Error('Ask the beneficiary to type, draw, or upload a signature.');const result=await callSoaFunction({action:'submit-in-person',...payload,signature});const prospect=state.prospects.find(item=>item.id===payload.prospect_id);Object.assign(prospect,{soaCompleted:'Yes',soaDate:todayIsoDate(),soaMethod:payload.method});await loadSoaRecords();await persistWorkspace();$('soaDialog').close();redraw();notify(`SOA signed by ${payload.beneficiary_name} at ${new Date(result.signed_at).toLocaleString()}.`);}catch(error){reportError('SOA save failed',error);$('soaDeliveryStatus').textContent=error.message;}}
async function openSoaRecord(prospect){const record=soaRecordFor(prospect.id);if(!record)return openSoaTrigger(prospect);const {data,error}=await pilot.db.storage.from('soa').createSignedUrl(record.pdf_url,300);if(error)return reportError('SOA document could not be opened',error);window.open(data.signedUrl,'_blank','noopener');}
function maybeRequireSoa(prospect,reason='product'){if(!prospect||!isMedicareAdvantageProduct(prospect.product)||soaRecordFor(prospect.id)||(prospect.soaCompleted==='Yes'&&prospect.soaDate)||prospect.soaMethod==='Not Applicable')return false;if(reason==='appointment'&&!prospect.appointmentDate)return false;openSoaTrigger(prospect);return true;}
function installSoaHandlers(){guardClick($('sendSoaClient')).onclick=()=>{const prospect=state.prospects.find(item=>item.id===$('soaTriggerDialog').dataset.prospectId);openSoaForm(prospect,'Electronic Record');};guardClick($('showCarrierSoaUpload')).onclick=()=>{$('soaCarrierUploadPanel').hidden=!$('soaCarrierUploadPanel').hidden;};guardClick($('uploadCarrierSoa')).onclick=uploadCarrierSoa;guardClick($('useCarrierSoa')).onclick=()=>{const formId=$('soaCarrierFormSelect').value,prospect=state.prospects.find(item=>item.id===$('soaTriggerDialog').dataset.prospectId);if(!formId)return notify('Select or upload a carrier-specific SOA form.',true);openSoaForm(prospect,'Electronic Record',formId);};guardClick($('markSoaNA')).onclick=markSoaNotApplicable;guardClick($('clearSoaSignature')).onclick=clearSoaSignature;guardClick($('createSoaLink')).onclick=createSoaSigningLink;guardClick($('copySoaLink')).onclick=async()=>{const link=$('copySoaLink').dataset.link;if(link){await navigator.clipboard.writeText(link);$('soaDeliveryStatus').textContent='Signing link copied.';}};$('soaForm').onsubmit=saveSignedSoa;document.addEventListener('click',event=>{const comparison=event.target.closest('[data-action="medicare-comparison"]');if(comparison){event.preventDefault();event.stopPropagation();openMedicareComparison(state.prospects.find(item=>item.id===comparison.dataset.id));return;}const badge=event.target.closest('[data-action="soa"]');if(badge){event.preventDefault();event.stopPropagation();const prospect=state.prospects.find(item=>item.id===badge.dataset.id);if(prospect)openSoaRecord(prospect);}},true);elements.form.addEventListener('submit',()=>{const editingId=state.editingId;setTimeout(()=>{const prospect=state.prospects.find(item=>item.id===editingId)||(editingId?null:state.prospects[0]);if(prospect&&isMedicareAdvantageProduct(prospect.product)&&(!prospect.soaCompleted||prospect.soaCompleted==='No'))openSoaTrigger(prospect);},0);},true);}
function tpmoDisclaimer(){
  if(!$('tpmoStatus'))return '';
  const applicable=$('tpmoStatus').value!=='Not Applicable';
  const complete=!applicable||['tpmoOrganizations','tpmoPlans'].every(id=>/^\d+$/.test($(id).value)&&Number($(id).value)>0);
  [elements.copyScriptButton,elements.downloadScriptButton].forEach(button=>{button.disabled=!complete;button.title=complete?'':'Enter organization and plan counts before copying or downloading.';});
  if(!applicable)return '';
  const count=id=>/^\d+$/.test($(id).value)&&Number($(id).value)>0?$(id).value:'[enter count]';
  const base=`Currently we represent ${count('tpmoOrganizations')} organizations which offer ${count('tpmoPlans')} products in your area. `;
  return '\n\nTPMO DISCLAIMER — read before discussing benefits:\n'+($('tpmoStatus').value==='All Plans Represented'?base+'You can always contact Medicare.gov or 1-800-MEDICARE for help with plan choices.':'We do not offer every plan available in your area. '+base+'Please contact Medicare.gov or 1-800-MEDICARE to get information on all of your options.');
}
function download(name,content,type){if(name!=='agent-rise-error-report.txt'&&!requestDownloadAccess())return false;const url=URL.createObjectURL(new Blob([content],{type}));const a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);return true;}
function normalizeWorkspaceData(value={}){
  const safeArray=v=>Array.isArray(v)?v.filter(x=>x&&typeof x==='object').map(x=>({...x,id:/^[0-9a-f-]{36}$/i.test(x.id||'')?x.id:uid()})):[];
  const notes=value.freshPourNotes&&typeof value.freshPourNotes==='object'&&!Array.isArray(value.freshPourNotes)?Object.fromEntries(Object.entries(value.freshPourNotes).map(([k,v])=>[String(k),String(v||'')])):{};
  const dailyGoal=value.dailyGoal===undefined?5:Math.max(0,Number.parseInt(value.dailyGoal,10)||0);
  const rawGoals=value.goalTargets&&typeof value.goalTargets==='object'?value.goalTargets:{};
  const goalTargets={leads:Math.max(1,Number.parseInt(rawGoals.leads,10)||5),calls:Math.max(1,Number.parseInt(rawGoals.calls,10)||10),closes:Math.max(1,Number.parseInt(rawGoals.closes,10)||1),incentiveName:String(rawGoals.incentiveName||''),incentiveCloses:Math.max(1,Number.parseInt(rawGoals.incentiveCloses,10)||10)};
  const rawAgentInfo=value.agentInfo&&typeof value.agentInfo==='object'?value.agentInfo:{};
  const agentInfo={npn:String(rawAgentInfo.npn||''),states:String(rawAgentInfo.states||''),about:String(rawAgentInfo.about||rawAgentInfo.specialization||''),showDemoName:rawAgentInfo.showDemoName!==false,allowFeedbackEmails:rawAgentInfo.allowFeedbackEmails!==false,showTips:rawAgentInfo.showTips!==false};
  const scriptProfiles=value.scriptProfiles&&typeof value.scriptProfiles==='object'&&!Array.isArray(value.scriptProfiles)?value.scriptProfiles:{};
  const rawLibraryPreferences=value.libraryPreferences&&typeof value.libraryPreferences==='object'?value.libraryPreferences:{};
  const libraryPreferences={voice:String(rawLibraryPreferences.voice||''),speed:[.75,1,1.25,1.5,2].includes(Number(rawLibraryPreferences.speed))?Number(rawLibraryPreferences.speed):1};
  const signaturePhrases=Array.isArray(value.signaturePhrases)?value.signaturePhrases.map(item=>String(item||'').trim()).filter(Boolean).slice(0,100):["I smell opportunity.","Stay in the game.","Don't leave money on the table."];
  const agentNotes=Array.isArray(value.agentNotes)?value.agentNotes.filter(item=>item&&String(item.text||'').trim()).map(item=>{const createdAt=String(item.createdAt||item.updatedAt||iso());return {id:/^[0-9a-f-]{36}$/i.test(item.id||'')?item.id:uid(),text:String(item.text).trim(),appTitle:String(item.appTitle||'Agent Rise Pro'),createdAt,updatedAt:String(item.updatedAt||createdAt)};}):[];
  const dailyTasks=safeArray(value.dailyTasks).map(item=>({...item,text:String(item.text||'').trim(),date:String(item.date||todayIsoDate()),completed:item.completed===true})).filter(item=>item.text);
  const tomorrowPlans=safeArray(value.tomorrowPlans).map(item=>({...item,date:String(item.date||''),text:String(item.text||'').trim()})).filter(item=>item.date&&item.text);
  const fmoImoEntries=safeArray(value.fmoImoEntries).map(item=>({...item,name:String(item.name||'').trim(),type:['FMO','IMO','Both'].includes(item.type)?item.type:'FMO',carriers:Array.isArray(item.carriers)?item.carriers.map(String):[]})).filter(item=>item.name);
  if(!fmoImoEntries.length)FMO_IMO_STARTERS.forEach(name=>fmoImoEntries.push({id:uid(),name,type:'FMO',starter:true,uplineName:'',uplinePhone:'',uplineEmail:'',writingNumber:'',contractStatus:'Not started',commissionLevel:'',carriers:[],releaseTerms:'',vestingTerms:'',portalLink:'',notes:''}));
  const offTimeEntries=safeArray(value.offTimeEntries).map(item=>({...item,text:String(item.text||'').trim(),category:['Workout','Family','Event','Personal','Anniversary','Trip','Custom'].includes(item.category)?item.category:'Custom',date:String(item.date||'')})).filter(item=>item.text);
  const calendarUrls=(Array.isArray(value.calendarUrls)?value.calendarUrls:[]).map((item,index)=>normalizeCalendarConnection(item,index)).filter(Boolean).slice(0,7);
  const calendarEvents=(Array.isArray(value.calendarEvents)?value.calendarEvents:[]).filter(item=>item&&typeof item==='object').map(item=>{const title=String(item.title||'Untitled event').trim();return {id:String(item.id||uid()),calendarId:String(item.calendarId||''),calendarIndex:Math.max(0,Math.min(6,Number(item.calendarIndex)||0)),title,start:String(item.start||''),end:String(item.end||''),dateKey:String(item.dateKey||''),location:String(item.location||''),description:String(item.description||''),allDay:item.allDay===true,category:['Work','Personal','Family','Other'].includes(item.category)?item.category:calendarEventCategory(title),categoryManual:item.categoryManual===true,firstSeenAt:String(item.firstSeenAt||item.createdAt||iso())};}).filter(item=>item.start&&Number.isFinite(Date.parse(item.start)));
  const hiddenCalendarEvents=[...new Set((Array.isArray(value.hiddenCalendarEvents)?value.hiddenCalendarEvents:[]).map(String).filter(Boolean))];
  const notificationBatchId=String(value.notificationBatchId||'');
  const notificationBatchStartedAt=String(value.notificationBatchStartedAt||'');
  const notificationReminderDismissedBatch=String(value.notificationReminderDismissedBatch||'');
  const notificationStatus=['new','urgent','read'].includes(value.notificationStatus)?value.notificationStatus:'read';
  const notificationMessageWaiting=value.notificationMessageWaiting===true;
  const notificationUrgent=value.notificationUrgent===true;
  const latestRssPublishedAt=String(value.latestRssPublishedAt||'');
  const latestRssHeadline=String(value.latestRssHeadline||'').slice(0,500);
  const agentNotesOpen=value.agentNotesOpen===true;
  const musicPanelOpen=value.musicPanelOpen===true;
  const freshPourMenuOpen=value.freshPourMenuOpen===true;
  const appearanceTheme=value.appearanceTheme===undefined?'sky-view-day':normalizeAppearanceTheme(value.appearanceTheme);
  const savedFreshPourTrack=String(value.freshPourTrack||'');
  const defaultFreshPourTracks=['instrumental-1','instrumental-2','instrumental-3','instrumental-4'];
  const freshPourTrack=/^https:\/\//i.test(savedFreshPourTrack)?savedFreshPourTrack:defaultFreshPourTracks.includes(savedFreshPourTrack)?savedFreshPourTrack:'instrumental-1';
  const freshPourMuted=value.freshPourMuted===true;
  const showQuickQuestions=value.showQuickQuestions!==false;
  const userRssFeeds=[...new Set((Array.isArray(value.userRssFeeds)?value.userRssFeeds:[]).map(item=>String(item||'').trim()).filter(item=>/^https:\/\//i.test(item)).slice(0,20))];
  const aiSilenceSeconds=[3,5,8,10].includes(Number(value.aiSilenceSeconds))?Number(value.aiSilenceSeconds):5;
  const jazzVoiceVolume=Number.isInteger(value.jazzVoiceVolume)&&value.jazzVoiceVolume>=0&&value.jazzVoiceVolume<=100?value.jazzVoiceVolume:DEFAULT_JAZZ_VOICE_VOLUME;
  const aiResponseStyle=value.aiResponseStyle==='brief'?'brief':'contextual';
  const planTier=['pilot','pro','pro-plus','agency'].includes(String(value.planTier||'').toLowerCase())?String(value.planTier).toLowerCase():'pilot';
  const notificationsLastChecked=String(value.notificationsLastChecked||'');
  const jitState=/^[A-Z]{2}$/.test(String(value.jitState||'').toUpperCase())?String(value.jitState).toUpperCase():'';
  const jitPersonal=value.jitPersonal&&typeof value.jitPersonal==='object'&&!Array.isArray(value.jitPersonal)?value.jitPersonal:{};
  const currentPersonalCarriers=safeArray(value.jitPersonalCarriers),legacyCarriers=safeArray(value.jitCarriers).map(item=>({id:item.id,name:item.carrierName||item.name||'',type:String(item.parts||'').includes('D')?'PDP':'MA',jit:item.jit||'Varies',path:item.contractingPath||item.path||'FMO/IMO',initialCommission:item.initialCommission||'',renewalCommission:item.renewalCommission||'',states:Array.isArray(item.states)?item.states:String(item.states||'').split(',').map(state=>state.trim()).filter(Boolean),fmo:item.fmo||'',portal:item.portalLink||item.portal||''}));
  return {appearanceTheme,dailyGoal,goalTargets,campaigns:safeArray(value.campaigns),referrals:safeArray(value.referrals),jitState,jitPersonal,jitPersonalCarriers:currentPersonalCarriers.length?currentPersonalCarriers:legacyCarriers,freshPourNotes:notes,agentNotes,dailyTasks,tomorrowPlans,fmoImoEntries,offTimeEntries,agentNotesOpen,musicPanelOpen,freshPourMenuOpen,freshPourTrack,freshPourMuted,showQuickQuestions,userRssFeeds,aiSilenceSeconds,jazzVoiceVolume,aiResponseStyle,calendarUrls,calendarEvents,hiddenCalendarEvents,notificationBatchId,notificationBatchStartedAt,notificationReminderDismissedBatch,notificationStatus,notificationMessageWaiting,notificationUrgent,latestRssPublishedAt,latestRssHeadline,planTier,notificationsLastChecked,tripIncentives:safeArray(value.tripIncentives),agentInfo,scriptProfiles,libraryPreferences,signaturePhrases};
}
function isExcludedDemoContact(prospect){return pilot.demo&&fullName(prospect).replace(/\s+/g,' ').trim().toLowerCase()==='elise malveaux';}
function renderContactRibbon(){const host=$('contactRibbon');if(!host)return;const items=state.prospects.filter(p=>!isExcludedDemoContact(p)&&(p.status==='Client'||p.clientStatus==='Active Client'||p.policyStatus==='Active')).sort((a,b)=>fullName(a).localeCompare(fullName(b))).slice(0,20);host.innerHTML=items.length?items.map(p=>`<button type="button" data-ribbon-id="${html(p.id)}"><span>${html(((p.firstName||'A')[0]+(p.lastName||'R')[0]).toUpperCase())}</span><small>${html(fullName(p))}</small></button>`).join(''):'<p>No current clients yet.</p>';}
function arrangeClientJourney(){const workspace=$('prospectsWorkspace'),header=workspace?.querySelector(':scope > .header'),ribbon=$('contactRibbon');if(!workspace||!header||!ribbon)return;if(!pilot.demo)workspace.insertBefore(header,ribbon);}
function isAdminAccount(){const role=String(pilot.user?.app_metadata?.role||pilot.user?.app_metadata?.account_role||'').toLowerCase();return pilot.serverEntitlements.isAdmin===true||role==='admin'||role==='owner';}
function hasPremiumAccess(){return pilot.serverEntitlements.proAccess===true;}
async function loadServerEntitlements(){
  pilot.serverEntitlements={tier:'trial',status:'inactive',proAccess:false,isAdmin:false};
  if(!pilot.user||pilot.demo||!pilot.db)return pilot.serverEntitlements;
  const userId=pilot.user.id;
  const [{data,error},trial]=await Promise.all([
    pilot.db.rpc('get_account_entitlements'),
    pilot.db.from('account_entitlements').select('tier,status,current_period_end').eq('user_id',userId).maybeSingle()
  ]);
  if(pilot.demo||pilot.user?.id!==userId)return pilot.serverEntitlements;
  if(error)console.warn('Server entitlements could not be loaded.',error);
  if(trial.error)console.warn('The account expiration could not be loaded.',trial.error);
  const tier=String(data?.tier||trial.data?.tier||'trial');
  pilot.serverEntitlements={
    tier,status:String(data?.status||trial.data?.status||'inactive'),
    proAccess:data?.proAccess===true,isAdmin:data?.tier==='owner',
    trialPeriodEnd:!trial.error&&(trial.data?.status==='trialing'||
      (trial.data?.tier==='trial'&&trial.data.status==='active'))?trial.data.current_period_end:null
  };
  return pilot.serverEntitlements;
}
function trialDaysRemaining(now=Date.now()){
  const remaining=Date.parse(pilot.serverEntitlements.trialPeriodEnd)-now;
  return remaining>0?Math.ceil(remaining/86400000):0;
}
function trialPlanStatus(){
  const days=trialDaysRemaining();
  if(days)return `Trial active · ${days} ${days===1?'day':'days'} left`;
  if(hasPremiumAccess())return 'Pro active';
  return pilot.user?'Limited Access':'No active plan';
}
const DOWNLOAD_CONTROL_SELECTOR='a[download],#downloadScriptButton,#exportGroupButton,#exportSelectedButton,#exportSavedImportCsv,.training-ics,[data-archive-text-download],#backupJson,#backupCsv,#downloadFreshPourNote';
const TRIAL_DOWNLOAD_MESSAGE='Downloads are locked during the free trial. Upgrade to unlock your library.';
function hasActivePaidSubscription(user=pilot.user){
  const metadata=user?.app_metadata||{},status=String(metadata.subscription_status||metadata.subscriptionStatus||metadata.plan_status||metadata.billing_status||'').trim().toLowerCase();
  return metadata.subscription_active===true||metadata.subscriptionActive===true||['active','paid','current'].includes(status);
}
function hasDownloadAccess(){return Boolean(pilot.user)&&!pilot.demo&&hasActivePaidSubscription();}
function updateFreshPourDownloadAccess(){const allowed=hasDownloadAccess(),title=pilot.demo||!pilot.user?'Sign in to download.':TRIAL_DOWNLOAD_MESSAGE;document.querySelectorAll(DOWNLOAD_CONTROL_SELECTOR).forEach(control=>{control.classList.toggle('fresh-download-locked',!allowed);control.setAttribute('aria-disabled',String(!allowed));if(!allowed)control.title=title;else if(control.title===title||control.title===TRIAL_DOWNLOAD_MESSAGE||control.title==='Sign in to download.')control.removeAttribute('title');});}
function requestDownloadAccess(){
  if(hasDownloadAccess())return true;
  if(pilot.demo||!pilot.user){requestDemoSignIn();return false;}
  const dialog=$('downloadTrialDialog');if(dialog&&!dialog.open)dialog.showModal();else notify(TRIAL_DOWNLOAD_MESSAGE,true);
  return false;
}
function decorateProFeatures(){
  const controls=['bookBusinessButton','freshGptButton','freshJitCarriersButton','agencyButton','premiumPhoneButton'];
  controls.forEach(id=>{const control=$(id);if(control&&!control.querySelector('.gold-star'))control.insertAdjacentHTML('beforeend',' <span class="tier-star gold-star" title="Pro">★</span>');});
  document.querySelectorAll('[data-action="ringcentral"],[data-action="call-e"]').forEach(control=>{if(!control.querySelector('.gold-star'))control.insertAdjacentHTML('beforeend',' <span class="tier-star gold-star" title="Pro">★</span>');});
  document.querySelectorAll('.minute-owner-panel').forEach(panel=>{const title=panel.querySelector('h3');if(title&&!title.querySelector('.gold-star'))title.insertAdjacentHTML('beforeend',' <span class="tier-star gold-star" title="Pro">★</span>');});
}
function applyPremiumAccess(){
  decorateProFeatures();const allowed=hasPremiumAccess();document.body.dataset.premiumAccess=allowed?'allowed':'locked';
  const controls=new Set([...document.querySelectorAll('.tier-star,.gold-star')].map(star=>star.closest('button,a,[role="button"]')).filter(Boolean));
  controls.forEach(control=>{if(!control.dataset.premiumOriginalTitle)control.dataset.premiumOriginalTitle=control.getAttribute('title')||'';control.classList.toggle('premium-locked',!allowed);control.setAttribute('aria-disabled',String(!allowed));if(!allowed){control.dataset.premiumLocked='true';control.title='Premium feature — coming soon';}else{delete control.dataset.premiumLocked;const original=control.dataset.premiumOriginalTitle;if(original)control.title=original;else control.removeAttribute('title');}});
}
function applyAccessMode(){const admin=isAdminAccount();document.body.dataset.accessMode=admin?'admin':'medicare';document.querySelectorAll('[data-admin-only]').forEach(element=>element.hidden=!admin);applyPremiumAccess();updateFreshPourDownloadAccess();window.AgentRiseMedicareMinute?.syncAccess();syncDemoJazzAudioControls();}
function initSoftProtection(){
  softProtectionController?.abort();softProtectionController=null;document.body.classList.remove('soft-content-protection');document.querySelectorAll('img').forEach(image=>{image.draggable=true;});
  if(!pilot.user||isOwner(pilot.user.email))return;
  softProtectionController=new AbortController();const options={signal:softProtectionController.signal};document.body.classList.add('soft-content-protection');
  document.addEventListener('contextmenu',event=>event.preventDefault(),options);
  document.addEventListener('selectstart',event=>event.preventDefault(),options);
  document.addEventListener('dragstart',event=>{if(event.target.closest('img'))event.preventDefault();},options);
  document.querySelectorAll('img').forEach(image=>{image.draggable=false;});
  document.addEventListener('keydown',event=>{const key=String(event.key||'').toLowerCase(),modifier=event.ctrlKey||event.metaKey;if(key==='f12'||(modifier&&(key==='p'||key==='s'||key==='u'))){event.preventDefault();event.stopImmediatePropagation();notify('This content is protected.');}}, {...options,capture:true});
}
function timeAwareGreeting(timeZone){let hour=new Date().getHours();try{const value=new Intl.DateTimeFormat('en-US',{timeZone:timeZone||Intl.DateTimeFormat().resolvedOptions().timeZone,hour:'numeric',hourCycle:'h23'}).formatToParts(new Date()).find(part=>part.type==='hour')?.value;const parsed=Number.parseInt(value,10);if(Number.isFinite(parsed))hour=parsed;}catch{}if(hour>=5&&hour<12)return 'Good morning, superstar';if(hour>=12&&hour<17)return 'Good afternoon, superstar';return 'Good evening, superstar';}
function renderProfileAvatar(element,monogram){if(!element)return;element.textContent=monogram;element.style.backgroundImage='';element.classList.remove('has-photo');}
function setJazzAvatarSpeaking(speaking=false){document.querySelectorAll('[data-jazz-avatar]').forEach(avatar=>{const source=speaking?avatar.dataset.animatedSrc:avatar.dataset.staticSrc;if(source&&avatar.getAttribute('src')!==source)avatar.setAttribute('src',source);avatar.classList.toggle('is-speaking',speaking);});}
function renderJazzAvatar(){setJazzAvatarSpeaking(false);}
function renderQuickQuestions(){const row=$('jazzQuickQuestions');if(row)row.hidden=pilot.workspaceData.showQuickQuestions===false;renderAskGptResponseStyle();}
function renderDash(){renderJazzVoiceVolume();if(currentJazzArchiveScope()!==jazzArchiveScope)renderTodayAskGptQuestions();const info=pilot.workspaceData.agentInfo||{},name=state.preferredAgentName.trim(),monogram=name?name[0].toUpperCase():'Pro';renderProfileAvatar($("agentAvatarChoice"),monogram);renderProfileAvatar($("settingsButton"),monogram);renderJazzAvatar();document.querySelectorAll('[data-agent-profile-avatar]').forEach(element=>renderProfileAvatar(element,monogram));$("workspaceGreeting").textContent=pilot.demo?'Demo Mode':timeAwareGreeting();if($('agentPreferredName')&&document.activeElement!==$('agentPreferredName'))$('agentPreferredName').value=state.preferredAgentName;for(const [id,key] of [["agentNpn","npn"],["agentStates","states"],["agentAbout","about"]])if($(id)&&document.activeElement!==$(id))$(id).value=info[key]||"";for(const [id,key] of [["showDemoName","showDemoName"],["allowFeedbackEmails","allowFeedbackEmails"],["showTipsPrompts","showTips"]])if($(id))$(id).checked=info[key]!==false;if($('showQuickQuestions'))$('showQuickQuestions').checked=pilot.workspaceData.showQuickQuestions!==false;renderQuickQuestions();$("todayDate").textContent=todayLabel();$("menuTheme").value=normalizeAppearanceTheme(state.appearanceTheme);document.body.classList.toggle('is-signed-in',Boolean(pilot.user&&!pilot.demo));profileIncompleteLink();renderNotificationIndicator();}
async function saveAgentSettings(){state.preferredAgentName=$('agentPreferredName')?.value.trim()||'';pilot.workspaceData.agentInfo={npn:$('agentNpn')?.value.trim()||'',states:$('agentStates')?.value.trim()||'',about:$('agentAbout')?.value.trim()||'',showDemoName:$('showDemoName')?.checked!==false,allowFeedbackEmails:$('allowFeedbackEmails')?.checked!==false,showTips:$('showTipsPrompts')?.checked!==false};pilot.workspaceData.showQuickQuestions=$('showQuickQuestions')?.checked!==false;const saved=await persistWorkspace();renderDash();if(!saved){notify('Agent information is still unsaved. Retry after your account reconnects.',true);return false;}settingsSavedToast();notify('Agent information saved.');return true;}
function renderContracts(){const clients=state.prospects.filter(p=>p.status==="Client"||p.clientStatus==="Client");const referrals=pilot.workspaceData.referrals||[];$("contractsRows").innerHTML=clients.length?clients.map(p=>{const asked=referrals.some(r=>String(r.from||"").toLowerCase()===fullName(p).toLowerCase());return `<article class="card"><strong>${html(fullName(p))}</strong><p>${html(p.product||"Policy")}</p><span class="${asked?"":"due-badge"}">${asked?"Referral request recorded":"Referral pool candidate"}</span></article>`;}).join(""):"<p class=\"pilot-muted\">No completed client contracts yet.</p>";}
function scriptProfileKey(product=$('scriptProduct').value,situation=$('scriptFormat').value){return `${product}::${situation}`;}
window.AgentRiseApplySavedScript=function(product,situation){const saved=pilot.workspaceData.scriptProfiles?.[scriptProfileKey(product,situation)];if(!saved)return;for(const [id,key] of [['scriptAgentName','agent'],['scriptAgencyName','agency'],['scriptProspectName','prospect'],['scriptReferrerName','referrer'],['scriptContext','context']])if($(id))$(id).value=saved[key]||'';if(saved.text)$('scriptOutput').textContent=saved.text;};
async function saveScriptProfile(){const key=scriptProfileKey();pilot.workspaceData.scriptProfiles[key]={agent:$('scriptAgentName').value.trim(),agency:$('scriptAgencyName').value.trim(),prospect:$('scriptProspectName').value.trim(),referrer:$('scriptReferrerName').value.trim(),context:$('scriptContext').value.trim(),text:$('scriptOutput').innerText.trim()};await persistWorkspace();notify('Personalized script saved.');}
window.AgentRiseSaveScriptNow=async function(){await saveScriptProfile();$('closeScriptsButton').click();};
function renderFreshGoalTracker(){if(!$('freshGoalMetrics'))return;const m=metricData(),goals=pilot.workspaceData.goalTargets||{leads:5,calls:10,closes:1,incentiveName:'',incentiveCloses:10};const rows=[['Leads',m.leads,goals.leads],['Calls',m.calls,goals.calls],['Closes',m.closes,goals.closes]];const percent=(value,goal)=>Math.round(value/Math.max(1,goal)*100);$('freshGoalMetrics').innerHTML=rows.map(([label,value,goal])=>`<div><span>${label}</span><strong>${value} <small>of ${goal}</small></strong><b>${percent(value,goal)}%</b></div>`).join('');$('freshLeadGoal').value=goals.leads;$('freshCallGoal').value=goals.calls;$('freshCloseGoal').value=goals.closes;$('freshIncentiveName').value=goals.incentiveName||'';$('freshIncentiveGoal').value=goals.incentiveCloses||10;const overall=Math.round(rows.reduce((sum,[,value,goal])=>sum+(value/Math.max(1,goal)),0)/rows.length*100);$('freshGoalOverall').textContent=`${overall}%`;$('freshGoalOverall').classList.toggle('goal-met',overall>=100);$('freshGoalResult').textContent=overall>=100?`Goal reached — ${overall}% of your weekly target.`:`Current result: ${overall}% of your weekly target. ${100-overall}% to go.`;const incentiveGoal=Math.max(1,goals.incentiveCloses||10),incentivePercent=percent(m.closes,incentiveGoal),remaining=Math.max(0,incentiveGoal-m.closes);$('freshIncentiveResult').textContent=goals.incentiveName?(remaining?`${goals.incentiveName}: ${m.closes} of ${incentiveGoal} closes — ${incentivePercent}%. ${remaining} more to qualify.`:`${goals.incentiveName}: eligible at ${incentivePercent}% of the requirement.`):'Add an incentive to track eligibility.';}
async function saveFreshGoals(){pilot.workspaceData.goalTargets={leads:Math.max(1,Number.parseInt($('freshLeadGoal').value,10)||1),calls:Math.max(1,Number.parseInt($('freshCallGoal').value,10)||1),closes:Math.max(1,Number.parseInt($('freshCloseGoal').value,10)||1),incentiveName:$('freshIncentiveName').value.trim(),incentiveCloses:Math.max(1,Number.parseInt($('freshIncentiveGoal').value,10)||1)};await persistWorkspace();renderFreshGoalTracker();notify('Goals and incentive saved.');}
async function renderLibraryCollection(kind,targetId){const rows=$(targetId);try{const response=await fetch('assets/library.json',{cache:'no-store'});if(!response.ok)throw Error('Library manifest unavailable');const allItems=await response.json();const items=allItems.filter(item=>!/Medicare Field Guide|Agent Notebook/i.test(String(item.title||''))).filter(item=>kind==='infographic'?Boolean(item.image):!item.image);rows.innerHTML=items.map(item=>`<article class="library-card">${item.image?`<button class="infographic-preview" type="button" data-infographic-src="${html(item.image)}" data-infographic-title="${html(item.title)}" aria-label="View ${html(item.title)} full size"><img src="${html(item.image)}" alt="${html(item.title)} preview"><span>View full size</span></button>`:''}<h3>${html(item.title)}</h3><p>${html(item.description||'')}</p><a class="button button-primary" href="${html(item.path)}" download>${html(item.action||'Download')}</a></article>`).join('')||'<p class="pilot-muted">No materials have been added to this section yet.</p>';}catch(e){rows.innerHTML='<p class="pilot-muted">Materials could not be loaded. Refresh and try again.</p>';reportError('Library load failed',e);}}
function feedbackTime(value){const zone=pilot.workspaceData.agentInfo?.timezone||Intl.DateTimeFormat().resolvedOptions().timeZone;try{return new Intl.DateTimeFormat(undefined,{dateStyle:'medium',timeStyle:'short',timeZone:zone}).format(new Date(value));}catch{return new Date(value).toLocaleString();}}
function feedbackFeeling(value){return {loved:'😍',good:'🙂',neutral:'😐',off:'😕',frustrated:'😤'}[value]||'—';}
function feedbackCard(item,resolved=false){const screenshot=item.screenshot_url&&safeUrl(item.screenshot_url)?`<a class="feedback-screenshot-link" href="${html(item.screenshot_url)}" target="_blank" rel="noopener"><img src="${html(item.screenshot_url)}" alt="Feedback screenshot from ${html(item.submitted_by_email)}"></a>`:'';return `<article class="feedback-card" data-feedback-id="${html(item.id)}"><div class="feedback-card-head"><strong>${html(item.submitted_by_email)}</strong><time>${html(feedbackTime(item.created_at))}</time></div><p><b>Doing:</b> ${html(item.doing_what||'Not provided')}</p><p><b>What happened:</b> ${html(item.what_happened||'')}</p><p class="feedback-feeling-result" aria-label="Feeling: ${html(item.feeling||'not selected')}">${feedbackFeeling(item.feeling)}</p>${screenshot}<label class="feedback-resolved"><input type="checkbox" data-feedback-resolved="${html(item.id)}" ${resolved?'checked disabled':''}> ${resolved?'Resolved':'Mark resolved'}</label></article>`;}
async function renderOwnerFeedback(){const mount=$('feedbackOwnerMount');mount.replaceChildren();if(!isOwner(pilot.user?.email))return;const section=document.createElement('section');section.className='feedback-owner';section.innerHTML='<h3>All feedback</h3><p class="pilot-muted">Loading feedback…</p>';mount.appendChild(section);const {data,error}=await pilot.db.from('feedback_submissions').select('*').order('created_at',{ascending:false});if(error){section.innerHTML='<h3>All feedback</h3><p class="feedback-message">Feedback could not be loaded.</p>';reportError('Feedback list failed',error);return;}const items=data||[];if(!items.length){section.innerHTML='<h3>All feedback</h3><p>No feedback yet. When pilot users submit, it appears here.</p>';return;}const open=items.filter(item=>!item.resolved),resolved=items.filter(item=>item.resolved);section.innerHTML=`<h3>All feedback</h3><section class="feedback-list"><h4>Open</h4>${open.length?open.map(item=>feedbackCard(item)).join(''):'<p>No open feedback.</p>'}</section><details class="feedback-resolved-list"><summary>Resolved (${resolved.length})</summary>${resolved.length?resolved.map(item=>feedbackCard(item,true)).join(''):'<p>No resolved feedback.</p>'}</details>`;}
function clearFeedbackForm(){const form=$('pilotFeedbackForm');form.reset();form.dataset.feeling='';form.querySelectorAll('[data-feedback-feeling]').forEach(button=>{button.classList.remove('is-selected');button.setAttribute('aria-pressed','false');});if(feedbackPreviewUrl)URL.revokeObjectURL(feedbackPreviewUrl);feedbackPreviewUrl='';$('feedbackScreenshotPreview').hidden=true;$('feedbackScreenshotImage').removeAttribute('src');$('feedbackScreenshotName').textContent='';$('feedbackValidation').hidden=true;$('feedbackUploadNote').hidden=true;}
async function openPilotFeedback(){if(!pilot.user){showAuthView('signin');return;}clearFeedbackForm();$('feedbackConfirmation').hidden=true;await renderOwnerFeedback();$('pilotFeedbackDialog').showModal();}
async function submitPilotFeedback(event){event.preventDefault();if(!pilot.user){showAuthView('signin');return;}const happened=$('feedbackHappened').value.trim(),validation=$('feedbackValidation');if(!happened){validation.textContent='Please tell us what happened.';validation.hidden=false;$('feedbackHappened').focus();return;}validation.hidden=true;const button=$('sendPilotFeedback');button.disabled=true;button.textContent='Sending…';let screenshotUrl=null;const file=$('feedbackScreenshot').files[0],uploadNote=$('feedbackUploadNote');if(file){const safeName=file.name.replace(/[^a-z0-9._-]+/gi,'-'),path=`${pilot.user.id}/${Date.now()}-${safeName}`;try{const {error}=await pilot.db.storage.from('feedback-screenshots').upload(path,file,{cacheControl:'3600',upsert:false,contentType:file.type||'image/png'});if(error)throw error;const result=pilot.db.storage.from('feedback-screenshots').getPublicUrl(path);screenshotUrl=result.data?.publicUrl||null;}catch(error){uploadNote.textContent='Screenshot upload is not available right now. You can still send your feedback without it.';uploadNote.hidden=false;reportError('Feedback screenshot upload failed',error);}}
  const row={agent_id:pilot.user.id,submitted_by_email:pilot.user.email||'',doing_what:$('feedbackDoing').value.trim()||null,what_happened:happened,feeling:event.currentTarget.dataset.feeling||null,screenshot_url:screenshotUrl};const {error}=await pilot.db.from('feedback_submissions').insert(row);button.disabled=false;button.textContent='Save';if(error){validation.textContent='Your feedback could not be sent. Please try again.';validation.hidden=false;reportError('Feedback submission failed',error);return;}clearFeedbackForm();$('feedbackConfirmation').textContent='Thank you — your feedback helps shape Agent Rise.';$('feedbackConfirmation').hidden=false;if(isOwner(pilot.user.email))await renderOwnerFeedback();}
function activeTripIncentives(){return Array.isArray(pilot.workspaceData.tripIncentives)?pilot.workspaceData.tripIncentives:[];}
function resetTripIncentiveForm(){const form=$('tripIncentiveForm');if(!form)return;form.reset();$('tripIncentiveId').value='';if($('tripIncentiveStatus'))$('tripIncentiveStatus').textContent='';}
function renderTripIncentives(){const host=$('tripIncentiveRows'),status=$('tripIncentiveCount');if(!host)return;const items=activeTripIncentives();if(status)status.textContent=`${items.length} of 5 incentives saved`;host.innerHTML=items.length?items.map(item=>{const name=item.name||item.carrier||'Incentive',period=item.qualifyingPeriod||item.criteria||'',amount=item.amount||item.value||'',notificationDate=item.notificationDate||item.deadline||'';return `<article class="trip-card"><h3>${html(name)}</h3><p><strong>Qualifying Period:</strong> ${html(period||'Not set')}</p><p><strong>Amount:</strong> ${html(amount||'Not set')}</p><p><strong>Notification Date:</strong> ${html(notificationDate||'Not set')}</p><div><button type="button" data-trip-edit="${html(item.id)}">Edit</button><button type="button" data-trip-delete="${html(item.id)}">Delete</button></div></article>`;}).join(''):'<p>No incentives yet. Add the first opportunity you are working toward.</p>';}
function openTripIncentive(item={}){const values={tripIncentiveId:item.id||'',tripName:item.name||item.carrier||'',tripQualifyingPeriod:item.qualifyingPeriod||item.criteria||'',tripAmount:item.amount||item.value||'',tripNotificationDate:item.notificationDate||item.deadline||''};Object.entries(values).forEach(([id,value])=>{if($(id))$(id).value=value;});$('tripName')?.focus();}
async function saveTripIncentive(event){event.preventDefault();const id=$('tripIncentiveId').value||uid(),existing=pilot.workspaceData.tripIncentives.find(item=>item.id===id),status=$('tripIncentiveStatus');if(!existing&&pilot.workspaceData.tripIncentives.length>=5){status.textContent='You can save up to five incentives. Delete one before adding another.';return;}const item={id,name:$('tripName').value.trim(),qualifyingPeriod:$('tripQualifyingPeriod').value.trim(),amount:$('tripAmount').value.trim(),notificationDate:$('tripNotificationDate').value,createdAt:existing?.createdAt||iso(),updatedAt:iso()};if(!item.name){status.textContent='Add an incentive name.';$('tripName').focus();return;}pilot.workspaceData.tripIncentives=[...pilot.workspaceData.tripIncentives.filter(entry=>entry.id!==id),item];const saved=await persistWorkspace();resetTripIncentiveForm();renderTripIncentives();$('tripIncentiveStatus').textContent=saved?'Incentive saved.':'Incentive is waiting to sync.';}
function snapshot(){return {schemaVersion:SCHEMA_VERSION,exportedAt:iso(),prospects:structuredClone(state.prospects),resourceGroups:structuredClone(state.resourceGroups),training:structuredClone(trainingAppointments),calls:structuredClone(pilot.calls),carriers:structuredClone(pilot.carriers),events:structuredClone(pilot.events),profile:{preferredAgentName:state.preferredAgentName,appearanceTheme:state.appearanceTheme,skipRemoveImportWarning:state.skipRemoveImportWarning,workspaceData:structuredClone(pilot.workspaceData)}};}
function exportBackup(csv=false){if(!requestDownloadAccess())return;if(csv){const keys=[...new Set(state.prospects.flatMap(p=>Object.keys(p)))];download('agent-rise-contacts.csv','\uFEFF'+[keys.map(csvCell).join(','),...state.prospects.map(p=>keys.map(k=>csvCell(typeof p[k]==='object'?JSON.stringify(p[k]):p[k]??'')).join(','))].join('\r\n'),'text/csv;charset=utf-8');}else download('agent-rise-backup.json',JSON.stringify(snapshot(),null,2),'application/json');}
function migrateBackup(data){
  if(Array.isArray(data)){const m=data.find(x=>x?._agentRiseMetadata)||{};data={schemaVersion:m.schemaVersion||1,prospects:data.filter(x=>x&&!x._agentRiseMetadata),resourceGroups:m.resourceGroups||[],profile:m};}
  if(!data||!Array.isArray(data.prospects))throw Error('This is not an Agent Rise backup.');
  if((data.schemaVersion||1)>SCHEMA_VERSION)throw Error('This backup uses a newer schema. Update Agent Rise first.');
  for(const k of ['resourceGroups','training','calls','carriers','events']){if(data[k]!==undefined&&!Array.isArray(data[k]))throw Error(`Invalid ${k} backup data.`);}
  const idMap=new Map(); const validId=v=>/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(v||'');
  const id=v=>{if(validId(v))return v;if(!idMap.has(v))idMap.set(v,uid());return idMap.get(v);};
  const groups=(data.resourceGroups||[]).map(g=>({...g,id:id(g.id||uid())}));
  const prospects=data.prospects.map(p=>{if(!p||typeof p!=='object'||Array.isArray(p))throw Error('Invalid contact record.');return normalizeProspect({...p,legacyUndated:!p.createdAt,id:id(p.id||uid()),resourceGroupIds:(Array.isArray(p.resourceGroupIds)?p.resourceGroupIds:[]).map(id)});});
  if(new Set(prospects.map(p=>p.id)).size!==prospects.length)throw Error('Duplicate contact IDs in backup.');
  const profile={...(data.profile||{}),workspaceData:normalizeWorkspaceData(data.profile?.workspaceData)};
  return {...data,profile,schemaVersion:SCHEMA_VERSION,prospects,resourceGroups:groups,training:(data.training||[]).map(p=>({...p,id:id(p.id||uid())})),calls:(data.calls||[]).map(p=>({...p,id:id(p.id||uid()),prospectId:p.prospectId?id(p.prospectId):null})),carriers:(data.carriers||[]).map(p=>({...p,id:id(p.id||uid())})),events:(data.events||[]).map(p=>({...p,id:id(p.id||uid()),prospectId:p.prospectId?id(p.prospectId):null}))};
}
function mergeBackup(data){const merge=(a,b)=>[...new Map([...a,...b].map(v=>[v.id,v])).values()];state.prospects=merge(state.prospects,data.prospects);state.resourceGroups=merge(state.resourceGroups,data.resourceGroups||[]);trainingAppointments=merge(trainingAppointments,data.training||[]);pilot.calls=merge(pilot.calls,data.calls||[]);pilot.carriers=merge(pilot.carriers,data.carriers||[]);pilot.events=merge(pilot.events,data.events||[]);if(data.profile){state.preferredAgentName=data.profile.preferredAgentName||state.preferredAgentName;const incoming=normalizeWorkspaceData(data.profile.workspaceData);state.appearanceTheme=normalizeAppearanceTheme(incoming.appearanceTheme||data.profile.appearanceTheme);incoming.appearanceTheme=state.appearanceTheme;pilot.workspaceData={...incoming,campaigns:merge(pilot.workspaceData.campaigns,incoming.campaigns),referrals:merge(pilot.workspaceData.referrals,incoming.referrals),jitPersonalCarriers:merge(pilot.workspaceData.jitPersonalCarriers||[],incoming.jitPersonalCarriers||[]),jitPersonal:{...(pilot.workspaceData.jitPersonal||{}),...(incoming.jitPersonal||{})},agentNotes:merge(pilot.workspaceData.agentNotes||[],incoming.agentNotes||[]),tripIncentives:merge(pilot.workspaceData.tripIncentives||[],incoming.tripIncentives),freshPourNotes:{...pilot.workspaceData.freshPourNotes,...incoming.freshPourNotes}};}redraw();return persistWorkspace();}
async function importBackup(file){try{if(pilot.demo)return requestDemoSignIn();if(!pilot.loaded)throw Error('Connect an account first.');const text=await file.text();let raw;if(file.name.toLowerCase().endsWith('.csv')){const rows=parseCsv(text.replace(/^\uFEFF/,''));const headers=rows.shift();if(!headers?.includes('firstName'))throw Error('Use an exported Agent Rise CSV; import other contact CSVs through Import Contacts.');raw={prospects:rows.filter(r=>r.some(Boolean)).map(row=>Object.fromEntries(headers.map((k,i)=>[k,k==='resourceGroupIds'?JSON.parse(row[i]||'[]'):row[i]||''])))};}else raw=JSON.parse(text);if(file.name.toLowerCase().endsWith('.csv'))raw.prospects.forEach(p=>{p.resourceGroupIds=[];p.archived=p.archived===true||p.archived==='true';});const data=migrateBackup(raw);if(!confirm(`Merge ${data.prospects.length} contacts into this workspace? Matching record IDs will be updated.`))return;await mergeBackup(data);}catch(e){alert('Backup was not imported: '+e.message);}finally{$('restoreFile').value='';}}
function redraw(){applyTheme(state.appearanceTheme);applyAccessMode();updateAgentLabels();arrangeClientJourney();renderResourceGroups();renderFilters();renderFollowUpQueue();renderList();renderExportContacts();renderTrainingAppointments();renderActivityStrip();renderLeadDesk();loadFreshPourNote();renderAgentNotes();renderFreshPourMusic();renderContactRibbon();renderDash();renderTripIncentives();renderFreshGoalTracker();}
function eventFor(prospectId,type,occurredAt=iso()){if(!pilot.events.some(e=>e.prospectId===prospectId&&e.type===type&&e.occurredAt===occurredAt))pilot.events.push({id:uid(),prospectId,type,occurredAt});}
let previousProspects=new Map();
function trackChanges(){for(const p of state.prospects){const before=previousProspects.get(p.id);if(!before&&!p.createdAt&&!p.legacyUndated)p.createdAt=iso();if(!p.legacyUndated||before){if(p.status!==before?.status){if(p.status==='Application'&&!pilot.events.some(e=>e.prospectId===p.id&&e.type==='application'))eventFor(p.id,'application');if(p.status==='Client'){p.closingDate=p.closingDate||todayIsoDate();eventFor(p.id,'close',`${p.closingDate}T12:00:00`);}}if(p.appointmentDate&&p.appointmentDate!==before?.appointmentDate)eventFor(p.id,'appointment-set');}p.ptcExpirationDate=permissionExpiry(p.ptcSignedDate);}previousProspects=new Map(state.prospects.map(p=>[p.id,structuredClone(p)]));}
let sdkPromise;
async function ensureClient(){
  if(pilot.db)return pilot.db;
  const url=String(config.supabaseUrl||'').trim().replace(/\/$/,'');const key=String(config.supabaseAnonKey||'').trim();
  if(!/^https:\/\/[a-zA-Z0-9.-]+(?::\d+)?$/.test(url)||!key)throw Error('Enter a valid HTTPS Supabase project URL and publishable / anon key.');
  if(key.startsWith('sb_secret_'))throw Error('Use a publishable key, never a secret key.');
  if(key.split('.').length===3){try{const p=JSON.parse(atob(key.split('.')[1].replace(/-/g,'+').replace(/_/g,'/')));if(p.role==='service_role')throw Error('Use an anon key, never a service-role key.');}catch(e){if(e.message.includes('service-role'))throw e;}}
  if(!window.supabase){if(!sdkPromise)sdkPromise=new Promise((resolve,reject)=>{const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.js';s.onload=resolve;s.onerror=()=>{sdkPromise=null;reject(Error('Supabase library could not load. Check your connection.'));};document.head.append(s);});await sdkPromise;}
  config.supabaseUrl=url;config.supabaseAnonKey=key;
  localStorage.setItem('agentRisePublicConfig',JSON.stringify(config));
  pilot.db=window.supabase.createClient(url,key,{auth:{storage:localStorage,persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}});
  pilot.db.auth.onAuthStateChange((event,session)=>{if(event==='SIGNED_OUT'){if(pilot.dirty){notify('Session ended. Unsaved changes are still here. Export a backup before reloading to sign in.',true);}else clearAccount();}if(event==='PASSWORD_RECOVERY')setTimeout(()=>showAuthView('recovery'),0);if((event==='SIGNED_IN'||event==='INITIAL_SESSION')&&session?.user&&(!pilot.loaded||pilot.demo))setTimeout(()=>loadAccount(session.user).catch(showAccountError),0);});
  return pilot.db;
}
let activeAskGptController=null;
let activeAskGptSurface=null;
const JAZZ_ARCHIVE_LIFETIME_MS=24*60*60*1000;
let todayAskGptQuestions=[];
let jazzArchiveScope=null;
let jazzArchiveExpiryTimer;
let jazzVoiceEnabled=false;
let jazzMicState='idle';
let jazzCaptureController=null;
function askGptWasCancelled(error){return error?.name==='AbortError'||/abort|cancel/i.test(String(error?.message||''));}
function asksForJazzMemory(query,allowWorkspaceContext=false){
  const text=String(query||'');
  return /\b(?:what is my name|who am i|remember|what did i|what have i|last time|previous(?:ly)?|earlier|conversation history|my (?:notes?|follow[- ]?ups?))\b/i.test(text)
    || (!allowWorkspaceContext&&/\bmy (?:calendar|schedule|prospects?|clients?|contacts?)\b/i.test(text));
}
function renderAskGptResponseStyle(){const style=pilot.workspaceData.aiResponseStyle==='brief'?'brief':'contextual';document.querySelectorAll('[data-ask-gpt-style]').forEach(select=>{select.value=style;});document.querySelectorAll('[data-ask-gpt-style-toggle]').forEach(toggle=>{const active=style==='contextual';toggle.checked=active;toggle.closest('.jazz-context-toggle')?.classList.toggle('is-active',active);});}
async function saveAskGptResponseStyle(event){const style=event.target.matches('[type="checkbox"]')?(event.target.checked?'contextual':'brief'):(event.target.value==='brief'?'brief':'contextual');pilot.workspaceData.aiResponseStyle=style;renderAskGptResponseStyle();await persistWorkspace();}
function beginAskGptRequest(surface){jazzCaptureController?.abort();if(activeAskGptController||surface?._askGptAudio||surface?._askGptAudioController||window.speechSynthesis?.speaking){activeAskGptSurface=surface;stopAskGptInteraction({silent:true});}const controller=new AbortController();activeAskGptController=controller;activeAskGptSurface=surface;return controller;}
function confirmAskGptStop(button){if(!button)return;button.hidden=false;button.disabled=false;button.classList.add('is-stopped');clearTimeout(button._stopConfirmTimer);button._stopConfirmTimer=setTimeout(()=>{button.classList.remove('is-stopped');button.disabled=!button.classList.contains('is-active');},850);}
function stopAskGptInteraction({silent=false,triggerButton=null}={}){jazzCaptureController?.abort();const surface=activeAskGptSurface||$('agentNotesAskGptDetails');activeAskGptController?.abort();activeAskGptController=null;if(surface?._askGptAudioController)surface._askGptAudioController.abort();resetAskGptAudio(surface);window.speechSynthesis?.cancel();setJazzAvatarSpeaking(false);setAskGptState(surface,'idle');if(!silent)confirmAskGptStop(triggerButton);const status=surface?.querySelector('[data-ask-gpt-status]');if(status&&!silent)status.textContent='Stopped.';const form=surface?.querySelector('form');if(form)delete form.dataset.submitting;const dashboardInput=$('jazzCommandInput');if(dashboardInput){if(!silent&&dashboardInput.disabled&&$('dashboardJazzReply')?.dataset.pending==='true')showDashboardJazzReply(dashboardInput,'Stopped.');dashboardInput.disabled=false;dashboardInput.placeholder='Ask or tell Jazz';}setDashboardJazzMicState('idle');activeAskGptSurface=null;}
function currentJazzArchiveScope(){
  return pilot.demo?'demo':pilot.user?.id?'agent-rise:jazz-archive:'+pilot.user.id:null;
}
function writeJazzArchive(){
  if(!jazzArchiveScope||jazzArchiveScope==='demo')return;
  try{
    if(todayAskGptQuestions.length)localStorage.setItem(jazzArchiveScope,JSON.stringify(todayAskGptQuestions));
    else localStorage.removeItem(jazzArchiveScope);
  }catch(error){console.warn('Jazz archive could not be saved in this browser.',error);}
}
function refreshJazzArchive(){
  const scope=currentJazzArchiveScope();
  if(scope!==jazzArchiveScope){
    jazzArchiveScope=scope;
    todayAskGptQuestions=[];
    if(scope&&scope!=='demo'){
      try{
        const entries=JSON.parse(localStorage.getItem(scope)||'[]');
        if(Array.isArray(entries))todayAskGptQuestions=entries;
      }catch(error){console.warn('Jazz archive could not be opened in this browser.',error);}
    }
  }
  const now=Date.now();
  const active=todayAskGptQuestions.filter(item=>item&&Date.parse(item.createdAt)+JAZZ_ARCHIVE_LIFETIME_MS>now);
  if(active.length!==todayAskGptQuestions.length){
    todayAskGptQuestions=active;
    writeJazzArchive();
  }
  clearTimeout(jazzArchiveExpiryTimer);
  if(active.length){
    const earliest=active.reduce((time,item)=>Math.min(time,Date.parse(item.createdAt)),Infinity);
    jazzArchiveExpiryTimer=setTimeout(renderTodayAskGptQuestions,earliest+JAZZ_ARCHIVE_LIFETIME_MS-now+1);
  }
}
function addTodayAskGptQuestion(question,response){
  refreshJazzArchive();
  if(!jazzArchiveScope)return;
  todayAskGptQuestions.unshift({id:uid(),question,response,createdAt:iso(),kept:false});
  writeJazzArchive();
  renderTodayAskGptQuestions();
}
function renderTodayAskGptQuestions(){
  const host=document.querySelector('[data-ask-gpt-today]');
  const note=document.querySelector('[data-ask-gpt-today-note]');
  refreshJazzArchive();
  if(!host)return;
  if(note)note.textContent=todayAskGptQuestions.length?'Replies stay here for 24 hours. Keep a reply to save it in Agent Notes.':'';
  host.innerHTML=todayAskGptQuestions.length
    ? `<ul class="ask-ai-question-log">${todayAskGptQuestions.map(item=>`
        <li class="ask-ai-question-log-item">
          <details><summary>${html(item.question)}</summary><p>${html(item.response)}</p></details>
          <div>
            <button type="button" data-ask-gpt-keep="${html(item.id)}" aria-label="${item.kept?'Kept in Agent Notes':'Keep in Agent Notes'}" title="${item.kept?'Kept in Agent Notes':'Keep in Agent Notes'}" ${item.kept?'disabled':''}><span aria-hidden="true">✓</span></button>
            <button type="button" data-ask-gpt-delete="${html(item.id)}" aria-label="Remove question from this list" title="Remove from this list"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 10v7m4-7v7"/></svg></button>
          </div>
        </li>`).join('')}</ul>`
    : '<p class="pilot-muted">No replies in the last 24 hours.</p>';
}
async function keepTodayAskGptQuestion(id,button){refreshJazzArchive();const scope=jazzArchiveScope,item=todayAskGptQuestions.find(entry=>entry.id===id);if(!item||item.kept)return;if(pilot.demo){requestDemoSignIn();return;}const text=`Jazz question: ${item.question}\n\nJazz response:\n${item.response}`,now=iso();button.disabled=true;button.setAttribute('aria-busy','true');try{if(!pilot.workspaceData.agentNotes.some(note=>note.id===id))pilot.workspaceData.agentNotes.unshift({id,text,appTitle:'Jazz A.I. Assistant',createdAt:now,updatedAt:now});const saved=await persistWorkspace();if(!saved)throw Error('The question is still temporary. Try Keep again after reconnecting.');item.kept=true;if(currentJazzArchiveScope()===scope)writeJazzArchive();renderAgentNotes();renderTodayAskGptQuestions();}catch(error){button.disabled=false;button.removeAttribute('aria-busy');notify(error.message||'The question could not be kept.',true);}}
function deleteTodayAskGptQuestion(id){refreshJazzArchive();todayAskGptQuestions=todayAskGptQuestions.filter(item=>item.id!==id);writeJazzArchive();renderTodayAskGptQuestions();}
async function askGPT(userQuery,{signal,responseStyle=pilot.workspaceData.aiResponseStyle}={}){
  if (pilot.demo) { return "While we tweak things up during the Beta, you can sign up for an annual subscription and take 50% off through Dec. 31st. Sign in to learn more."; }
  const query=String(userQuery||'').trim();
  if(!query)throw Error('Enter a question for Ask AI.');
  if(query.length>4000)throw Error('Keep your question under 4,000 characters.');
  const includeWorkspaceContext=JAZZ_PRO_MEMORY_ENABLED||trialDaysRemaining()>0||hasPremiumAccess();
  if(!includeWorkspaceContext&&asksForJazzMemory(query))return JAZZ_MEMORY_PREVIEW_MESSAGE;
  const client=await ensureClient();
  const {data:sessionData,error:sessionError}=await client.auth.getSession();
  if(sessionError||!sessionData.session)throw sessionError||Error('Sign in again to use Jazz.');
  const endpoint=`${String(config.supabaseUrl).replace(/\/$/,'')}/functions/v1/ask-gpt`;
  const context=includeWorkspaceContext?{
    currentDate:todayIsoDate(),
    calendarEvents:safeArray(pilot.workspaceData.calendarEvents).slice().sort((left,right)=>String(left.start||'').localeCompare(String(right.start||''))).slice(0,50).map(item=>({title:String(item.title||''),start:String(item.start||''),end:String(item.end||''),location:String(item.location||''),category:String(item.category||'')})),
    latestRssHeadline:String(pilot.workspaceData.latestRssHeadline||''),
    prospectNames:state.prospects.map(fullName).filter(Boolean).slice(0,100)
  }:null;
  const requestController=new AbortController();
  let timedOut=false;
  const abortFromCaller=()=>requestController.abort(signal?.reason);
  if(signal?.aborted)abortFromCaller();
  else signal?.addEventListener('abort',abortFromCaller,{once:true});
  const timeoutId=setTimeout(()=>{timedOut=true;requestController.abort();},3000);
  console.log('Sending to ask-gpt',query);
  try{
    const requestBody={query};if(includeWorkspaceContext)Object.assign(requestBody,{responseStyle:responseStyle==='brief'?'brief':'contextual',context});
    const result=await fetch(endpoint,{method:'POST',headers:{Authorization:`Bearer ${sessionData.session.access_token}`,apikey:config.supabaseAnonKey,'Content-Type':'application/json'},body:JSON.stringify(requestBody),signal:requestController.signal});
    const data=await result.json().catch(()=>({}));
    if(!result.ok)throw Error(data?.error||'Ask AI is temporarily unavailable.');
    const response=String(data?.text||'').trim();
    if(!response)throw Error('Ask AI returned an empty response. Please try again.');
    return response;
  }catch(error){
    if(timedOut)throw Error('Jazz is taking too long to respond. Please try again.');
    throw error;
  }finally{
    clearTimeout(timeoutId);
    signal?.removeEventListener('abort',abortFromCaller);
  }
}
window.askGPT=askGPT;
function setAskGptState(surface,state){
  if(!surface)return;
  surface.dataset.aiState=state;
  setJazzAvatarSpeaking(state==='speaking');
  if(state==='thinking'||state==='speaking'||state==='idle')setDashboardJazzMicState(state);
  const canStop=state==='thinking'||state==='speaking';
  document.querySelectorAll('[data-ask-gpt-stop]').forEach(button=>{button.classList.toggle('is-active',canStop);button.classList.remove('is-stopped');clearTimeout(button._stopConfirmTimer);button.disabled=!canStop;});
  const light=surface.querySelector('[data-ask-gpt-status-light]');
  if(light){light.dataset.state=state;light.setAttribute('aria-label',state==='listening'?'Microphone is listening':state==='thinking'?'A.I. Assistant is thinking':state==='speaking'?'A.I. Assistant is speaking':'A.I. Assistant is ready');}
}
async function submitAskGPT(event){
  event.preventDefault();
  const form=event.target?.matches?.('form')?event.target:event.currentTarget?.matches?.('form')?event.currentTarget:event.target?.closest?.('form');
  const surface=form?.closest('.ask-ai-surface');
  const input=form?.querySelector('[data-ask-gpt-query],#askGptQuery');
  const status=surface?.querySelector('[data-ask-gpt-status]');
  const responsePanel=surface?.querySelector('[data-ask-gpt-response-panel]');
  const responseText=surface?.querySelector('[data-ask-gpt-response]');
  if(!input||!status||!responsePanel||!responseText||form.dataset.submitting==='true')return;
  const query=input.value.trim();
  if(!query){input.focus();status.textContent='Enter a question first.';return;}
  const archiveScope=currentJazzArchiveScope(),controller=beginAskGptRequest(surface);form.dataset.submitting='true';setAskGptState(surface,'thinking');status.textContent='Thinking…';
  try{const response=await askGPT(query,{signal:controller.signal});if(controller.signal.aborted||currentJazzArchiveScope()!==archiveScope)return;surface._lastAskGpt={question:query,response};addTodayAskGptQuestion(query,response);responseText.textContent=response;responsePanel.hidden=false;resetAskGptAudio(surface);await playAskGptAudio(surface,controller.signal);}
  catch(error){if(!controller.signal.aborted)status.textContent=askGptWasCancelled(error)?'Stopped.':error.message||'Ask AI is temporarily unavailable.';}
  finally{
    if(!controller.signal.aborted){
      if(activeAskGptController===controller){activeAskGptController=null;activeAskGptSurface=null;}
      delete form.dataset.submitting;
      if(surface.dataset.aiState!=='speaking')setAskGptState(surface,'idle');
    }
  }
}
function playBrowserSpeechFallback(surface,text){
  if(!surface||!String(text||'').trim()||!('speechSynthesis' in window))return false;
  const status=surface.querySelector('[data-ask-gpt-status]');
  window.speechSynthesis.cancel();
  const utterance=new SpeechSynthesisUtterance(String(text).trim());
  utterance.onstart=()=>{setAskGptState(surface,'speaking');setDashboardJazzMicState('speaking');if(status)status.textContent='Speaking…';};
  utterance.onend=()=>{setAskGptState(surface,'idle');setDashboardJazzMicState('idle');if(status)status.textContent='Response complete.';};
  utterance.onerror=()=>{setAskGptState(surface,'idle');setDashboardJazzMicState('idle');if(status)status.textContent='The response is ready to read.';};
  window.speechSynthesis.speak(utterance);
  return true;
}
function jazzInlineControlsMarkup(styleId,stopId){
  const contextual=pilot.workspaceData.aiResponseStyle!=='brief';
  return `<span class="jazz-inline-controls"><label class="jazz-context-toggle${contextual?' is-active':''}" for="${styleId}"><span>Context</span><input id="${styleId}" data-ask-gpt-style-toggle type="checkbox" role="switch" ${contextual?'checked':''} aria-label="Use contextual responses"><span class="jazz-context-track" aria-hidden="true"><span></span></span></label><button class="jazz-stop-button" id="${stopId}" data-ask-gpt-stop type="button" disabled aria-label="Stop Jazz response" title="Stop"><span aria-hidden="true">■</span></button></span>`;
}
function agentNotesAskGptMarkup(){
  const prefix='agentNotes';
  const pause=Number(pilot.workspaceData.aiSilenceSeconds)||5;
  return `<details class="ask-ai-surface ask-ai-compact" id="${prefix}AskGptDetails" data-ai-state="idle"><summary><img class="ask-ai-icon jazz-avatar-inline" data-jazz-avatar src="assets/images/jazz-avatar-static.png" data-static-src="assets/images/jazz-avatar-static.png" data-animated-src="assets/images/jazz-avatar.gif" alt="Jazz A.I. Assistant" width="32" height="32"><span class="jazz-agent-name"><strong>Jazz</strong><small>A.I. ASSISTANT</small></span><span class="ask-ai-status-light" data-ask-gpt-status-light data-state="idle" role="status" aria-label="A.I. Assistant is ready"></span></summary><div class="ask-ai-body"><div class="ask-ai-how-to"><strong>Try asking…</strong><div class="jazz-quick-questions" id="${prefix}AskGptStarters" data-agent-notes-starters aria-label="Starter questions">${JAZZ_STARTER_QUESTIONS.map(question=>`<button type="button" data-ask-gpt-question="${html(question)}">${html(question)}</button>`).join('')}</div></div><div class="ask-ai-panel-tools"><div class="ask-ai-settings-control"><button class="ask-ai-settings-toggle" data-ask-gpt-settings type="button" aria-expanded="false" aria-label="Jazz voice settings" title="Jazz voice settings">⚙</button><div class="ask-ai-settings-panel" data-ask-gpt-settings-panel hidden><label class="ask-ai-pause">Respond after<select data-ask-gpt-pause aria-label="Seconds of silence before the A.I. Assistant responds">${[3,5,8,10].map(seconds=>`<option value="${seconds}" ${pause===seconds?'selected':''}>${seconds}s</option>`).join('')}</select><span>of silence</span></label><label class="ask-ai-volume" for="jazzVoiceVolume">Jazz volume <output for="jazzVoiceVolume" data-jazz-volume-value>${pilot.workspaceData.jazzVoiceVolume}%</output></label><input id="jazzVoiceVolume" class="ask-ai-volume-slider" type="range" min="0" max="100" value="${pilot.workspaceData.jazzVoiceVolume}"></div></div><button class="ask-ai-close" data-ask-gpt-close type="button" aria-label="Close A.I. Assistant">×</button></div><form id="${prefix}AskGptForm"><div class="ask-ai-input-row"><label class="ask-ai-input-line" for="${prefix}AskGptQuery"><span>Ask a question</span><input id="${prefix}AskGptQuery" data-ask-gpt-query type="text" maxlength="4000" autocomplete="off" placeholder="Type a question and press Enter"></label>${jazzInlineControlsMarkup("agentNotesResponseStyle","agentNotesAskGptStop")}<button class="jazz-command-mic ask-ai-mic" id="${prefix}AskGptMic" data-ask-gpt-mic type="button" data-mic-state="${jazzMicState}" aria-pressed="${jazzVoiceEnabled}" aria-label="Jazz voice">🎙</button><button class="button ask-ai-save" id="${prefix}AskGptSave" data-ask-gpt-save type="button">Save to Notes</button></div><div class="ask-ai-status pilot-muted" data-ask-gpt-status role="status" aria-live="polite">Ready for your question.</div></form><section class="ask-ai-response" data-ask-gpt-response-panel hidden><p data-ask-gpt-response></p><audio data-ask-gpt-audio preload="none" hidden></audio></section><section class="ask-ai-today"><h4>Recent Jazz Replies</h4><p class="pilot-muted" data-ask-gpt-today-note></p><div data-ask-gpt-today><p class="pilot-muted">No replies in the last 24 hours.</p></div></section></div></details>`;
}
async function saveAskGptPause(event){
  const seconds=Number(event.target.value);
  if(![3,5,8,10].includes(seconds))return;
  pilot.workspaceData.aiSilenceSeconds=seconds;
  document.querySelectorAll('[data-ask-gpt-pause]').forEach(select=>{select.value=String(seconds);});
  await persistWorkspace();
}
function renderJazzVoiceVolume(){
  const volume=pilot.workspaceData.jazzVoiceVolume;
  const slider=$('jazzVoiceVolume');
  if(slider)slider.value=String(volume);
  const label=document.querySelector('[data-jazz-volume-value]');
  if(label)label.value=volume+'%';
  const surface=$('agentNotesAskGptDetails');
  for(const audio of [surface?._askGptAudio,surface?.querySelector('[data-ask-gpt-audio]'),demoJazzAudio]){
    if(audio)audio.volume=volume/100;
  }
}
function resetAskGptAudio(surface){
  if(!surface)return;
  const fallbackAudio=surface.querySelector('[data-ask-gpt-audio]');
  if(surface._askGptAudioController){surface._askGptAudioController.abort();surface._askGptAudioController=null;}
  if(surface._askGptAudio){surface._askGptAudio.onplaying=null;surface._askGptAudio.onended=null;surface._askGptAudio.onerror=null;surface._askGptAudio.pause();surface._askGptAudio.removeAttribute('src');surface._askGptAudio.load();surface._askGptAudio=null;}
  if(fallbackAudio){fallbackAudio.onplaying=null;fallbackAudio.onpause=null;fallbackAudio.pause();fallbackAudio.removeAttribute('src');fallbackAudio.removeAttribute('controls');fallbackAudio.load();fallbackAudio.hidden=true;}
  if(surface._askGptAudioUrl)URL.revokeObjectURL(surface._askGptAudioUrl);
  surface._askGptAudioUrl='';surface._askGptAudioResponse='';
}
async function playAskGptAudio(surface,signal){
  const fallbackAudio=surface?.querySelector('[data-ask-gpt-audio]'),status=surface?.querySelector('[data-ask-gpt-status]'),text=String(surface?._lastAskGpt?.response||'').trim();
  if(!surface||!fallbackAudio||!status||!text)return;
  if(pilot.demo||!jazzVoiceEnabled){status.textContent='Response ready to read.';return false;}
  status.textContent='Preparing voice response…';
  const audioController=new AbortController();surface._askGptAudioController=audioController;
  try{
    const client=await ensureClient(),{data,error}=await client.auth.getSession();
    signal.throwIfAborted();
    audioController.signal.throwIfAborted();
    if(error||!data.session)throw error||Error('Sign in again to play audio.');
    const audioEndpoint=`${String(config.supabaseUrl).replace(/\/$/,'')}/functions/v1/generate-medicare-minute`;
    console.log('[Agent Rise AI voice] Fetch starting:',{endpoint:audioEndpoint,text,characterCount:text.length,publish:false});
    let response;
    try{
      response=await fetch(audioEndpoint,{method:'POST',headers:{Authorization:`Bearer ${data.session.access_token}`,apikey:config.supabaseAnonKey,'Content-Type':'application/json'},body:JSON.stringify({text,script:text,publish:false}),signal:audioController.signal});
      console.log('[Agent Rise AI voice] Fetch completed:',{ok:response.ok,status:response.status,statusText:response.statusText,contentType:response.headers.get('content-type')});
    }catch(fetchError){if(!audioController.signal.aborted)console.error('[Agent Rise AI voice] Fetch threw an error:',fetchError);throw fetchError;}
    if(!response.ok){const errorText=await response.text();console.error('[Agent Rise AI voice] generate-medicare-minute rejected the request:',{status:response.status,statusText:response.statusText,errorText});let message=`Audio request failed (${response.status}).`;try{message=JSON.parse(errorText).error||message;}catch{if(errorText)message=`${message} ${errorText.slice(0,300)}`;}throw Error(message);}
    const blob=await response.blob();
    signal.throwIfAborted();
    audioController.signal.throwIfAborted();
    if(!blob.size)throw Error('Voice generation returned an empty audio file.');
    console.log('[Agent Rise AI voice] Audio blob received:',{type:blob.type,size:blob.size});
    surface._askGptAudioUrl=URL.createObjectURL(blob);surface._askGptAudioResponse=text;
    const audio=new Audio(surface._askGptAudioUrl);surface._askGptAudio=audio;audio.preload='auto';audio.volume=pilot.workspaceData.jazzVoiceVolume/100;
    audio.onplaying=()=>{setAskGptState(surface,'speaking');setDashboardJazzMicState('speaking');status.textContent='Speaking…';};
    audio.onended=()=>{setAskGptState(surface,'idle');setDashboardJazzMicState('idle');status.textContent='Response complete.';};
    audio.onerror=()=>{console.error('[Agent Rise AI voice] Audio object playback failed.',audio.error);setAskGptState(surface,'idle');setDashboardJazzMicState('idle');status.textContent='Audio playback is unavailable right now.';};
    setAskGptState(surface,'speaking');status.textContent='Speaking…';await audio.play();return true;
  }catch(error){if(signal.aborted||!jazzVoiceEnabled||askGptWasCancelled(error))return false;console.error('[Agent Rise AI voice] Playback pipeline failed:',error);setAskGptState(surface,'idle');if(surface._askGptAudioUrl){fallbackAudio.volume=pilot.workspaceData.jazzVoiceVolume/100;fallbackAudio.src=surface._askGptAudioUrl;fallbackAudio.hidden=false;fallbackAudio.setAttribute('controls','');fallbackAudio.onplaying=()=>{setAskGptState(surface,'speaking');status.textContent='Speaking…';};fallbackAudio.onpause=()=>{setAskGptState(surface,'idle');status.textContent=fallbackAudio.ended?'Response complete.':'Paused.';};}status.textContent=error.name==='NotAllowedError'?'Audio is ready. Tap play to hear the response.':error.message||'Audio playback is unavailable right now.';return false;}
  finally{if(surface._askGptAudioController===audioController)surface._askGptAudioController=null;}
}
async function saveAskGptToNotes(button){
  const surface=button.closest('.ask-ai-surface'),status=surface?.querySelector('[data-ask-gpt-status]'),entry=surface?._lastAskGpt;
  if(!surface||!status)return;
  if(!entry){status.textContent='Ask Jazz a question before saving.';return;}
  if(pilot.demo){requestDemoSignIn();return;}
  const text=`Question: ${entry.question}\n\nA.I. Assistant:\n${entry.response}`,now=iso();
  ['agentNoteText','dashboardAgentNoteText'].forEach(id=>{const field=$(id);if(field)field.value=[field.value.trim(),text].filter(Boolean).join('\n\n');});
  button.disabled=true;status.textContent='Saving to Agent Notes…';
  try{pilot.workspaceData.agentNotes.unshift({id:uid(),text,appTitle:'Jazz A.I. Assistant',createdAt:now,updatedAt:now});const saved=await persistWorkspace();renderAgentNotes();status.textContent=saved?'Saved to Agent Notes.':'Note remains in this session until the account reconnects.';if(saved){const original=button.textContent;button.textContent='Saved!';button.classList.add('is-saved');setTimeout(()=>{button.textContent=original;button.classList.remove('is-saved');},1600);}}
  catch(error){status.textContent=error.message||'The response could not be saved.';}
  finally{button.disabled=false;}
}
async function captureAskGptQuestion(button){
  if(!button)return;
  const dashboard=button.id==='jazzCommandMic';
  const surface=$('agentNotesAskGptDetails');
  const form=surface?.querySelector('form');
  const input=dashboard?$('jazzCommandInput'):surface?.querySelector('[data-ask-gpt-query]');
  const status=surface?.querySelector('[data-ask-gpt-status]');
  if(!input||(!dashboard&&!form))return;

  if(jazzVoiceEnabled){
    jazzVoiceEnabled=false;
    jazzCaptureController?.abort();
    const voiceActive=surface?._askGptAudioController||jazzMicState==='speaking';
    if(voiceActive){
      resetAskGptAudio(surface);
      window.speechSynthesis?.cancel();
    }
    if(voiceActive||jazzMicState==='recording'){
      setAskGptState(surface,'idle');
      input.placeholder=dashboard?'Ask or tell Jazz':'Type a question and press Enter';
      if(status)status.textContent='Voice off. Type a question for a text reply.';
    }
    setDashboardJazzMicState(jazzMicState);
    return;
  }

  if(!pilot.demo&&!pilot.user){requestDemoSignIn();return;}
  jazzVoiceEnabled=true;
  setDashboardJazzMicState(jazzMicState);
  if(pilot.demo||activeAskGptController||jazzMicState==='speaking'||activeVoiceCapture)return;

  const controller=new AbortController();
  jazzCaptureController=controller;
  const pause=Number(pilot.workspaceData.aiSilenceSeconds)||5;
  setAskGptState(surface,'listening');
  setDashboardJazzMicState('recording');
  input.placeholder='Listening…';
  if(status)status.textContent='Listening…';

  let transcript;
  try{
    transcript=await captureVoiceInput({
      silenceMs:pause*1000,
      signal:controller.signal,
      onTranscript:value=>{if(value)input.value=value;}
    });
  }catch(error){
    if(!controller.signal.aborted){
      if(dashboard)notify(error.message||'Speech-to-text is unavailable right now.',true);
      else if(status)status.textContent=error.message||'Speech-to-text is unavailable right now.';
    }
  }finally{
    if(jazzCaptureController===controller){
      jazzCaptureController=null;
      if(jazzMicState==='recording')setAskGptState(surface,'idle');
      if(input.placeholder==='Listening…')input.placeholder=dashboard?'Ask or tell Jazz':'Type a question and press Enter';
    }
  }
  if(controller.signal.aborted)return;
  if(!transcript){
    if(transcript===''&&status)status.textContent='No speech was captured.';
    return;
  }
  input.value=transcript;
  if(dashboard)await submitDashboardJazzQuery(transcript);
  else form.requestSubmit();
}
function setDashboardJazzMicState(state='idle'){
  jazzMicState=state;
  document.querySelectorAll('#jazzCommandMic,[data-ask-gpt-mic]').forEach(button=>{
    button.dataset.micState=state;
    button.setAttribute('aria-pressed',String(jazzVoiceEnabled));
    button.title=jazzVoiceEnabled?'Turn Jazz voice off':'Turn Jazz voice on';
  });
}
function removeDashboardJazzReply(reply){
  if(!reply)return;
  clearTimeout(reply.archiveCueTimer);
  clearTimeout(reply.dismissTimer);
  reply.remove();
}
function showDashboardJazzReply(input,message,{archived=false,pending=false}={}){
  const bar=input.closest('.jazz-command-bar');
  if(!bar){notify(message);return;}
  removeDashboardJazzReply($('dashboardJazzReply'));
  const reply=document.createElement('div');
  reply.id='dashboardJazzReply';
  reply.className='pilot-notice jazz-dashboard-reply';
  reply.dataset.pending=String(pending);
  reply.setAttribute('role','status');
  const text=document.createElement('p');
  text.textContent=message;
  reply.append(text);
  bar.after(reply);
  if(pending)return;
  const words=message.trim().split(/\s+/).length;
  const readingTime=Math.max(8000,Math.min(45000,words*275));
  if(archived){
    reply.archiveCueTimer=setTimeout(()=>{
      const cue=document.createElement('small');
      cue.className='jazz-dashboard-archive-cue';
      cue.textContent='Archived: Agent Notes';
      reply.append(cue);
      reply.classList.add('is-dismissing');
    },readingTime);
  }
  reply.dismissTimer=setTimeout(()=>removeDashboardJazzReply(reply),readingTime+(archived?2200:0));
}
async function submitDashboardJazzQuery(value){
  const input=$('jazzCommandInput'),surface=$('agentNotesAskGptDetails');
  const query=String(value??input?.value??'').trim();
  if(!input||!query)return input?.focus();
  if(input.disabled)return;
  const archiveScope=currentJazzArchiveScope();
  if(pilot.demo){
    const response=await askGPT(query);
    if(currentJazzArchiveScope()!==archiveScope)return;
    addTodayAskGptQuestion(query,response);
    showDashboardJazzReply(input,response,{archived:true});
    return;
  }
  if(!pilot.user){requestDemoSignIn();return;}
  if(!surface){notify('Jazz is temporarily unavailable.',true);return;}
  const status=surface.querySelector('[data-ask-gpt-status]'),responsePanel=surface.querySelector('[data-ask-gpt-response-panel]'),responseText=surface.querySelector('[data-ask-gpt-response]');
  if(!status||!responsePanel||!responseText)return notify('Jazz is temporarily unavailable.',true);
  const controller=beginAskGptRequest(surface);
  input.disabled=true;input.value='';input.placeholder='Jazz is thinking…';setDashboardJazzMicState('thinking');setAskGptState(surface,'thinking');status.textContent='Thinking…';
  showDashboardJazzReply(input,'Jazz is thinking…',{pending:true});
  try{
    const response=await askGPT(query,{signal:controller.signal});
    if(controller.signal.aborted||currentJazzArchiveScope()!==archiveScope)return;
    surface._lastAskGpt={question:query,response};addTodayAskGptQuestion(query,response);responseText.textContent=response;responsePanel.hidden=false;resetAskGptAudio(surface);showDashboardJazzReply(input,response,{archived:true});
    input.disabled=false;input.placeholder='Ask or tell Jazz';
    await playAskGptAudio(surface,controller.signal);
  }catch(error){if(controller.signal.aborted)return;setAskGptState(surface,'idle');if(!askGptWasCancelled(error))showDashboardJazzReply(input,error.message||'Jazz is temporarily unavailable.');else status.textContent='Stopped.';}
  finally{
    if(!controller.signal.aborted){
      if(activeAskGptController===controller){activeAskGptController=null;activeAskGptSurface=null;}
      const stillSpeaking=Boolean(surface._askGptAudio&&!surface._askGptAudio.paused&&!surface._askGptAudio.ended)||Boolean(window.speechSynthesis?.speaking);
      if(!stillSpeaking)setAskGptState(surface,'idle');
      input.disabled=false;input.placeholder='Ask or tell Jazz';
    }
  }
}
function captureDashboardJazzQuestion(){
  return captureAskGptQuestion($('jazzCommandMic'));
}
const passwordChecks={length:value=>value.length>=12,upper:value=>/[A-Z]/.test(value),lower:value=>/[a-z]/.test(value),number:value=>/\d/.test(value),symbol:value=>/[!@#$%^&*]/.test(value)};
function validPassword(value){return Object.values(passwordChecks).every(check=>check(value));}
function updatePasswordRules(input,scope){const value=input.value;document.querySelectorAll(`[data-password-rules="${scope}"] [data-rule]`).forEach(item=>item.classList.toggle('is-valid',passwordChecks[item.dataset.rule](value)));}
function showAuthView(name='signin'){if(name==='landing')name='signin';if(name==='signup')syncSignupTrialCopy();const views={signin:'authSignIn',signup:'authSignup',forgot:'authForgot',recovery:'authRecovery'};Object.entries(views).forEach(([key,id])=>{const view=$(id);if(view)view.hidden=key!==name;});if(!pilot.demo)$('demoBanner').hidden=true;if(!$('accountDialog').open)$('accountDialog').showModal();}
function showAccountError(e){const alreadyRegistered=e?.code==='user_already_exists'||/user already registered/i.test(String(e?.message||''));if(alreadyRegistered){const email=signupEmailValue();showAuthView('signin');if(email)$('loginEmail').value=email;$('accountState').textContent='An account already exists for this email. Sign in with your password, or close this window to cancel.';notify('This email already has an account. Please sign in instead.');return;}showAuthView('signin');const invalid=e?.code==='invalid_credentials',message=invalid?'Email or password not recognized. Check both entries or use Reset password.':e.message||String(e);$('accountState').textContent=message;notify(invalid?'Sign-in was not completed. Use Reset password if needed.':'Account error: '+message,true);if(!invalid)reportError('Supabase account failure',e);}
function normalizeAccountEmail(value){return String(value||'').replace(/\s+/g,'').trim().toLowerCase();}
function signupEmailValue(){return normalizeAccountEmail($('signupEmail').value);}
function isFutureJwtError(error){return error?.code==='PGRST303'&&/JWT issued at future/i.test(String(error?.message||''));}
async function loadWorkspaceWithSessionRecovery(){
  let result=await pilot.db.rpc('load_agent_workspace');
  if(!isFutureJwtError(result.error))return result;
  notify('Refreshing secure session…');
  await new Promise(resolve=>setTimeout(resolve,1500));
  const refreshed=await pilot.db.auth.refreshSession();
  if(refreshed.error)throw refreshed.error;
  await new Promise(resolve=>setTimeout(resolve,1000));
  result=await pilot.db.rpc('load_agent_workspace');
  return result;
}
async function authenticate(kind){const form=$(kind==='signup'?'signupForm':'connectionForm'),submit=form?.querySelector('button[type="submit"]');try{if(submit){submit.disabled=true;submit.textContent=kind==='signup'?'Creating account…':'Signing in…';}$('accountState').textContent=kind==='signup'?'Creating your secure account…':'Checking your account…';if(pilot.dirty&&!pilot.demo){const message='Save or export pending changes before switching accounts.';window.arTrackGuard?.('authenticate()',message);throw Error(message);}const db=await ensureClient();const signup=kind==='signup',email=signup?signupEmailValue():normalizeAccountEmail($('loginEmail').value),password=$(signup?'signupPassword':'loginPassword').value;if(!email)throw Error('Enter your email.');if(signup&&!validPassword(password))throw Error('Your password must meet every rule shown.');const redirect=location.origin;if(!/^https?:/.test(redirect))throw Error('Open Agent Rise through its HTTP(S) site for account sign-in.');const result=signup?await db.auth.signUp({email,password,options:{emailRedirectTo:redirect}}):await db.auth.signInWithPassword({email,password});if(result.error)throw result.error;if(result.data?.session){pilot.demo=false;pilot.demoProspects=[];pilot.demoCalls=[];pilot.demoCarriers=[];pilot.demoTraining=[];pilot.demoTripIncentives=[];await loadAccount(result.data.session.user);}else{$('accountState').textContent='Check your email to confirm your account.';showAuthView('signin');}$(signup?'signupPassword':'loginPassword').value='';}catch(e){showAccountError(e);}finally{if(submit){submit.disabled=false;submit.textContent=kind==='signup'?'Create account':'Sign In';}}}
async function sendMagicLink(){const button=$('magicLinkSignIn'),state=$('accountState');try{const email=normalizeAccountEmail($('loginEmail').value);if(!email)throw Error('Enter your email first.');if(button){button.disabled=true;button.textContent='Sending sign-in link…';}state.textContent='Sending your secure sign-in link…';const db=await ensureClient();const {error}=await db.auth.signInWithOtp({email,options:{shouldCreateUser:false}});if(error)throw error;state.textContent=`Check your email at ${email} for your secure sign-in link.`;notify('Sign-in link sent. Check your email.');}catch(error){state.textContent=error?.message||'The sign-in link could not be sent.';reportError('Magic Link sign-in failed',error);}finally{if(button){button.disabled=false;button.textContent='Email me a sign-in link';}}}
async function sendPasswordReset(){const button=$('forgotForm')?.querySelector('button[type="submit"]');try{const email=normalizeAccountEmail($('forgotEmail').value);if(!email)throw Error('Enter your email.');if(button){button.disabled=true;button.textContent='Sending…';}const db=await ensureClient();const {error}=await db.auth.resetPasswordForEmail(email,{redirectTo:`${window.location.origin}${window.location.pathname}`});if(error)throw error;$('forgotState').hidden=false;$('forgotState').textContent=`Reset link sent to ${email}. Check spam or junk if it does not arrive.`;}catch(e){$('forgotState').hidden=false;$('forgotState').textContent='We could not send that link. Check the complete email address and try again.';reportError('Password reset request failed',e);}finally{if(button){button.disabled=false;button.textContent='Send reset link';}}}
async function completePasswordRecovery(){const password=$('recoveryPassword').value,stateMessage=$('recoveryState'),submit=$('recoveryForm')?.querySelector('button[type="submit"]');stateMessage.hidden=false;if(!validPassword(password))return stateMessage.textContent='Your password must meet every rule shown.';try{if(submit){submit.disabled=true;submit.textContent='Updating…';}const db=await ensureClient();const sessionResult=await db.auth.getSession();if(sessionResult.error)throw sessionResult.error;if(!sessionResult.data.session)throw Error('Your reset session has expired. Request a new reset link.');const {data,error}=await db.auth.updateUser({password});if(error)throw error;if(!data?.user)throw Error('Supabase did not confirm the password update.');$('recoveryPassword').value='';stateMessage.textContent='Password updated successfully. Opening your dashboard…';$('recoveryRetry').hidden=true;history.replaceState(null,'',`${location.pathname}${location.search}`);await loadAccount(data.user);notify('Your password has been updated.');}catch(e){stateMessage.textContent=e?.message||'This reset link has expired or was already used. Request a new link and try again.';$('recoveryRetry').hidden=false;reportError('Password recovery failed',e);}finally{if(submit){submit.disabled=false;submit.textContent='Update password';}}}
let demoJazzAudio=null;
function syncDemoJazzAudioControls(){
  if(!pilot.demo&&demoJazzAudio)demoJazzAudio.pause();
  document.querySelectorAll('[data-jazz-avatar]').forEach(avatar=>{
    if(pilot.demo){
      avatar.setAttribute('role','button');
      avatar.tabIndex=0;
      avatar.setAttribute('aria-label','Hear from Jazz');
      avatar.title='Hear from Jazz';
    }else if(avatar.getAttribute('aria-label')==='Hear from Jazz'){
      for(const name of ['role','tabindex','aria-label','title'])avatar.removeAttribute(name);
    }
  });
}
async function playDemoJazzAudio(event){
  const avatar=event.target.closest?.('[data-jazz-avatar]');
  if(!pilot.demo||!avatar)return;
  if(event.type==='keydown'&&(event.repeat||!['Enter',' '].includes(event.key)))return;
  event.preventDefault();
  event.stopPropagation();
  try{
    demoJazzAudio??=new Audio('/rss/assets/audio/jazz-takes5.mp3');
    demoJazzAudio.volume=pilot.workspaceData.jazzVoiceVolume/100;
    demoJazzAudio.currentTime=0;
    await demoJazzAudio.play();
  }catch(error){
    console.error('Jazz demo audio failed:',error);
    notify('Jazz audio could not play. Please try again.',true);
  }
}
function loadDemoWorkspace(){
  try{
    clearSavedImportPreview();
    setMarketingLandingVisible(false);
    pilot.demo=true;
    pilot.trialActive=false;
    pilot.loaded=true;
    pilot.saving=false;
    pilot.saveAgain=false;
    const now=Date.now(),day=n=>new Date(now+n*86400000).toISOString();
    let sampleNumber=0;const sample=(first,last,status,extra={})=>normalizeProspect({id:uid(),firstName:first,lastName:last,phone:'555-010-'+String(++sampleNumber).padStart(2,'0'),email:`${first.toLowerCase()}.${last.toLowerCase()}@example.com`,product:'Medicare Advantage',source:'Agent Rise Demo',leadPool:'Active Journey',qualificationStatus:'Potential Prospect',marketingEligibility:'Active Insurance Prospect',clientStatus:'Prospect',policyStatus:'None',ptcSource:'Beneficiary Initiated',ptcSignedDate:todayIsoDate(),soaCompleted:'Yes',soaDate:todayIsoDate(),soaMethod:'Electronic Record',status,createdAt:day(-2),...extra});
    state.prospects=[];
    state.prospects.push(sample('Avery','Brooks','New Lead',{leadPool:'New Lead Pool'}),sample('Jordan','Lee','Contacted'),sample('Morgan','Diaz','Contacted',{appointmentDate:day(2)}),sample('Taylor','Reed','Application'),sample('Casey','Grant','Client',{leadPool:'Client Service & Review',clientStatus:'Active Client',policyStatus:'Active'}),sample('Riley','Stone','New Lead',{leadPool:'Do Not Contact',clientStatus:'Do Not Contact',marketingEligibility:'Do Not Market'}));
    state.prospects=state.prospects.filter(prospect=>!isExcludedDemoContact(prospect));
    pilot.calls=[{id:uid(),prospectId:state.prospects[1].id,phoneNumber:state.prospects[1].phone,direction:'outbound',duration:245,calledAt:day(-1),outcome:'Reached',notes:'Reviewed coverage goals.'},{id:uid(),prospectId:state.prospects[2].id,phoneNumber:state.prospects[2].phone,direction:'outbound',duration:180,calledAt:day(0),outcome:'Appointment Set',notes:'Appointment scheduled.'}];
    pilot.carriers=[{id:uid(),carrierName:'Sample Health',products:'Medicare Advantage',statesAvailable:'TX, LA',contractingPath:'Direct',writingNumber:'DEMO-100',commissionInitial:694,commissionRenewal:347,appointmentDeadline:'',jitAvailable:'Yes',portalLink:'',notes:'Sample carrier for demonstration.'},{id:uid(),carrierName:'Coastal Senior Life',products:'Final Expense',statesAvailable:'LA, MS, TX',contractingPath:'FMO',writingNumber:'DEMO-214',commissionInitial:110,commissionRenewal:5,appointmentDeadline:'',jitAvailable:'Yes',portalLink:'',notes:'Sample final expense carrier.'},{id:uid(),carrierName:'Bayou Prescription Plans',products:'PDP',statesAvailable:'LA',contractingPath:'IMO',writingNumber:'DEMO-305',commissionInitial:100,commissionRenewal:50,appointmentDeadline:'',jitAvailable:'Yes',portalLink:'',notes:'Sample prescription drug plan carrier.'}];
    trainingAppointments=[{id:uid(),createdAt:iso(),type:'Product Training',title:'Medicare Advantage Launch Workshop',date:todayIsoDate(),time:'10:00',duration:60,location:'Agent Rise Training Room',notes:'Sample training appointment.'}];
    pilot.events=[{id:uid(),prospectId:state.prospects[2].id,type:'appointment-set',occurredAt:day(0)},{id:uid(),prospectId:state.prospects[3].id,type:'application',occurredAt:day(-1)},{id:uid(),prospectId:state.prospects[4].id,type:'close',occurredAt:day(-1)}];
    pilot.workspaceData=normalizeWorkspaceData({appearanceTheme:'sky-view-day',dailyGoal:5,goalTargets:{leads:5,calls:10,closes:1,incentiveName:'Demo Carrier Coastal Retreat',incentiveCloses:5},agentNotes:[{id:uid(),text:'Review Morgan Diaz before the upcoming appointment and confirm preferred pharmacy.',appTitle:'Demo Daily Plan',createdAt:day(-1),updatedAt:day(-1)}],dailyTasks:[{id:uid(),text:'Call two new Medicare leads',date:todayIsoDate(),completed:false,createdAt:day(0)},{id:uid(),text:'Review carrier certification deadline',date:todayIsoDate(),completed:true,createdAt:day(0)},{id:uid(),text:'Send appointment reminder to Morgan Diaz',date:todayIsoDate(),completed:false,createdAt:day(0)}],tomorrowPlans:[{id:uid(),date:new Date(now+86400000).toISOString().slice(0,10),text:'Follow up with Jordan Lee and prepare the comparison worksheet.',createdAt:day(0)}],calendarEvents:[{id:'demo-calendar-1',title:'Client review — Morgan Diaz',start:new Date(now+2*3600000).toISOString(),end:new Date(now+3*3600000).toISOString(),location:'Video meeting',calendarIndex:0,category:'Work'},{id:'demo-calendar-2',title:'Carrier certification webinar',start:new Date(now+5*3600000).toISOString(),end:new Date(now+6*3600000).toISOString(),location:'Online',calendarIndex:1,category:'Work'}],latestRssHeadline:'CMS releases a new agent compliance update',latestRssPublishedAt:iso(),notificationStatus:'new',notificationMessageWaiting:true,tripIncentives:[{id:uid(),name:'Coastal Retreat',qualifyingPeriod:'October–December',amount:'5 applications',notificationDate:new Date(now+7*86400000).toISOString().slice(0,10)}]});
    state.appearanceTheme=pilot.workspaceData.appearanceTheme;
    state.preferredAgentName='Demo Agent';pilot.dirty=false;previousProspects=new Map(state.prospects.map(p=>[p.id,structuredClone(p)]));
    if($('accountDialog')?.open)$('accountDialog').close();
    document.body.classList.add('is-demo');document.body.classList.remove('is-signed-in');
    redraw();
    $('demoBanner').hidden=false;
    scheduleDemoSignInPrompt();
    notify('Demo mode • sign in to save your work.');
  }catch(e){
    console.error('Demo entry failed:',e);
    pilot.demo=false;pilot.loaded=false;pilot.saving=false;pilot.saveAgain=false;
    const message='The demo could not open. Please refresh and try again.';
    showMarketingLanding();
    notify(message,true);reportError('Demo entry failed',e);
  }
}
function removeSignedInDemoData(data){
  const demoProspectIds=new Set(data.prospects.filter(item=>String(item.source||'').toLowerCase()==='agent rise demo').map(item=>item.id));
  data.prospects=data.prospects.filter(item=>!demoProspectIds.has(item.id));
  data.calls=(data.calls||[]).filter(item=>!demoProspectIds.has(item.prospectId)&&!/^demo[-_ ]/i.test(String(item.id||'')));
  data.carriers=(data.carriers||[]).filter(item=>!/^demo[-_ ]/i.test(String(item.writingNumber||item.id||''))&&!/^sample carrier/i.test(String(item.notes||'')));
  data.training=(data.training||[]).filter(item=>!/^sample training/i.test(String(item.notes||''))&&!(item.title==='Medicare Advantage Launch Workshop'&&item.location==='Agent Rise Training Room'));
  data.events=(data.events||[]).filter(item=>!demoProspectIds.has(item.prospectId)&&!/^demo[-_ ]/i.test(String(item.id||'')));
  const workspace=data.profile?.workspaceData;
  if(workspace){workspace.tripIncentives=(workspace.tripIncentives||[]).filter(item=>!/^demo\b/i.test(String(item.name||item.title||item.id||'')));if(/^demo\b/i.test(String(workspace.goalTargets?.incentiveName||'')))workspace.goalTargets={...workspace.goalTargets,incentiveName:''};}
  return data;
}
let loadingAccount=false;
async function loadAccount(user){
  if(loadingAccount)return;loadingAccount=true;try{
    if(state.savedImportScope?.ownerId!==user.id)clearSavedImportPreview();
    const guestBackup=null;pilot.demo=false;pilot.demoProspects=[];pilot.demoCalls=[];pilot.demoCarriers=[];pilot.demoTraining=[];pilot.demoTripIncentives=[];
    const result=await loadWorkspaceWithSessionRecovery();if(result.error)throw result.error;
    const data=removeSignedInDemoData(migrateBackup(result.data));state.prospects=data.prospects;state.resourceGroups=data.resourceGroups;trainingAppointments=data.training;pilot.calls=data.calls;pilot.carriers=data.carriers;pilot.events=data.events;state.preferredAgentName=data.profile?.preferredAgentName||'';pilot.workspaceData=normalizeWorkspaceData(data.profile?.workspaceData);calendarSessionKey='';calendarLoadPromise=null;pilot.calendarErrors={};state.appearanceTheme=normalizeAppearanceTheme(pilot.workspaceData.appearanceTheme||data.profile?.appearanceTheme);pilot.workspaceData.appearanceTheme=state.appearanceTheme;state.skipRemoveImportWarning=!!data.profile?.skipRemoveImportWarning;pilot.user=user;await Promise.all([loadSoaRecords(),loadServerEntitlements()]);
    pilot.revision=revisionValue(result.data.revision);pilot.user=user;pilot.demo=false;pilot.trialActive=trialDaysRemaining()>0;pilot.loaded=true;pilot.dirty=false;clearDemoSignInPrompt();setMarketingLandingVisible(false);document.body.classList.remove('is-demo');document.body.classList.add('is-signed-in');initSoftProtection();previousProspects=new Map(state.prospects.map(p=>[p.id,structuredClone(p)]));let guestSaved=true;if(guestBackup)guestSaved=await mergeBackup(guestBackup);else redraw();$('demoBanner').hidden=true;$('accountState').textContent=`Signed in as ${user.email}`;$('menuAccountState').textContent=`Signed in as ${user.email}`;renderAccountBar();$('accountDialog').close();if(guestBackup&&guestSaved)notify('Preview work saved to '+user.email);refreshNotificationIndicator();void loadSavedCalendars().catch(error=>console.warn('Calendar feeds could not refresh:',error));offerMigration();
  }finally{loadingAccount=false;}
}
function clearAccount(){clearSavedImportPreview();state.prospects=[];state.resourceGroups=[];trainingAppointments=[];pilot.calls=[];pilot.carriers=[];pilot.events=[];pilot.soaRecords=[];pilot.soaCarrierForms=[];pilot.jitMasterCarriers=[];todayAskGptQuestions=[];pilot.serverEntitlements={tier:'trial',status:'inactive',proAccess:false,isAdmin:false};pilot.workspaceData=normalizeWorkspaceData({appearanceTheme:'sky-view-day',dailyGoal:5});calendarSessionKey='';calendarLoadPromise=null;pilot.calendarErrors={};state.preferredAgentName='';state.appearanceTheme='sky-view-day';pilot.user=null;pilot.loaded=false;pilot.demo=false;pilot.trialActive=false;pilot.dirty=false;pilot.revision=0;clearDemoSignInPrompt();document.body.classList.remove('is-signed-in','is-demo');initSoftProtection();previousProspects.clear();$('rcHost').replaceChildren();pilot.rcAuthorized=false;pilot.rcReady=false;$('demoBanner').hidden=true;redraw();$('accountState').textContent='Sign in to load your account.';$('menuAccountState').textContent='Sign in to save across devices.';renderAccountBar();showMarketingLanding();}
async function persistWorkspace() {
    if (!pilot.loaded) {
        pilot.dirty = true;
        notify('Not saved. Connect an account first or export a backup.', true);
        return false;
    }
    if (pilot.demo) {
        return requestDemoSignIn();
    }
    trackChanges();
    pilot.dirty = true;
    renderActivityStrip();
    renderNotificationIndicator();

    if (pilot.saving) {
        pilot.saveAgain = true;
        return false;
    }

    pilot.saving = true;
    let ok = false;
    const MAX_ATTEMPTS = 3;

    try {
        do {
            pilot.saveAgain = false;
            let attempt = 0;
            let succeeded = false;

            while (attempt < MAX_ATTEMPTS && !succeeded) {
                attempt++;
                const data = snapshot();
                const expectedRevision = revisionValue(pilot.revision);

                if (attempt === 1) notify('Saving…');

                const result = await pilot.db.rpc('save_agent_workspace', {
                    payload: data,
                    expected_revision: expectedRevision
                });

                if (result.error) {
                    const msg = String(result.error.message || '');
                    const isStale =
                        /Account changed/i.test(msg) ||
                        /expected_revision/i.test(msg) ||
                        /revision/i.test(msg);

                    if (isStale && attempt < MAX_ATTEMPTS) {
                        const fresh = await pilot.db.rpc('load_agent_workspace');
                        if (!fresh.error && fresh.data && fresh.data.revision != null) {
                            pilot.revision = revisionValue(fresh.data.revision);
                            notify('Syncing latest changes…');
                            continue;
                        }
                    }
                    throw result.error;
                }

                pilot.revision = revisionValue(result.data);
                succeeded = true;
                ok = true;
            }

            if (!succeeded) {
                throw new Error('Save failed after ' + MAX_ATTEMPTS + ' attempts.');
            }
        } while (pilot.saveAgain);

        pilot.dirty = false;
        pilot.lastSaved = new Date();
        notify('Last saved ' + pilot.lastSaved.toLocaleTimeString());
    } catch (e) {
        if (!ok) pilot.dirty = true;
        notify('Not saved: ' + (e.message || e) + ' • Retry or export a backup before leaving.', true);
        reportError('Supabase save failed', e);
    } finally {
        pilot.saving = false;
    }
    return ok;
}
let legacyImport=null;
function offerMigration(){try{const marker=`agentRiseMigration:${pilot.user.id}`;if(localStorage.getItem(marker))return;const raw=localStorage.getItem(STORAGE_KEY);if(!raw)return;const data=migrateBackup(JSON.parse(raw));if(!data.prospects.length&&!data.resourceGroups.length)return;data.training=JSON.parse(localStorage.getItem(TRAINING_STORAGE_KEY)||'[]');legacyImport={data,marker};$('migrationSummary').textContent=`We found ${data.prospects.length} existing contacts in this browser. Import them to your account?`;$('migrationDialog').showModal();}catch(e){notify('Existing browser data was left untouched: '+e.message,true);}}
let currentCall=null;
function openCallLog(id,details={}){const p=state.prospects.find(p=>p.id===id);if(!pilot.loaded)return $('accountDialog').showModal();if(!p)return alert('The prospect is no longer available.');if($('callDialog').open){pilot.pendingLogs.push({id,details});return;}currentCall={id:uid(),prospectId:id,phoneNumber:p.phone||'',direction:'outbound',duration:0,calledAt:iso(),...details};$('callPerson').textContent=fullName(p)+' • '+phoneDisplay(currentCall.phoneNumber).text;$('callForm').reset();$('callAppointmentWrap').hidden=true;$('callAppointment').required=false;$('callDialog').showModal();$('callOutcome').focus();}
async function saveCall(e){e.preventDefault();if(!$('callOutcome').value)return $('callOutcome').focus();const p=state.prospects.find(p=>p.id===currentCall.prospectId);if(!p)return alert('Prospect was removed.');const c={...currentCall,outcome:$('callOutcome').value,notes:$('callNote').value.trim()};pilot.calls.push(c);p.lastContact=localDateValue(new Date(c.calledAt));p.contactOutcome=c.outcome;if($('callNextDate').value)p.nextFollowUp=$('callNextDate').value;if($('callAppointment').value){p.appointmentDate=$('callAppointment').value;p.nextFollowUp=$('callAppointment').value.slice(0,10);}if(c.outcome==='Reached'&&p.status==='New Lead')p.status='Contacted';if(c.outcome==='Appointment Set'&&!$('callAppointment').value)eventFor(p.id,'appointment-set');if(c.outcome==='Appointment Held')eventFor(p.id,'appointment-held');if(c.outcome==='Application Submitted'){eventFor(p.id,'application');p.status='Application';}await persistWorkspace();$('callDialog').close();redraw();if(['Reached','Appointment Set','Appointment Held','Application Submitted'].includes(c.outcome))maybeRequireSoa(p,c.outcome.includes('Appointment')?'appointment':'call');}
function periodStart(period,date=new Date()){const d=new Date(date);d.setHours(0,0,0,0);if(period==='month')d.setDate(1);else d.setDate(d.getDate()-((d.getDay()+6)%7));return d;}
function metricData(period='week',end=new Date()){
  const start=periodStart(period,end),inside=v=>v&&new Date(v)>=start&&new Date(v)<=end;
  const calls=pilot.calls.filter(c=>inside(c.calledAt)&&!c.attemptOnly),ev=pilot.events.filter(e=>inside(e.occurredAt));
  const reached=new Set(calls.filter(c=>['Reached','Callback Requested','Appointment Set','Appointment Confirmed','Appointment Held','Application Submitted','Declined','Rescheduled'].includes(c.outcome)).map(c=>c.prospectId));
  const set=new Set(ev.filter(e=>e.type==='appointment-set').map(e=>e.prospectId));const held=new Set(ev.filter(e=>e.type==='appointment-held').map(e=>e.prospectId));const apps=new Set(ev.filter(e=>e.type==='application').map(e=>e.prospectId));const closes=new Set([...ev.filter(e=>e.type==='close').map(e=>e.prospectId),...state.prospects.filter(p=>p.closingDate&&inside(p.closingDate)&&(p.status==='Client'||p.policyStatus==='Active')).map(p=>p.id)]);
  return {leads:state.prospects.filter(p=>inside(p.createdAt)).length,calls:calls.length,reached:reached.size,set:set.size,held:held.size,applications:apps.size,closes:closes.size};
}
function renderActivityStrip(){if(!$('activityStrip'))return;const m=metricData();$('activityStrip').innerHTML=[['Leads added',m.leads],['Calls logged',m.calls],['Appointments set',m.set],['Closes',m.closes]].map(([k,v])=>`<div><span>This week · ${k}</span><b>${v}</b></div>`).join('');}
function renderStats(){const m=metricData($('statsRange').value);const allReached=new Set(pilot.calls.filter(c=>!c.attemptOnly&&['Reached','Callback Requested','Appointment Set','Appointment Confirmed','Appointment Held','Application Submitted','Declined','Rescheduled'].includes(c.outcome)).map(c=>c.prospectId));const allSet=new Set(pilot.events.filter(e=>e.type==='appointment-set').map(e=>e.prospectId));const closeIds=new Set([...pilot.events.filter(e=>e.type==='close').map(e=>e.prospectId),...state.prospects.filter(p=>p.status==='Client'||p.policyStatus==='Active').map(p=>p.id)]);const closed=state.prospects.filter(p=>closeIds.has(p.id)||p.status==='Client'||p.policyStatus==='Active');const active=state.prospects.filter(p=>p.policyStatus==='Active');const rate=(p,k)=>{const c=pilot.carriers.find(c=>c.carrierName.toLowerCase()===(p.carrierProvider||'').toLowerCase());return c&&c.writingNumber&&c[k]!==null&&c[k]!==''?Number(c[k]):null;};const money=v=>v.toLocaleString('en-US',{style:'currency',currency:'USD'});const total=(ps,k)=>ps.reduce((n,p)=>n+(rate(p,k)||0),0);const missing=closed.filter(p=>rate(p,'commissionInitial')===null).length;const ratio=(n,d)=>d?`${(100*n/d).toFixed(1)}%`:'—';const durations=closed.filter(p=>p.createdAt&&p.closingDate&&new Date(p.closingDate)>=new Date(p.createdAt.slice(0,10))).map(p=>(new Date(p.closingDate)-new Date(p.createdAt.slice(0,10)))/86400000);const cohort=state.prospects;const contacted=cohort.filter(p=>allReached.has(p.id));const appointed=contacted.filter(p=>allSet.has(p.id));const won=appointed.filter(p=>closed.some(c=>c.id===p.id));
  let body=`<div class="pilot-grid">${Object.entries({ 'Leads added':m.leads,'Calls logged':m.calls,'Contacts reached':m.reached,'Appointments set':m.set,'Appointments held':m.held,'Applications submitted':m.applications,'Closes':m.closes}).map(([k,v])=>`<div class="pilot-metric">${k}<strong>${v}</strong></div>`).join('')}</div><h3>Current book & lifetime conversion</h3><div class="pilot-grid">${Object.entries({'Active policies':active.length,'Expected initial commission':money(total(closed,'commissionInitial')),'Projected renewal income':money(total(active,'commissionRenewal')),'Lead → contact':ratio(contacted.length,cohort.length),'Contact → appointment':ratio(appointed.length,contacted.length),'Appointment → close':ratio(won.length,appointed.length),'Average days to close':durations.length?(durations.reduce((a,b)=>a+b,0)/durations.length).toFixed(1):'—'}).map(([k,v])=>`<div class="pilot-metric">${k}<strong>${v}</strong></div>`).join('')}</div><p class="pilot-muted">${missing} closes lack a matched carrier, writing number, or initial rate. ${active.filter(p=>rate(p,'commissionRenewal')===null).length} active policies lack a renewal rate. Estimates exclude missing rates and are not earned commissions. Legacy records without dates/events are excluded from dated metrics. Training appointments are not counted as prospect sales appointments.</p><h3>Last 8 weeks · activity</h3>`;
  const weeks=Array.from({length:8},(_,i)=>{const start=periodStart('week');start.setDate(start.getDate()-7*(7-i));const end=new Date(start);end.setDate(end.getDate()+7);const inside=v=>v&&new Date(v)>=start&&new Date(v)<end;const leads=state.prospects.filter(p=>inside(p.createdAt)).length,calls=pilot.calls.filter(c=>!c.attemptOnly&&inside(c.calledAt)).length,appointments=pilot.events.filter(e=>e.type==='appointment-set'&&inside(e.occurredAt)).length,closes=pilot.events.filter(e=>e.type==='close'&&inside(e.occurredAt)).length;return {label:start.toLocaleDateString(undefined,{month:'short',day:'numeric'}),value:leads+calls+appointments+closes,detail:`${leads} leads, ${calls} calls, ${appointments} appointments, ${closes} closes`};});const max=Math.max(1,...weeks.map(w=>w.value));body+=`<div class="pilot-bars">${weeks.map(w=>`<div style="height:${Math.max(2,100*w.value/max)}%" title="${w.label}: ${w.detail}"><b>${w.value}</b><span>${w.label}</span></div>`).join('')}</div><p class="pilot-muted">Bars total leads added, calls logged, appointments set and closes. Hover for a breakdown.</p><h3>Source performance · lifetime</h3><div class="pilot-scroll"><table class="pilot-table"><thead><tr><th>Source</th><th>Leads</th><th>Contacts</th><th>Appointments</th><th>Closes</th><th>Close rate</th></tr></thead><tbody>`;
  for(const source of new Set(state.prospects.map(p=>p.source||'Unknown'))){const ps=state.prospects.filter(p=>(p.source||'Unknown')===source),wins=ps.filter(p=>closeIds.has(p.id)).length;body+=`<tr><td>${html(source)}</td><td>${ps.length}</td><td>${ps.filter(p=>allReached.has(p.id)).length}</td><td>${ps.filter(p=>allSet.has(p.id)).length}</td><td>${wins}</td><td>${ratio(wins,ps.length)}</td></tr>`;}body+='</tbody></table></div><h3>Recent calls & automation attempts</h3><div class="pilot-scroll"><table class="pilot-table"><thead><tr><th>When</th><th>Contact</th><th>Outcome</th><th>Notes</th></tr></thead><tbody>'+[...pilot.calls].sort((a,b)=>(b.calledAt||'').localeCompare(a.calledAt||'')).slice(0,30).map(c=>`<tr><td>${html(c.calledAt?new Date(c.calledAt).toLocaleString():'Unknown')}</td><td>${html(fullName(state.prospects.find(p=>p.id===c.prospectId)||{}))}</td><td>${html(c.outcome)}</td><td>${html(c.notes||'')}</td></tr>`).join('')+'</tbody></table></div>';$('statsContent').innerHTML=body;
}
const carrierFields={carrierName:'carrierName',products:'carrierProducts',statesAvailable:'carrierStates',contractingPath:'carrierPath',writingNumber:'carrierWriting',commissionInitial:'carrierInitial',commissionRenewal:'carrierRenewal',appointmentDeadline:'carrierDeadline',jitAvailable:'carrierJit',portalLink:'carrierPortal',notes:'carrierNotes'};
function safeUrl(value){try{const u=new URL(value);return ['https:','http:'].includes(u.protocol)?u.href:'';}catch{return '';}}
function renderCarriers(){$('carrierRows').innerHTML=`<table class="pilot-table"><thead><tr><th>Carrier / products</th><th>Contract</th><th>Rates</th><th>Portal</th><th>Actions</th></tr></thead><tbody>${pilot.carriers.map(c=>`<tr><td>${html(c.carrierName)}<br>${html(c.products)}<br>${html(c.statesAvailable)}</td><td>${html(c.contractingPath)} · ${html(c.writingNumber||'No writing number')}<br>Deadline: ${html(c.appointmentDeadline||'Not set')}<br>JIT: ${html(c.jitAvailable)}</td><td>Initial: ${html(c.commissionInitial??'Not set')}<br>Renewal: ${html(c.commissionRenewal??'Not set')}</td><td>${safeUrl(c.portalLink)?`<a href="${html(safeUrl(c.portalLink))}" target="_blank" rel="noopener noreferrer">Open portal</a>`:'Add your portal URL'}</td><td><button class="button button-secondary" type="button" data-carrier-edit="${html(c.id)}">Edit</button><button class="button button-danger" type="button" data-carrier-delete="${html(c.id)}">Delete</button></td></tr>`).join('')}</tbody></table>`;}
async function saveCarrier(e){e.preventDefault();if(!pilot.loaded)return $('accountDialog').showModal();const c={id:$('carrierId').value||uid()};for(const[k,id]of Object.entries(carrierFields))c[k]=$(id).value.trim();if(c.portalLink&&!safeUrl(c.portalLink))return alert('Use an http or https portal URL.');for(const k of ['commissionInitial','commissionRenewal'])c[k]=c[k]===''?null:Number(c[k]);const duplicate=pilot.carriers.find(x=>x.id!==c.id&&x.carrierName.toLowerCase()===c.carrierName.toLowerCase());if(duplicate)return alert('Edit the existing carrier with this name to keep commission matching unambiguous.');pilot.carriers=[...pilot.carriers.filter(x=>x.id!==c.id),c];await persistWorkspace();$('carrierForm').reset();$('carrierId').value='';renderCarriers();}
function renderLearningLibrary(query=''){
  const term=String(query||'').trim().toLowerCase(),items=LIBRARY_DOCUMENTS.map((item,index)=>({...item,index})).filter(item=>!term||`${item.title} ${item.description}`.toLowerCase().includes(term));
  $('learningLibraryGrid').innerHTML=items.length?items.map(item=>`<article class="document-library-card"><span class="pdf-icon" aria-hidden="true">📄</span><h3>${html(item.title)}</h3><p>${html(item.description)}</p><div class="document-library-actions"><button class="button button-secondary" type="button" data-learning-read="${item.index}">Read in app</button><button class="button document-library-listen" type="button" data-learning-listen="${item.index}">Listen</button><a class="button document-library-download" href="${html(item.path)}" download>Download</a><button class="button button-secondary" type="button" data-learning-note="${item.index}">Add to Agent Notes</button></div></article>`).join(''):'<p class="empty-library-message">No library items match that search.</p>';
  updateFreshPourDownloadAccess();
}
function openLearningLibrary(query=''){$('learningLibrarySearch').value=query;renderLearningLibrary(query);renderLibraryVoices();$('learningLibraryDialog').showModal();}
async function addLibraryItemToNotes(index){const item=LIBRARY_DOCUMENTS[index];if(!item)return;const now=iso();pilot.workspaceData.agentNotes.unshift({id:uid(),text:`${item.title} — ${item.description}`,appTitle:'Fresh Pour Library',createdAt:now,updatedAt:now});await persistWorkspace();renderAgentNotes();notify(`${item.title} added to Agent Notes.`);}
function jitCarrierKey(item){return item.id?`custom:${item.id}`:`master:${String(item.name||'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')}`;}
function normalizeJitCarrier(item){return {id:item.id||'',name:item.name||item.carrierName||'',type:item.type||'',jit:item.jit||'Varies',path:item.path||item.contractingPath||'',initialCommission:item.initialCommission||'',renewalCommission:item.renewalCommission||'',states:Array.isArray(item.states)?item.states:String(item.states||'').split(',').map(value=>value.trim().toUpperCase()).filter(Boolean),availabilityLabel:item.availabilityLabel||'',fmo:item.fmo||'',portal:item.portal||item.portalLink||'',personalCarrier:Boolean(item.id)};}
async function loadJitMasterCarriers(){if(pilot.jitMasterCarriers.length)return;if(!hasPremiumAccess())throw Error('An active Pro subscription is required.');const {data,error}=await pilot.db.functions.invoke('pro-feature-access',{body:{feature:'jit-carriers'}});if(error)throw error;if(!Array.isArray(data?.carriers))throw Error('Carrier starter list could not be loaded.');pilot.jitMasterCarriers=data.carriers.map(normalizeJitCarrier);}
function jitBadge(value,kind=''){return `<span class="jit-badge ${kind?`jit-${kind}-${String(value).toLowerCase()}`:''}">${html(value||'—')}</span>`;}
function jitStatesCell(item){const states=item.states||[],label=item.availabilityLabel||`${states.length} states`;return `<details class="jit-states"><summary>${html(label==='Nationwide'||label==='Most states'?label:states.slice(0,4).join(', ')+(states.length>4?'…':''))}</summary><span>${html(states.join(', ')||'Not listed')}</span></details>`;}
function jitPersonalSection(item){const key=jitCarrierKey(item),saved=pilot.workspaceData.jitPersonal?.[key]||{},writing=saved.writingNumber||pilot.carriers.find(carrier=>String(carrier.carrierName||'').toLowerCase()===String(item.name||'').toLowerCase())?.writingNumber||'';return `<tr class="jit-personal-row" data-jit-personal-row="${html(key)}" hidden><td colspan="9"><div class="jit-personal-panel"><label>Writing number<input data-jit-personal-writing value="${html(writing)}"></label><label>Contracting status<select data-jit-personal-status>${['Not started','In progress','Complete'].map(value=>`<option ${saved.status===value?'selected':''}>${value}</option>`).join('')}</select></label><label>Personal notes<textarea data-jit-personal-notes rows="2">${html(saved.notes||'')}</textarea></label><button class="button button-primary" type="button" data-jit-personal-save="${html(key)}">Save personal details</button>${item.personalCarrier?`<button class="button button-danger" type="button" data-jit-custom-delete="${html(item.id)}">Delete carrier</button>`:''}</div></td></tr>`;}
function filteredJitCarriers(){const state=$('jitState')?.value||'',type=$('jitTypeFilter')?.value||'',jit=$('jitAvailableFilter')?.value||'',path=$('jitPathFilter')?.value||'',query=String($('jitCarrierSearch')?.value||'').trim().toLowerCase();return [...pilot.jitMasterCarriers,...(pilot.workspaceData.jitPersonalCarriers||[]).map(normalizeJitCarrier)].filter(item=>(!state||item.states.includes(state))&&(!type||item.type===type)&&(!jit||item.jit===jit)&&(!path||item.path===path)&&(!query||`${item.name} ${item.fmo}`.toLowerCase().includes(query))).sort((a,b)=>a.type.localeCompare(b.type)||a.name.localeCompare(b.name));}
function renderJitCarriers(){const items=filteredJitCarriers(),rows=$('jitCarrierRows'),empty=$('jitCarrierEmpty');empty.hidden=Boolean(items.length);rows.innerHTML=items.map(item=>{const key=jitCarrierKey(item),portal=safeUrl(item.portal);return `<tr class="jit-carrier-row" data-jit-row="${html(key)}" tabindex="0"><td><strong>${html(item.name)}</strong></td><td>${jitBadge(item.type)}</td><td>${jitBadge(item.jit,'availability')}</td><td>${jitBadge(item.path)}</td><td>${html(item.initialCommission||'—')}</td><td>${html(item.renewalCommission||'—')}</td><td>${jitStatesCell(item)}</td><td>${html(item.fmo||'—')}</td><td>${portal?`<a class="button button-secondary" href="${html(portal)}" target="_blank" rel="noopener noreferrer">Portal</a>`:'—'}</td></tr>${jitPersonalSection(item)}`;}).join('');}
async function openJitCarriers(){if(premiumGate())return;try{await loadJitMasterCarriers();$('jitState').value=pilot.workspaceData.jitState||'';renderJitCarriers();$('jitCarriersDialog').showModal();}catch(error){reportError('JIT carrier list failed',error);notify('Carrier reference could not be loaded.',true);}}
function resetJitCarrierForm(){const form=$('jitCarrierForm');form.reset();$('jitCarrierId').value='';form.hidden=true;}
async function saveJitCarrier(event){event.preventDefault();const name=$('jitCarrierName').value.trim(),portal=$('jitCarrierPortal').value.trim();if(!name)return $('jitCarrierName').focus();if(portal&&!safeUrl(portal))return alert('Use an http or https portal URL.');const id=$('jitCarrierId').value||uid(),item={id,name,type:$('jitCarrierType').value,jit:$('jitCarrierJit').value,path:$('jitCarrierPath').value,initialCommission:$('jitCarrierInitial').value.trim(),renewalCommission:$('jitCarrierRenewal').value.trim(),states:$('jitCarrierStates').value.split(',').map(value=>value.trim().toUpperCase()).filter(Boolean),fmo:$('jitCarrierFmo').value.trim(),portal};pilot.workspaceData.jitPersonalCarriers=[...(pilot.workspaceData.jitPersonalCarriers||[]).filter(entry=>entry.id!==id),item];await persistWorkspace();resetJitCarrierForm();renderJitCarriers();notify(`${name} added to JIT Carriers.`);}
async function saveJitPersonal(button){const key=button.dataset.jitPersonalSave,row=button.closest('[data-jit-personal-row]');pilot.workspaceData.jitPersonal={...(pilot.workspaceData.jitPersonal||{}),[key]:{writingNumber:row.querySelector('[data-jit-personal-writing]').value.trim(),status:row.querySelector('[data-jit-personal-status]').value,notes:row.querySelector('[data-jit-personal-notes]').value.trim()}};await persistWorkspace();notify('Carrier details saved.');}
const CALENDAR_COLORS=['#2F3A6B','#7BC0CA','#C9A227','#9F1D2D','#6E7268','#7A5C91','#2F7A63'];
let calendarSessionKey='',calendarLoadPromise=null,notificationMetadataTimer=null,notificationViewLastChecked=0;
function normalizeCalendarUrl(value){let raw=String(value||'').trim();if(/^webcal:/i.test(raw))raw=raw.replace(/^webcal:/i,'https:');if(!raw)return '';try{const url=new URL(raw);return url.protocol==='https:'?url.href:'';}catch{return '';}}
function calendarSourceFromUrl(url){const value=String(url||'').toLowerCase();if(value.includes('google.com')||value.includes('googleusercontent.com'))return 'Google';if(value.includes('outlook.')||value.includes('office365.')||value.includes('live.com'))return 'Outlook';return 'Other';}
function normalizeCalendarConnection(value,index=0){const raw=typeof value==='string'?{url:value}:value&&typeof value==='object'?value:null;if(!raw)return null;const url=normalizeCalendarUrl(raw.url||raw.href);if(!url)return null;const source=['Google','Outlook','Other'].includes(raw.source)?raw.source:calendarSourceFromUrl(url);return {id:String(raw.id||`calendar-source-${calendarHash(url)}`),name:String(raw.name||`Calendar ${index+1}`).trim().slice(0,80)||`Calendar ${index+1}`,source,url,lastRefreshed:String(raw.lastRefreshed||'')};}
function calendarEventCategory(title){const text=String(title||'').toLowerCase();if(/\b(appointment|meeting|call|client)\b/.test(text))return 'Work';if(/\bfamily\b/.test(text))return 'Family';if(/\b(dinner|workout|gym)\b/.test(text))return 'Personal';return 'Other';}
function calendarHash(value){let hash=2166136261;for(const char of String(value)){hash^=char.charCodeAt(0);hash=Math.imul(hash,16777619);}return (hash>>>0).toString(36);}
function calendarEventRecord(item,startTime,endTime,calendarIndex,calendarId,previousById,seenAt){const startDate=startTime.toJSDate(),endDate=endTime?.toJSDate?.()||startDate,uid=String(item.uid||item.component?.getFirstPropertyValue('uid')||item.summary||'event'),start=startDate.toISOString(),id=`calendar-${calendarHash(calendarId||calendarIndex)}-${calendarHash(`${uid}|${startTime.toString()}`)}`,previous=previousById.get(id),title=String(item.summary||'Untitled event').trim();return {id,calendarId:String(calendarId||''),calendarIndex,title,start,end:endDate.toISOString(),dateKey:String(startTime.toString()).slice(0,10),location:String(item.location||''),description:String(item.description||''),allDay:startTime.isDate===true,category:previous?.categoryManual?previous.category:calendarEventCategory(title),categoryManual:previous?.categoryManual===true,firstSeenAt:previous?.firstSeenAt||seenAt};}
function calendarEventsFromIcal(text,calendarIndex,calendarId,previousById=new Map(),seenAt=iso()){if(!window.ICAL)throw Error('The calendar reader is still loading. Try again in a moment.');let root;try{root=new ICAL.Component(ICAL.parse(text));}catch{throw Error('This URL did not return a readable iCal calendar.');}const rangeStart=new Date();rangeStart.setDate(rangeStart.getDate()-90);const rangeEnd=new Date();rangeEnd.setDate(rangeEnd.getDate()+370);const output=[];for(const component of root.getAllSubcomponents('vevent')){const event=new ICAL.Event(component);if(!event.startDate)continue;if(event.isRecurring()){const iterator=event.iterator(),limit=750;for(let count=0;count<limit;count++){const occurrence=iterator.next();if(!occurrence)break;const occurrenceDate=occurrence.toJSDate();if(occurrenceDate>rangeEnd)break;if(occurrenceDate<rangeStart)continue;const details=event.getOccurrenceDetails(occurrence),item=details.item||event;output.push(calendarEventRecord(item,details.startDate||occurrence,details.endDate||item.endDate,calendarIndex,calendarId,previousById,seenAt));}}else{const start=event.startDate.toJSDate();if(start>=rangeStart&&start<=rangeEnd)output.push(calendarEventRecord(event,event.startDate,event.endDate,calendarIndex,calendarId,previousById,seenAt));}}return output;}
async function ensureIcalReader(){if(window.ICAL)return window.ICAL;await new Promise((resolve,reject)=>{const existing=document.querySelector('script[data-ical-reader]');if(existing){existing.addEventListener('load',resolve,{once:true});existing.addEventListener('error',()=>reject(Error('The iCal reader could not load.')),{once:true});return;}const script=document.createElement('script');script.src='https://cdn.jsdelivr.net/npm/ical.js@1.5.0/build/ical.min.js';script.dataset.icalReader='true';script.crossOrigin='anonymous';script.referrerPolicy='no-referrer';script.onload=resolve;script.onerror=()=>reject(Error('The iCal reader could not load.'));document.head.appendChild(script);});if(!window.ICAL)throw Error('The iCal reader could not load.');return window.ICAL;}
async function fetchCalendarFeed(url,calendarIndex,previousById=new Map(),seenAt=iso(),calendarId=''){await ensureIcalReader();let response;try{response=await fetch(url,{cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer'});}catch{throw Error('The calendar provider blocked this feed or it could not be reached.');}if(!response.ok)throw Error(`Calendar returned ${response.status}.`);const text=await response.text();if(!/BEGIN:VCALENDAR/i.test(text))throw Error('The URL did not return an iCal feed.');return calendarEventsFromIcal(text,calendarIndex,calendarId,previousById,seenAt);}
function calendarEventChanged(before,after){return JSON.stringify(before)!==JSON.stringify(after);}
async function loadSavedCalendars({force=false,save=true}={}){const connections=pilot.workspaceData.calendarUrls||[],key=`${pilot.user?.id||'demo'}:${JSON.stringify(connections.map(item=>item.url))}`;if(!force&&calendarSessionKey===key)return pilot.workspaceData.calendarEvents||[];if(!force&&calendarLoadPromise)return calendarLoadPromise;calendarLoadPromise=(async()=>{if(!connections.length){calendarSessionKey=key;pilot.calendarErrors={};renderDisciplineCalendar();renderNotificationsPanel();renderNotificationIndicator();return [];}const previous=pilot.workspaceData.calendarEvents||[],previousById=new Map(previous.map(item=>[item.id,item])),seenAt=iso(),results=await Promise.allSettled(connections.map((item,index)=>fetchCalendarFeed(item.url,index,previousById,seenAt,item.id))),successfulIndexes=new Set(),successfulIds=new Set(),incoming=[],errors={};results.forEach((result,index)=>{if(result.status==='fulfilled'){successfulIndexes.add(index);successfulIds.add(connections[index].id);connections[index].lastRefreshed=seenAt;incoming.push(...result.value);}else errors[index]=result.reason?.message||'Calendar could not load.';});const retained=previous.filter(item=>item.calendarId?!successfulIds.has(item.calendarId):!successfulIndexes.has(item.calendarIndex)),next=[...retained,...incoming].sort((a,b)=>a.start.localeCompare(b.start));pilot.calendarErrors=errors;const changed=calendarEventChanged(previous,next);pilot.workspaceData.calendarEvents=next;calendarSessionKey=key;renderDisciplineCalendar();renderNotificationsPanel();renderNotificationIndicator();if(save&&(changed||successfulIndexes.size)&&pilot.user&&!pilot.demo)await persistWorkspace();return next;})().finally(()=>{calendarLoadPromise=null;});return calendarLoadPromise;}
function populateCalendarSetup(){const connections=pilot.workspaceData.calendarUrls||[];for(let index=0;index<7;index++){const field=$(`calendarUrl${index}`),status=$(`calendarTestStatus${index}`);if(field)field.value=connections[index]?.url||'';if(status)status.textContent='';}}
function openCalendarSetup(){populateCalendarSetup();$('calendarSetupDialog').showModal();}
async function testCalendarUrl(index){const field=$(`calendarUrl${index}`),status=$(`calendarTestStatus${index}`),url=normalizeCalendarUrl(field?.value);if(!url){status.textContent='Enter a valid HTTPS iCal URL.';status.dataset.error='true';return;}status.textContent='Testing…';status.dataset.error='false';try{const events=await fetchCalendarFeed(url,index,new Map(),iso());status.textContent=`Connected — ${events.length} event${events.length===1?'':'s'} found.`;}catch(error){status.textContent=error.message;status.dataset.error='true';}}
async function saveCalendarUrls(event){event.preventDefault();const values=Array.from({length:7},(_,index)=>String($(`calendarUrl${index}`)?.value||'').trim()),invalidIndex=values.findIndex(value=>value&&!normalizeCalendarUrl(value));if(invalidIndex>=0){const status=$(`calendarTestStatus${invalidIndex}`);status.textContent='Use a complete HTTPS Google or Outlook iCal URL.';status.dataset.error='true';$(`calendarUrl${invalidIndex}`).focus();return;}const previous=pilot.workspaceData.calendarUrls||[];pilot.workspaceData.calendarUrls=values.map((url,index)=>url?normalizeCalendarConnection({...previous[index],url},index):null).filter(Boolean).slice(0,7);calendarSessionKey='';await persistWorkspace();await loadSavedCalendars({force:true});$('calendarSetupDialog').close();notify('Calendar feeds saved.');}
function renderNotificationCalendarUpdates(){const host=$('notificationCalendarUpdates');if(!host)return;const checked=notificationViewLastChecked||Date.parse(pilot.workspaceData.notificationsLastChecked||'')||0,hidden=new Set(pilot.workspaceData.hiddenCalendarEvents||[]),events=(pilot.workspaceData.calendarEvents||[]).filter(item=>!hidden.has(item.id)&&(Date.parse(item.firstSeenAt||'')||0)>checked).sort((a,b)=>a.start.localeCompare(b.start)),connections=pilot.workspaceData.calendarUrls||[],alerts=Object.entries(pilot.calendarErrors||{}).map(([index,message])=>`<article class="notification-calendar-alert"><strong>${html(connections[Number(index)]?.name||`Calendar ${Number(index)+1}`)}</strong><span>${html(message||"Calendar couldn't load.")}</span></article>`);const eventMarkup=events.map(item=>{const date=new Date(item.start),day=new Intl.DateTimeFormat(undefined,{month:'short',day:'numeric'}).format(date),time=item.allDay?'All day':new Intl.DateTimeFormat(undefined,{hour:'numeric',minute:'2-digit'}).format(date);return `<article class="notification-upcoming-card"><time>${html(day)} · ${html(time)}</time><strong>${html(item.title)}</strong></article>`;});host.innerHTML=[...eventMarkup,...alerts].join('')||'<p class="notification-empty">No new calendar updates.</p>';}
function renderNotificationReminders(){const host=$('notificationReminderList');if(!host)return;const today=todayIsoDate(),due=state.prospects.filter(item=>item.nextFollowUp===today).length,overdue=state.prospects.filter(item=>item.nextFollowUp&&item.nextFollowUp<today).length;host.innerHTML=`<div class="notification-reminder-counts"><span><strong>${due}</strong> follow-up${due===1?'':'s'} due today</span><span><strong>${overdue}</strong> overdue follow-up${overdue===1?'':'s'}</span></div>`;}
function renderNotificationsPanel(){renderNotificationCalendarUpdates();renderNotificationReminders();void renderIndustryNews($('notificationIndustryNews'));}
function calendarTimeLabel(event){if(event.allDay)return 'All day';try{return new Intl.DateTimeFormat(undefined,{hour:'numeric',minute:'2-digit'}).format(new Date(event.start));}catch{return 'Today';}}
function renderCalendarReminder(){const banner=$('calendarNotificationReminder');if(!banner)return;const batch=pilot.workspaceData.notificationBatchId||'',started=Date.parse(pilot.workspaceData.notificationBatchStartedAt||'')||0,dismissed=pilot.workspaceData.notificationReminderDismissedBatch===batch,show=Boolean(batch&&started&&Date.now()-started>=86400000&&!dismissed);banner.hidden=!show;}
async function dismissCalendarReminder(){pilot.workspaceData.notificationReminderDismissedBatch=pilot.workspaceData.notificationBatchId||'';renderCalendarReminder();if(pilot.user&&!pilot.demo)await persistWorkspace();}
function disciplineSection(title,id,content,open=false){return `<details class="discipline-section"${open?' open':''}><summary>${html(title)}<span class="discipline-chevron" aria-hidden="true">⌄</span></summary><div class="discipline-section-body" id="${id}">${content}</div></details>`;}
function disciplineCalendarSection(){const news=`<p class="pilot-muted">The latest Medicare headlines from KFF.</p><div id="disciplineIndustryNewsList" class="industry-news-list" aria-live="polite"><p>Open Agent Notes to load Industry News.</p></div>`;return `${disciplineSection('Industry News','disciplineIndustryNews',news,true)}<details class="discipline-section"><summary><span>Today's Calendar</span><span class="discipline-summary-actions"><button class="calendar-setup-button" id="openCalendarSetup" type="button">⚙ Add Calendars</button><span class="discipline-chevron" aria-hidden="true">⌄</span></span></summary><div class="discipline-section-body" id="disciplineCalendar"></div></details>`;}
function agentNotesIncentivesMarkup(){return `<section class="trip-incentives" aria-labelledby="tripIncentivesTitle"><div class="trip-incentives-head"><div><h2 id="tripIncentivesTitle">Incentives</h2><p class="pilot-muted" id="tripIncentiveCount">0 of 5 incentives saved</p></div></div><form id="tripIncentiveForm"><input id="tripIncentiveId" type="hidden"><div class="pilot-grid">${field('tripName','Name')}${field('tripQualifyingPeriod','Qualifying Period')}${field('tripAmount','Amount')}${field('tripNotificationDate','Notification Date','date')}</div><div class="form-actions"><button class="button button-primary" type="submit">Save incentive</button><button class="button button-secondary" id="clearTripIncentive" type="button">Clear</button></div><p id="tripIncentiveStatus" class="pilot-muted" role="status"></p></form><div class="trip-incentive-row" id="tripIncentiveRows"></div></section>`;}
function disciplineCenterMarkup(){const categories=['Workout','Family','Event','Personal','Anniversary','Trip','Custom'],dailyContent=`<aside id="calendarNotificationReminder" class="calendar-notification-reminder" hidden><span>You have new calendar events and updates. Tap Notifications to review.</span><button class="button button-secondary" id="dismissCalendarReminder" type="button">Dismiss</button></aside><p class="daily-discipline-intro">Your calendar, leads, tasks, business relationships, and notes in one calm daily view.</p>${disciplineCalendarSection()}${disciplineSection("Today's Leads",'disciplineLeads','')}${disciplineSection("Today's Tasks",'disciplineTasks',`<div id="disciplineTodayPlan"></div><form id="dailyTaskForm" class="discipline-inline-form"><label>New task<input id="dailyTaskText" placeholder="Write scripts, send emails, make calls, train"></label><button class="button button-primary" type="submit">Add task</button></form><div id="dailyTaskRows"></div>`)}${disciplineSection("Tomorrow's Plan",'disciplineTomorrow',`<form id="tomorrowPlanForm"><label>Plan for tomorrow<textarea id="tomorrowPlanText" rows="4" placeholder="What will make tomorrow successful?"></textarea></label><button class="button button-primary" type="submit">Save tomorrow's plan</button></form><p id="tomorrowPlanStatus" class="pilot-muted"></p>`)}${disciplineSection('My FMO / IMO','disciplineFmoImo',`<label>Search<input id="fmoImoSearch" type="search" placeholder="Search name, contact, carrier, or status"></label><button class="button button-primary" id="showFmoImoForm" type="button">+ Add FMO / IMO</button><form id="fmoImoForm" class="discipline-editor" hidden><input id="fmoImoId" type="hidden"><div class="pilot-grid">${field('fmoImoName','Name')}${field('fmoImoType','Type','text',['FMO','IMO','Both'])}${field('fmoImoContact','Upline contact name')}${field('fmoImoPhone','Upline phone','tel')}${field('fmoImoEmail','Upline email','email')}${field('fmoImoWriting','Your writing number')}${field('fmoImoStatus','Contract status','text',['Not started','In progress','Complete'])}${field('fmoImoCommission','Commission level')}${field('fmoImoPortal','Portal link','url')}</div><label>Carriers available through them<select id="fmoImoCarriers" multiple size="5"></select></label><label>Release terms<textarea id="fmoImoRelease" rows="2"></textarea></label><label>Vesting terms<textarea id="fmoImoVesting" rows="2"></textarea></label><label>Notes<textarea id="fmoImoNotes" rows="3"></textarea></label><div class="form-actions"><button class="button button-primary" type="submit">Save FMO / IMO</button><button class="button button-secondary" id="cancelFmoImo" type="button">Cancel</button></div></form><div id="fmoImoRows" class="discipline-card-list"></div>`)}${disciplineSection('JIT Carrier Notes','disciplineJitNotes','<div id="jitFlaggedRows"></div><button class="button button-secondary" id="openJitFromNotes" type="button">Open JIT Carriers →</button>')}${disciplineSection('My Entries','disciplineOffTime',`<form id="offTimeForm" class="discipline-editor"><input id="offTimeId" type="hidden"><div class="pilot-grid">${field('offTimeText','Entry')}${field('offTimeCategory','Category','text',categories)}${field('offTimeDate','Date (optional)','date')}</div><div class="form-actions"><button class="button button-primary" type="submit">Save entry</button><button class="button button-secondary" id="cancelOffTime" type="button">Clear</button></div></form><div id="offTimeRows" class="discipline-card-list"></div>`)}${disciplineSection('Free Notes','disciplineFreeNotes',`<div class="agent-notes agent-notes-dialog"><div class="agent-notes-heading"><div class="agent-notes-profile"><span class="account-photo" data-agent-profile-avatar aria-hidden="true">Pro</span><div><h3>Free Notes</h3><p>Every note in one searchable place.</p></div></div><label for="dashboardAgentNotesSearch">Search notes<input id="dashboardAgentNotesSearch" type="search" placeholder="Search note text or section"></label></div><form id="dashboardAgentNotesForm" class="agent-notes-compose"><label for="dashboardAgentNoteText">New note<textarea id="dashboardAgentNoteText" rows="3" placeholder="Type or speak what you want to remember."></textarea></label><div class="agent-note-actions"><button class="button button-secondary" id="dashboardAgentNoteSpeech" type="button" aria-pressed="false">🎙 Speak</button><button class="button button-secondary voice-stop" id="dashboardAgentNoteStop" type="button" hidden>■ Stop</button><button class="button button-primary" type="submit">Save note</button></div><p id="dashboardAgentNoteStatus" class="agent-note-status" role="status"></p></form><div id="dashboardAgentNotesList" class="agent-notes-list" aria-live="polite"></div></div>`)}`;return `<div class="daily-discipline"><div class="agent-notes-mode-tabs" id="agentNotesModeTabs" role="tablist" aria-label="Agent Notes views"><button type="button" role="tab" aria-selected="true" data-agent-notes-tab="jazz">Jazz</button><button type="button" role="tab" aria-selected="false" data-agent-notes-tab="gpt">GPT · Coming Christmas <span class="ask-ai-gpt-star" aria-hidden="true">★</span> <span aria-hidden="true">🔒</span></button><button type="button" role="tab" aria-selected="false" data-agent-notes-tab="daily">Daily Brief</button><button type="button" role="tab" aria-selected="false" data-agent-notes-tab="incentives">Incentives</button></div><section data-agent-notes-panel="jazz">${agentNotesAskGptMarkup()}</section><section data-agent-notes-panel="gpt" hidden><article class="pilot-notice"><h3><span class="gold-star" aria-hidden="true">★</span> Coming Christmas <span aria-hidden="true">🔒</span></h3><p>The dedicated GPT workspace is coming Christmas Day.</p></article></section><section data-agent-notes-panel="daily" hidden>${dailyContent}</section><section data-agent-notes-panel="incentives" hidden>${agentNotesIncentivesMarkup()}</section></div>`;}
function tomorrowIsoDate(){const date=new Date();date.setDate(date.getDate()+1);return localDateValue(date);}
function showAgentNotesMode(name='jazz'){
  document.querySelectorAll('[data-agent-notes-tab]').forEach(button=>button.setAttribute('aria-selected',String(button.dataset.agentNotesTab===name)));
  document.querySelectorAll('[data-agent-notes-panel]').forEach(panel=>panel.hidden=panel.dataset.agentNotesPanel!==name);
  if(name==='jazz'){
    const panel=document.querySelector('[data-agent-notes-panel="jazz"]');
    if(panel&&!panel.querySelector('.jazz-memory-lock'))panel.insertAdjacentHTML('afterbegin','<p class="jazz-memory-lock"><span aria-hidden="true">★ 🔒</span> Jazz Memory: Unlocking at Christmas (Pro Feature)</p>');
    $('agentNotesAskGptDetails')?.setAttribute('open','');
  }
  if(name==='incentives')renderTripIncentives();
}
function renderDisciplineCalendar(){
  const host=$('disciplineCalendar');if(!host)return;
  const today=todayIsoDate(),items=[],hidden=new Set(pilot.workspaceData.hiddenCalendarEvents||[]);
  trainingAppointments.filter(item=>item.date===today).forEach(item=>items.push({time:item.time||'',sort:item.time||'',title:item.title||item.type||'Appointment',kind:item.type||'Training'}));
  state.prospects.forEach(prospect=>{if(prospect.nextFollowUp===today)items.push({time:'',sort:'',title:`Follow up: ${fullName(prospect)}`,kind:'Follow-up'});if(String(prospect.appointmentDate||'').slice(0,10)===today)items.push({time:String(prospect.appointmentDate).slice(11,16),sort:String(prospect.appointmentDate),title:fullName(prospect),kind:'Appointment'});});
  (pilot.workspaceData.offTimeEntries||[]).filter(item=>item.date===today).forEach(item=>items.push({time:'',sort:'',title:item.text,kind:item.category}));
  (pilot.workspaceData.calendarEvents||[]).filter(item=>(item.dateKey||localDateValue(new Date(item.start)))===today&&!hidden.has(item.id)).forEach(item=>items.push({time:calendarTimeLabel(item),sort:item.start,title:item.title,kind:item.category||'Other',location:item.location||'',calendar:item}));
  items.sort((a,b)=>String(a.sort||a.time).localeCompare(String(b.sort||b.time))||a.title.localeCompare(b.title));
  const rows=items.map(item=>{if(!item.calendar)return `<article class="discipline-calendar-item"><time>${html(item.time||'Today')}</time><div><strong>${html(item.title)}</strong><span>${html(item.kind)}</span></div></article>`;const event=item.calendar,color=CALENDAR_COLORS[event.calendarIndex%CALENDAR_COLORS.length],categories=['Work','Personal','Family','Other'];return `<article class="discipline-calendar-item imported-calendar-event"><label class="calendar-event-visibility" title="Hide this event from Agent Notes"><input type="checkbox" data-calendar-visible="${html(event.id)}" checked><span class="calendar-source-dot" style="--calendar-color:${color}" aria-hidden="true"></span></label><time>${html(item.time)}</time><div><strong>${html(item.title)}</strong>${item.location?`<span>${html(item.location)}</span>`:''}<label class="calendar-category-label">Category<select data-calendar-category="${html(event.id)}">${categories.map(category=>`<option ${item.kind===category?'selected':''}>${category}</option>`).join('')}</select></label></div></article>`;}).join('');
  const errors=Object.keys(pilot.calendarErrors||{}).map(index=>`<p class="calendar-load-error">Calendar ${Number(index)+1} couldn't load. Check the URL in Add Calendars.</p>`).join('');
  const hiddenCount=(pilot.workspaceData.hiddenCalendarEvents||[]).length,restore=hiddenCount?`<button class="button button-secondary restore-hidden-calendar-events" type="button" data-calendar-restore>Show ${hiddenCount} hidden event${hiddenCount===1?'':'s'}</button>`:'';
  host.innerHTML=(rows||'<p class="pilot-muted">Nothing scheduled for today.</p>')+errors+restore;
  renderCalendarReminder();
}
function renderDisciplineLeads(){const host=$('disciplineLeads');if(!host)return;const today=todayIsoDate(),newToday=state.prospects.filter(item=>localDateValue(new Date(item.createdAt||0))===today).length,due=state.prospects.filter(item=>item.nextFollowUp===today).length,overdue=state.prospects.filter(item=>item.nextFollowUp&&item.nextFollowUp<today).length;host.innerHTML=`<div class="discipline-metrics"><button type="button" data-open-lead-desk><strong>${newToday}</strong><span>New leads today</span></button><button type="button" data-open-lead-desk><strong>${due}</strong><span>Follow-ups due</span></button><button type="button" data-open-lead-desk><strong>${overdue}</strong><span>Overdue</span></button></div>`;}
function renderDailyTasks(){const today=todayIsoDate(),tasks=(pilot.workspaceData.dailyTasks||[]).filter(item=>item.date===today),host=$('dailyTaskRows'),plan=(pilot.workspaceData.tomorrowPlans||[]).find(item=>item.date===today);if($('disciplineTodayPlan'))$('disciplineTodayPlan').innerHTML=plan?`<aside class="today-plan"><strong>Plan carried forward:</strong><p>${html(plan.text)}</p></aside>`:'';if(host)host.innerHTML=tasks.length?tasks.map(item=>`<label class="daily-task ${item.completed?'is-complete':''}"><input type="checkbox" data-task-toggle="${html(item.id)}" ${item.completed?'checked':''}><span>${html(item.text)}</span><button type="button" data-task-delete="${html(item.id)}" aria-label="Delete task">×</button></label>`).join(''):'<p class="pilot-muted">No tasks yet today.</p>';}
function renderTomorrowPlan(){const item=(pilot.workspaceData.tomorrowPlans||[]).find(entry=>entry.date===tomorrowIsoDate());if($('tomorrowPlanText'))$('tomorrowPlanText').value=item?.text||'';if($('tomorrowPlanStatus'))$('tomorrowPlanStatus').textContent=`For ${new Date(`${tomorrowIsoDate()}T12:00:00`).toLocaleDateString(undefined,{weekday:'long',month:'long',day:'numeric'})}`;}
function allJitOptions(){return [...pilot.jitMasterCarriers,...(pilot.workspaceData.jitPersonalCarriers||[]).map(normalizeJitCarrier)].filter((item,index,array)=>item.name&&array.findIndex(other=>other.name===item.name)===index).sort((a,b)=>a.name.localeCompare(b.name));}
function renderFmoCarrierOptions(selected=[]){const select=$('fmoImoCarriers');if(!select)return;select.innerHTML=allJitOptions().map(item=>`<option value="${html(item.name)}" ${selected.includes(item.name)?'selected':''}>${html(item.name)}</option>`).join('');}
function renderFmoImo(){const host=$('fmoImoRows');if(!host)return;const term=String($('fmoImoSearch')?.value||'').trim().toLowerCase(),items=(pilot.workspaceData.fmoImoEntries||[]).filter(item=>!term||`${item.name} ${item.uplineName||''} ${item.contractStatus||''} ${(item.carriers||[]).join(' ')}`.toLowerCase().includes(term));host.innerHTML=items.length?items.map(item=>`<article class="discipline-card"><div><strong>${html(item.name)}</strong><span>${html(item.type)} · ${html(item.contractStatus||'Not started')}</span></div><p>${html(item.uplineName||'No upline contact saved')}${item.writingNumber?` · Writing # ${html(item.writingNumber)}`:''}</p><p>${html((item.carriers||[]).join(', ')||'No carriers selected')}</p><div><button class="button button-secondary" type="button" data-fmo-edit="${html(item.id)}">Edit</button><button class="button button-danger" type="button" data-fmo-delete="${html(item.id)}">Delete</button></div></article>`).join(''):'<p class="pilot-muted">No FMO or IMO entries match.</p>';}
function resetFmoForm(){const form=$('fmoImoForm');if(!form)return;form.reset();$('fmoImoId').value='';form.hidden=true;renderFmoCarrierOptions();}
function editFmo(id){const item=(pilot.workspaceData.fmoImoEntries||[]).find(entry=>entry.id===id);if(!item)return;const values={fmoImoId:item.id,fmoImoName:item.name,fmoImoType:item.type,fmoImoContact:item.uplineName,fmoImoPhone:item.uplinePhone,fmoImoEmail:item.uplineEmail,fmoImoWriting:item.writingNumber,fmoImoStatus:item.contractStatus,fmoImoCommission:item.commissionLevel,fmoImoPortal:item.portalLink,fmoImoRelease:item.releaseTerms,fmoImoVesting:item.vestingTerms,fmoImoNotes:item.notes};Object.entries(values).forEach(([id,value])=>{if($(id))$(id).value=value||'';});renderFmoCarrierOptions(item.carriers||[]);$('fmoImoForm').hidden=false;$('fmoImoName').focus();}
async function saveFmoImo(event){event.preventDefault();const name=$('fmoImoName').value.trim(),portal=$('fmoImoPortal').value.trim();if(!name)return $('fmoImoName').focus();if(portal&&!safeUrl(portal))return alert('Use an http or https portal URL.');const id=$('fmoImoId').value||uid(),item={id,name,type:$('fmoImoType').value,uplineName:$('fmoImoContact').value.trim(),uplinePhone:$('fmoImoPhone').value.trim(),uplineEmail:$('fmoImoEmail').value.trim(),writingNumber:$('fmoImoWriting').value.trim(),contractStatus:$('fmoImoStatus').value,commissionLevel:$('fmoImoCommission').value.trim(),carriers:[...$('fmoImoCarriers').selectedOptions].map(option=>option.value),releaseTerms:$('fmoImoRelease').value.trim(),vestingTerms:$('fmoImoVesting').value.trim(),portalLink:portal,notes:$('fmoImoNotes').value.trim()};pilot.workspaceData.fmoImoEntries=[...(pilot.workspaceData.fmoImoEntries||[]).filter(entry=>entry.id!==id),item];await persistWorkspace();resetFmoForm();renderFmoImo();}
function renderJitFlagged(){const host=$('jitFlaggedRows');if(!host)return;const items=allJitOptions().map(item=>({item,saved:pilot.workspaceData.jitPersonal?.[jitCarrierKey(item)]||{}})).filter(({saved})=>saved.notes||saved.status||saved.writingNumber);host.innerHTML=items.length?items.map(({item,saved})=>`<article class="discipline-card"><div><strong>${html(item.name)}</strong><span>${html((item.states||[]).slice(0,6).join(', ')||'All listed states')}</span></div><p>${html(saved.notes||'No personal notes')}</p></article>`).join(''):'<p class="pilot-muted">No JIT carriers are flagged yet.</p>';}
function renderOffTime(){const host=$('offTimeRows');if(!host)return;const items=[...(pilot.workspaceData.offTimeEntries||[])].sort((a,b)=>String(b.date||'').localeCompare(String(a.date||'')));host.innerHTML=items.length?items.map(item=>`<article class="discipline-card"><div><strong>${html(item.text)}</strong><span>${html(item.category)}${item.date?` · ${html(item.date)}`:''}</span></div><div><button class="button button-secondary" type="button" data-offtime-edit="${html(item.id)}">Edit</button><button class="button button-danger" type="button" data-offtime-delete="${html(item.id)}">Delete</button></div></article>`).join(''):'<p class="pilot-muted">No Off-Time Life entries yet.</p>';}
function resetOffTime(){const form=$('offTimeForm');if(!form)return;form.reset();$('offTimeId').value='';}
function editOffTime(id){const item=(pilot.workspaceData.offTimeEntries||[]).find(entry=>entry.id===id);if(!item)return;$('offTimeId').value=item.id;$('offTimeText').value=item.text;$('offTimeCategory').value=item.category;$('offTimeDate').value=item.date||'';$('offTimeText').focus();}
async function saveOffTime(event){event.preventDefault();const text=$('offTimeText').value.trim();if(!text)return $('offTimeText').focus();const id=$('offTimeId').value||uid(),item={id,text,category:$('offTimeCategory').value,date:$('offTimeDate').value,createdAt:iso()};pilot.workspaceData.offTimeEntries=[...(pilot.workspaceData.offTimeEntries||[]).filter(entry=>entry.id!==id),item];await persistWorkspace();resetOffTime();renderOffTime();renderDisciplineCalendar();}
let industryNewsPromise=null;
async function fetchIndustryNews(){
  if(industryNewsPromise)return industryNewsPromise;
  industryNewsPromise=(async()=>{const endpoint=`${INDUSTRY_NEWS_API}?rss_url=${encodeURIComponent(INDUSTRY_NEWS_FEED)}`,response=await fetch(endpoint,{headers:{Accept:'application/json'}});if(!response.ok)throw Error(`Industry News returned HTTP ${response.status}.`);const data=await response.json();if(data.status!=='ok')throw Error(data.message||'Industry News is unavailable.');const items=safeArray(data.items).slice(0,5).map(item=>({title:String(item.title||'Untitled').trim(),link:safeUrl(item.link),publishedAt:String(item.pubDate||'').trim()})).filter(item=>item.link);if(!items.length)throw Error('No Industry News headlines are available.');return items;})().finally(()=>{industryNewsPromise=null;});
  return industryNewsPromise;
}
function updateIndustryNewsMetadata(items){const latest=Math.max(0,...items.map(item=>Date.parse(item.publishedAt)||0)),headline=String(items[0]?.title||'');if(latest)pilot.workspaceData.latestRssPublishedAt=new Date(latest).toISOString();if(headline)pilot.workspaceData.latestRssHeadline=headline;renderNotificationIndicator();}
function externalNewsLink(url,label){return `<a href="${html(url)}" target="_blank" rel="noopener noreferrer">${html(label)}</a>`;}
async function renderIndustryNews(host){if(!host)return;host.innerHTML='<p class="pilot-muted">Loading Industry News…</p>';try{const items=await fetchIndustryNews();updateIndustryNewsMetadata(items);host.innerHTML=`<ul class="industry-news-list">${items.map(item=>`<li>${externalNewsLink(item.link,item.title)}${item.publishedAt?`<time datetime="${html(item.publishedAt)}">${html(new Date(item.publishedAt).toLocaleDateString([], {month:'short',day:'numeric'}))}</time>`:''}</li>`).join('')}</ul><p class="industry-news-source">Source: ${externalNewsLink("https://www.kff.org/medicare/","KFF Medicare")}</p>`;}catch(error){console.warn('Industry News failed to load:',error);host.innerHTML=`<p class="pilot-muted">Industry News is temporarily unavailable. ${externalNewsLink("https://www.kff.org/medicare/","Open KFF Medicare news →")}</p>`;}}
async function openIndustryNews(){const panel=$('freshIndustryNewsPanel'),button=$('freshIndustryNewsButton');if(!panel||!button)return;panel.hidden=false;button.setAttribute('aria-expanded','true');await renderIndustryNews($('freshIndustryNewsList'));panel.scrollIntoView({behavior:'smooth',block:'start'});}
function closeIndustryNews(){const panel=$('freshIndustryNewsPanel'),button=$('freshIndustryNewsButton');if(panel)panel.hidden=true;if(button)button.setAttribute('aria-expanded','false');$('breakroomPanel')?.scrollIntoView({behavior:'smooth',block:'start'});}
function normalizeRssUrl(value){try{const url=new URL(String(value||'').trim());return url.protocol==='https:'?url.href:'';}catch{return '';}}
async function fetchRssItems(url){const response=await fetch(url,{headers:{Accept:'application/rss+xml, application/atom+xml, application/xml, text/xml'}});if(!response.ok)throw new Error(`Feed returned HTTP ${response.status}.`);const documentXml=new DOMParser().parseFromString(await response.text(),'application/xml');if(documentXml.querySelector('parsererror'))throw new Error('This URL did not return a valid RSS or Atom feed.');const items=[...documentXml.querySelectorAll('item, entry')].slice(0,12).map(item=>{const title=String(item.querySelector('title')?.textContent||'Untitled').trim(),linkElement=item.querySelector('link'),link=safeUrl(linkElement?.getAttribute('href')||linkElement?.textContent||''),publishedAt=String(item.querySelector('pubDate, published, updated')?.textContent||'').trim();return {title,link,publishedAt};}).filter(item=>item.link);if(!items.length)throw new Error('No linked stories were found in this feed.');return items;}
function renderRssFeedManager(){const host=$('rssFeedManager');if(!host)return;const feeds=pilot.workspaceData.userRssFeeds||[];host.innerHTML=feeds.length?`<h3>Saved feeds</h3>${feeds.map(url=>`<p><a href="${html(url)}" target="_blank" rel="noopener noreferrer">${html(url)}</a> <button class="button button-secondary" type="button" data-remove-rss="${html(url)}">Remove</button></p>`).join('')}`:'<p class="pilot-muted">No RSS feeds saved yet.</p>';}
async function renderUserRssFeeds(){const host=$('disciplineRssFeedList');if(!host)return;const feeds=pilot.workspaceData.userRssFeeds||[];if(!feeds.length){host.innerHTML='<p class="pilot-muted">Add an RSS feed to see its latest headlines here.</p>';return;}host.innerHTML='<p class="pilot-muted">Loading RSS headlines…</p>';const results=await Promise.allSettled(feeds.map(fetchRssItems)),stories=[],errors=[];results.forEach((result,index)=>{if(result.status==='fulfilled')result.value.forEach(item=>stories.push({...item,feed:feeds[index]}));else errors.push(`${feeds[index]} — ${result.reason?.message||'Feed could not load.'}`);});const sortedStories=stories.slice().sort((left,right)=>(Date.parse(right.publishedAt)||0)-(Date.parse(left.publishedAt)||0)),latestRss=Math.max(0,...stories.map(item=>Date.parse(item.publishedAt)||0)),latestHeadline=String(sortedStories[0]?.title||'');if(latestRss){const changed=pilot.workspaceData.latestRssPublishedAt!==new Date(latestRss).toISOString()||pilot.workspaceData.latestRssHeadline!==latestHeadline;pilot.workspaceData.latestRssPublishedAt=new Date(latestRss).toISOString();pilot.workspaceData.latestRssHeadline=latestHeadline;renderNotificationIndicator();if(changed&&pilot.user&&!pilot.demo)await persistWorkspace();}host.innerHTML=(stories.length?`<ul>${stories.slice(0,30).map(item=>`<li>${externalNewsLink(item.link,item.title)}</li>`).join('')}</ul>`:'<p class="pilot-muted">No RSS headlines are available right now.</p>')+errors.map(message=>`<p class="pilot-muted">${html(message)}</p>`).join('');}
function openRssFeedDialog(){$('rssFeedStatus').textContent='';$('rssFeedUrl').value='';renderRssFeedManager();$('rssFeedDialog').showModal();$('rssFeedUrl').focus();}
async function saveRssFeed(event){event.preventDefault();const status=$('rssFeedStatus'),url=normalizeRssUrl($('rssFeedUrl').value);if(!url){status.textContent='Enter a complete HTTPS RSS or Atom feed URL.';$('rssFeedUrl').focus();return;}status.textContent='Testing feed…';try{await fetchRssItems(url);pilot.workspaceData.userRssFeeds=[...new Set([...(pilot.workspaceData.userRssFeeds||[]),url])].slice(0,20);await persistWorkspace();renderRssFeedManager();await renderUserRssFeeds();$('rssFeedUrl').value='';status.textContent='RSS feed added.';}catch(error){status.textContent=error.message||'This RSS feed could not be read.';}}
async function removeRssFeed(url){pilot.workspaceData.userRssFeeds=(pilot.workspaceData.userRssFeeds||[]).filter(item=>item!==url);await persistWorkspace();renderRssFeedManager();await renderUserRssFeeds();}
async function renderDailyDiscipline(){void renderIndustryNews($('disciplineIndustryNewsList'));renderDisciplineCalendar();renderDisciplineLeads();renderDailyTasks();renderTomorrowPlan();renderCalendarReminder();renderTripIncentives();void loadSavedCalendars().catch(error=>console.warn('Calendar feeds unavailable in daily discipline:',error));if(hasPremiumAccess()){try{await loadJitMasterCarriers();}catch(error){console.warn('JIT list unavailable in daily discipline:',error);}}renderFmoCarrierOptions();renderFmoImo();renderJitFlagged();renderOffTime();renderAgentNotes();}
function mountDailyDiscipline(){const mount=$('agentDisciplineMount');if(!mount)return;mount.innerHTML=disciplineCenterMarkup();}
function leadReviewPool(){return state.prospects.filter(p=>!p.archived&&(p.leadPool==='Contact Review Pool'||p.qualificationStatus==='Review Needed'));}
function renderLeadDesk(){
  if(!$('leadDeskBadge'))return;
  const pending=leadReviewPool(),today=todayIsoDate(),todayCount=state.prospects.filter(p=>p.createdAt&&localDateValue(new Date(p.createdAt))===today).length,goal=pilot.workspaceData.dailyGoal;
  $('leadDeskBadge').textContent=String(pending.length);$('leadGoal').value=String(goal);$('leadGoalProgress').textContent=`${todayCount} of ${goal} leads captured today`;$('leadPendingCount').textContent=String(pending.length);
  const next=pending[0]||state.prospects.find(p=>p.leadPool==='New Lead Pool'&&!p.appointmentDate&&!contactBlock(p));$('leadNextAction').textContent=next?`${pending.length?'Review':'Follow up with'} ${fullName(next)}`:'You are caught up.';
  $('leadReviewRows').innerHTML=pending.length?pending.map(p=>`<article class="lead-review-row" data-prospect-id="${html(p.id)}"><div><strong>${html(fullName(p))}</strong> ${soaBadge(p)}<br>${html(p.source||'Unknown source')} · ${html(p.product||'Interest not selected')}<br><span class="pilot-muted">${html(p.phone||p.email||'No stored contact method')}</span></div><div class="lead-review-actions"><button class="button button-secondary" type="button" data-lead-action="open" data-id="${html(p.id)}">Open</button><button class="button button-primary" type="button" data-lead-action="qualified" data-id="${html(p.id)}">Qualified</button><button class="button button-secondary" type="button" data-lead-action="nurture" data-id="${html(p.id)}">Needs nurture</button><button class="button button-danger" type="button" data-lead-action="dnc" data-id="${html(p.id)}">Do not contact</button></div></article>`).join(''):'<p class="pilot-muted">No contacts are waiting for review.</p>';
  const reached=new Set(pilot.calls.filter(c=>!c.attemptOnly).map(c=>c.prospectId)),appointed=new Set(pilot.events.filter(e=>e.type==='appointment-set').map(e=>e.prospectId)),apps=new Set([...pilot.events.filter(e=>e.type==='application').map(e=>e.prospectId),...state.prospects.filter(p=>p.status==='Application').map(p=>p.id)]),closed=new Set(state.prospects.filter(p=>p.status==='Client'||p.policyStatus==='Active').map(p=>p.id));
  const groups=new Map();for(const p of state.prospects){const key=p.campaign||p.source||'Unknown';if(!groups.has(key))groups.set(key,[]);groups.get(key).push(p);}
  $('leadScoreboard').innerHTML=`<table class="pilot-table"><thead><tr><th>Source / campaign</th><th>Leads</th><th>Contacted</th><th>Appointments</th><th>Applications</th><th>Closes</th></tr></thead><tbody>${[...groups].map(([name,ps])=>`<tr><td>${html(name)}</td><td>${ps.length}</td><td>${ps.filter(p=>reached.has(p.id)||p.lastContact).length}</td><td>${ps.filter(p=>appointed.has(p.id)||p.appointmentDate).length}</td><td>${ps.filter(p=>apps.has(p.id)).length}</td><td>${ps.filter(p=>closed.has(p.id)).length}</td></tr>`).join('')||'<tr><td colspan="6">No leads yet.</td></tr>'}</tbody></table>`;
  $('campaignRows').innerHTML=pilot.workspaceData.campaigns.map(c=>`<p><strong>${html(c.name)}</strong> · ${html(c.channel)} <button class="button button-secondary" type="button" data-campaign-edit="${html(c.id)}">Edit</button> <button class="button button-danger" type="button" data-campaign-delete="${html(c.id)}">Delete</button></p>`).join('')||'<p class="pilot-muted">No saved campaigns.</p>';
  $('referralRows').innerHTML=pilot.workspaceData.referrals.map(r=>`<p><strong>${html(r.name)}</strong> from ${html(r.from)} · ${html(r.status)} <button class="button button-danger" type="button" data-referral-delete="${html(r.id)}">Delete</button></p>`).join('')||'<p class="pilot-muted">No referral requests.</p>';
}
async function captureLeadFromDesk(e){
  e.preventDefault();if(!pilot.loaded)return $('accountDialog').showModal();
  const first=$('leadFirst').value.trim();if(!first)return $('leadFirst').focus();const permission=$('leadPermission').checked;
  const prospect=normalizeProspect({id:uid(),firstName:first,lastName:$('leadLast').value.trim(),stateRegion:$('leadState').value.trim(),product:$('leadInterest').value.trim()||'Not selected',preferredContact:$('leadMethod').value,source:$('leadSource').value,campaign:$('leadCampaign').value.trim(),phone:permission?$('leadPhone').value.trim():'',email:permission?$('leadEmail').value.trim().toLowerCase():'',ptcSource:permission?'Other':'Not on File',ptcSignedDate:permission?todayIsoDate():'',soaCompleted:'No',soaDate:'',soaMethod:'Not Applicable',leadPool:'Contact Review Pool',qualificationStatus:'Review Needed',marketingEligibility:'Review Needed',clientStatus:'Prospect',policyStatus:'None',status:'New Lead',createdAt:iso(),notes:permission?'Lead Desk capture: permission to contact recorded.':'Lead Desk capture: no contact permission recorded; contact details were not stored.'});
  state.prospects.unshift(prospect);await persistWorkspace();$('leadCaptureForm').reset();redraw();notify(`Added ${fullName(prospect)} to Contact Review Pool.`);maybeRequireSoa(prospect);
}
function showLeadTab(name){for(const section of document.querySelectorAll('.lead-desk-section'))section.hidden=section.id!==`lead${name[0].toUpperCase()+name.slice(1)}Section`;}
async function saveCampaign(e){e.preventDefault();const name=$('campaignName').value.trim();if(!name)return $('campaignName').focus();const id=e.target.dataset.editingId,item=pilot.workspaceData.campaigns.find(c=>c.id===id);if(item)Object.assign(item,{name,channel:$('campaignChannel').value});else pilot.workspaceData.campaigns.push({id:uid(),name,channel:$('campaignChannel').value});await persistWorkspace();e.target.reset();delete e.target.dataset.editingId;renderLeadDesk();}
async function saveReferral(e){e.preventDefault();const name=$('referralName').value.trim(),from=$('referralFrom').value.trim();if(!name||!from)return (!from?$('referralFrom'):$('referralName')).focus();pilot.workspaceData.referrals.push({id:uid(),name,from,status:$('referralStatus').value});await persistWorkspace();e.target.reset();renderLeadDesk();}
function freshPourTableId(){return currentBreakroomTable?.id||'general';}
function loadFreshPourNote(force=false){const area=$('freshPourNote');if(!area)return;const id=freshPourTableId();if(!force&&area.dataset.tableId===id)return;area.dataset.tableId=id;area.value=pilot.workspaceData.freshPourNotes[id]||'';$('freshPourNoteStatus').textContent=area.value?'Saved note loaded.':'';}
async function saveFreshPourNote(){const id=freshPourTableId();pilot.workspaceData.freshPourNotes[id]=$('freshPourNote').value;const saved=await persistWorkspace();$('freshPourNoteStatus').textContent=saved?'Note saved.':'Note is still in this session.';}
function agentNoteTimestamp(value){const stamp=Date.parse(value||'');if(!Number.isFinite(stamp))return 'Date not recorded';const zone=pilot.workspaceData.agentInfo?.timezone||Intl.DateTimeFormat().resolvedOptions().timeZone;try{return new Intl.DateTimeFormat(undefined,{dateStyle:'medium',timeStyle:'short',timeZone:zone}).format(new Date(stamp));}catch{return new Date(stamp).toLocaleString();}}
function collectAgentNotes(){const stored=(pilot.workspaceData.agentNotes||[]).map(note=>({...note,source:'agent'}));const prospects=state.prospects.filter(item=>String(item.notes||'').trim()).map(item=>({id:`prospect-${item.id}`,text:String(item.notes).trim(),appTitle:'Client Journey',createdAt:item.createdAt||item.updatedAt||'',updatedAt:item.updatedAt||item.createdAt||'',source:'existing'}));const calls=pilot.calls.filter(item=>String(item.notes||'').trim()).map(item=>({id:`call-${item.id}`,text:String(item.notes).trim(),appTitle:'Client Journey',createdAt:item.calledAt||'',updatedAt:item.calledAt||'',source:'existing'}));const carriers=pilot.carriers.filter(item=>String(item.notes||'').trim()).map(item=>({id:`carrier-${item.id}`,text:String(item.notes).trim(),appTitle:'Carriers',createdAt:item.createdAt||item.updatedAt||'',updatedAt:item.updatedAt||item.createdAt||'',source:'existing'}));const training=trainingAppointments.filter(item=>String(item.notes||'').trim()).map(item=>({id:`training-${item.id}`,text:String(item.notes).trim(),appTitle:'Training',createdAt:item.createdAt||[item.date,item.time].filter(Boolean).join('T'),updatedAt:item.updatedAt||item.createdAt||'',source:'existing'}));const fresh=Object.entries(pilot.workspaceData.freshPourNotes||{}).filter(([,text])=>String(text||'').trim()).map(([key,text])=>({id:`fresh-${key}`,text:String(text).trim(),appTitle:'Fresh Pour',createdAt:'',updatedAt:'',source:'existing'}));return [...stored,...prospects,...calls,...carriers,...training,...fresh].sort((a,b)=>(Date.parse(b.createdAt||b.updatedAt)||0)-(Date.parse(a.createdAt||a.updatedAt)||0));}
function renderAgentNotes(){[['agentNotesList','agentNotesSearch'],['dashboardAgentNotesList','dashboardAgentNotesSearch']].forEach(([hostId,searchId])=>{const host=$(hostId);if(!host)return;const term=String($(searchId)?.value||'').trim().toLowerCase();const allNotes=collectAgentNotes();const notes=allNotes.filter(note=>!term||`${note.text} ${note.appTitle}`.toLowerCase().includes(term));host.innerHTML=notes.length?notes.map(note=>`<article class="agent-note-card"><div><strong>${html(note.appTitle)}</strong><time>${html(agentNoteTimestamp(note.createdAt))}</time>${note.source==='agent'?`<button class="agent-note-delete" type="button" data-agent-note-delete="${html(note.id)}" aria-label="Delete note">×</button>`:''}</div><p>${html(note.text)}</p></article>`).join(''):`<p class="agent-notes-empty">${allNotes.length?'No notes match your search.':'No notes yet. Write your first one above.'}</p>`;});}
function renderAgentNotesOpen(){const open=pilot.workspaceData.agentNotesOpen===true,panel=$('agentNotesPanel');if(panel)panel.hidden=!open;['freshAgentNotesButton','freshAgentNotesQuickButton'].forEach(id=>{const button=$(id);if(button){button.setAttribute('aria-expanded',String(open));button.classList.toggle('is-active',open);}});if(open)renderAgentNotes();}
async function setAgentNotesTabOpen(open){pilot.workspaceData.agentNotesOpen=open===true;renderAgentNotesOpen();await persistWorkspace();}
async function deleteAgentNote(id){pilot.workspaceData.agentNotes=(pilot.workspaceData.agentNotes||[]).filter(note=>note.id!==id);await persistWorkspace();renderAgentNotes();}
async function saveAgentNote(event,context='Fresh Pour'){event.preventDefault();const dashboard=context==='Dashboard',field=$(dashboard?'dashboardAgentNoteText':'agentNoteText'),status=$(dashboard?'dashboardAgentNoteStatus':'agentNoteStatus'),text=field.value.trim();if(!text)return field.focus();const now=iso();pilot.workspaceData.agentNotes.unshift({id:uid(),text,appTitle:context,createdAt:now,updatedAt:now});const saved=await persistWorkspace();if(saved){field.value='';status.textContent='Note saved to Agent Rise.';}else status.textContent='Note remains in this session until the account reconnects.';renderAgentNotes();}
let activeVoiceCapture=null;
async function captureVoiceInput(options={}){
  const {signal}=options;
  if(signal?.aborted)return '';
  const SpeechRecognition=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!SpeechRecognition){const error=new Error('Speech-to-text is not supported in this browser. Try Chrome on desktop or Android.');error.code='unsupported';throw error;}
  if(activeVoiceCapture)activeVoiceCapture.stop();
  if(!navigator.mediaDevices?.getUserMedia){const error=new Error('Microphone access is needed for voice notes. Enable it in your browser settings and try again.');error.code='permission';throw error;}
  try{const stream=await navigator.mediaDevices.getUserMedia({audio:true});stream.getTracks().forEach(track=>track.stop());}
  catch(cause){const error=new Error('Microphone access is needed for voice notes. Enable it in your browser settings and try again.');error.code='permission';error.cause=cause;throw error;}
  if(signal?.aborted)return '';
  return new Promise((resolve,reject)=>{
    const recognition=new SpeechRecognition(),silenceMs=Math.max(0,Number(options.silenceMs)||0);let transcript='',settled=false,silenceTimer=null;
    activeVoiceCapture=recognition;recognition.lang=options.lang||'en-US';recognition.interimResults=true;recognition.continuous=true;
    const finish=(value,error)=>{if(settled)return;settled=true;signal?.removeEventListener('abort',cancel);if(silenceTimer)clearTimeout(silenceTimer);silenceTimer=null;if(activeVoiceCapture===recognition)activeVoiceCapture=null;options.onListeningChange?.(false);error?reject(error):resolve(value.trim());};
    const cancel=()=>{finish('');try{recognition.abort();}catch{}};
    signal?.addEventListener('abort',cancel,{once:true});
    const scheduleSilence=()=>{if(!silenceMs||!transcript)return;if(silenceTimer)clearTimeout(silenceTimer);silenceTimer=setTimeout(()=>{silenceTimer=null;try{recognition.stop();}catch{}finish(transcript);},silenceMs);};
    recognition.onstart=()=>options.onListeningChange?.(true);
    recognition.onresult=event=>{transcript=Array.from(event.results).map(result=>result[0]?.transcript||'').join(' ').trim();options.onTranscript?.(transcript);scheduleSilence();};
    recognition.onerror=event=>{const denied=['not-allowed','service-not-allowed','audio-capture'].includes(event.error),error=new Error(denied?'Microphone access is needed for voice notes. Enable it in your browser settings and try again.':'Speech was not captured. Please try again.');error.code=denied?'permission':'capture';finish('',error);};
    recognition.onend=()=>{if(silenceTimer&&transcript)return;finish(transcript);};
    try{recognition.start();}catch(error){finish('',error);}
  });
}
function stopVoiceInput(){activeVoiceCapture?.stop();}
window.captureVoiceInput=captureVoiceInput;window.stopVoiceInput=stopVoiceInput;
async function startAgentNoteSpeech(context='Fresh Pour'){
  const dashboard=context==='Dashboard',button=$(dashboard?'dashboardAgentNoteSpeech':'agentNoteSpeech'),stop=$(dashboard?'dashboardAgentNoteStop':'agentNoteStop'),field=$(dashboard?'dashboardAgentNoteText':'agentNoteText'),status=$(dashboard?'dashboardAgentNoteStatus':'agentNoteStatus');
  if(activeVoiceCapture){stopVoiceInput();return;}
  button.disabled=true;button.setAttribute('aria-pressed','true');stop.hidden=false;status.classList.add('is-listening');status.textContent='Listening…';
  try{const transcript=await captureVoiceInput({onListeningChange:listening=>{status.classList.toggle('is-listening',listening);if(listening)status.textContent='Listening…';},onTranscript:transcript=>{if(transcript)status.textContent='Listening… speech detected';}});if(transcript){field.value=[field.value.trim(),transcript].filter(Boolean).join(' ');status.textContent='Speech added. Review it, then save your note.';}else status.textContent='No speech was captured. Please try again.';}
  catch(error){status.textContent=error.code==='unsupported'?'Speech-to-text is not supported in this browser. Try Chrome on desktop or Android.':error.code==='permission'?'Microphone access is needed for voice notes. Enable it in your browser settings and try again.':'Speech was not captured. Please try again.';}
  finally{button.disabled=false;button.setAttribute('aria-pressed','false');stop.hidden=true;status.classList.remove('is-listening');}
}
const FRESH_POUR_TRACKS={
  'vocal-1':'assets/audio/rise-vocal-1.mp3',
  'vocal-2':'assets/audio/rise-vocal-2.mp3',
  'instrumental-1':'assets/audio/rise-instrumental-1.mp3',
  'instrumental-2':'assets/audio/rise-instrumental-2.mp3',
  'instrumental-3':'assets/audio/rise-instrumental-3.mp3',
  'instrumental-4':'assets/audio/rise-instrumental-4.mp3'
};
const FRESH_POUR_PLAYLIST=['instrumental-1','instrumental-2','instrumental-3','instrumental-4'];
let freshPourMusicShouldResume=true;
function bundledFreshPourTrackId(value){const clean=String(value||'').split(/[?#]/,1)[0].replace(/\\/g,'/'),file=clean.slice(clean.lastIndexOf('/')+1).toLowerCase();return Object.keys(FRESH_POUR_TRACKS).find(id=>FRESH_POUR_TRACKS[id].endsWith(`/${file}`))||'';}
function freshPourTrackSource(){const saved=pilot.workspaceData.freshPourTrack||'instrumental-1',bundledId=FRESH_POUR_TRACKS[saved]?saved:bundledFreshPourTrackId(saved);if(bundledId){pilot.workspaceData.freshPourTrack=bundledId;return FRESH_POUR_TRACKS[bundledId];}return saved;}
function renderFreshPourMusic(){const audio=breakroomElements?.musicAudio,select=$('freshMusicTrack'),mute=$('freshMusicMute'),headerMute=$('freshHeaderMusicToggle');if(!audio||!select||!mute)return;const source=freshPourTrackSource()||FRESH_POUR_TRACKS['instrumental-1'],choice=pilot.workspaceData.freshPourTrack||'instrumental-1';if(![...select.options].some(option=>option.value===choice)){const custom=document.createElement('option');custom.value=choice;custom.textContent='My track';select.append(custom);}select.value=choice;audio.loop=false;audio.volume=Number($('freshMusicVolume')?.value||.25);audio.muted=pilot.workspaceData.freshPourMuted===true;mute.setAttribute('aria-pressed',String(audio.muted));mute.textContent=audio.muted?'Unmute':'Mute';if(headerMute){headerMute.setAttribute('aria-pressed',String(!audio.muted));headerMute.textContent=audio.muted?'🔇':'🔊';headerMute.title=audio.muted?'Turn music on':'Turn music off';}if(audio.getAttribute('src')!==source){audio.src=source;audio.load();}$('freshMusicPlay').textContent=audio.paused?'▶ Play':'❚❚ Pause';$('freshMusicPlay').setAttribute('aria-pressed',String(!audio.paused));}
async function advanceFreshPourTrack(){const current=pilot.workspaceData.freshPourTrack,index=FRESH_POUR_PLAYLIST.indexOf(current);pilot.workspaceData.freshPourTrack=FRESH_POUR_PLAYLIST[(index+1+FRESH_POUR_PLAYLIST.length)%FRESH_POUR_PLAYLIST.length];renderFreshPourMusic();await playFreshPourMusic();}
function renderFreshMusicPanel(){const open=pilot.workspaceData.musicPanelOpen===true,panel=$('freshMusicPanel');if(panel)panel.hidden=!open;}
async function setFreshMusicPanelOpen(open){pilot.workspaceData.musicPanelOpen=open===true;renderFreshMusicPanel();await persistWorkspace();}
async function playFreshPourMusic(){const audio=breakroomElements.musicAudio;renderFreshPourMusic();freshPourMusicShouldResume=true;try{await audio.play();$('freshMusicStatus').textContent='Playing in Fresh Pour.';}catch(error){freshPourMusicShouldResume=false;$('freshMusicStatus').textContent='This track is not available yet.';reportError('Fresh Pour music failed',error);}}
function pauseFreshPourMusic(preserveResume=false){const audio=breakroomElements.musicAudio;if(!preserveResume)freshPourMusicShouldResume=false;audio.pause();renderFreshPourMusic();}
async function selectFreshPourTrack(choice){pilot.workspaceData.freshPourTrack=choice;const resume=freshPourMusicShouldResume;pauseFreshPourMusic(true);renderFreshPourMusic();await persistWorkspace();if(!breakroomElements.view.hidden&&resume)await playFreshPourMusic();}
async function uploadFreshPourTrack(file){if(!file)return;if(!pilot.user||pilot.demo){$('freshMusicStatus').textContent='Sign in to save your own track.';$('freshMusicUpload').value='';return;}if(!/\.(mp3|m4a|wav)$/i.test(file.name)){ $('freshMusicStatus').textContent='Choose an MP3, M4A, or WAV file.';$('freshMusicUpload').value='';return;}const safeName=file.name.replace(/[^a-z0-9._-]+/gi,'-'),path=`${pilot.user.id}/${safeName}`;$('freshMusicStatus').textContent='Uploading your track…';try{const bucket=pilot.db.storage.from('user-music'),uploaded=await bucket.upload(path,file,{upsert:true,contentType:file.type||undefined});if(uploaded.error)throw uploaded.error;const publicResult=bucket.getPublicUrl(path),url=publicResult.data?.publicUrl;if(!url)throw Error('The uploaded track URL was not returned.');await selectFreshPourTrack(url);$('freshMusicStatus').textContent='Your track is saved and ready.';}catch(error){$('freshMusicStatus').textContent='Your track could not be saved right now.';reportError('Fresh Pour track upload failed',error);}finally{$('freshMusicUpload').value='';}}
function initFreshPourMusic(){const audio=breakroomElements?.musicAudio;if(!audio||!$('freshMusicTrack'))return;renderFreshPourMusic();renderFreshMusicPanel();guardClick($('freshMusicPlay')).onclick=()=>audio.paused?playFreshPourMusic():pauseFreshPourMusic();$('freshMusicVolume').oninput=e=>{audio.volume=Number(e.target.value);};const toggleMute=async()=>{pilot.workspaceData.freshPourMuted=!audio.muted;audio.muted=pilot.workspaceData.freshPourMuted;renderFreshPourMusic();await persistWorkspace();};guardClick($('freshMusicMute')).onclick=toggleMute;guardClick($('freshHeaderMusicToggle')).onclick=toggleMute;guardClick($('saveFreshMusicPanel')).onclick=async()=>{pilot.workspaceData.freshPourTrack=$('freshMusicTrack').value;pilot.workspaceData.freshPourMuted=audio.muted;await persistWorkspace();$('freshMusicStatus').textContent='Music preferences saved.';};guardClick($('exitFreshMusicPanel')).onclick=()=>setFreshMusicPanelOpen(false);$('freshMusicTrack').onchange=e=>selectFreshPourTrack(e.target.value);guardClick($('freshMusicUploadButton')).onclick=()=>$('freshMusicUpload').click();$('freshMusicUpload').onchange=e=>uploadFreshPourTrack(e.target.files?.[0]);guardClick($('freshMusicSpotify')).onclick=()=>notify('Spotify integration coming soon.');audio.addEventListener('play',renderFreshPourMusic);audio.addEventListener('pause',renderFreshPourMusic);audio.addEventListener('ended',advanceFreshPourTrack);audio.addEventListener('error',()=>{$('freshMusicStatus').textContent='This track is not available yet.';});window.AgentRiseFreshPourMusic={open:()=>{pilot.workspaceData.freshPourTrack='instrumental-1';renderFreshPourMusic();renderFreshMusicPanel();if(freshPourMusicShouldResume)playFreshPourMusic();},close:()=>pauseFreshPourMusic(true)};}
function connectRingCentral(){const clientId=config.ringCentralClientId||'',redirect=config.ringCentralRedirectUri||'';if(!clientId||!safeUrl(redirect)){alert('RingCentral is not configured. Ask the Agent Rise administrator for help.');return;}$('rcPanel').hidden=false;if($('rcFrame'))return;const frame=document.createElement('iframe');frame.id='rcFrame';frame.title='RingCentral phone';frame.allow='microphone; autoplay';const url=new URL('https://apps.ringcentral.com/integration/ringcentral-embeddable/latest/app.html');url.searchParams.set('clientId',clientId);url.searchParams.set('redirectUri',redirect);url.searchParams.set('disableInactiveTabCallEvent','1');frame.src=url.href;$('rcHost').append(frame);$('rcStatus').textContent='Sign in to RingCentral. The built-in phone remains available.';setTimeout(()=>{if(!pilot.rcReady)$('rcStatus').textContent='RingCentral is not ready. Use the built-in phone or check your connection.';},15000);}
function dialRingCentral(id){const p=state.prospects.find(p=>p.id===id);if(!allowContact(p))return;if(!phoneDisplay(p.phone).dial)return alert('Add a valid phone number.');if(!pilot.rcAuthorized||!pilot.rcReady)return alert('RingCentral is not ready. Use the built-in phone.');pilot.pendingDial={prospectId:id,phoneNumber:p.phone,calledAt:iso()};$('rcPanel').hidden=false;$('rcFrame').contentWindow.postMessage({type:'rc-adapter-new-call',phoneNumber:p.phone,toCall:true},'https://apps.ringcentral.com');}
async function startAutomatedCall(id,task){const p=state.prospects.find(p=>p.id===id);if(!allowContact(p,{automated:true}))return;if(!phoneDisplay(p.phone).dial)return alert('Add a valid phone number.');if(!confirm(`Ask Call-E to ${task==='confirm'?'confirm the appointment':task==='screen'?'screen this lead':'follow up'} with ${fullName(p)}?`))return;try{if(!pilot.user||!config.callEEndpoint)throw Error('Call-E is not connected. Configure the Agent Rise endpoint in Account, or call manually.');if(pilot.dirty&&!await persistWorkspace())throw Error('Save this prospect before requesting an automated call.');const {data,error}=await pilot.db.auth.getSession();if(error||!data.session)throw Error('Sign in again.');const response=await fetch(config.callEEndpoint,{method:'POST',headers:{'Content-Type':'application/json',Authorization:`Bearer ${data.session.access_token}`},body:JSON.stringify({prospectId:id,task,requestId:uid()})});const result=await response.json();if(!response.ok&&result.logged){if(!pilot.dirty)await loadAccount(pilot.user);alert(result.error||'Call-E is unavailable. The attempt was logged.');return;}if(!response.ok)throw Error(result.error||'Call-E is unavailable.');notify('Call-E request accepted. Refresh account for the result.');}catch(e){pilot.calls.push({id:uid(),prospectId:id,phoneNumber:p.phone,direction:'outbound',duration:0,calledAt:iso(),outcome:'Automation unavailable',notes:e.message,attemptOnly:true});await persistWorkspace();alert(e.message);}}
function setAccountMenu(open){const menu=$('accountMenu');menu.hidden=!open;$('settingsButton').setAttribute('aria-expanded',String(open));if(open&&$('subscriptionStatus'))$('subscriptionStatus').textContent=trialPlanStatus();if($('startTrialLink'))$('startTrialLink').hidden=!pilot.demo;if(open&&$('agentPreferredName'))$('agentPreferredName').value=state.preferredAgentName||'';}
window.AgentRiseToggleAccountMenu=function(){setAccountMenu($('accountMenu').hidden);};
window.AgentRiseOpenFreshBriefTarget=function(target){if(target==='jit')return $('freshJitCarriersButton')?.click();if(target==='blueprint')return $('freshLaunchKitButton')?.click();return $('freshLibraryButton')?.click();};
let notificationPortalHome=null;
function notificationOverlay(){
  let overlay=$('notificationsOverlay');
  if(!overlay){overlay=document.createElement('div');overlay.id='notificationsOverlay';overlay.className='notifications-overlay';overlay.hidden=true;overlay.setAttribute('aria-hidden','true');overlay.onclick=closeNotifications;document.body.append(overlay);}
  return overlay;
}
function openNotifications(){
  const menu=$('notificationsMenu'),button=$('notificationsButton');
  if(!menu)return;
  notificationPortalHome||=menu.parentElement;
  const overlay=notificationOverlay();
  document.body.append(overlay,menu);
  overlay.hidden=false;
  menu.hidden=false;
  document.body.classList.add('notifications-open');
  if(button){button.classList.add('is-active');button.setAttribute('aria-expanded','true');}
  $('closeNotificationsButton')?.focus({preventScroll:true});
}
function closeNotifications(){
  const menu=$('notificationsMenu'),button=$('notificationsButton'),overlay=$('notificationsOverlay');
  if(menu) menu.hidden=true;
  if(overlay)overlay.hidden=true;
  document.body.classList.remove('notifications-open');
  if(menu&&notificationPortalHome&&menu.parentElement!==notificationPortalHome)notificationPortalHome.append(menu);
  if(button){button.classList.remove('is-active');button.setAttribute('aria-expanded','false');}
}
function newestCalendarNotificationTime(){
  const timestamps=[];
  trainingAppointments.forEach(item=>timestamps.push(Date.parse(item.createdAt||item.updatedAt||'')));
  pilot.events.filter(item=>item.type==='appointment-set').forEach(item=>timestamps.push(Date.parse(item.createdAt||item.occurredAt||'')));
  (pilot.workspaceData.calendarEvents||[]).forEach(item=>timestamps.push(Date.parse(item.firstSeenAt||'')));
  return Math.max(0,...timestamps.filter(value=>Number.isFinite(value)&&value<=Date.now()));
}
function syncNotificationBatch(hasNew,newest){
  const workspace=pilot.workspaceData,batchId=hasNew?String(newest):'';
  if(hasNew&&workspace.notificationBatchId!==batchId){workspace.notificationBatchId=batchId;workspace.notificationBatchStartedAt=iso();workspace.notificationReminderDismissedBatch='';return true;}
  if(!hasNew&&(workspace.notificationBatchId||workspace.notificationBatchStartedAt||workspace.notificationReminderDismissedBatch)){workspace.notificationBatchId='';workspace.notificationBatchStartedAt='';workspace.notificationReminderDismissedBatch='';return true;}
  return false;
}
function scheduleNotificationMetadataSave(){
  if(notificationMetadataTimer||!pilot.user||pilot.demo)return;
  notificationMetadataTimer=setTimeout(async()=>{notificationMetadataTimer=null;try{await persistWorkspace();}catch(error){console.warn('Notification metadata could not be saved:',error);}},250);
}
function renderNotificationIndicator(){
  const dot=document.querySelector('#notificationsButton .notification-dot');if(!dot)return;
  const workspace=pilot.workspaceData,lastChecked=Date.parse(workspace.notificationsLastChecked||'')||0;
  const latestRss=Date.parse(workspace.latestRssPublishedAt||'')||0;
  const newest=Math.max(latestRss,newestCalendarNotificationTime()),hasNew=pilot.loaded&&newest>lastChecked,urgent=workspace.notificationUrgent===true;
  const status=urgent?'urgent':hasNew?'new':'read',waiting=status!=='read',label=urgent?'Urgent notification waiting':hasNew?'New update waiting':'Notifications reviewed';
  dot.dataset.status=status;
  dot.classList.toggle('has-new',status==='new');
  dot.classList.toggle('is-urgent',status==='urgent');
  dot.classList.toggle('is-read',status==='read');
  dot.classList.toggle('is-waiting',waiting);
  dot.setAttribute('aria-label',label);
  const statusChanged=workspace.notificationStatus!==status||workspace.notificationMessageWaiting!==waiting;
  workspace.notificationStatus=status;workspace.notificationMessageWaiting=waiting;
  if(syncNotificationBatch(hasNew,newest)||statusChanged)scheduleNotificationMetadataSave();
  renderCalendarReminder();
}
async function refreshNotificationIndicator(){
  try{updateIndustryNewsMetadata(await fetchIndustryNews());}catch(error){console.warn('Industry News notification status could not be refreshed:',error);}renderNotificationIndicator();
}
async function markNotificationsChecked(){pilot.workspaceData.notificationsLastChecked=iso();pilot.workspaceData.notificationBatchId='';pilot.workspaceData.notificationBatchStartedAt='';pilot.workspaceData.notificationReminderDismissedBatch='';pilot.workspaceData.notificationStatus='read';pilot.workspaceData.notificationMessageWaiting=false;pilot.workspaceData.notificationUrgent=false;renderNotificationIndicator();if(pilot.user&&!pilot.demo)await persistWorkspace();}
function returnToMainDashboard(){
  closeNotifications();
  document.querySelectorAll('.dashboard-main-actions button,.dashboard-secondary-actions button,.pbx-platform button,.theater-tabs button').forEach(button=>{
    button.classList.remove('is-active');
    button.removeAttribute('aria-current');
  });
  if(document.activeElement instanceof HTMLElement)document.activeElement.blur();
  window.scrollTo(0,0);
}
window.AgentRiseReturnToDashboard=returnToMainDashboard;
function showClientJourney(){
  closeNotifications();
  document.querySelectorAll('.pbx-platform button').forEach(button=>button.classList.toggle('is-active',button.id==='clientJourneyButton'));
  window.scrollTo(0,0);
  $('agentTitle')?.focus({preventScroll:true});
  notify('Client Journey dashboard');
}
function addTopActionPair(target,saveLabel,saveAction,exitAction){if(!target||target.dataset.topActionPair==='yes')return;target.dataset.topActionPair='yes';const row=document.createElement('div');row.className='edit-action-pair edit-action-pair-top';row.innerHTML=`<button class="button action-save" type="button">${saveLabel}</button><button class="button action-exit" type="button">Exit</button>`;guardClick(row.querySelector('.action-save')).onclick=saveAction;guardClick(row.querySelector('.action-exit')).onclick=exitAction;target.prepend(row);}
function addPanelActionPairs(panel,saveLabel,saveAction,exitAction){if(!panel||panel.dataset.actionPairs==='yes')return;panel.dataset.actionPairs='yes';const make=()=>{const row=document.createElement('div');row.className='edit-action-pair';row.innerHTML=`<button class="button action-save" type="button">${saveLabel}</button><button class="button action-exit" type="button">Exit</button>`;guardClick(row.querySelector('.action-save')).onclick=saveAction;guardClick(row.querySelector('.action-exit')).onclick=exitAction;return row;};panel.prepend(make());panel.append(make());}
function addDetailsActionPairs(details,saveAction,exitAction){if(!details||details.dataset.actionPairs==='yes')return;details.dataset.actionPairs='yes';const make=()=>{const row=document.createElement('div');row.className='edit-action-pair';row.innerHTML='<button class="button action-save" type="button">Save</button><button class="button action-exit" type="button">Exit</button>';guardClick(row.querySelector('.action-save')).onclick=saveAction;guardClick(row.querySelector('.action-exit')).onclick=exitAction;return row;},summary=details.querySelector(':scope > summary');summary?.insertAdjacentElement('afterend',make());details.append(make());}
function installPanelCloseHeaders(){
  for(const id of ['carriersDialog','jitCarriersDialog','learningLibraryDialog','resourcesDialog','libraryReaderDialog']){
    const title=$(id+'Title');
    if(!title)continue;
    const header=document.createElement('div');
    header.className='panel-close-head';
    title.before(header);
    header.append(title);
    header.insertAdjacentHTML('beforeend','<button class="panel-close-x" type="button" data-close="'+id+'" aria-label="Close '+html(title.textContent)+'">×</button>');
  }
  $('jitCarriersDialog').addEventListener('close',()=>{
    if(breakroomElements.view.hidden)returnToMainDashboard();
    else void closeBreakroom({skipTransition:true});
    $('openBreakroomButton').focus({preventScroll:true});
  });
}
function installEditActions(){
  installPanelCloseHeaders();
  addTopActionPair($('leadCaptureForm'),'Save lead',()=>$('leadCaptureForm').requestSubmit(),()=>$('leadDeskDialog').close());
  addTopActionPair($('campaignForm'),'Save campaign',()=>$('campaignForm').requestSubmit(),()=>$('leadDeskDialog').close());
  addTopActionPair($('referralForm'),'Save referral',()=>$('referralForm').requestSubmit(),()=>$('leadDeskDialog').close());
  addTopActionPair($('carrierForm'),'Save carrier',()=>$('carrierForm').requestSubmit(),()=>$('carriersDialog').close());
  addTopActionPair($('jitCarrierForm'),'Save carrier',()=>$('jitCarrierForm').requestSubmit(),()=>$('jitContractingDialog').close());
  addTopActionPair($('callForm'),'Save call',()=>$('callForm').requestSubmit(),()=>$('callDialog').close());
  addTopActionPair($('trainingForm'),'Save appointment',()=>$('trainingForm').requestSubmit(),closeTraining);
  elements.form.querySelectorAll('input[id], select[id], textarea[id]').forEach(field => {
    if (!field.name) field.name = field.id;
  });
  addTopActionPair(elements.form,'Save prospect',()=>elements.form.requestSubmit(),closeModal);
  addTopActionPair(elements.importPanel,'Save import',()=>elements.importSelected.click(),()=>elements.importPanel.classList.remove('is-visible'));
  addTopActionPair(elements.settingsBackdrop.querySelector('.settings-panel'),'Save settings',()=>closeSettings(true),()=>closeSettings(false));
  addPanelActionPairs($('breakroomPanel'),'Save',persistWorkspace,()=>breakroomElements.closeButton.click());
  addPanelActionPairs($('agentNotesPanel'),'Save',persistWorkspace,()=>setAgentNotesTabOpen(false));
  addPanelActionPairs($('agentNotesDialog'),'Save',persistWorkspace,()=>$('agentNotesDialog').close());
  const closeMenu=()=>setAccountMenu(false);
  addDetailsActionPairs(accountDetail('Agent Info'),saveAgentSettings,closeMenu);
  addDetailsActionPairs(accountDetail('Plans'),persistWorkspace,closeMenu);
  addDetailsActionPairs(accountDetail('Permissions / Visibility'),saveAgentSettings,closeMenu);
  ['saveAccountMenuTop','saveAccountMenuBottom'].forEach(id=>guardClick($(id)).onclick=saveAgentSettings);
  const observer=new MutationObserver(records=>records.forEach(record=>record.addedNodes.forEach(node=>{if(!(node instanceof Element))return;const panels=[node.matches('.minute-owner-panel')?node:null,...node.querySelectorAll?.('.minute-owner-panel')||[]].filter(Boolean);panels.forEach(panel=>{addPanelActionPairs(panel,'Publish',()=>$('publishMedicareMinute')?.click(),()=>panel.closest('details')?.removeAttribute('open'));decorateProFeatures();applyPremiumAccess();});})));observer.observe(document.body,{childList:true,subtree:true});
}
function splitSpeechText(text,maxLength=1400){
  const paragraphs=String(text||'').replace(/\r/g,'').split(/\n{2,}/).map(value=>value.replace(/\s+/g,' ').trim()).filter(Boolean),chunks=[];
  for(const paragraph of paragraphs){if(paragraph.length<=maxLength){chunks.push(paragraph);continue;}const sentences=paragraph.match(/[^.!?]+[.!?]+|[^.!?]+$/g)||[paragraph];let chunk='';for(const sentence of sentences){if(chunk&&chunk.length+sentence.length>maxLength){chunks.push(chunk.trim());chunk='';}chunk+=sentence;}if(chunk.trim())chunks.push(chunk.trim());}
  return chunks;
}
async function extractLaunchKitText(){
  if(launchKitSpeech.text)return launchKitSpeech.text;
  if(!window.pdfjsLib)throw Error('The PDF reader did not load. Refresh and try again.');
  const task=window.pdfjsLib.getDocument({url:LAUNCH_KIT_PDF,disableWorker:true}),pdf=await task.promise,pages=[];
  for(let pageNumber=1;pageNumber<=pdf.numPages;pageNumber++){const page=await pdf.getPage(pageNumber),content=await page.getTextContent(),text=content.items.map(item=>item.str).join(' ').replace(/\s+/g,' ').trim();if(text)pages.push(text);}
  launchKitSpeech.text=pages.join('\n\n');
  if(!launchKitSpeech.text)throw Error('This PDF does not contain readable text.');
  return launchKitSpeech.text;
}
async function renderLaunchKitPages(){
  const host=$('launchKitPages');if(!host||host.dataset.rendered==='true')return;
  if(launchKitRenderPromise)return launchKitRenderPromise;
  launchKitRenderPromise=(async()=>{try{
    if(!window.pdfjsLib)throw Error('The PDF reader did not load. Refresh and try again.');
    const pdf=await window.pdfjsLib.getDocument({url:LAUNCH_KIT_PDF,disableWorker:true}).promise;
    host.replaceChildren();
    const available=Math.max(280,Math.min(host.clientWidth||window.innerWidth-40,1100)),density=Math.min(window.devicePixelRatio||1,2);
    for(let pageNumber=1;pageNumber<=pdf.numPages;pageNumber++){
      const page=await pdf.getPage(pageNumber),base=page.getViewport({scale:1}),cssWidth=Math.min(available,base.width),viewport=page.getViewport({scale:(cssWidth/base.width)*density});
      const figure=document.createElement('figure'),canvas=document.createElement('canvas'),caption=document.createElement('figcaption');
      figure.className='launch-kit-page';canvas.width=Math.ceil(viewport.width);canvas.height=Math.ceil(viewport.height);canvas.style.width=`${Math.round(cssWidth)}px`;canvas.style.height='auto';caption.textContent=`Page ${pageNumber} of ${pdf.numPages}`;figure.append(canvas,caption);host.append(figure);
      await page.render({canvasContext:canvas.getContext('2d'),viewport}).promise;
    }
    host.dataset.rendered='true';
  }catch(error){host.innerHTML=`<p class="feedback-message">The preview could not load. Use Read aloud or Download PDF.</p><a class="button button-secondary" href="${LAUNCH_KIT_PDF}" target="_blank" rel="noopener">Open PDF</a>`;reportError('Launch Kit preview failed',error);}finally{launchKitRenderPromise=null;}})();
  return launchKitRenderPromise;
}
function renderLaunchKitVoices(){
  const select=$('launchKitVoice');if(!select||!window.speechSynthesis)return;const chosen=select.value,voices=window.speechSynthesis.getVoices().filter(voice=>/^en(?:-|_)/i.test(voice.lang));select.innerHTML='<option value="">Browser default</option>'+voices.map(voice=>`<option value="${html(voice.name)}">${html(voice.name)} (${html(voice.lang)})</option>`).join('');if(voices.some(voice=>voice.name===chosen))select.value=chosen;
}
const readAloudPlayback={key:'',token:0,chunks:[],index:0,isStopping:false,loading:false,currentUtterance:null,ui:null};
function expectedReadAloudStop(error){const name=String(error?.name||''),detail=String(error?.error||error?.message||error||'');return name==='AbortError'||/abort|cancel(?:led|ed)?|interrupt(?:ed)?/i.test(detail);}
function updateReadAloudUi(ui,playing,message){ui?.setPlaying?.(playing);const status=ui?.status?.();if(status&&message!==undefined)status.textContent=message;}
function clearReadAloudState(message,ui=readAloudPlayback.ui){readAloudPlayback.key='';readAloudPlayback.chunks=[];readAloudPlayback.index=0;readAloudPlayback.loading=false;readAloudPlayback.currentUtterance=null;readAloudPlayback.ui=null;updateReadAloudUi(ui,false,message);}
function stopReadAloud(message='Listening stopped.'){
  const ui=readAloudPlayback.ui;readAloudPlayback.isStopping=true;readAloudPlayback.token+=1;if(readAloudPlayback.currentUtterance)readAloudPlayback.currentUtterance.userStopped=true;clearReadAloudState(message,ui);window.speechSynthesis?.cancel();
}
function speakReadAloudChunk(token){
  if(token!==readAloudPlayback.token||!readAloudPlayback.key)return;
  if(readAloudPlayback.index>=readAloudPlayback.chunks.length){const ui=readAloudPlayback.ui;readAloudPlayback.isStopping=false;clearReadAloudState(ui?.finishedMessage||'Finished reading.',ui);return;}
  const ui=readAloudPlayback.ui,utterance=new SpeechSynthesisUtterance(readAloudPlayback.chunks[readAloudPlayback.index++]);readAloudPlayback.currentUtterance=utterance;utterance.rate=Number(ui.rate)||1;if(ui.voiceName)utterance.voice=window.speechSynthesis.getVoices().find(voice=>voice.name===ui.voiceName)||null;utterance.onend=()=>{if(token!==readAloudPlayback.token)return;if(readAloudPlayback.currentUtterance===utterance)readAloudPlayback.currentUtterance=null;speakReadAloudChunk(token);};utterance.onerror=event=>{if((readAloudPlayback.isStopping||utterance.userStopped)&&expectedReadAloudStop(event))return;if(token!==readAloudPlayback.token)return;const failedUi=readAloudPlayback.ui;readAloudPlayback.isStopping=false;clearReadAloudState(failedUi?.failureMessage||'Read-aloud stopped.',failedUi);reportError(failedUi?.errorWhere||'Read-aloud failed',event.error||event);};window.speechSynthesis.speak(utterance);
}
async function toggleReadAloud(options){
  if(!('speechSynthesis' in window)){updateReadAloudUi(options,false,'Read-aloud is not supported in this browser.');return false;}
  if(readAloudPlayback.key===options.key&&(readAloudPlayback.loading||readAloudPlayback.currentUtterance)){stopReadAloud(options.stoppedMessage||'Listening stopped.');return false;}
  if(readAloudPlayback.key)stopReadAloud();
  const token=readAloudPlayback.token+1;readAloudPlayback.token=token;readAloudPlayback.key=options.key;readAloudPlayback.loading=true;readAloudPlayback.isStopping=false;readAloudPlayback.ui=options;updateReadAloudUi(options,true,options.preparingMessage||'Preparing…');
  try{const text=String(await options.getText()||'').trim();if(token!==readAloudPlayback.token||readAloudPlayback.key!==options.key)return false;if(!text)throw Error('This document does not contain readable text.');readAloudPlayback.chunks=splitSpeechText(text);readAloudPlayback.index=0;readAloudPlayback.loading=false;window.AgentRisePauseRoomSoundForSpeech?.();updateReadAloudUi(options,true,options.playingMessage||'Reading…');speakReadAloudChunk(token);return true;}
  catch(error){if(token!==readAloudPlayback.token||readAloudPlayback.isStopping&&expectedReadAloudStop(error))return false;readAloudPlayback.isStopping=false;clearReadAloudState(error.message||String(error),options);reportError(options.loadErrorWhere||options.errorWhere||'Read-aloud could not start',error);return false;}
}
function setLaunchKitSpeechButton(playing){const button=$('readLaunchKit');if(button){button.textContent=playing?'Stop':'🔊 Read aloud';button.setAttribute('aria-pressed',String(playing));}}
function stopLaunchKitSpeech(message='Read-aloud stopped.'){stopReadAloud(message);}
async function readLaunchKit(){
  return toggleReadAloud({key:'launch-kit-reader',getText:extractLaunchKitText,status:()=>$('launchKitSpeechStatus'),setPlaying:setLaunchKitSpeechButton,rate:Number($('launchKitSpeed')?.value)||1,voiceName:$('launchKitVoice')?.value||'',preparingMessage:'Preparing the Launch Kit…',playingMessage:`Reading at ${$('launchKitSpeed')?.value||1}× speed.`,stoppedMessage:'Read-aloud stopped.',finishedMessage:'Finished reading the Launch Kit.',failureMessage:'Read-aloud stopped.',errorWhere:'Launch Kit read-aloud failed',loadErrorWhere:'Launch Kit could not be read'});
}
const medicareLaunchSpeech={text:''};
function hasLaunchKitTrialAccess(){return isOwner(pilot.user?.email)||trialDaysRemaining()>0;}
function renderMedicareLaunchKit(){
  const mount=$('medicareLaunchKitMount'),unlocked=hasLaunchKitTrialAccess();
  if(!unlocked){mount.innerHTML=`<article class="medicare-launch-card is-locked"><span class="medicare-launch-icon" aria-hidden="true">📄</span><span class="medicare-launch-lock" aria-label="Locked">🔒</span><h3>Medicare Advantage Launch Kit</h3><p>The complete launch kit for new Medicare Advantage agents — bundled with the Turning 65 training materials. Start your free trial to unlock.</p><button class="button button-primary" id="startLaunchKitTrial" type="button">Start Free Trial</button></article>`;updateFreshPourDownloadAccess();return;}
  mount.innerHTML=`<article class="medicare-launch-card"><span class="medicare-launch-icon" aria-hidden="true">📄</span><h3>Medicare Advantage Launch Kit</h3><p>The complete launch kit for new Medicare Advantage agents — bundled with the Turning 65 training materials. Start your free trial to unlock.</p><div class="medicare-launch-actions"><button class="button button-secondary" id="readMedicareLaunchKit" type="button">Read in app</button><button class="button medicare-launch-listen" id="listenMedicareLaunchKit" type="button">Listen</button><a class="button medicare-launch-download" href="${MEDICARE_LAUNCH_KIT_PDF}" download>Download</a></div><p id="medicareLaunchSpeechStatus" class="pilot-muted" role="status"></p><iframe class="medicare-launch-preview" id="medicareLaunchPreview" title="Medicare Advantage Launch Kit" hidden></iframe></article>`;updateFreshPourDownloadAccess();
}
async function extractMedicareLaunchText(){
  if(medicareLaunchSpeech.text)return medicareLaunchSpeech.text;if(!window.pdfjsLib)throw Error('The PDF reader did not load.');const pdf=await window.pdfjsLib.getDocument({url:MEDICARE_LAUNCH_KIT_PDF,disableWorker:true}).promise,pages=[];for(let number=1;number<=pdf.numPages;number++){const page=await pdf.getPage(number),content=await page.getTextContent();pages.push(content.items.map(item=>item.str).join(' '));}medicareLaunchSpeech.text=pages.join('\n\n').trim();return medicareLaunchSpeech.text;
}
function setMedicareLaunchSpeechButton(playing){const button=$('listenMedicareLaunchKit');if(button){button.textContent=playing?'Stop':'Listen';button.setAttribute('aria-pressed',String(playing));}}
async function listenMedicareLaunchKit(){
  if(!hasLaunchKitTrialAccess())return;return toggleReadAloud({key:'medicare-launch-kit',getText:extractMedicareLaunchText,status:()=>$('medicareLaunchSpeechStatus'),setPlaying:setMedicareLaunchSpeechButton,preparingMessage:'Preparing the Launch Kit…',playingMessage:'Reading the Launch Kit.',stoppedMessage:'Listening stopped.',finishedMessage:'Finished reading the Launch Kit.',failureMessage:'Read-aloud stopped.',errorWhere:'Medicare Launch Kit read-aloud failed',loadErrorWhere:'Medicare Launch Kit could not be read'});
}
const librarySpeech={textByPath:new Map()};
function renderLibraryVoices(){
  const select=$('libraryVoice');if(!select||!window.speechSynthesis)return;const saved=pilot.workspaceData.libraryPreferences?.voice||'',voices=window.speechSynthesis.getVoices().filter(voice=>/^en(?:-|_)/i.test(voice.lang));select.innerHTML='<option value="">Browser default</option>'+voices.map(voice=>`<option value="${html(voice.name)}">${html(voice.name)} (${html(voice.lang)})</option>`).join('');if(voices.some(voice=>voice.name===saved))select.value=saved;
}
function renderDocumentLibrary(){
  const prefs=pilot.workspaceData.libraryPreferences||{voice:'',speed:1};$('librarySpeed').value=String(prefs.speed||1);renderLibraryVoices();$('documentLibraryGrid').innerHTML=LIBRARY_DOCUMENTS.map((item,index)=>{const locked=pilot.demo&&index===0;return `<article class="document-library-card ${locked?'blueprint-locked':''}" data-library-index="${index}"><span class="pdf-icon" aria-hidden="true">${locked?'🔒':'📄'}</span><h3>${html(item.title)}</h3><p>${html(item.description)}</p>${locked?'<button class="button button-primary" type="button" data-blueprint-signin>Sign in or create an account</button>':`<div class="document-library-actions"><button class="button button-secondary" type="button" data-library-read="${index}">Read in app</button><button class="button document-library-listen" type="button" data-library-listen="${index}">Listen</button><a class="button document-library-download" href="${html(item.path)}" download>Download</a></div>`}</article>`;}).join('');updateFreshPourDownloadAccess();
}
async function renderLibraryDocument(index){
  const item=LIBRARY_DOCUMENTS[index],host=$('libraryDocumentPages');if(!item)return;if(pilot.demo&&index===0){premiumGate();return;}$('libraryReaderTitle').textContent=item.title;host.innerHTML='<p class="pilot-muted">Preparing document…</p>';$('libraryReaderDialog').showModal();
  try{if(!window.pdfjsLib)throw Error('The PDF reader did not load.');const pdf=await window.pdfjsLib.getDocument({url:item.path,disableWorker:true}).promise;host.replaceChildren();const available=Math.max(280,Math.min(host.clientWidth||window.innerWidth-40,1100)),density=Math.min(window.devicePixelRatio||1,2);for(let number=1;number<=pdf.numPages;number++){const page=await pdf.getPage(number),base=page.getViewport({scale:1}),cssWidth=Math.min(available,base.width),viewport=page.getViewport({scale:(cssWidth/base.width)*density}),figure=document.createElement('figure'),canvas=document.createElement('canvas'),caption=document.createElement('figcaption');figure.className='document-library-page';canvas.width=Math.ceil(viewport.width);canvas.height=Math.ceil(viewport.height);canvas.style.width=`${Math.round(cssWidth)}px`;caption.textContent=`Page ${number} of ${pdf.numPages}`;figure.append(canvas,caption);host.append(figure);await page.render({canvasContext:canvas.getContext('2d'),viewport}).promise;}}
  catch(error){host.innerHTML=`<p class="feedback-message">This document could not be displayed in the reader.</p><a class="button button-primary" href="${html(item.path)}" target="_blank" rel="noopener">Open document</a>`;reportError('Library document preview failed',error);}
}
function resetLibraryListenButtons(){document.querySelectorAll('[data-library-listen],[data-learning-listen]').forEach(button=>{button.textContent='Listen';button.setAttribute('aria-pressed','false');});}
function setLibraryListenButton(index,listening){document.querySelectorAll(`[data-library-listen="${index}"],[data-learning-listen="${index}"]`).forEach(button=>{button.textContent=listening?'Stop':'Listen';button.setAttribute('aria-pressed',String(listening));});}
function stopLibrarySpeech(message='Listening stopped.'){stopReadAloud(message);resetLibraryListenButtons();}
async function extractLibraryDocumentText(item){let text=librarySpeech.textByPath.get(item.path);if(text)return text;if(!window.pdfjsLib)throw Error('The PDF reader did not load.');const pdf=await window.pdfjsLib.getDocument({url:item.path,disableWorker:true}).promise,pages=[];for(let number=1;number<=pdf.numPages;number++){const page=await pdf.getPage(number),content=await page.getTextContent();pages.push(content.items.map(entry=>entry.str).join(' '));}text=pages.join('\n\n').trim();if(text)librarySpeech.textByPath.set(item.path,text);return text;}
async function listenLibraryDocument(index){
  const item=LIBRARY_DOCUMENTS[index];if(!item)return;if(pilot.demo&&index===0){premiumGate();return;}const prefs=pilot.workspaceData.libraryPreferences||{};return toggleReadAloud({key:`library:${index}`,getText:()=>extractLibraryDocumentText(item),status:()=>$('librarySpeechStatus'),setPlaying:playing=>{resetLibraryListenButtons();if(playing)setLibraryListenButton(index,true);},rate:Number(prefs.speed)||1,voiceName:prefs.voice||'',preparingMessage:`Preparing ${item.title}…`,playingMessage:`Reading ${item.title} at ${prefs.speed||1}×.`,stoppedMessage:'Listening stopped.',finishedMessage:'Finished reading.',failureMessage:'Listening stopped.',errorWhere:'Library read-aloud failed',loadErrorWhere:'Library document could not be read'});
}
function bindAuthenticationControls(){
  const signInForm=$('connectionForm');
  const signupForm=$('signupForm');
  const showSignup=$('showSignup');
  const submitAuth=kind=>event=>{event.preventDefault();Promise.resolve(authenticate(kind)).catch(showAccountError);};
  if(signInForm)signInForm.onsubmit=submitAuth('signin');
  if(signupForm)signupForm.onsubmit=submitAuth('signup');
  if(showSignup)showSignup.onclick=event=>{event.preventDefault();showAuthView('signup');};
  guardClick($('magicLinkSignIn')).onclick=sendMagicLink;
  document.querySelectorAll('[data-password-toggle]').forEach(button=>button.onclick=()=>{const input=$(button.getAttribute('aria-controls'));if(!input)return;const visible=input.type==='text';input.type=visible?'password':'text';button.setAttribute('aria-pressed',String(!visible));button.setAttribute('aria-label',visible?'Show password':'Hide password');button.title=visible?'Show password':'Hide password';input.focus({preventScroll:true});});
}
function installDemoWriteGuard(){
  const insideAuth=target=>Boolean(target.closest?.('#accountDialog'));
  document.addEventListener('submit',event=>{
    if(!pilot.demo||insideAuth(event.target)||event.target.id==='agentNotesAskGptForm')return;
    event.preventDefault();event.stopImmediatePropagation();requestDemoSignIn();
  },true);
  document.addEventListener('click',event=>{
    if(!pilot.demo||insideAuth(event.target))return;
    const control=event.target.closest('button,a,input[type="button"],input[type="submit"]');if(!control)return;
    const attributes=[...control.attributes].map(attribute=>attribute.name).join(' '),label=String(control.textContent||control.value||'').trim();
    const explicit=control.matches('[download],.action-save,#backupJson,#backupCsv,#openCalendarSetup,#saveCalendarUrls,#uploadCarrierSoa,#importSelectedButton,#addSelectedToGroupButton,#removeSelectedFromGroupButton');
    const mutationAttribute=/data-(?:[^ ]*-)?(?:save|delete|remove|resolved|toggle|done|edit)\b/.test(attributes);
    const mutationAction=['delete-saved-import','delete-all-saved-import','confirm-resource-group-delete','delete-imported','delete-permanently','do-not-market','move-new','move-old'].includes(control.dataset.action)||['qualified','nurture','dnc'].includes(control.dataset.leadAction);
    const mutationLabel=/^(?:save|add calendar|export|download|upload|delete|remove|publish|generate audio|transfer|restore|mark resolved|send feedback|update password)\b/i.test(label);
    if(!explicit&&!mutationAttribute&&!mutationAction&&!mutationLabel)return;
    event.preventDefault();event.stopImmediatePropagation();requestDemoSignIn();
  },true);
  document.addEventListener('change',event=>{if(!pilot.demo||insideAuth(event.target))return;if(event.target.matches('input[type="file"]')){event.preventDefault();event.stopImmediatePropagation();event.target.value='';requestDemoSignIn();}},true);
}
let jazzBindingsInstalled=false;
function bindJazzControlsWhenReady(){
  if(jazzBindingsInstalled)return;
  jazzBindingsInstalled=true;

  // Remove the old one-time property handlers. Delegated listeners below keep
  // working when Agent Notes is re-rendered and its controls are replaced.
  ['jazzCommandInput','jazzCommandMic','jazzQuickQuestions','agentNotesAskGptForm','agentNotesAskGptQuery','agentNotesAskGptMic','agentNotesAskGptStop','agentNotesAskGptStarters','agentNotesAskGptSave'].forEach(id=>{
    const control=$(id);
    if(!control)return;
    control.onclick=null;control.onkeydown=null;control.onsubmit=null;control.onchange=null;
  });
  document.querySelectorAll('[data-ask-gpt-mic],[data-ask-gpt-stop],[data-ask-gpt-save],[data-ask-gpt-settings],[data-ask-gpt-close],[data-agent-notes-starters],[data-ask-gpt-today],[data-ask-gpt-query],[data-ask-gpt-pause],[data-ask-gpt-style],[data-ask-gpt-style-toggle]').forEach(control=>{
    control.onclick=null;control.onkeydown=null;control.onsubmit=null;control.onchange=null;
  });

  const jazzIds=['jazzCommandInput','jazzCommandMic','jazzStopButton','jazzQuickQuestions','agentNotesAskGptForm','agentNotesAskGptQuery','agentNotesAskGptMic','agentNotesAskGptStop','agentNotesAskGptStarters','agentNotesAskGptSave'];
  const duplicateIds=jazzIds.filter(id=>document.querySelectorAll(`[id="${id}"]`).length>1);
  if(duplicateIds.length)console.error('[Agent Rise Jazz] Duplicate control IDs:',duplicateIds);
  console.log('[Agent Rise Jazz] controls bound',Object.fromEntries(jazzIds.map(id=>[id,Boolean($(id))])));

  const dashboardInput=$('jazzCommandInput'),dashboardMic=$('jazzCommandMic'),dashboardStop=$('jazzStopButton');
  dashboardInput?.addEventListener('keydown',event=>{if(event.key!=='Enter'||event.isComposing)return;event.preventDefault();event.stopPropagation();submitDashboardJazzQuery(dashboardInput.value);});
  dashboardMic?.addEventListener('click',event=>{event.preventDefault();event.stopPropagation();captureDashboardJazzQuestion();});
  dashboardStop?.addEventListener('click',event=>{event.preventDefault();event.stopPropagation();stopAskGptInteraction({triggerButton:dashboardStop});});

  const agentForm=$('agentNotesAskGptForm'),agentInput=$('agentNotesAskGptQuery'),agentMic=$('agentNotesAskGptMic'),agentPills=$('agentNotesAskGptStarters'),agentStop=$('agentNotesAskGptStop'),agentSave=$('agentNotesAskGptSave');
  agentForm?.addEventListener('submit',event=>{event.preventDefault();event.stopPropagation();submitAskGPT(event);});
  agentInput?.addEventListener('keydown',event=>{if(event.key!=='Enter'||event.isComposing)return;event.preventDefault();event.stopPropagation();agentForm?.requestSubmit();});
  agentMic?.addEventListener('click',event=>{event.preventDefault();event.stopPropagation();captureAskGptQuestion(agentMic);});
  agentPills?.addEventListener('click',event=>{const pill=event.target.closest('[data-ask-gpt-question]');if(!pill)return;event.preventDefault();event.stopPropagation();agentInput.value=pill.dataset.askGptQuestion||pill.textContent.trim();agentForm?.requestSubmit();});
  agentStop?.addEventListener('click',event=>{event.preventDefault();event.stopPropagation();stopAskGptInteraction({triggerButton:agentStop});});
  agentSave?.addEventListener('click',event=>{event.preventDefault();event.stopPropagation();saveAskGptToNotes(agentSave);});

  document.addEventListener('keydown',event=>{
    if(event.key!=='Enter'||event.isComposing)return;
    const input=event.target;
    if(input?.id==='jazzCommandInput'){
      event.preventDefault();
      submitDashboardJazzQuery(input.value);
      return;
    }
    if(input?.matches?.('[data-ask-gpt-query]')){
      event.preventDefault();
      input.form?.requestSubmit();
    }
  });

  document.addEventListener('submit',event=>{
    if(event.target?.id!=='agentNotesAskGptForm')return;
    event.preventDefault();
    submitAskGPT(event);
  });

  document.addEventListener('click',event=>{
    const target=event.target instanceof Element?event.target:null;
    if(!target)return;

    const dashboardPill=target.closest('#jazzQuickQuestions [data-jazz-question]');
    if(dashboardPill){
      event.preventDefault();
      submitDashboardJazzQuery(dashboardPill.dataset.jazzQuestion||dashboardPill.textContent.trim());
      return;
    }
    if(target.closest('#jazzCommandMic')){
      event.preventDefault();
      captureDashboardJazzQuestion();
      return;
    }
    const agentNotesPill=target.closest('[data-agent-notes-starters] [data-ask-gpt-question]');
    if(agentNotesPill){
      event.preventDefault();
      const surface=agentNotesPill.closest('.ask-ai-surface'),input=surface?.querySelector('[data-ask-gpt-query]'),form=surface?.querySelector('form');
      if(!input||!form)return;
      input.value=agentNotesPill.dataset.askGptQuestion||agentNotesPill.textContent.trim();
      form.requestSubmit();
      return;
    }
    const mic=target.closest('[data-ask-gpt-mic]');
    if(mic){event.preventDefault();captureAskGptQuestion(mic);return;}
    const stop=target.closest('[data-ask-gpt-stop]');
    if(stop){event.preventDefault();event.stopPropagation();stopAskGptInteraction({triggerButton:stop});return;}
    const save=target.closest('[data-ask-gpt-save]');
    if(save){event.preventDefault();saveAskGptToNotes(save);return;}
    const settings=target.closest('[data-ask-gpt-settings]');
    if(settings){
      event.preventDefault();
      const panel=settings.parentElement?.querySelector('[data-ask-gpt-settings-panel]'),open=panel?.hidden===true;
      if(!panel)return;
      panel.hidden=!open;settings.setAttribute('aria-expanded',String(open));
      return;
    }
    const close=target.closest('[data-ask-gpt-close]');
    if(close){event.preventDefault();const panel=close.closest('.ask-ai-surface');if(panel)panel.open=false;return;}
    const keep=target.closest('[data-ask-gpt-keep]'),remove=target.closest('[data-ask-gpt-delete]');
    if(keep){event.preventDefault();keepTodayAskGptQuestion(keep.dataset.askGptKeep,keep);return;}
    if(remove){event.preventDefault();deleteTodayAskGptQuestion(remove.dataset.askGptDelete);}
  });

  document.addEventListener('input',event=>{
    if(event.target?.id!=='jazzVoiceVolume')return;
    pilot.workspaceData.jazzVoiceVolume=event.target.valueAsNumber;
    renderJazzVoiceVolume();
  });
  document.addEventListener('change',event=>{
    if(event.target?.id==='jazzVoiceVolume'){if(!pilot.demo)void persistWorkspace();return;}
    if(event.target?.matches?.('[data-ask-gpt-pause]'))saveAskGptPause(event);
    else if(event.target?.matches?.('[data-ask-gpt-style],[data-ask-gpt-style-toggle]'))saveAskGptResponseStyle(event);
  });
}
function bindPilot(){
  syncSignupTrialCopy();
  document.addEventListener('click',playDemoJazzAudio,true);
  document.addEventListener('keydown',playDemoJazzAudio,true);
  window.arReportError=reportError;
  bindAuthenticationControls();
  installDemoWriteGuard();
  initFreshPourMusic();
  setDashboardJazzMicState('idle');
  renderAskGptResponseStyle();
  renderTodayAskGptQuestions();
  $('jazzCommandInput').onkeydown=event=>{if(event.key==='Enter'&&!event.isComposing){event.preventDefault();submitDashboardJazzQuery(event.currentTarget.value);}};
  guardClick($('jazzCommandMic')).onclick=captureDashboardJazzQuestion;
  guardClick(document.querySelector('[data-agent-notes-starters]')).onclick=event=>{const chip=event.target.closest('[data-ask-gpt-question]');if(!chip)return;const surface=chip.closest('.ask-ai-surface'),input=surface?.querySelector('[data-ask-gpt-query]'),form=surface?.querySelector('form');if(!input||!form)return;input.value=chip.dataset.askGptQuestion||chip.textContent.trim();form.requestSubmit();};
  document.addEventListener('click',event=>{const control=event.target.closest(DOWNLOAD_CONTROL_SELECTOR);if(!control||hasDownloadAccess())return;event.preventDefault();event.stopImmediatePropagation();requestDownloadAccess();},true);
  document.addEventListener('click',event=>{const locked=event.target.closest('[data-premium-locked="true"]');if(!locked)return;event.preventDefault();event.stopImmediatePropagation();if(locked.id==='marketingButton'){notify('This is a Pro feature. Upgrade to unlock.');return;}premiumGate();},true);
  document.addEventListener('click',event=>{if(!event.target.closest('[data-blueprint-signin]'))return;event.preventDefault();premiumGate();});
  ['openBreakroomButton','leadDeskButton','clientJourneyButton','openTrainingButton','statsButton','openScriptsButton','carriersButton','learningLibraryButton','contactSliderButton','lettersMarketingButton'].forEach(id=>{
    const control=$(id);
    if(control) control.addEventListener('click',()=>window.scrollTo(0,0));
  });
  $('notificationsButton').setAttribute('aria-expanded','false');
  guardClick($('notificationsButton')).onclick=e=>{e.stopPropagation();const opening=$('notificationsMenu').hidden;closeNotifications();if(opening){openNotifications();notificationViewLastChecked=Date.parse(pilot.workspaceData.notificationsLastChecked||'')||0;renderNotificationsPanel();markNotificationsChecked();void loadSavedCalendars().catch(error=>console.warn('Calendar feeds could not refresh:',error));}};
  const exitNotifications=()=>{closeNotifications();$('notificationsButton').focus({preventScroll:true});};
  guardClick($('closeNotificationsButton')).onclick=exitNotifications;
  $('notificationsMenu').addEventListener('keydown',event=>{
    if(event.key!=='Escape')return;
    event.preventDefault();
    exitNotifications();
  });
  guardClick($('notificationLeadDesk')).onclick=()=>{closeNotifications();renderLeadDesk();$('leadDeskDialog').showModal();};
  document.addEventListener('click',e=>{if(!e.target.closest('.dash-notification-wrap,#notificationsMenu'))closeNotifications();});
  document.addEventListener('focusin',e=>{if(!e.target.closest('.dash-notification-wrap,#notificationsMenu'))closeNotifications();});
  document.querySelectorAll('.pbx-platform button,.header-tools button').forEach(button=>button.addEventListener('pointerenter',closeNotifications));
  let scriptsOpenedFromCollapsed=false;
  $('openScriptsButton').addEventListener('click',()=>{const area=$('prospectsWorkspace');if(area.hidden){scriptsOpenedFromCollapsed=true;area.hidden=false;area.classList.add('scripts-overlay-only');}});
  $('scriptsBackdrop').addEventListener('close',()=>{if(!scriptsOpenedFromCollapsed)return;const area=$('prospectsWorkspace');area.classList.remove('scripts-overlay-only');area.hidden=true;scriptsOpenedFromCollapsed=false;});
  const setProspectsOpen=open=>{const area=$('prospectsWorkspace'),button=$('clientJourneyToggle'),ribbon=$('contactRibbon');area.hidden=!open;if(ribbon)ribbon.hidden=!open;button.setAttribute('aria-expanded',String(open));button.textContent=open?'Close Client Journey':'Open Client Journey';if(open)setTimeout(()=>area.scrollIntoView({behavior:'smooth',block:'start'}),0);else returnToMainDashboard();};
  guardClick($('clientJourneyToggle')).onclick=()=>setProspectsOpen($('prospectsWorkspace').hidden);
  guardClick($('prospectsButton')).onclick=()=>setProspectsOpen(true);
  ['prospectsExitTop','prospectsExitBottom'].forEach(id=>guardClick($(id)).onclick=()=>setProspectsOpen(false));
  ['prospectsSaveTop','prospectsSaveBottom'].forEach(id=>guardClick($(id)).onclick=async()=>{if(await persistWorkspace())notify('Prospect changes saved.');});
  guardClick($('importExportButton')).onclick=()=>{setProspectsOpen(true);elements.importPanel.classList.add('is-visible');setTimeout(()=>elements.closeImport.focus(),0);};
  ['saveFreshGoalsTop','saveFreshGoals'].forEach(id=>guardClick($(id)).onclick=saveFreshGoals);
  const openCampaignReview=()=>{renderLeadDesk();$('leadDeskDialog').showModal();setTimeout(()=>document.querySelector('[data-lead-tab="campaigns"]')?.click(),0);};
  guardClick($('marketingButton')).onclick=()=>notify('This is a Pro feature. Upgrade to unlock.');
  guardClick($('bookBusinessButton')).onclick=()=>{renderContracts();$('contractsDialog').showModal();};
  guardClick($('medicareComparisonButton')).onclick=()=>openMedicareComparison();
  guardClick($('premiumPhoneButton')).onclick=()=>{$('comingSoonText').textContent='Premium phone and Call-E voice follow-through are reserved for a later release.';$('comingSoonDialog').showModal();};
  guardClick($('agencyButton')).onclick=()=>{$('comingSoonText').textContent='Agency workspace — premium access.';$('comingSoonDialog').showModal();};
  document.querySelectorAll('[data-coming-soon]').forEach(button=>guardClick(button).onclick=()=>{$('comingSoonText').textContent=button.dataset.comingSoon+' phone integration — coming soon.';$('comingSoonDialog').showModal();});

  guardClick($('contactRibbon')).onclick=e=>{const button=e.target.closest('[data-ribbon-id]');if(button)openModal('edit',button.dataset.ribbonId);};
  guardClick($('saveAgentInfo')).onclick=saveAgentSettings;
  guardClick($('openWorkspaceSettings')).onclick=()=>{setAccountMenu(false);openSettings();};
  document.querySelectorAll('.settings-save-inline').forEach(button=>guardClick(button).onclick=saveAgentSettings);
  window.AgentRiseSettingsSaved=()=>{settingsSavedToast();notify('Settings saved.');};
  document.querySelectorAll('[data-policy]').forEach(button=>guardClick(button).onclick=()=>{$('policyDialogTitle').textContent=button.dataset.policy;$('policyDialogText').innerHTML='<p>Placeholder text — this policy will be replaced before public release.</p>';$('policyDialog').showModal();});
  guardClick($('startTrialLink')).onclick=()=>{setAccountMenu(false);showAuthView('signup');};
  guardClick($('openUpgradePlans')).onclick=()=>{setAccountMenu(false);$('premiumGateDialog').showModal();};
  guardClick($('upgradeFromDownloads')).onclick=()=>{$('downloadTrialDialog').close();$('premiumGateDialog').showModal();};
  document.addEventListener('click',event=>{const term=event.target.closest('.tpmo-term');if(!term)return;event.preventDefault();let pop=$('tpmoPopover');if(!pop){pop=document.createElement('div');pop.id='tpmoPopover';pop.className='tpmo-popover';document.body.appendChild(pop);}pop.textContent='Third-Party Marketing Organization. Per CMS rules, agents must disclose their TPMO status before discussing plan-specific benefits.';const rect=term.getBoundingClientRect();pop.style.left=`${Math.min(rect.left,window.innerWidth-330)}px`;pop.style.top=`${rect.bottom+6}px`;pop.hidden=false;setTimeout(()=>pop.hidden=true,5000);});
  document.addEventListener('agent-rise-theme-change',event=>{pilot.workspaceData.appearanceTheme=normalizeAppearanceTheme(event.detail?.theme);});
  $('menuTheme').onchange=async e=>{applyTheme(e.target.value);pilot.workspaceData.appearanceTheme=state.appearanceTheme;await persistWorkspace();settingsSavedToast();};
  $('showQuickQuestions').onchange=async event=>{pilot.workspaceData.showQuickQuestions=event.target.checked;renderQuickQuestions();await persistWorkspace();};
  $('tripIncentiveForm').onsubmit=saveTripIncentive;guardClick($('clearTripIncentive')).onclick=resetTripIncentiveForm;
  guardClick($('tripIncentiveRows')).onclick=async event=>{const edit=event.target.closest('[data-trip-edit]'),remove=event.target.closest('[data-trip-delete]'),id=edit?.dataset.tripEdit||remove?.dataset.tripDelete;if(!id)return;const item=pilot.workspaceData.tripIncentives.find(entry=>entry.id===id);if(edit)return openTripIncentive(item);pilot.workspaceData.tripIncentives=pilot.workspaceData.tripIncentives.filter(entry=>entry.id!==id);await persistWorkspace();resetTripIncentiveForm();renderTripIncentives();};
  guardClick($('openSoaForm')).onclick=()=>{$('soaReminderDialog').close();$('soaCompleted').focus();};
  window.addEventListener('error',e=>{if(e.message||e.error)reportError('Uncaught JavaScript error',{message:e.message||e.error?.message,source:[e.filename,e.lineno,e.colno].filter(Boolean).join(':')});});
  window.addEventListener('unhandledrejection',e=>reportError('Supabase or asynchronous failure',e.reason));
  guardClick($('ar-error-close')).onclick=()=>$('ar-error-tray').hidden=true;
  guardClick($('ar-error-copy')).onclick=async()=>{const button=$('ar-error-copy');try{if(!navigator.clipboard?.writeText)throw Error('Clipboard unavailable');await navigator.clipboard.writeText(pilot.lastErrorReport||'');button.textContent='✅ Copied';}catch{download('agent-rise-error-report.txt',pilot.lastErrorReport||'No error report available.','text/plain;charset=utf-8');button.textContent='⬇ Report downloaded';}setTimeout(()=>button.textContent='📋 Copy error report',3000);};
  document.addEventListener('click',e=>{if(!pilot.loaded&&e.target.closest('main.app button')&&!e.target.closest('#settingsButton')){e.preventDefault();e.stopImmediatePropagation();$('accountDialog').showModal();return;}const close=e.target.closest('[data-close]');if(close)$(close.dataset.close).close();const tel=e.target.closest('a[href^="tel:"]');if(tel){const id=tel.closest('[data-prospect-id]')?.dataset.prospectId||state.editingId;const p=state.prospects.find(p=>p.id===id);if(!allowContact(p)){e.preventDefault();return;}setTimeout(()=>openCallLog(id),250);}},true);
  document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='n'){e.preventDefault();if(pilot.loaded)openModal('add');else $('accountDialog').showModal();}});
  guardClick($('closeAccountMenu')).onclick=()=>setAccountMenu(false);guardClick($('closeAccountMenuBottom')).onclick=()=>setAccountMenu(false);guardClick($('accountConnectButton')).onclick=()=>{setAccountMenu(false);showAuthView('signin');};guardClick($('openWorkspaceSettings')).onclick=()=>{setAccountMenu(false);openSettings();};guardClick($('menuResetPassword')).onclick=()=>{setAccountMenu(false);showAuthView('forgot');$('forgotEmail').focus();};guardClick($('menuSignOut')).onclick=async()=>{if(pilot.dirty)return alert('Save pending changes before signing out.');if(pilot.db){const {error}=await pilot.db.auth.signOut();if(error)return showAccountError(error);}clearAccount();setAccountMenu(false);};const openLibrary=()=>openLearningLibrary();const openInfographics=async()=>{await renderLibraryCollection('infographic','infographicRows');updateFreshPourDownloadAccess();$('infographicsDialog').showModal();};const openResources=()=>{renderDocumentLibrary();renderLibraryVoices();updateFreshPourDownloadAccess();$('resourcesDialog').showModal();};guardClick($('learningLibraryButton')).onclick=openLibrary;guardClick($('freshInfographicsButton')).onclick=openInfographics;guardClick($('freshResourcesButton')).onclick=openResources;guardClick($('freshLibraryButton')).onclick=openLibrary;guardClick($('documentLibraryGrid')).onclick=e=>{const read=e.target.closest('[data-library-read]'),listen=e.target.closest('[data-library-listen]');if(read)renderLibraryDocument(Number(read.dataset.libraryRead));if(listen)listenLibraryDocument(Number(listen.dataset.libraryListen));};guardClick($('learningLibraryGrid')).onclick=e=>{const read=e.target.closest('[data-learning-read]'),listen=e.target.closest('[data-learning-listen]'),note=e.target.closest('[data-learning-note]');if(read)renderLibraryDocument(Number(read.dataset.learningRead));if(listen)listenLibraryDocument(Number(listen.dataset.learningListen));if(note)addLibraryItemToNotes(Number(note.dataset.learningNote));};$('learningLibrarySearch').oninput=e=>renderLearningLibrary(e.target.value);guardClick($('stopLibrarySpeech')).onclick=()=>stopLibrarySpeech();$('libraryVoice').onchange=async e=>{pilot.workspaceData.libraryPreferences={...(pilot.workspaceData.libraryPreferences||{}),voice:e.target.value};await persistWorkspace();};$('librarySpeed').onchange=async e=>{pilot.workspaceData.libraryPreferences={...(pilot.workspaceData.libraryPreferences||{}),speed:Number(e.target.value)||1};await persistWorkspace();};$('learningLibraryDialog').addEventListener('close',()=>stopLibrarySpeech('Choose a document when you are ready.'));guardClick($('infographicRows')).onclick=e=>{const preview=e.target.closest('[data-infographic-src]');if(!preview)return;$('infographicViewerImage').src=preview.dataset.infographicSrc;$('infographicViewerImage').alt=preview.dataset.infographicTitle;$('infographicViewerCaption').textContent=preview.dataset.infographicTitle;$('infographicViewerDownload').href=preview.dataset.infographicSrc;updateFreshPourDownloadAccess();$('infographicViewerDialog').showModal();};guardClick($('statsButton')).onclick=()=>{renderStats();$('statsDialog').showModal();};$('statsRange').onchange=renderStats;guardClick($('carriersButton')).onclick=()=>{renderCarriers();$('carriersDialog').showModal();};$('carrierForm').onsubmit=saveCarrier;guardClick($('clearCarrier')).onclick=()=>{$('carrierForm').reset();$('carrierId').value='';};
  guardClick($('freshFeedbackButton')).onclick=openPilotFeedback;$('pilotFeedbackForm').onsubmit=submitPilotFeedback;guardClick($('pilotFeedbackForm')).onclick=e=>{const button=e.target.closest('[data-feedback-feeling]');if(!button)return;$('pilotFeedbackForm').dataset.feeling=button.dataset.feedbackFeeling;$('pilotFeedbackForm').querySelectorAll('[data-feedback-feeling]').forEach(item=>{const selected=item===button;item.classList.toggle('is-selected',selected);item.setAttribute('aria-pressed',String(selected));});};$('feedbackScreenshot').onchange=e=>{const file=e.target.files[0];if(feedbackPreviewUrl)URL.revokeObjectURL(feedbackPreviewUrl);feedbackPreviewUrl='';if(!file){$('feedbackScreenshotPreview').hidden=true;return;}feedbackPreviewUrl=URL.createObjectURL(file);$('feedbackScreenshotName').textContent=file.name;$('feedbackScreenshotImage').src=feedbackPreviewUrl;$('feedbackScreenshotPreview').hidden=false;};$('feedbackOwnerMount').onchange=async e=>{const box=e.target.closest('[data-feedback-resolved]');if(!box||!box.checked||!isOwner(pilot.user?.email))return;box.disabled=true;const {error}=await pilot.db.from('feedback_submissions').update({resolved:true}).eq('id',box.dataset.feedbackResolved);if(error){box.checked=false;box.disabled=false;reportError('Feedback update failed',error);return;}await renderOwnerFeedback();};$('pilotFeedbackDialog').addEventListener('close',()=>{if(feedbackPreviewUrl)URL.revokeObjectURL(feedbackPreviewUrl);feedbackPreviewUrl='';});
  guardClick($('carrierRows')).onclick=e=>{const edit=e.target.closest('[data-carrier-edit]'),del=e.target.closest('[data-carrier-delete]');if(edit){const c=pilot.carriers.find(c=>c.id===edit.dataset.carrierEdit);$('carrierId').value=c.id;for(const[k,id]of Object.entries(carrierFields))$(id).value=c[k]??'';$('carrierName').focus();}if(del&&confirm('Delete this carrier reference?')){pilot.carriers=pilot.carriers.filter(c=>c.id!==del.dataset.carrierDelete);persistWorkspace();renderCarriers();}};
  guardClick($('freshJitCarriersButton')).onclick=openJitCarriers;guardClick($('freshMedicareComparisonButton')).onclick=()=>openMedicareComparison();guardClick($('showJitCarrierForm')).onclick=()=>{$('jitCarrierForm').hidden=false;$('jitCarrierName').focus();};guardClick($('cancelJitCarrier')).onclick=resetJitCarrierForm;$('jitCarrierForm').onsubmit=saveJitCarrier;$('jitCarrierSearch').oninput=renderJitCarriers;['jitTypeFilter','jitAvailableFilter','jitPathFilter'].forEach(id=>$(id).onchange=renderJitCarriers);$('jitState').onchange=async e=>{pilot.workspaceData.jitState=e.target.value;await persistWorkspace();renderJitCarriers();};guardClick($('resetJitFilters')).onclick=async()=>{$('jitTypeFilter').value='';$('jitAvailableFilter').value='';$('jitPathFilter').value='';$('jitCarrierSearch').value='';$('jitState').value='';pilot.workspaceData.jitState='';await persistWorkspace();renderJitCarriers();};guardClick($('jitCarrierRows')).onclick=async e=>{if(e.target.closest('a'))return;const save=e.target.closest('[data-jit-personal-save]'),del=e.target.closest('[data-jit-custom-delete]');if(save)return saveJitPersonal(save);if(del&&confirm('Delete this carrier?')){pilot.workspaceData.jitPersonalCarriers=(pilot.workspaceData.jitPersonalCarriers||[]).filter(item=>item.id!==del.dataset.jitCustomDelete);await persistWorkspace();renderJitCarriers();return;}const row=e.target.closest('[data-jit-row]');if(row){const detail=document.querySelector(`[data-jit-personal-row="${CSS.escape(row.dataset.jitRow)}"]`);if(detail)detail.hidden=!detail.hidden;}};
  guardClick($('freshMoreProFeaturesButton')).onclick=()=>$('moreProFeaturesDialog').showModal();guardClick($('moreProFeaturesDialog')).onclick=e=>{const feature=e.target.closest('[data-pro-feature]');if(!feature)return;e.preventDefault();if(feature.dataset.proFeature==='Lead Manager'){$('moreProFeaturesDialog').close();renderLeadDesk();$('leadDeskDialog').showModal();setTimeout(()=>document.querySelector('[data-lead-tab="review"]')?.click(),0);return;}$('comingSoonText').textContent='More details coming soon. Contact support@agentrisepro.com for early access.';$('comingSoonDialog').showModal();};
  guardClick($('freshGptButton')).onclick=()=>{if(premiumGate())return;$('comingSoonText').textContent='GPT Voice is coming soon. Contact support@agentrisepro.com for early access.';$('comingSoonDialog').showModal();};
  guardClick($('backupJson')).onclick=()=>exportBackup();guardClick($('backupCsv')).onclick=()=>exportBackup(true);$('restoreFile').onchange=e=>e.target.files[0]&&importBackup(e.target.files[0]);guardClick($('footerAccountAction')).onclick=()=>pilot.user?$('menuSignOut').click():showAuthView('signin');
  ['demoSignIn','demoFloatingSignIn','marketingSignIn'].forEach(id=>guardClick($(id)).onclick=()=>showAuthView('signin'));guardClick($('marketingTryDemo')).onclick=loadDemoWorkspace;guardClick($('closeAuthDialog')).onclick=()=>{$('accountDialog').close();if(!pilot.loaded)showMarketingLanding();};guardClick($('showForgot')).onclick=()=>showAuthView('forgot');document.querySelectorAll('[data-auth-view]').forEach(button=>guardClick(button).onclick=()=>showAuthView(button.dataset.authView));$('signupPassword').oninput=e=>updatePasswordRules(e.target,'signup');$('recoveryPassword').oninput=e=>updatePasswordRules(e.target,'recovery');$('forgotForm').onsubmit=e=>{e.preventDefault();sendPasswordReset();};$('recoveryForm').onsubmit=e=>{e.preventDefault();completePasswordRecovery();};guardClick($('recoveryRetry')).onclick=()=>showAuthView('forgot');
  if($('saveAdminConnections')) guardClick($('saveAdminConnections')).onclick=()=>{const endpoint=$('adminCallEUrl').value.trim();if(endpoint&&(!safeUrl(endpoint)||!endpoint.startsWith('https://')))return alert('Call-E requires a valid HTTPS endpoint.');Object.assign(config,{supabaseUrl:$('adminSupabaseUrl').value.trim(),supabaseAnonKey:$('adminSupabaseAnonKey').value.trim(),ringCentralClientId:$('adminRcClientId').value.trim(),ringCentralRedirectUri:$('adminRcRedirect').value.trim(),callEEndpoint:endpoint});localStorage.setItem('agentRisePublicConfig',JSON.stringify(config));notify('Admin connection settings saved.');};guardClick($('hideRc')).onclick=()=>$('rcPanel').hidden=true;
  $('callForm').onsubmit=saveCall;$('callOutcome').onchange=()=>{const setting=$('callOutcome').value==='Appointment Set';$('callAppointmentWrap').hidden=!setting;$('callAppointment').required=setting;};$('callDialog').addEventListener('close',()=>{currentCall=null;const next=pilot.pendingLogs.shift();if(next)setTimeout(()=>openCallLog(next.id,next.details),0);});
  guardClick($('acceptMigration')).onclick=async()=>{try{const data=migrateBackup(legacyImport.data);if(await mergeBackup(data)){localStorage.setItem(legacyImport.marker,'imported');$('migrationDialog').close();}}catch(e){alert(e.message);}};guardClick($('declineMigration')).onclick=()=>{localStorage.setItem(legacyImport.marker,'declined');$('migrationDialog').close();};
  $('leadCaptureForm').onsubmit=captureLeadFromDesk;$('campaignForm').onsubmit=saveCampaign;$('referralForm').onsubmit=saveReferral;
  $('leadGoal').onchange=async()=>{pilot.workspaceData.dailyGoal=Math.max(0,Number.parseInt($('leadGoal').value,10)||0);await persistWorkspace();renderLeadDesk();};
  guardClick($('leadDeskDialog')).onclick=async e=>{const tab=e.target.closest('[data-lead-tab]');if(tab){showLeadTab(tab.dataset.leadTab);return;}const action=e.target.closest('[data-lead-action]');if(action){const p=state.prospects.find(x=>x.id===action.dataset.id);if(!p)return;if(action.dataset.leadAction==='open'){$('leadDeskDialog').close();openModal('edit',p.id);}else if(action.dataset.leadAction==='qualified'){if(moveToNewLeadPool(p.id)!==false)renderLeadDesk();}else if(action.dataset.leadAction==='nurture'){if(String(p.leadPool??'')==='Needs Nurture')return;Object.assign(p,{leadPool:'Needs Nurture',qualificationStatus:'Potential Prospect',marketingEligibility:'Review Needed'});await persistWorkspace();redraw();}else if(action.dataset.leadAction==='dnc'){if(String(p.leadPool??'')==='Do Not Contact')return;if(confirm(`Mark ${fullName(p)} Do Not Contact?`)){markDoNotMarket(p.id);renderLeadDesk();}}return;}const campaignEdit=e.target.closest('[data-campaign-edit]');if(campaignEdit){const c=pilot.workspaceData.campaigns.find(x=>x.id===campaignEdit.dataset.campaignEdit);if(c){$('campaignName').value=c.name;$('campaignChannel').value=c.channel;$('campaignForm').dataset.editingId=c.id;$('campaignName').focus();}return;}const campaignDelete=e.target.closest('[data-campaign-delete]');if(campaignDelete&&confirm('Delete this campaign reference?')){pilot.workspaceData.campaigns=pilot.workspaceData.campaigns.filter(c=>c.id!==campaignDelete.dataset.campaignDelete);await persistWorkspace();renderLeadDesk();return;}const referralDelete=e.target.closest('[data-referral-delete]');if(referralDelete&&confirm('Delete this referral tracker entry?')){pilot.workspaceData.referrals=pilot.workspaceData.referrals.filter(r=>r.id!==referralDelete.dataset.referralDelete);await persistWorkspace();renderLeadDesk();}};
  guardClick($('saveFreshPourNote')).onclick=saveFreshPourNote;guardClick($('downloadFreshPourNote')).onclick=()=>{const id=freshPourTableId();download(`agent-rise-${id}-notes.txt`,$('freshPourNote').value,'text/plain;charset=utf-8');};
  const openDiscipline=async(context,mode='jazz')=>{const dialog=$('agentNotesDialog');dialog.dataset.noteContext=context;dialog.showModal();showAgentNotesMode(mode);await renderDailyDiscipline();renderDash();if(mode==='jazz')$('agentNotesAskGptQuery')?.focus();};
  const openAskGptInAgentNotes=async()=>openDiscipline('GPT','gpt');
  const dashboardGptButton=document.querySelector('[data-coming-soon="Agent Rise GPT"]');
  if(dashboardGptButton)dashboardGptButton.onclick=()=>{$('comingSoonText').textContent='GPT is a Premium feature and is coming soon.';$('comingSoonDialog').showModal();};
  guardClick($('freshGptButton')).onclick=openAskGptInAgentNotes;
  guardClick($('openCalendarSetup')).onclick=event=>{event.preventDefault();event.stopPropagation();openCalendarSetup();};
  guardClick($('calendarHelpToggle')).onclick=()=>{const panel=$('calendarHelpPanel'),button=$('calendarHelpToggle'),open=panel.hidden;panel.hidden=!open;button.setAttribute('aria-expanded',String(open));};
  $('calendarSetupForm').onsubmit=saveCalendarUrls;
  guardClick($('calendarUrlFields')).onclick=event=>{const button=event.target.closest('[data-calendar-test]');if(button)testCalendarUrl(Number(button.dataset.calendarTest));};
  guardClick($('dismissCalendarReminder')).onclick=dismissCalendarReminder;
  guardClick($('disciplineCalendar')).onchange=async event=>{const visible=event.target.closest('[data-calendar-visible]'),category=event.target.closest('[data-calendar-category]');if(visible){pilot.workspaceData.hiddenCalendarEvents=[...new Set([...(pilot.workspaceData.hiddenCalendarEvents||[]),visible.dataset.calendarVisible])];await persistWorkspace();renderDisciplineCalendar();return;}if(category){const item=(pilot.workspaceData.calendarEvents||[]).find(entry=>entry.id===category.dataset.calendarCategory);if(!item)return;item.category=category.value;item.categoryManual=true;await persistWorkspace();renderDisciplineCalendar();}};
  guardClick($('disciplineCalendar')).onclick=async event=>{if(!event.target.closest('[data-calendar-restore]'))return;pilot.workspaceData.hiddenCalendarEvents=[];await persistWorkspace();renderDisciplineCalendar();};
  $('agentNotesForm').onsubmit=event=>saveAgentNote(event,'Fresh Pour');$('dashboardAgentNotesForm').onsubmit=event=>saveAgentNote(event,$('agentNotesDialog').dataset.noteContext||'Dashboard');$('agentNotesSearch').oninput=renderAgentNotes;$('dashboardAgentNotesSearch').oninput=renderAgentNotes;guardClick($('agentNoteSpeech')).onclick=()=>startAgentNoteSpeech('Fresh Pour');guardClick($('dashboardAgentNoteSpeech')).onclick=()=>startAgentNoteSpeech($('agentNotesDialog').dataset.noteContext||'Dashboard');guardClick($('agentNoteStop')).onclick=stopVoiceInput;guardClick($('dashboardAgentNoteStop')).onclick=stopVoiceInput;guardClick($('freshAgentNotesQuickButton')).onclick=()=>setAgentNotesTabOpen(!pilot.workspaceData.agentNotesOpen);guardClick($('freshAgentNotesButton')).onclick=()=>openDiscipline('Fresh Pour','jazz');['agentNotesList','dashboardAgentNotesList'].forEach(id=>guardClick($(id)).onclick=event=>{const button=event.target.closest('[data-agent-note-delete]');if(button)deleteAgentNote(button.dataset.agentNoteDelete);});guardClick($('dashboardAgentNotesButton')).onclick=()=>openDiscipline('Dashboard','jazz');guardClick($('agentNotesModeTabs')).onclick=event=>{const button=event.target.closest('[data-agent-notes-tab]');if(button)showAgentNotesMode(button.dataset.agentNotesTab);};const agentNotesAskGptForm=$('agentNotesAskGptForm');if(agentNotesAskGptForm)agentNotesAskGptForm.onsubmit=submitAskGPT;document.querySelectorAll('[data-ask-gpt-mic]').forEach(button=>guardClick(button).onclick=()=>captureAskGptQuestion(button));document.querySelectorAll('[data-ask-gpt-pause]').forEach(select=>select.onchange=saveAskGptPause);document.querySelectorAll('[data-ask-gpt-style],[data-ask-gpt-style-toggle]').forEach(control=>control.onchange=saveAskGptResponseStyle);document.querySelectorAll('[data-ask-gpt-stop]').forEach(button=>guardClick(button).onclick=event=>{event.preventDefault();event.stopPropagation();stopAskGptInteraction({triggerButton:button});});guardClick(document.querySelector('[data-ask-gpt-today]')).onclick=event=>{const keep=event.target.closest('[data-ask-gpt-keep]'),remove=event.target.closest('[data-ask-gpt-delete]');if(keep)keepTodayAskGptQuestion(keep.dataset.askGptKeep,keep);if(remove)deleteTodayAskGptQuestion(remove.dataset.askGptDelete);};guardClick($('addRssFeed')).onclick=openRssFeedDialog;$('rssFeedForm').onsubmit=saveRssFeed;guardClick($('rssFeedManager')).onclick=event=>{const button=event.target.closest('[data-remove-rss]');if(button)removeRssFeed(button.dataset.removeRss);};renderAgentNotesOpen();
  document.querySelectorAll('[data-ask-gpt-query]').forEach(input=>input.onkeydown=event=>{if(event.key==='Enter'&&!event.isComposing){event.preventDefault();input.form?.requestSubmit();}});
  document.querySelectorAll('[data-ask-gpt-settings]').forEach(button=>guardClick(button).onclick=()=>{const panel=button.parentElement?.querySelector('[data-ask-gpt-settings-panel]'),open=panel?.hidden===true;if(!panel)return;panel.hidden=!open;button.setAttribute('aria-expanded',String(open));});
  document.querySelectorAll('[data-ask-gpt-close]').forEach(button=>guardClick(button).onclick=()=>{const panel=button.closest('.ask-ai-surface');if(panel)panel.open=false;});
  document.querySelectorAll('[data-ask-gpt-save]').forEach(button=>guardClick(button).onclick=()=>saveAskGptToNotes(button));
  guardClick($('freshIndustryNewsButton')).onclick=openIndustryNews;guardClick($('closeFreshIndustryNewsButton')).onclick=closeIndustryNews;
  guardClick($('freshStripNotes')).onclick=()=>openDiscipline('Fresh Pour');guardClick($('freshStripMusic')).onclick=async()=>{await setFreshMusicPanelOpen(true);$('freshMusicPanel').scrollIntoView({behavior:'smooth',block:'center'});};guardClick($('freshStripDailyPour')).onclick=()=>{const panel=$('dailyPourPanel');if(!panel)return;panel.hidden=false;panel.scrollIntoView({behavior:'smooth',block:'start'});};guardClick($('closeDailyPour')).onclick=()=>{const panel=$('dailyPourPanel');if(panel)panel.hidden=true;};
  $('dailyTaskForm').onsubmit=async event=>{event.preventDefault();const text=$('dailyTaskText').value.trim();if(!text)return $('dailyTaskText').focus();pilot.workspaceData.dailyTasks.push({id:uid(),text,date:todayIsoDate(),completed:false,createdAt:iso()});$('dailyTaskText').value='';await persistWorkspace();renderDailyTasks();};guardClick($('dailyTaskRows')).onclick=async event=>{const toggle=event.target.closest('[data-task-toggle]'),del=event.target.closest('[data-task-delete]');if(!toggle&&!del)return;const id=(toggle||del).dataset[toggle?'taskToggle':'taskDelete'];if(del)pilot.workspaceData.dailyTasks=pilot.workspaceData.dailyTasks.filter(item=>item.id!==id);else{const item=pilot.workspaceData.dailyTasks.find(entry=>entry.id===id);if(item)item.completed=toggle.checked;}await persistWorkspace();renderDailyTasks();};
  $('tomorrowPlanForm').onsubmit=async event=>{event.preventDefault();const text=$('tomorrowPlanText').value.trim(),date=tomorrowIsoDate();pilot.workspaceData.tomorrowPlans=(pilot.workspaceData.tomorrowPlans||[]).filter(item=>item.date!==date);if(text)pilot.workspaceData.tomorrowPlans.push({id:uid(),date,text,createdAt:iso()});await persistWorkspace();renderTomorrowPlan();notify('Tomorrow’s plan saved.');};
  $('fmoImoForm').onsubmit=saveFmoImo;$('fmoImoSearch').oninput=renderFmoImo;guardClick($('showFmoImoForm')).onclick=()=>{$('fmoImoForm').hidden=false;renderFmoCarrierOptions();$('fmoImoName').focus();};guardClick($('cancelFmoImo')).onclick=resetFmoForm;guardClick($('fmoImoRows')).onclick=async event=>{const edit=event.target.closest('[data-fmo-edit]'),del=event.target.closest('[data-fmo-delete]');if(edit)return editFmo(edit.dataset.fmoEdit);if(del&&confirm('Delete this FMO / IMO entry?')){pilot.workspaceData.fmoImoEntries=pilot.workspaceData.fmoImoEntries.filter(item=>item.id!==del.dataset.fmoDelete);await persistWorkspace();renderFmoImo();}};
  guardClick($('openJitFromNotes')).onclick=()=>{$('agentNotesDialog').close();openJitCarriers();};$('offTimeForm').onsubmit=saveOffTime;guardClick($('cancelOffTime')).onclick=resetOffTime;guardClick($('offTimeRows')).onclick=async event=>{const edit=event.target.closest('[data-offtime-edit]'),del=event.target.closest('[data-offtime-delete]');if(edit)return editOffTime(edit.dataset.offtimeEdit);if(del&&confirm('Delete this entry?')){pilot.workspaceData.offTimeEntries=pilot.workspaceData.offTimeEntries.filter(item=>item.id!==del.dataset.offtimeDelete);await persistWorkspace();renderOffTime();renderDisciplineCalendar();}};guardClick($('disciplineLeads')).onclick=event=>{if(!event.target.closest('[data-open-lead-desk]'))return;$('agentNotesDialog').close();renderLeadDesk();$('leadDeskDialog').showModal();};
  const setFreshGoalOpen=open=>{const panel=document.querySelector('.fresh-goal-tracker'),button=$('freshGoalTrackerButton');panel.hidden=!open;button.setAttribute('aria-expanded',String(open));button.classList.toggle('is-active',open);if(open)setTimeout(()=>panel.scrollIntoView({behavior:'smooth',block:'start'}),0);};
  guardClick($('freshGoalTrackerButton')).onclick=()=>setFreshGoalOpen(document.querySelector('.fresh-goal-tracker').hidden);
  ['closeFreshGoalTracker','closeFreshGoalTrackerBottom'].forEach(id=>guardClick($(id)).onclick=closeGoalTracker);
  guardClick($('freshTurning65Button')).onclick=()=>openLearningLibrary('Turning 65');guardClick($('freshPdpButton')).onclick=()=>openLearningLibrary('PDP');guardClick($('freshIncentivesButton')).onclick=()=>openDiscipline('Fresh Pour','incentives');
  renderLaunchKitVoices();renderLibraryVoices();if(window.speechSynthesis)window.speechSynthesis.onvoiceschanged=()=>{renderLaunchKitVoices();renderLibraryVoices();};
  guardClick($('freshLaunchKitButton')).onclick=()=>{if(premiumGate())return;renderLaunchKitVoices();$('launchKitDialog').showModal();renderLaunchKitPages();};
  guardClick($('freshMedicareLaunchKitButton')).onclick=()=>{renderMedicareLaunchKit();$('medicareLaunchKitDialog').showModal();};
  ['freshInfographicsButton','freshTurning65Button','freshPdpButton','freshIncentivesButton','freshResourcesButton','freshFeedbackButton','freshGoalTrackerButton','freshLaunchKitButton','freshMedicareLaunchKitButton'].forEach(id=>$(id)?.addEventListener('click',event=>{if(!pilot.demo)return;event.preventDefault();event.stopImmediatePropagation();premiumGate();},{capture:true}));
  guardClick($('medicareLaunchKitMount')).onclick=e=>{if(e.target.closest('#startLaunchKitTrial')){$('comingSoonText').textContent='This is included with your free trial. Start the trial to unlock the full Launch Kit.';$('comingSoonDialog').showModal();return;}if(e.target.closest('#readMedicareLaunchKit')&&hasLaunchKitTrialAccess()){const frame=$('medicareLaunchPreview');frame.hidden=!frame.hidden;if(!frame.hidden&&!frame.src)frame.src=MEDICARE_LAUNCH_KIT_PDF;}if(e.target.closest('#listenMedicareLaunchKit'))listenMedicareLaunchKit();};
  $('medicareLaunchKitDialog').addEventListener('close',()=>stopReadAloud('Listening stopped.'));
  guardClick($('readLaunchKit')).onclick=readLaunchKit;
  guardClick($('stopLaunchKit')).onclick=()=>stopLaunchKitSpeech();
  $('launchKitDialog').addEventListener('close',()=>stopLaunchKitSpeech('Choose a voice and speed, then select Read aloud.'));
  document.querySelectorAll('dialog:not(#accountDialog):not(#launchKitDialog)').forEach(dialog=>dialog.addEventListener('close',returnToMainDashboard));
  $('resourcesDialog').addEventListener('close',()=>stopLibrarySpeech('Choose a document when you are ready.'));
  window.addEventListener('beforeunload',e=>{if(pilot.dirty){e.preventDefault();e.returnValue='';}});
  window.addEventListener('message',e=>{if(e.origin!=='https://apps.ringcentral.com'||e.source!==$('rcFrame')?.contentWindow)return;const d=e.data||{};if(d.type==='rc-login-status-notify'){pilot.rcAuthorized=!!d.loggedIn;renderList();}if(d.type==='rc-dialer-status-notify'){pilot.rcReady=!!d.ready;$('rcStatus').textContent=d.ready?'RingCentral ready':'RingCentral not ready — built-in phone available';renderList();}if(['rc-call-init-notify','rc-call-start-notify','rc-call-ring-notify'].includes(d.type)&&d.call){const call=d.call;const number=call.direction==='Inbound'?call.from:call.to;const phone=typeof number==='string'?number:number?.phoneNumber;const p=phone?state.prospects.find(p=>normalizePhoneForMatch(p.phone)===normalizePhoneForMatch(phone)):null;if(call.id&&p&&!pilot.rcCalls.has(call.id))pilot.rcCalls.set(call.id,{prospectId:p.id,phoneNumber:phone,calledAt:iso()});}if(d.type==='rc-call-end-notify'&&d.call){const call=d.call,key=call.id;if(!key||pilot.seenCalls.has(key))return;pilot.seenCalls.add(key);const number=call.direction==='Inbound'?call.from:call.to;const phone=typeof number==='string'?number:number?.phoneNumber;let bound=pilot.rcCalls.get(key);if(!bound&&phone){const matches=state.prospects.filter(p=>normalizePhoneForMatch(p.phone)===normalizePhoneForMatch(phone));if(matches.length===1)bound={prospectId:matches[0].id,phoneNumber:phone};}if(bound)openCallLog(bound.prospectId,{...bound,providerCallId:key,direction:call.direction==='Inbound'?'inbound':'outbound',duration:Number(call.duration)||Math.max(0,Math.round((Date.now()-Date.parse(bound.calledAt||iso()))/1000)),calledAt:bound.calledAt||iso()});else alert('RingCentral call ended. Open the correct prospect and choose Log Call.');pilot.rcCalls.delete(key);}});
  document.querySelectorAll('audio,video').forEach(media=>media.addEventListener('error',()=>{let note=$('mediaFailure');if(!note){note=document.createElement('p');note.id='mediaFailure';note.className='pilot-notice';breakroomElements.panel.prepend(note);}note.textContent='A media file could not load. You can select another seminar or return to the desk.';if(media===breakroomElements.seatAudio){breakroomElements.playToggle.disabled=true;breakroomElements.seatNote.hidden=false;breakroomElements.seatNote.textContent='Audio unavailable. Check that the assets folder is included with this build.';}}));
}
const originalMoveToNew=moveToNewLeadPool;
moveToNewLeadPool=function(id){const p=state.prospects.find(p=>p.id===id);if(!p||String(p.leadPool??'')==='New Lead Pool')return false;if(allowContact(p))return originalMoveToNew(id);return false;};
const originalOpenModal=openModal;
openModal=function(mode,id=null){if(!pilot.loaded){$('accountDialog').showModal();return;}originalOpenModal(mode,id);const p=state.prospects.find(p=>p.id===id);$('modalCallActions').innerHTML=p?prospectActions(p)+`<span>Built-in phone: ${phoneLink(p.phone)}</span>`:'Save the prospect to enable call actions.';if(p&&pilot.rcAuthorized)$('rcPanel').hidden=false;};
const originalSitAtTable=sitAtTable;
sitAtTable=function(tableId){originalSitAtTable(tableId);loadFreshPourNote(true);};
// Intake may add information, but must never overwrite consent, client status,
// or Do Not Contact protections on an existing contact.
window.AgentRise.captureLead=async function(lead={}){
 if(!pilot.loaded)return {saved:false,reason:'Sign in before importing a lead.'};
 const clean=k=>String(lead[k]??'').trim();const email=clean('email').toLowerCase(),phone=clean('phone');
 if(!email&&!phone)return {saved:false,reason:'An email address or phone number is required.'};
 const existing=findDuplicateContact(phone,email),name=leadNameParts(clean('name'));
 if(existing){existing.notes=[existing.notes,clean('notes')].filter(Boolean).join('\n');existing.source=mergeSources(existing.source,clean('source'));}
 else state.prospects.unshift(normalizeProspect({id:uid(),firstName:clean('firstName')||name.firstName,lastName:clean('lastName')||name.lastName,phone,email,product:clean('product'),source:clean('source'),notes:clean('notes'),leadPool:'Contact Review Pool',qualificationStatus:'Review Needed',marketingEligibility:'Review Needed',status:'New Lead',createdAt:iso()}));
 const saved=await persistWorkspace();redraw();return {saved,updated:!!existing,preview:pilot.demo};
};
try{injectUI();injectSoaUI();document.body.dataset.pilotStep='injected';$('modalCallActions').addEventListener('click',handleListClick);init();document.body.dataset.pilotStep='initialized';bindPilot();installEditActions();installSoaHandlers();document.body.dataset.pilotStep='ready';}catch(e){document.body.dataset.pilotStep='failed: '+e.message;setTimeout(()=>reportError('Agent Rise startup failed',e),0);}
try{Object.assign(config,JSON.parse(localStorage.getItem('agentRisePublicConfig')||'{}'));}catch{}
if($('adminSupabaseUrl')){$('adminSupabaseUrl').value=config.supabaseUrl||'';$('adminSupabaseAnonKey').value=config.supabaseAnonKey||'';$('adminRcClientId').value=config.ringCentralClientId||'';$('adminRcRedirect').value=config.ringCentralRedirectUri||'';$('adminCallEUrl').value=config.callEEndpoint||'';}
renderActivityStrip();
renderContactRibbon();renderDash();renderTripIncentives();
$('accountState').textContent='Sign in to save your Agent Rise workspace.';
showMarketingLanding();
if(config.supabaseUrl&&config.supabaseAnonKey){
  ensureClient().then(async db=>{
    const {data,error}=await db.auth.getSession();
    if(error)throw error;
    if(data.session&&!pilot.demo)await loadAccount(data.session.user);
  }).catch(error=>console.warn('Account session could not be restored.',error));
}

// TODO: Exit Bonus Popup — see /docs/exit-popup-spec.md
// When user attempts to leave the app, show a modal offering the Medicare Launch Kit bundle
// with a $19.99 first-month trial CTA. Copy: "Time is running out. AEP is almost here.
// Create your account now and be ready with Agent Rise Pro. First month $19.99."
// Popup fires once per session. Dismissible. Links to the signup flow.

if(document.readyState==='loading'){
  document.addEventListener('DOMContentLoaded',bindJazzControlsWhenReady,{once:true});
}else{
  bindJazzControlsWhenReady();
}












