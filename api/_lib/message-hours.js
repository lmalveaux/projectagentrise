export const MESSAGE_SETTING = 'MESSAGE_ME';
export const FACEBOOK_SETTING = 'FACEBOOK_URL';
export const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const DEFAULT_WINDOWS = ['08:00-12:00', '14:00-18:00', '20:00-24:00'];
export const DEFAULT_MESSAGE_SETTINGS = {
  hours: Object.fromEntries(DAYS.map(day => [day, DEFAULT_WINDOWS])),
  overrides: {},
  away: false,
  whatsapp: '',
  messenger: '',
  call_number: ''
};

const chicago = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'America/Chicago', year: 'numeric', month: '2-digit', day: '2-digit',
  hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
});
const dayMs = 86400000;
const minuteMs = 60000;

function localTime(instant) {
  const { year, month, day, hour, minute } = Object.fromEntries(
    chicago.formatToParts(instant).map(part => [part.type, part.value])
  );
  return { date: `${year}-${month}-${day}`, minutes: Number(hour) * 60 + Number(minute) };
}

const midnight = date => Date.parse(`${date}T00:00:00Z`);
const dateAt = ms => new Date(ms).toISOString().slice(0, 10);
const weekday = date => DAYS[new Date(midnight(date)).getUTCDay()];
const minutes = time => Number(time.slice(0, 2)) * 60 + Number(time.slice(3, 5));
const asRange = window => window.split('-').map(minutes);

function validateWindows(windows, label) {
  if (!Array.isArray(windows) || windows.length > 24) throw new Error(`Invalid hours for ${label}.`);
  const ordered = windows.map(window => {
    if (typeof window !== 'string' || !/^(?:[01]\d|2[0-3]):[0-5]\d-(?:(?:[01]\d|2[0-3]):[0-5]\d|24:00)$/.test(window)) {
      throw new Error(`Use HH:MM-HH:MM for ${label}, with 24:00 allowed as an end time.`);
    }
    const [start, end] = asRange(window);
    if (start >= end) throw new Error(`The end time must be after the start time for ${label}.`);
    return window;
  }).sort();
  for (let i = 1; i < ordered.length; i++) {
    if (asRange(ordered[i])[0] < asRange(ordered[i - 1])[1]) throw new Error(`Hours overlap for ${label}.`);
  }
  return ordered;
}

function optionalLink(value, domains, label) {
  if (value === '') return '';
  if (typeof value !== 'string' || value.length > 500) throw new Error(`Enter a valid ${label} link.`);
  const url = URL.canParse(value) ? new URL(value) : null;
  if (!url || url.protocol !== 'https:' || url.username || url.password || url.port
    || !domains.some(domain => url.hostname === domain || url.hostname.endsWith(`.${domain}`))) {
    throw new Error(`Enter an HTTPS ${label} link.`);
  }
  return url.href;
}

export function validateFacebookUrl(value) {
  return optionalLink(value, ['facebook.com', 'fb.me', 'm.me', 'messenger.com'], 'Facebook');
}

export function normalizePhone(value) {
  if (typeof value !== 'string' || !/^\+?[\d\s().-]+$/.test(value)) return '';
  const digits = value.replace(/\D/g, '');
  if (digits.length < 7 || digits.length > 15) return '';
  return value.startsWith('+') ? `+${digits}` : digits;
}

export function validateMessageSettings(input) {
  if (!input || typeof input.away !== 'boolean' || !input.hours || !input.overrides
    || typeof input.overrides !== 'object' || Array.isArray(input.overrides)) {
    throw new Error('Invalid message settings.');
  }
  const hours = Object.fromEntries(DAYS.map(day => [day, validateWindows(input.hours[day], day)]));
  const dates = Object.keys(input.overrides);
  if (dates.length > 366) throw new Error('Keep at most 366 date overrides.');
  const overrides = Object.fromEntries(dates.map(date => {
    if (!/^\d{4}-\d\d-\d\d$/.test(date) || !Number.isFinite(midnight(date)) || dateAt(midnight(date)) !== date) {
      throw new Error('Use a valid date for each override.');
    }
    return [date, validateWindows(input.overrides[date], date)];
  }));
  const callNumber = typeof input.call_number === 'string' ? input.call_number.trim() : '';
  const phone = normalizePhone(callNumber);
  if (callNumber && !phone) throw new Error('Enter a valid number for Call the show.');
  return {
    hours, overrides, away: input.away,
    whatsapp: optionalLink(input.whatsapp, ['wa.me', 'whatsapp.com'], 'WhatsApp Business'),
    messenger: optionalLink(input.messenger, ['m.me', 'messenger.com', 'facebook.com'], 'Facebook Messenger'),
    call_number: phone
  };
}

export function decodeMessageSettings(value) {
  return value ? validateMessageSettings(JSON.parse(value)) : DEFAULT_MESSAGE_SETTINGS;
}

export async function loadMessageSettings(client) {
  const { data, error } = await client.from('app_settings').select('key,value')
    .in('key', [MESSAGE_SETTING, FACEBOOK_SETTING]);
  if (error) throw error;
  const values = Object.fromEntries(data.map(({ key, value }) => [key, value]));
  return {
    settings: decodeMessageSettings(values[MESSAGE_SETTING]),
    facebook_url: validateFacebookUrl(values[FACEBOOK_SETTING] || '')
  };
}

function windowsFor(settings, date) {
  return settings.overrides[date] ?? settings.hours[weekday(date)];
}

function openingInstants(date, start, end) {
  const utc = midnight(date);
  // Sample both sides of a potential clock change, then match the local wall time.
  const offsets = new Set([-1, 1].map(delta => {
    const probe = utc + delta * dayMs;
    const local = localTime(probe);
    return midnight(local.date) + local.minutes * minuteMs - probe;
  }));
  for (let minute = start; minute < end; minute++) {
    const candidates = [...offsets].map(offset => utc + minute * minuteMs - offset).filter(instant => {
      const local = localTime(instant);
      return local.date === date && local.minutes === minute;
    });
    if (candidates.length) return candidates;
  }
  return [];
}

export function messageAvailability(settings, now = new Date()) {
  const { date, minutes: clock } = localTime(now);
  const online = !settings.away && windowsFor(settings, date).some(window => {
    const [start, end] = asRange(window);
    return start <= clock && clock < end;
  });
  let nextOpen = null;
  if (!online) {
    const days = new Set();
    const includeWeek = start => {
      for (let i = 0; i <= 7; i++) days.add(dateAt(midnight(start) + i * dayMs));
    };
    includeWeek(date);
    Object.keys(settings.overrides).filter(day => day >= date).forEach(includeWeek);
    for (const day of [...days].sort()) {
      const future = windowsFor(settings, day).flatMap(window => openingInstants(day, ...asRange(window)))
        .filter(instant => instant > now.getTime());
      if (future.length) {
        nextOpen = new Date(Math.min(...future)).toISOString();
        break;
      }
    }
  }
  const live = weekday(date) === 'Sunday' && clock >= 1200 && clock < 1320;
  const callHref = live && settings.call_number ? `tel:${settings.call_number}` : null;
  return {
    online, away: settings.away, next_open_at: nextOpen,
    whatsapp: settings.whatsapp || null, messenger: settings.messenger || null,
    call_href: callHref,
    call_ends_at: callHref ? new Date(openingInstants(date, 1320, 1321)[0]).toISOString() : null,
    server_time: now.toISOString()
  };
}
