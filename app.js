/* =========================================================
   CONFIG
   ========================================================= */
const TRAINEES = [
  "1. Aaron Mendez Suarez", "2. Antonio Flores Gonzalez", "3. David Abraham Callejas Martinez",
  "4. Edgar Ivan Montoya Evaristo", "5. Edgar Yamil Alcala Luna", "6. Eduardo Garcia Pavon",
  "7. Jarber Paoli de Jesus Castillo Acosta", "8. Jessica Rojas Salinas", "9. Karen Chaparro Mondragon",
  "10. Leonardo Daniel Perez Morales", "11. Luis Santiago Turribiates Gonzalez", "12. Nils Rodrigo Aguilar Rosas",
  "13. Octavio Hernandez Rios", "14. Oskar Dimas Carbajal", "15. Said Flores Fernandez",
  "16. Sebastian Antonio Rocha Vera", "17. Diego Antonio Leon Avila", "18. Jose Yael Jaimes Rodriguez",
  "19. America Castro Solares", "20. Yamil Islas Canales"
];

const SUPABASE_URL = "https://drrlvoitobzhxkfgfpvl.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_Uamzjw-B4rqj_nJbTjGLHA_tSoO8ma-";
const SHEET_ID = "1J3nTbYewUffMjQ5OHSFtZtMwU5IMCIv2yTqCEFwNDGc";
const METRICS_SHEET_ID = "1icays0K-OsxlRhEKK08hv3MXymE6Z84VTmhdnSCJcgE";
const INCIDENTS_SHEET_GID = "1874495746";
const AUDITS_SHEET_GID = "506546012";
const JIRA_BROWSE_URL = "https://serverobotics.atlassian.net/jira/browse/";
const YEAR = new Date().getFullYear();
const FESTIVOS_DIC = [24, 25];
const EXCLUDE_WEEKENDS = false;
const SHEET_DATE_DMY = false;
const PASS_AUDIT = 85;
const PASS_QUIZ = 90;
const METRIC_GOAL_LINE = 65;

const ATT_KEY = "new_hire_attendance_dec_v1";
const SUITE_KEY = "new_hire_serve_suite_v1";
const DIRTY_KEY = "new_hire_dirty_v1";

const CLOUD = true;
const POLL_INTERVAL_MS = 3000;

const SHEET_DAILY_METRICS = [
  { day: 11, gid: "0", sheetId: METRICS_SHEET_ID, filterByAllowedEmails: true },
  { day: 14, gid: "569010896", sheetId: METRICS_SHEET_ID, filterByAllowedEmails: true },
  { day: 15, gid: "1001215983", sheetId: METRICS_SHEET_ID, filterByAllowedEmails: true },
  { day: 16, gid: "2043429112", sheetId: METRICS_SHEET_ID, filterByAllowedEmails: true },
  { day: 17, gid: "1667966145", sheetId: METRICS_SHEET_ID, filterByAllowedEmails: true }
];

const SHEET_QUIZ_TABS = [
  { key: "quiz_1", topic: "Quiz 1", gid: "1256297907", sheetId: SHEET_ID },
  { key: "retake_quiz_1", topic: "RETAKE Quiz 1", gid: "1195573859", sheetId: SHEET_ID },
  { key: "quiz_2", topic: "Quiz 2", gid: "1518555576", sheetId: SHEET_ID },
  { key: "retake_quiz_2", topic: "RETAKE Quiz 2", gid: "1925297098", sheetId: SHEET_ID }
];

// Alias de correos no @remotics.io -> correo @remotics.io del trainee
const QUIZ_EMAIL_ALIASES = {
  "lucario142857@gmail.com": "diego.leon@remotics.io",
  "karenchapar01@gmail.com": "karen.chaparro@remotics.io",
  "jyjaimes1@gmail.com": "jose.jaimes@remotics.io",
  "rojasjess01@gmail.com": "jessica.rojas@remotics.io"
};

const EMAIL_TO_TRAINEE_IDX = {
  "aaron.mendez@remotics.io": 0,
  "antonio.flores@remotics.io": 1,
  "david.callejas@remotics.io": 2,
  "edgar.montoya@remotics.io": 3,
  "edgar.alcala@remotics.io": 4,
  "eduardo.garcia@remotics.io": 5,
  "jarber.castillo@remotics.io": 6,
  "jessica.rojas@remotics.io": 7,
  "karen.chaparro@remotics.io": 8,
  "leonardo.perez@remotics.io": 9,
  "luis.turribiates@remotics.io": 10,
  "nils.aguilar@remotics.io": 11,
  "octavio.hernandez@remotics.io": 12,
  "oskar.dimas@remotics.io": 13,
  "said.flores@remotics.io": 14,
  "sebastian.rocha@remotics.io": 15,
  "diego.leon@remotics.io": 16,
  "jose.jaimes@remotics.io": 17,
  "america.castro@remotics.io": 18,
  "yamil.islas@remotics.io": 19
};

const METRIC_MATRIX_COLUMNS = [
  {
    key: "reposition_ap",
    header: "Reposition AP %",
    sheetCol: "reposition ap %",
    isPercent: true,
    isScoreMetric: true,
    goalRule: { type: "ap", goal: 65, nearMin: 60 }
  },
  {
    key: "route_adherence",
    header: "Route Adherence",
    sheetCol: "route adherence",
    isPercent: true,
    isScoreMetric: false
  },
  {
    key: "reposition_timeliness",
    header: "Reposition Timeliness",
    sheetCol: "reposition timeliness",
    isPercent: false,
    isScoreMetric: false
  },
  {
    key: "reposition_dts",
    header: "Reposition DTS",
    sheetCol: "reposition dts",
    isPercent: false,
    isScoreMetric: true,
    goalRule: { type: "dts", goal: 1.4, nearMin: 1.2 }
  },
  {
    key: "first_movement",
    header: "Repo. Time to 1st Movement",
    sheetCol: "repo. time to 1st movement",
    fallbackCols: ["time to 1st movement"],
    isPercent: false,
    isScoreMetric: true,
    goalRule: { type: "first_movement_lt", goal: 30, nearMax: 40 }
  },
  {
    key: "deliveries",
    header: "# Deliveries",
    sheetCol: "# deliveries",
    isPercent: false,
    isScoreMetric: false
  },
  {
    key: "relocations",
    header: "# Relocations",
    sheetCol: "# relocations",
    isPercent: false,
    isScoreMetric: false
  }
];

const ACTIVE_DAYS = [];
for (let d = 7; d <= 29; d++) {
  if (FESTIVOS_DIC.includes(d)) continue;
  if (EXCLUDE_WEEKENDS && [0, 6].includes(new Date(YEAR, 11, d).getDay())) continue;
  ACTIVE_DAYS.push(d);
}

const METRICS_14_EMAILS = new Set([
  "aaron.mendez@remotics.io",
  "america.castro@remotics.io",
  "antonio.flores@remotics.io",
  "david.callejas@remotics.io",
  "diego.leon@remotics.io",
  "edgar.alcala@remotics.io",
  "eduardo.garcia@remotics.io",
  "jarber.castillo@remotics.io",
  "jessica.rojas@remotics.io",
  "jose.jaimes@remotics.io",
  "karen.chaparro@remotics.io",
  "leonardo.perez@remotics.io",
  "luis.turribiates@remotics.io",
  "nils.aguilar@remotics.io",
  "octavio.hernandez@remotics.io",
  "oskar.dimas@remotics.io",
  "said.flores@remotics.io",
  "sebastian.rocha@remotics.io"
]);

const isAllowedMetrics14Email = raw =>
  METRICS_14_EMAILS.has(String(raw || "").trim().toLowerCase());

// Horario oficial de trainees: 14:00 (2:00 PM) a 22:30 (10:30 PM) = 8.5h
const SHIFT_START = 14 * 3600;
const SHIFT_END = 22 * 3600 + 30 * 60;
const MAX_HOURS = (SHIFT_END - SHIFT_START) / 3600;

/* =========================================================
   UTILIDADES Y ESTADO
   ========================================================= */
const $ = id => document.getElementById(id);
const pad = n => String(n).padStart(2, "0");
const todayDecDay = () => {
  const n = new Date();
  return n.getFullYear() === YEAR && n.getMonth() === 11 ? n.getDate() : null;
};
const defaultDay = () => ACTIVE_DAYS.includes(todayDecDay()) ? todayDecDay() : (ACTIVE_DAYS[0] ?? 7);
const dayLabel = d => `dic ${d}`;
const normText = s => String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, " ").trim();
const esc = s => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const parseSopViolation = raw => {
  const s = normText(raw);
  if (!s) return "No";
  if (["yes", "si", "true", "1", "sop", "sop violation", "violation", "yes sop violation"].includes(s)) return "Yes";
  if (s.includes("sop violation") || s.includes("violation") || s.startsWith("yes") || s.startsWith("si ")) return "Yes";
  return "No";
};

const extractIssueKey = (...texts) => {
  for (const txt of texts) {
    const m = String(txt || "").match(/\b[A-Z][A-Z0-9]+-\d+\b/);
    if (m) return m[0];
  }
  return "";
};

const ticketLinkHtml = (key, fallbackText) => {
  const base = String(JIRA_BROWSE_URL || "").trim();
  if (key && base.startsWith("https://")) {
    const cleanBase = base.endsWith("/") ? base : `${base}/`;
    const href = `${cleanBase}${encodeURIComponent(key)}`;
    return `<a href="${esc(href)}" target="_blank" rel="noopener noreferrer" style="color:var(--accent);font-weight:600;text-decoration:underline">${esc(key)}</a>`;
  }
  return esc(fallbackText || key || "—");
};

function parseRawNumber(raw) {
  const s = String(raw ?? "").trim().replace(",", ".");
  if (!s || normText(s) === "null" || normText(s) === "n/a") return null;
  const n = Number(s.replace("%", "").trim());
  return Number.isNaN(n) ? null : { num: n, hasPercent: s.includes("%") };
}

function getSheetColValue(row, col) {
  const candidates = [col.sheetCol, ...(col.fallbackCols || [])];
  for (const key of candidates) {
    const val = row?.[key];
    if (val != null && String(val).trim() !== "") return val;
  }
  return "";
}

function computeThreeMetricScore0To100(row) {
  const scores = [];

  const apParsed = parseRawNumber(getSheetColValue(row, METRIC_MATRIX_COLUMNS[0]));
  if (apParsed) {
    const apVal = !apParsed.hasPercent && apParsed.num >= 0 && apParsed.num <= 1
      ? apParsed.num * 100
      : apParsed.num;
    if (apVal >= 0 && apVal <= 100) scores.push(apVal);
  }

  const dtsParsed = parseRawNumber(getSheetColValue(row, METRIC_MATRIX_COLUMNS[3]));
  if (dtsParsed && dtsParsed.num >= 0) {
    const dtsScore = Math.min(100, Math.max(0, (dtsParsed.num / 1.4) * 100));
    scores.push(dtsScore);
  }

  const fmParsed = parseRawNumber(getSheetColValue(row, METRIC_MATRIX_COLUMNS[4]));
  if (fmParsed && fmParsed.num >= 0) {
    const sec = fmParsed.num;
    const fmScore = sec <= 30 ? 100 : Math.max(0, ((60 - sec) / 30) * 100);
    scores.push(fmScore);
  }

  if (!scores.length) return null;
  return Number((scores.reduce((a, b) => a + b, 0) / scores.length).toFixed(1));
}

function formatMatrixCellValue(raw, isPercent = false) {
  const s = String(raw ?? "").trim();
  if (!s || normText(s) === "null" || normText(s) === "n/a") return "—";
  const cleaned = s.replace("%", "").replace(",", ".").trim();
  const num = Number(cleaned);
  if (Number.isNaN(num)) return s;
  if (isPercent) {
    const hasExplicitPercent = s.includes("%");
    const pct = !hasExplicitPercent && num >= 0 && num <= 1 ? num * 100 : num;
    return `${Number(pct.toFixed(1))}%`;
  }
  if (Number.isInteger(num)) return String(num);
  return String(Number(num.toFixed(2)));
}

function parseNumericCellForGoal(displayVal, isPercent = false) {
  const s = String(displayVal ?? "").trim();
  if (!s || s === "—") return null;
  const cleaned = s.replace("%", "").replace(",", ".").trim();
  const num = Number(cleaned);
  if (Number.isNaN(num)) return null;
  if (isPercent && !s.includes("%") && num >= 0 && num <= 1) return num * 100;
  return num;
}

function getGoalTone(displayVal, col) {
  const rule = col.goalRule;
  if (!rule) return "neutral";
  const num = parseNumericCellForGoal(displayVal, col.isPercent);
  if (num == null) return "neutral";

  if (rule.type === "ap" || rule.type === "dts") {
    if (num >= rule.goal) return "good";
    if (num >= rule.nearMin) return "near";
    return "bad";
  }

  if (rule.type === "first_movement_lt") {
    if (num < rule.goal) return "good";
    if (num <= rule.nearMax) return "near";
    return "bad";
  }

  return "neutral";
}

function toneToCellClass(tone) {
  if (tone === "good") return "cell-present";
  if (tone === "near") return "cell-near";
  if (tone === "bad") return "cell-absent";
  return "cell-empty";
}

function toneInlineStyle(tone) {
  if (tone === "near") {
    return ' style="color:#eab308;background:rgba(234,179,8,0.12);font-weight:600;"';
  }
  return "";
}

function parseScore(raw, max = 100) {
  const s = String(raw ?? "").trim().replace(",", ".");
  if (!s) return null;
  const fracMatch = s.match(/^\s*(-?\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)\s*$/);
  if (fracMatch) {
    const num = Number(fracMatch[1]);
    const den = Number(fracMatch[2]);
    if (Number.isNaN(num) || Number.isNaN(den) || den <= 0 || num < 0) return null;
    const scaled = (num / den) * max;
    return scaled > max ? null : Number(scaled.toFixed(1));
  }
  const m = s.match(/-?\d+(?:\.\d+)?/);
  if (!m) return null;
  const n = Number(m[0]);
  if (Number.isNaN(n) || n < 0) return null;
  if (n <= 1 && max > 1 && s.includes("%")) return Number((n * 100).toFixed(1));
  return n > max ? null : n;
}

function parseHours(raw) {
  if (raw == null || raw === "") return null;
  if (typeof raw === "number") return raw > 0 && raw <= 24 ? Number(raw.toFixed(2)) : null;
  const s = String(raw).trim();
  const hms = s.match(/^(\d{1,2}):([0-5]\d)(?::([0-5]\d))?$/);
  if (hms) {
    const h = Number(hms[1]) + Number(hms[2]) / 60 + Number(hms[3] || 0) / 3600;
    return h > 0 && h <= 24 ? Number(h.toFixed(2)) : null;
  }
  const n = Number(s.replace(",", ".").replace(/[^\d.-]/g, ""));
  return !Number.isNaN(n) && n > 0 && n <= 24 ? Number(n.toFixed(2)) : null;
}

function normalizeTimeInput(raw) {
  const s = String(raw || "").trim();
  if (!s) return null;
  const m = s.match(/^(\d{1,2}):([0-5]\d)(?::([0-5]\d))?$/);
  if (!m) return null;
  const hh = Number(m[1]);
  const mm = Number(m[2]);
  const ss = m[3] != null ? Number(m[3]) : null;
  if (hh < 0 || hh > 23) return null;
  return ss != null ? `${pad(hh)}:${pad(mm)}:${pad(ss)}` : `${pad(hh)}:${pad(mm)}`;
}

function computeHoursFromArrival(timeStr) {
  if (!timeStr) return null;
  const m = String(timeStr).trim().match(/^(\d{1,2}):([0-5]\d)(?::([0-5]\d))?/);
  if (!m) return null;
  const arrivalSec = Number(m[1]) * 3600 + Number(m[2]) * 60 + Number(m[3] || 0);
  const clampedArrival = Math.max(SHIFT_START, arrivalSec);
  const diffHours = (SHIFT_END - clampedArrival) / 3600;
  if (diffHours <= 0) return 0;
  return Number(Math.min(MAX_HOURS, diffHours).toFixed(1));
}

function parseDay(raw) {
  if (!raw) return defaultDay();
  if (raw instanceof Date && !Number.isNaN(raw)) {
    return raw.getMonth() === 11 && ACTIVE_DAYS.includes(raw.getDate()) ? raw.getDate() : defaultDay();
  }
  const s = String(raw).trim();
  const iso = s.match(/^(\d{4})[-/](\d{1,2})[-/](\d{1,2})/);
  if (iso) {
    const d = Number(iso[3]);
    return Number(iso[2]) === 12 && ACTIVE_DAYS.includes(d) ? d : defaultDay();
  }
  const dmy = s.match(/^(\d{1,2})[-/.](\d{1,2})(?:[-/.](\d{2,4}))?/);
  if (dmy) {
    const a = Number(dmy[1]), b = Number(dmy[2]);
    let day = a, month = b;
    if (SHEET_DATE_DMY) {
      if (b > 12 && a <= 12) { day = b; month = a; }
    } else if (b <= 12) {
      day = b; month = a;
    }
    if (month === 12 && ACTIVE_DAYS.includes(day)) return day;
  }
  const m = normText(s).match(/(?:dic|diciembre|dec)\s*(\d{1,2})/);
  if (m && ACTIVE_DAYS.includes(Number(m[1]))) return Number(m[1]);
  return defaultDay();
}

function parseCreatedDateTime(raw) {
  const s = String(raw ?? "").trim();
  if (!s) return { ts: 0, day: defaultDay(), dateKey: "", label: "—" };

  const dmyTime = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})(?:\s+(\d{1,2}):(\d{1,2})(?::(\d{1,2}))?)?/);
  if (dmyTime) {
    const day = Number(dmyTime[1]);
    const month = Number(dmyTime[2]);
    const year = Number(dmyTime[3]);
    const hh = Number(dmyTime[4] || 0);
    const mm = Number(dmyTime[5] || 0);
    const ss = Number(dmyTime[6] || 0);
    const dt = new Date(year, month - 1, day, hh, mm, ss);
    if (!Number.isNaN(dt.getTime())) {
      const dateKey = `${year}-${pad(month)}-${pad(day)}`;
      const label = `${pad(day)}/${pad(month)} ${pad(hh)}:${pad(mm)}`;
      return { ts: dt.getTime(), day: month === 12 ? day : parseDay(s), dateKey, label };
    }
  }

  const dt = new Date(s);
  if (!Number.isNaN(dt.getTime())) {
    const dateKey = `${dt.getFullYear()}-${pad(dt.getMonth() + 1)}-${pad(dt.getDate())}`;
    const label = `${pad(dt.getDate())}/${pad(dt.getMonth() + 1)} ${pad(dt.getHours())}:${pad(dt.getMinutes())}`;
    return { ts: dt.getTime(), day: dt.getMonth() === 11 ? dt.getDate() : parseDay(s), dateKey, label };
  }

  const fallbackDay = parseDay(s);
  return { ts: 0, day: fallbackDay, dateKey: `${YEAR}-12-${pad(fallbackDay)}`, label: dayLabel(fallbackDay) };
}

const emptyState = () => ({ attendance: {}, hours: {} });
const emptySuite = () => ({ metrics: [], incidents: [], audits: [], quizzes: [] });
const loadJson = (k, fb) => {
  try {
    const raw = localStorage.getItem(k);
    return raw ? JSON.parse(raw) : fb();
  } catch {
    return fb();
  }
};

let state = loadJson(ATT_KEY, emptyState);
let suiteState = loadJson(SUITE_KEY, emptySuite);
let dirty = loadJson(DIRTY_KEY, () => ({ attendance: {}, suite: {} }));
dirty.attendance ||= {};
dirty.suite ||= {};

let activeDay = defaultDay();
let activeTab = "attendance";
let toastTimer = null;
let cloudQueue = Promise.resolve();

function persistLocal() {
  try {
    localStorage.setItem(ATT_KEY, JSON.stringify(state));
    localStorage.setItem(SUITE_KEY, JSON.stringify(suiteState));
    localStorage.setItem(DIRTY_KEY, JSON.stringify(dirty));
  } catch {
    // Ignorar errores de cuota o modo privado
  }
}

function toast(msg) {
  const el = $("toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
}

function enqueueCloudTask(fn) {
  cloudQueue = cloudQueue.then(fn, fn);
  return cloudQueue;
}

/* =========================================================
   SUPABASE (NUBE)
   ========================================================= */
const sbHeaders = extra => ({
  apikey: SUPABASE_ANON_KEY,
  Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
  "Content-Type": "application/json",
  ...extra
});

async function sbGet(table, query = "") {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}${query}`, { headers: sbHeaders() });
  if (!res.ok) throw new Error(`${table}: ${res.status}`);
  return res.json();
}

async function sbUpsert(table, rows, onConflict) {
  if (!rows.length) return;
  const q = onConflict ? `?on_conflict=${encodeURIComponent(onConflict)}` : "";
  const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}${q}`, {
    method: "POST",
    headers: sbHeaders({ Prefer: "resolution=merge-duplicates,return=minimal" }),
    body: JSON.stringify(rows)
  });
  if (!res.ok) throw new Error(`${table}: ${res.status}`);
}

async function sbDelete(table, query) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}${query}`, {
    method: "DELETE",
    headers: sbHeaders({ Prefer: "return=minimal" })
  });
  if (!res.ok) throw new Error(`${table}: ${res.status}`);
}

const markDirty = (kind, key, deleted = false) => {
  if (!CLOUD) return;
  if (deleted) dirty[kind][key] = "deleted";
  else dirty[kind][key] = "upsert";
};

const attRow = (day, idx) => ({
  day,
  trainee_idx: idx,
  status: state.attendance[day]?.[idx]?.status || "pending",
  time: state.attendance[day]?.[idx]?.time || null,
  hours: state.hours[day]?.[idx] ?? null
});

const suiteRow = (section, item) => ({
  id: item.id,
  section,
  trainee_idx: item.traineeIdx ?? -1,
  day: item.day ?? defaultDay(),
  payload: item
});

async function pushDirty() {
  if (!CLOUD) return;

  for (const k of Object.keys(dirty.attendance)) {
    const v = dirty.attendance[k];
    const [day, idx] = k.split("_").map(Number);
    if (v === "deleted" || attRow(day, idx).status === "pending") {
      await sbDelete("attendance", `?day=eq.${day}&trainee_idx=eq.${idx}`);
    } else {
      await sbUpsert("attendance", [attRow(day, idx)], "day,trainee_idx");
    }
    delete dirty.attendance[k];
  }

  const delIds = Object.entries(dirty.suite).filter(([, v]) => v === "deleted").map(([id]) => id);
  for (let i = 0; i < delIds.length; i += 100) {
    const chunk = delIds.slice(i, i + 100);
    await sbDelete("suite_items", `?id=in.(${chunk.map(id => `"${id.replace(/"/g, "")}"`).join(",")})`);
  }

  const dirtySuiteIds = new Set(
    Object.entries(dirty.suite).filter(([, v]) => v === "upsert").map(([id]) => id)
  );
  const upserts = Object.keys(suiteState).flatMap(sec =>
    suiteState[sec].filter(it => dirtySuiteIds.has(it.id)).map(it => suiteRow(sec, it))
  );
  for (let i = 0; i < upserts.length; i += 200) {
    await sbUpsert("suite_items", upserts.slice(i, i + 200), "id");
  }
  dirty.suite = {};
  persistLocal();
}

function syncSave(onDoneMsg = null) {
  persistLocal();
  if (!CLOUD) return;
  return enqueueCloudTask(async () => {
    try {
      await pushDirty();
      if (onDoneMsg) toast(onDoneMsg);
    } catch {
      if (onDoneMsg) toast(`${onDoneMsg} (guardado local; reintentando en nube)`);
    }
  });
}

async function pullCloud() {
  if (!CLOUD) return;
  const [attRows, suiteRows] = await Promise.all([
    sbGet("attendance", "?select=day,trainee_idx,status,time,hours"),
    sbGet("suite_items", "?select=id,section,payload")
  ]);

  const nextState = emptyState();
  for (const r of attRows) {
    const d = Number(r.day), idx = Number(r.trainee_idx);
    if (!ACTIVE_DAYS.includes(d) || idx < 0 || idx >= TRAINEES.length) continue;
    if (dirty.attendance[`${d}_${idx}`]) continue;
    if (r.status && r.status !== "pending") {
      (nextState.attendance[d] ||= {})[idx] = { status: r.status, time: r.time || null };
    }
    if (r.hours != null) (nextState.hours[d] ||= {})[idx] = Number(r.hours);
  }

  for (const [dStr, dayMap] of Object.entries(state.attendance || {})) {
    const d = Number(dStr);
    for (const [idxStr, rec] of Object.entries(dayMap || {})) {
      const idx = Number(idxStr);
      if (dirty.attendance[`${d}_${idx}`] && rec && rec.status !== "pending") {
        (nextState.attendance[d] ||= {})[idx] = rec;
      }
    }
  }
  for (const [dStr, hrsMap] of Object.entries(state.hours || {})) {
    const d = Number(dStr);
    for (const [idxStr, h] of Object.entries(hrsMap || {})) {
      const idx = Number(idxStr);
      if (dirty.attendance[`${d}_${idx}`] && h != null) {
        (nextState.hours[d] ||= {})[idx] = h;
      }
    }
  }

  const nextSuite = emptySuite();
  for (const r of suiteRows) {
    if (!nextSuite[r.section] || dirty.suite[r.id] === "deleted") continue;
    if (r.section === "incidents") {
      const idStr = String(r.id);
      if (idStr.startsWith("gs_inc_") && !idStr.startsWith("gs_inc_filtered_")) continue;
    }
    nextSuite[r.section].push({ ...r.payload, id: r.id });
  }
  for (const sec of Object.keys(suiteState)) {
    for (const it of suiteState[sec]) {
      if (sec === "incidents") {
        const idStr = String(it.id);
        if (idStr.startsWith("gs_inc_") && !idStr.startsWith("gs_inc_filtered_")) continue;
      }
      if (dirty.suite[it.id] === "upsert" && !nextSuite[sec].some(x => x.id === it.id)) {
        nextSuite[sec].push(it);
      }
    }
  }

  if (attRows.length > 0 || Object.keys(dirty.attendance).length > 0) {
    state = nextState;
  }
  if (suiteRows.length > 0 || Object.keys(dirty.suite).length > 0) {
    suiteState = nextSuite;
  }
  normalizeCompletedShiftHours();
  persistLocal();
}

function syncRealtimeCloud() {
  if (!CLOUD) return Promise.resolve();
  return enqueueCloudTask(async () => {
    try {
      await pushDirty();
      await pullCloud();
      renderAll();
    } catch {
      // Mantiene estado local si falla temporalmente la red
    }
  });
}

function startRealtimePolling(intervalMs = POLL_INTERVAL_MS) {
  setInterval(() => {
    if (document.visibilityState === "visible") {
      syncRealtimeCloud();
    }
  }, intervalMs);

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") {
      syncRealtimeCloud();
    }
  });
}

/* =========================================================
   GOOGLE SHEETS
   ========================================================= */
const TRAINEE_TOKENS = TRAINEES.map((name, idx) => {
  const parts = normText(name.replace(/^\d+\.\s*/, "")).split(" ").filter(t => t.length > 2);
  return { idx, full: normText(name), parts };
});

function resolveQuizTraineeAndEmail(rawWho) {
  const rawEmail = String(rawWho || "").trim().toLowerCase();
  const aliasedEmail = QUIZ_EMAIL_ALIASES[rawEmail] || rawEmail;
  const isRemoticsEmail = aliasedEmail.endsWith("@remotics.io");

  let traineeIdx = EMAIL_TO_TRAINEE_IDX[aliasedEmail] ?? -1;
  if (traineeIdx < 0) {
    traineeIdx = findTrainee(aliasedEmail || rawWho);
  }
  if (traineeIdx < 0 && isRemoticsEmail) {
    const localPart = aliasedEmail.split("@")[0].replace(/\./g, " ");
    traineeIdx = findTrainee(localPart);
  }

  return {
    traineeIdx,
    email: rawEmail || aliasedEmail,
    resolvedEmail: aliasedEmail,
    isRemoticsEmail
  };
}

function findTrainee(raw) {
  const s = normText(raw);
  if (!s) return -1;
  const emailIdx = EMAIL_TO_TRAINEE_IDX[String(raw || "").trim().toLowerCase()];
  if (emailIdx !== undefined) return emailIdx;
  const num = s.match(/^(\d{1,2})(?:\s|$)/);
  if (num) {
    const n = Number(num[1]);
    if (n >= 1 && n <= TRAINEES.length) return n - 1;
  }
  const exact = TRAINEE_TOKENS.findIndex(t => t.full === s);
  if (exact >= 0) return exact;
  let best = -1, bestScore = 0;
  for (const t of TRAINEE_TOKENS) {
    const hits = t.parts.filter(p => s.includes(p)).length;
    if (hits > bestScore && (hits >= 2 || (t.parts.length === 1 && hits === 1))) {
      bestScore = hits;
      best = t.idx;
    }
  }
  return best;
}

const getStatus = (day, idx) => state.attendance[day]?.[idx]?.status || "pending";
const getTime = (day, idx) => state.attendance[day]?.[idx]?.time || null;
const getHours = (day, idx) => state.hours[day]?.[idx] ?? null;
const effectiveHours = (day, idx) => {
  const h = getHours(day, idx);
  if (h != null) return h;
  if (getStatus(day, idx) !== "present") return 0;
  const fromTime = computeHoursFromArrival(getTime(day, idx));
  return fromTime != null ? fromTime : MAX_HOURS;
};

function applyAttendanceRecord(day, idx, status, customTime = null, hours = null, shouldRender = true) {
  if (!ACTIVE_DAYS.includes(day) || idx < 0 || idx >= TRAINEES.length) return;
  state.attendance[day] ||= {};
  state.hours[day] ||= {};

  if (status === "pending") {
    delete state.attendance[day][idx];
    if (hours == null && getHours(day, idx) == null) {
      delete state.hours[day][idx];
      markDirty("attendance", `${day}_${idx}`, true);
    } else {
      if (hours != null) {
        state.hours[day][idx] = Number(Math.min(24, Math.max(0, hours)).toFixed(2));
      }
      markDirty("attendance", `${day}_${idx}`);
    }
  } else {
    const prev = state.attendance[day][idx];
    const now = new Date();
    const time = customTime || (status === "present"
      ? (prev?.time || `${pad(now.getHours())}:${pad(now.getMinutes())}`)
      : null);
    state.attendance[day][idx] = { status, time };
    if (status === "absent") {
      delete state.hours[day][idx];
    } else if (hours != null) {
      state.hours[day][idx] = Number(Math.min(24, Math.max(0, hours)).toFixed(2));
    }
    markDirty("attendance", `${day}_${idx}`);
  }

  if (Object.keys(state.attendance[day]).length === 0) delete state.attendance[day];
  if (Object.keys(state.hours[day]).length === 0) delete state.hours[day];

  if (shouldRender) {
    renderAll();
    syncSave();
  }
}

function setStatus(day, idx, status, customTime = null) {
  applyAttendanceRecord(day, idx, status, customTime, null, true);
}

function setArrivalTime(day, idx, timeStr) {
  if (!ACTIVE_DAYS.includes(day) || idx < 0 || idx >= TRAINEES.length) return;
  state.attendance[day] ||= {};
  const prev = state.attendance[day][idx] || { status: "pending", time: null };
  const nextStatus = prev.status === "pending" ? "present" : prev.status;

  if (!timeStr) {
    if (prev.status === "pending") {
      delete state.attendance[day][idx];
      if (Object.keys(state.attendance[day]).length === 0) delete state.attendance[day];
    } else {
      state.attendance[day][idx] = { status: prev.status, time: null };
    }
  } else {
    state.attendance[day][idx] = { status: nextStatus, time: timeStr };
  }

  // Conservamos intactas las horas ya registradas en state.hours[day][idx]
  markDirty("attendance", `${day}_${idx}`);
  renderAll();
  syncSave();
}

function setHours(day, idx, hours) {
  state.hours[day] ||= {};
  state.attendance[day] ||= {};
  if (hours == null || Number.isNaN(hours)) {
    delete state.hours[day][idx];
    if (Object.keys(state.hours[day]).length === 0) delete state.hours[day];
  } else {
    state.hours[day][idx] = Number(Math.min(24, Math.max(0, hours)).toFixed(2));
    if (state.hours[day][idx] > 0 && getStatus(day, idx) === "pending") {
      state.attendance[day][idx] = { status: "present", time: getTime(day, idx) || "14:00:00" };
    }
  }
  if (Object.keys(state.attendance[day]).length === 0) delete state.attendance[day];
  markDirty("attendance", `${day}_${idx}`);
  renderAll();
  syncSave();
}

function isHeaderlessIncidentsCsv(text) {
  const firstLine = (text.split(/\r?\n/)[0] || "").trim().toLowerCase();
  if (!firstLine) return false;
  const hasKnownHeaders =
    firstLine.includes("operator") ||
    firstLine.includes("sop violation") ||
    firstLine.includes("erp criteria") ||
    firstLine.includes("clave");
  return !hasKnownHeaders && (firstLine.includes("@") || /rfleet-\d+/i.test(firstLine));
}

function parseCsvRowsRaw(text) {
  const rows = [];
  let row = [], val = "", inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i], next = text[i + 1];
    if (ch === '"') {
      if (inQuotes && next === '"') { val += '"'; i++; } else inQuotes = !inQuotes;
    } else if (ch === "," && !inQuotes) {
      row.push(val); val = "";
    } else if ((ch === "\n" || ch === "\r") && !inQuotes) {
      if (ch === "\r" && next === "\n") i++;
      row.push(val);
      if (row.some(c => c.trim() !== "")) rows.push(row);
      row = []; val = "";
    } else val += ch;
  }
  if (val || row.length) { row.push(val); if (row.some(c => c.trim() !== "")) rows.push(row); }
  return rows;
}

function parseCsv(text, opts = {}) {
  const rawRows = parseCsvRowsRaw(text);
  if (!rawRows.length) return [];

  if (opts.headerlessIncidents && isHeaderlessIncidentsCsv(text)) {
    return rawRows.map(r => {
      const hasColF = r.length >= 6 && /^(yes|no|si|sí|true|false|1|0)$/i.test(String(r[5] || "").trim());
      return {
        "operator id": (r[0] ?? "").trim(),
        creada: (r[1] ?? "").trim(),
        clave: (r[2] ?? "").trim(),
        "erp criteria": (r[3] ?? "").trim(),
        "escalation [deprecated]": hasColF ? (r[4] ?? "").trim() : "",
        "sop violation": hasColF ? (r[5] ?? "").trim() : (r[4] ?? "").trim()
      };
    });
  }

  const headers = rawRows[0].map(h => h.trim().toLowerCase());
  return rawRows.slice(1).map(r => Object.fromEntries(headers.map((h, i) => [h, (r[i] ?? "").trim()])));
}

function buildDailyMetricSheetConfig({ day, gid, sheetId = METRICS_SHEET_ID, filterByAllowedEmails = true }) {
  return {
    section: "metrics",
    day,
    sheetId: String(sheetId || SHEET_ID),
    gid: String(gid),
    who: r => r["remote supervisor (rs)"] || r["remote supervisor"] || r.trainee || "",
    map: (r, i, t) => {
      const rawWho = String(r["remote supervisor (rs)"] || r["remote supervisor"] || r.trainee || "").trim();
      const email = rawWho.toLowerCase();
      if (!email) return null;
      if (filterByAllowedEmails && !isAllowedMetrics14Email(email)) return null;

      const matrixValues = Object.fromEntries(
        METRIC_MATRIX_COLUMNS.map(col => [
          col.key,
          formatMatrixCellValue(getSheetColValue(r, col), col.isPercent)
        ])
      );

      const avgScore = computeThreeMetricScore0To100(r);
      if (avgScore === null && Object.values(matrixValues).every(v => v === "—")) return null;

      const catLabel = "AP %, DTS y 1st Movement";
      const noteParts = METRIC_MATRIX_COLUMNS
        .filter(c => matrixValues[c.key] !== "—")
        .map(c => `${c.header}: ${matrixValues[c.key]}`);

      const safeEmailId = email.replace(/[^a-z0-9]+/g, "_");
      return {
        id: `gs_met_${day}_${safeEmailId}_${i}`,
        traineeIdx: t,
        email,
        day,
        category: catLabel,
        score: avgScore ?? 0,
        matrixValues,
        note: noteParts.join(" · ")
      };
    }
  };
}

function buildQuizSheetConfig({ key, topic, gid, sheetId = SHEET_ID }) {
  return {
    section: "quizzes",
    quizKey: key,
    sheetId: String(sheetId || SHEET_ID),
    gid: String(gid),
    who: r => r.trainee || r.correo || r.email || r.nombre || r.alumno || "",
    map: (r, i) => {
      const rawWho = String(r.trainee || r.correo || r.email || r.nombre || r.alumno || "").trim();
      const score = parseScore(r.score ?? r.calificacion ?? r.puntaje ?? r.nota, 100);
      if (!rawWho || score === null) return null;

      const resolved = resolveQuizTraineeAndEmail(rawWho);
      return {
        id: `gs_qui_${key}_${i}`,
        traineeIdx: resolved.traineeIdx,
        email: resolved.email,
        resolvedEmail: resolved.resolvedEmail,
        isRemoticsEmail: resolved.isRemoticsEmail,
        day: parseDay(r.date ?? r.dia ?? r.fecha),
        topic: String(r.tema || r.quiz || topic || "Quiz").trim(),
        score
      };
    }
  };
}

const SHEETS = {
  attendance: {
    section: "attendance",
    sheetId: SHEET_ID,
    gid: "0",
    who: r => r.trainee || r.nombre || r.alumno || "",
    map: (r, i, t) => {
      if (t < 0) return null;
      const v = normText(r.estado || r.asistencia || r.status || "");
      const status = ["presente", "present", "asistio", "1", "si", "p"].includes(v) ? "present"
        : ["falta", "ausente", "absent", "falto", "0", "no", "f"].includes(v) ? "absent" : "pending";
      const tm = (r.hora || r.llegada || r.time || "").match(/(\d{1,2}:\d{2}(?::\d{2})?)/);
      return {
        day: parseDay(r.dia || r.fecha),
        idx: t,
        status,
        time: tm ? tm[1] : null,
        hours: parseHours(r.horas ?? r.hours)
      };
    }
  },
  ...Object.fromEntries(
    SHEET_DAILY_METRICS.map(cfg => [`metrics_${cfg.day}`, buildDailyMetricSheetConfig(cfg)])
  ),
  ...Object.fromEntries(
    SHEET_QUIZ_TABS.map(cfg => [`quizzes_${cfg.key}`, buildQuizSheetConfig(cfg)])
  ),
  incidents: {
    section: "incidents",
    sheetId: SHEET_ID,
    gid: INCIDENTS_SHEET_GID,
    prefix: "gs_inc_filtered_",
    who: r => r["operator id"] || r.operatorid || r.trainee || r.nombre || "",
    map: (r, i, t) => {
      const op = r["operator id"] || r.operatorid || r.trainee || r.nombre || "";
      const esc_ = r["escalation [deprecated]"] || r.escalation || "";
      const issueKey = extractIssueKey(r.clave, esc_);
      const detail = esc_ || (!issueKey ? r.clave : "") || (op ? `Operador ${op}` : "");
      if (!op && !issueKey && !detail) return null;
      const sopViolation = parseSopViolation(r["sop violation"] || r.sopviolation || r.sop);
      const created = parseCreatedDateTime(r.creada || r.fecha || r.dia);
      return {
        id: `gs_inc_filtered_${i}`,
        traineeIdx: t,
        rawOperatorLabel: op || "Sin ID",
        day: created.day,
        dateKey: created.dateKey,
        createdAt: created.ts,
        createdLabel: created.label,
        type: r["erp criteria"] || issueKey || "Jira Incident",
        escalation: esc_,
        sopViolation,
        issueKey,
        description: detail
      };
    }
  },
  audits: {
    section: "audits",
    sheetId: SHEET_ID,
    gid: AUDITS_SHEET_GID,
    who: r => r.trainee || r.nombre || r.alumno || "",
    map: (r, i, t) => {
      const score = parseScore(r.calificacion ?? r.score ?? r.puntaje ?? r.nota, 100);
      if (t < 0 || score === null) return null;
      return {
        id: `gs_aud_${i}`, traineeIdx: t, day: parseDay(r.dia || r.fecha),
        process: r.proceso || r.area || r.auditoria || "Auditoría", score, note: r.observaciones || r.nota || ""
      };
    }
  }
};

async function fetchSheetRows(gid, spreadsheetId = SHEET_ID, opts = {}) {
  const targetSheetId = encodeURIComponent(spreadsheetId || SHEET_ID);
  const res = await fetch(`https://docs.google.com/spreadsheets/d/${targetSheetId}/export?format=csv&gid=${encodeURIComponent(gid)}&t=${Date.now()}`);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const text = await res.text();
  if (/^\s*<!doctype html|<html/i.test(text)) throw new Error("Hoja no pública o gid inválido");
  return parseCsv(text, opts);
}

async function syncSheets(silent = false) {
  if (!SHEET_ID && !METRICS_SHEET_ID) return;
  const btn = $("syncSheetsBtn");
  if (btn) { btn.disabled = true; btn.textContent = "Sincronizando…"; }
  try {
    const entries = Object.entries(SHEETS);
    const results = await Promise.allSettled(
      entries.map(([key, cfg]) =>
        fetchSheetRows(cfg.gid, cfg.sheetId, { headerlessIncidents: key === "incidents" })
      )
    );
    let okCount = 0, addedItems = 0, stateChanged = false;

    results.forEach((res, i) => {
      const [, cfg] = entries[i];
      if (res.status !== "fulfilled") return;
      okCount++;
      const mapped = res.value.map((r, idx) => cfg.map(r, idx, findTrainee(cfg.who(r)))).filter(Boolean);

      if (cfg.section === "attendance") {
        for (const item of mapped) {
          if (!ACTIVE_DAYS.includes(item.day)) continue;
          const prevStatus = getStatus(item.day, item.idx);
          const prevTime = getTime(item.day, item.idx);
          const prevHours = getHours(item.day, item.idx);

          const nextStatus = item.status !== "pending" ? item.status : prevStatus;
          const nextTime = item.time || prevTime;
          const rawNextHours = item.hours != null ? item.hours : prevHours;
          const nextHours = rawNextHours === 8 ? MAX_HOURS : rawNextHours;

          if (nextStatus !== prevStatus || nextTime !== prevTime || nextHours !== prevHours) {
            applyAttendanceRecord(item.day, item.idx, nextStatus, nextTime, nextHours, false);
            stateChanged = true;
          }
          addedItems++;
        }
      } else {
        const sec = cfg.section;
        const prefix = sec === "metrics" && cfg.day != null
          ? `gs_met_${cfg.day}_`
          : (sec === "quizzes" && cfg.quizKey ? `gs_qui_${cfg.quizKey}_` : (cfg.prefix || null));
        const staleIncidents = sec === "incidents"
          ? suiteState[sec].filter(x => {
              const idStr = String(x.id);
              return idStr.startsWith("gs_inc_") && !idStr.startsWith("gs_inc_filtered_");
            })
          : [];
        const removedItems = [
          ...staleIncidents,
          ...suiteState[sec].filter(x => {
            const idStr = String(x.id);
            if (!idStr.startsWith("gs_")) return false;
            if (prefix) return idStr.startsWith(prefix);
            return true;
          })
        ];
        const kept = suiteState[sec].filter(x => !removedItems.some(r => r.id === x.id));
        const merged = [...kept, ...mapped];
        if (JSON.stringify(merged) !== JSON.stringify(suiteState[sec])) {
          removedItems.forEach(r => markDirty("suite", r.id, true));
          suiteState[sec] = merged;
          merged.forEach(it => markDirty("suite", it.id, false));
          stateChanged = true;
          addedItems += mapped.length;
        }
      }
    });

    if (normalizeCompletedShiftHours()) {
      stateChanged = true;
    }

    if (stateChanged) {
      renderAll();
      await syncSave();
    }

    if (!silent) {
      toast(okCount ? `Sheets sincronizado (${addedItems} registros)` : "No se pudo leer ninguna pestaña de Sheets");
    }
  } catch (err) {
    if (!silent) toast(`Error de Sheets: ${err.message}`);
  } finally {
    if (btn) { btn.disabled = false; btn.textContent = "↻ Sincronizar Sheets"; }
  }
}

/* =========================================================
   ENCABEZADO, TURNO Y PESTAÑAS
   ========================================================= */
function updateShiftClock() {
  const now = new Date();
  const sec = now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds();
  const el = $("shiftProgress"), status = $("shiftStatusText"), clock = $("shiftClockText");
  const fmt = s => `${pad(Math.floor(s / 3600))}:${pad(Math.floor((s % 3600) / 60))}`;
  if (clock) clock.textContent = `${fmt(SHIFT_START)} a ${fmt(SHIFT_END)} · ${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;

  if (!el || !status) return;
  if (sec < SHIFT_START) {
    el.style.setProperty("--now", "0%"); el.classList.add("off");
    const rem = SHIFT_START - sec;
    status.textContent = `Inicia en ${Math.floor(rem / 3600)}h ${Math.floor((rem % 3600) / 60)}m`;
  } else if (sec <= SHIFT_END) {
    const pct = (((sec - SHIFT_START) / (SHIFT_END - SHIFT_START)) * 100).toFixed(1);
    el.style.setProperty("--now", `${pct}%`); el.classList.remove("off");
    const rem = SHIFT_END - sec;
    status.textContent = `${pct}% · Restan ${Math.floor(rem / 3600)}h ${Math.floor((rem % 3600) / 60)}m`;
  } else {
    el.style.setProperty("--now", "100%"); el.classList.add("off");
    status.textContent = "Turno finalizado";
  }
}

function renderHeroRing() {
  const total = TRAINEES.length;
  let present = 0, absent = 0;
  for (let i = 0; i < total; i++) {
    const st = getStatus(activeDay, i);
    if (st === "present") present++;
    else if (st === "absent") absent++;
  }
  const pending = total - present - absent;
  const hero = document.querySelector(".hero");
  if (hero) {
    hero.style.setProperty("--p", ((present / total) * 100).toFixed(2));
    hero.style.setProperty("--a", ((absent / total) * 100).toFixed(2));
  }
  if ($("ringCount")) $("ringCount").textContent = `${present}/${total}`;
  if ($("legendPresent")) $("legendPresent").textContent = `${present} asistencias`;
  if ($("legendAbsent")) $("legendAbsent").textContent = `${absent} ${absent === 1 ? "falta" : "faltas"}`;
  if ($("legendPending")) $("legendPending").textContent = `${pending} pendientes`;
}

function updateExportButtonLabel() {
  const btn = $("exportCsvBtn");
  if (!btn) return;
  const labels = {
    attendance: "Exportar CSV (Asistencia)",
    metrics: "Exportar CSV (Métricas)",
    incidents: "Exportar CSV (Incidentes)",
    audits: "Exportar CSV (Auditorías)",
    quizzes: "Exportar CSV (Quizzes)",
    summary: "Exportar CSV (Resumen)"
  };
  btn.textContent = labels[activeTab] || "Exportar CSV";
}

function setTab(tab) {
  activeTab = tab;
  document.querySelectorAll(".tab-btn").forEach(b => {
    const on = b.dataset.tab === tab;
    b.classList.toggle("active", on);
    b.setAttribute("aria-selected", on);
  });
  document.querySelectorAll(".tab-panel").forEach(p => p.classList.toggle("active", p.id === `tab-${tab}`));
  updateExportButtonLabel();
  renderTab(tab);
}

/* =========================================================
   ASISTENCIA Y HORAS
   ========================================================= */
function renderAttendance() {
  const total = TRAINEES.length;
  let present = 0, absent = 0, firstTime = null, firstName = "—";

  for (let i = 0; i < total; i++) {
    const st = getStatus(activeDay, i), tm = getTime(activeDay, i);
    if (st === "present") {
      present++;
      if (tm && (!firstTime || tm < firstTime)) { firstTime = tm; firstName = TRAINEES[i].replace(/^\d+\.\s*/, ""); }
    } else if (st === "absent") absent++;
  }

  if ($("kpiPresent")) $("kpiPresent").textContent = present;
  if ($("kpiPresentRate")) $("kpiPresentRate").textContent = `${Math.round((present / total) * 100)}% del grupo`;
  if ($("kpiAbsent")) $("kpiAbsent").textContent = absent;
  if ($("kpiPendingSub")) $("kpiPendingSub").textContent = `${total - present - absent} pendientes por marcar`;
  if ($("kpiFirstArrival")) $("kpiFirstArrival").textContent = firstTime || "—";
  if ($("kpiFirstArrivalName")) $("kpiFirstArrivalName").textContent = firstTime ? `${firstName} · ${dayLabel(activeDay)}` : `Día seleccionado: ${dayLabel(activeDay)}`;
  if ($("rosterDayBadge")) $("rosterDayBadge").textContent = dayLabel(activeDay);

  const q = normText($("searchInput")?.value || "");
  const f = $("filterSelect")?.value || "ALL";
  const list = TRAINEES.map((name, idx) => ({ name, idx, st: getStatus(activeDay, idx), tm: getTime(activeDay, idx) }))
    .filter(x => (!q || normText(x.name).includes(q)) && (f === "ALL" || x.st === f));

  if ($("rosterGrid")) {
    $("rosterGrid").innerHTML = list.length ? list.map(({ name, idx, st, tm }) => {
      const pill = st === "present" ? "pill-present" : st === "absent" ? "pill-absent" : "pill-pending";
      const label = st === "present" ? "Asistió" : st === "absent" ? "Faltó" : "Sin marcar";
      return `<article class="trainee-card">
        <div class="trainee-top"><div class="trainee-name">${esc(name)}</div><span class="status-pill ${pill}">${label}</span></div>
        <div class="trainee-meta"><span>Hora: ${tm ? esc(tm) : "—"}</span><span>${dayLabel(activeDay)}</span></div>
        <div class="trainee-actions">
          <button type="button" class="btn-check ${st === "present" ? "active" : ""}" data-act="present" data-idx="${idx}">✓ Asistencia</button>
          <button type="button" class="btn-cross ${st === "absent" ? "active" : ""}" data-act="absent" data-idx="${idx}">✕ Falta</button>
          <button type="button" class="btn-clear" data-act="pending" data-idx="${idx}" title="Quitar marca">↺</button>
        </div>
      </article>`;
    }).join("") : `<div class="empty-state">No hay resultados con ese filtro.</div>`;
  }

  const dayTotals = Object.fromEntries(ACTIVE_DAYS.map(d => [d, 0]));
  let grandTotal = 0;

  if ($("calendarHead")) $("calendarHead").innerHTML = `<tr><th>New hire</th>${ACTIVE_DAYS.map(d => `<th>${dayLabel(d)}</th>`).join("")}<th>Total h</th></tr>`;
  if ($("calendarBody")) {
    $("calendarBody").innerHTML = TRAINEES.map((name, idx) => {
      let rowSum = 0;
      const cells = ACTIVE_DAYS.map(d => {
        const st = getStatus(d, idx), tm = getTime(d, idx), h = effectiveHours(d, idx);
        rowSum += h;
        dayTotals[d] += h;
        const cls = st === "present" ? "cell-present" : st === "absent" ? "cell-absent" : "cell-empty";
        const hFmt = Number(h).toFixed(1);
        const cellContent = st === "present"
          ? `${tm ? `${esc(tm)} ` : ""}<span class="cell-hours">(${hFmt}h)</span>`
          : st === "absent"
            ? "Falta"
            : "—";
        const tip = st === "present"
          ? `${name} · ${dayLabel(d)} · Llegada: ${tm || "—"} · ${hFmt}h (clic para editar hora de llegada)`
          : `${name} · ${dayLabel(d)} · ${st} · ${hFmt}h`;
        return `<td class="editable-cell ${cls}" data-day="${d}" data-idx="${idx}" data-status="${st}" title="${esc(tip)}">${cellContent}</td>`;
      }).join("");
      grandTotal += rowSum;
      return `<tr><td>${esc(name)}</td>${cells}<td class="row-total-hours">${Number(rowSum.toFixed(1))}h</td></tr>`;
    }).join("") + `<tr class="calendar-total-row"><td>Total horas / día</td>${
      ACTIVE_DAYS.map(d => `<td>${Number(dayTotals[d].toFixed(1))}h</td>`).join("")
    }<td class="grand-total-cell">${Number(grandTotal.toFixed(1))}h</td></tr>`;
  }
}

/* =========================================================
   COMPONENTES COMPARTIDOS DE MÉTRICAS, AUDITORÍAS Y QUIZZES
   ========================================================= */
const avg = arr => arr.length ? Number((arr.reduce((a, b) => a + b, 0) / arr.length).toFixed(1)) : null;
const fmtScore = v => v == null ? "—" : `${v}`;
const barRow = (name, val, pct, tone = "") => `<div class="bar-row">
  <div class="bar-meta"><span class="bar-name">${esc(name)}</span><span class="bar-val">${esc(val)}</span></div>
  <div class="bar-track"><div class="bar-fill ${tone}" style="width:${Math.max(0, Math.min(100, pct))}%"></div></div>
</div>`;

function fillTable(sel, cols, rows, emptyMsg) {
  const tb = document.querySelector(`${sel} tbody`);
  if (!tb) return;
  tb.innerHTML = rows.length ? rows.join("") : `<tr><td colspan="${cols}" class="empty-state">${esc(emptyMsg)}</td></tr>`;
}

function renderTrendChart(svgId, emptyId, points, passLine = null, yMax = 100) {
  const svg = $(svgId), empty = $(emptyId);
  if (!svg || !empty) return;
  if (points.length < 2) { svg.style.display = "none"; empty.style.display = "block"; return; }
  svg.style.display = "block"; empty.style.display = "none";

  const W = 560, H = 220, L = 38, R = 16, T = 16, B = 32, pw = W - L - R, ph = H - T - B;
  const y = v => T + ph - (Math.max(0, Math.min(yMax, v)) / yMax) * ph;
  const x = i => L + (i / (points.length - 1)) * pw;
  const ticks = [0, 0.25, 0.5, 0.75, 1].map(r => Number((yMax * r).toFixed(1)));
  const grid = ticks.map(v =>
    `<line x1="${L}" y1="${y(v)}" x2="${W - R}" y2="${y(v)}" stroke="rgba(142,165,173,0.16)" stroke-dasharray="3 3"/>
     <text x="${L - 7}" y="${y(v) + 4}" fill="#8ea5ad" font-size="11" text-anchor="end">${v}</text>`
  ).join("");
  const pass = passLine != null
    ? `<line x1="${L}" y1="${y(passLine)}" x2="${W - R}" y2="${y(passLine)}" stroke="#5fd3a5" stroke-dasharray="5 4" opacity="0.8"/>`
    : "";
  const step = Math.max(1, Math.ceil(points.length / 8));
  const labels = points.map((p, i) => (i % step === 0 || i === points.length - 1)
    ? `<text x="${x(i)}" y="${H - 8}" fill="#8ea5ad" font-size="11" text-anchor="middle">${esc(p.label)}</text>` : ""
  ).join("");
  const coords = points.map((p, i) => `${x(i)},${y(p.value)}`);
  const dots = points.map((p, i) => `<circle cx="${x(i)}" cy="${y(p.value)}" r="4" fill="#8b9cff"><title>${esc(`${p.label}: ${p.value}`)}</title></circle>`).join("");

  svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
  svg.innerHTML = `${grid}${pass}${labels}
    <polygon points="${coords.join(" ")} ${x(points.length - 1)},${T + ph} ${x(0)},${T + ph}" fill="rgba(139,156,255,0.16)"/>
    <polyline fill="none" stroke="#8b9cff" stroke-width="2.5" points="${coords.join(" ")}"/>${dots}`;
}

function addItem(section, item, msg) {
  item.id = item.id || `${section}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
  suiteState[section].push(item);
  markDirty("suite", item.id);
  renderAll();
  syncSave(msg);
}

function removeItem(section, id, msg) {
  if (!suiteState[section]) return;
  suiteState[section] = suiteState[section].filter(x => x.id !== id);
  markDirty("suite", id, true);
  renderAll();
  syncSave(msg);
}

const delBtn = (sec, item, label) => String(item.id).startsWith("gs_")
  ? `<span class="badge-info">Sheets</span>`
  : `<button type="button" class="btn-danger-sm" data-del-sec="${sec}" data-del-id="${esc(item.id)}" data-del-label="${esc(label)}">Eliminar</button>`;

function bindForm(formId, buildItem, clearIds, msg) {
  const form = $(formId);
  if (!form) return;
  form.addEventListener("submit", e => {
    e.preventDefault();
    const res = buildItem();
    if (!res) return toast("Revisa los campos obligatorios");
    addItem(res[0], res[1], msg);
    clearIds.forEach(id => { const el = $(id); if (el) el.value = ""; });
  });
}

/* =========================================================
   MÉTRICAS (MATRIZ POR CORREO, TENDENCIA DIARIA Y ESCALA 100)
   ========================================================= */
function isAllowedMetricRecord(m) {
  if (m.email) return isAllowedMetrics14Email(m.email);
  return m.traineeIdx >= 0 && m.traineeIdx <= 15;
}

function deduplicateMetricItems(items) {
  const dedupedMap = new Map();
  for (const m of items) {
    const key = `${Number(m.day)}::${String(m.email || m.traineeIdx || "").trim().toLowerCase()}`;
    if (!dedupedMap.has(key)) {
      dedupedMap.set(key, m);
    } else {
      const prev = dedupedMap.get(key);
      const mergedVals = { ...(prev.matrixValues || {}) };
      for (const [k, v] of Object.entries(m.matrixValues || {})) {
        if ((!mergedVals[k] || mergedVals[k] === "—") && v && v !== "—") {
          mergedVals[k] = v;
        }
      }
      dedupedMap.set(key, {
        ...prev,
        score: m.score || prev.score,
        matrixValues: mergedVals
      });
    }
  }
  return [...dedupedMap.values()];
}

function getFilteredMetrics() {
  const list = deduplicateMetricItems(suiteState.metrics.filter(isAllowedMetricRecord));
  const catFilter = $("metricCategoryFilter")?.value || "ALL";
  const dayFilter = $("metricDayFilter")?.value || "ALL";
  const byDay = dayFilter === "ALL" ? list : list.filter(m => String(m.day) === String(dayFilter));
  const filtered = catFilter === "ALL" ? byDay : byDay.filter(m => m.category === catFilter);
  const search = normText($("metricSearch")?.value || "");
  const matrixRows = filtered.filter(m => {
    if (!search) return true;
    const blob = normText(`${m.email || ""} ${TRAINEES[m.traineeIdx] || ""} ${m.category} ${m.note || ""} ${dayLabel(m.day)}`);
    return blob.includes(search);
  });
  return { list, catFilter, dayFilter, filtered, matrixRows };
}

function renderDailyImprovementChart(list) {
  const byDayMap = new Map();
  for (const item of list) {
    if (typeof item.score !== "number" || item.score <= 0) continue;
    const d = Number(item.day);
    if (Number.isNaN(d)) continue;
    if (!byDayMap.has(d)) byDayMap.set(d, []);
    byDayMap.get(d).push(item.score);
  }

  const dailyPoints = [...byDayMap.entries()]
    .sort((a, b) => a[0] - b[0])
    .map(([d, vals]) => ({ day: d, label: dayLabel(d), value: avg(vals) }))
    .filter(p => p.value != null);

  renderTrendChart("dailyImprovementSvg", "dailyImprovementEmpty", dailyPoints, METRIC_GOAL_LINE, 100);

  const badge = $("dailyImprovementDeltaBadge");
  if (badge) {
    if (dailyPoints.length >= 2) {
      const first = dailyPoints[0].value;
      const last = dailyPoints[dailyPoints.length - 1].value;
      const diff = Number((last - first).toFixed(1));
      badge.textContent = `${dailyPoints[0].label} → ${dailyPoints[dailyPoints.length - 1].label}: ${diff >= 0 ? "+" : ""}${diff}`;
    } else if (dailyPoints.length === 1) {
      badge.textContent = `${dailyPoints[0].label}: ${dailyPoints[0].value}`;
    } else {
      badge.textContent = "Sin días";
    }
  }
}

function renderMetricsMatrix(items) {
  const headEl = $("metricsMatrixHead");
  const bodyEl = $("metricsMatrixBody");
  if (!headEl || !bodyEl) return;

  const uniqueItems = deduplicateMetricItems(items);
  if ($("metricsCount")) {
    $("metricsCount").textContent = `${uniqueItems.length} ${uniqueItems.length === 1 ? "fila" : "filas"}`;
  }

  headEl.innerHTML = `<tr>
    <th>Correo</th>
    ${METRIC_MATRIX_COLUMNS.map(col => `<th>${esc(col.header)}</th>`).join("")}
  </tr>`;

  if (!uniqueItems.length) {
    bodyEl.innerHTML = `<tr><td colspan="${METRIC_MATRIX_COLUMNS.length + 1}" class="empty-state">No hay métricas para los correos permitidos con este filtro.</td></tr>`;
    return;
  }

  bodyEl.innerHTML = uniqueItems.map(m => {
    const emailLabel = m.email || (m.traineeIdx >= 0 && TRAINEES[m.traineeIdx] ? TRAINEES[m.traineeIdx] : "—");
    const vals = m.matrixValues || {};
    const cells = METRIC_MATRIX_COLUMNS.map(col => {
      const rawVal = vals[col.key];
      const displayVal = rawVal && rawVal !== "—"
        ? rawVal
        : (col.isScoreMetric && m.score != null && m.score > 0 ? `${m.score}%` : "—");
      const tone = displayVal === "—" ? "neutral" : getGoalTone(displayVal, col);
      const cls = toneToCellClass(tone);
      const inlineStyle = toneInlineStyle(tone);
      return `<td class="${cls}"${inlineStyle}>${esc(displayVal)}</td>`;
    }).join("");

    return `<tr>
      <td>${esc(emailLabel)}</td>
      ${cells}
    </tr>`;
  }).join("");
}

function renderMetrics() {
  const { list, catFilter, dayFilter, filtered, matrixRows } = getFilteredMetrics();

  const availableDays = [...new Set(list.map(m => Number(m.day)).filter(d => !Number.isNaN(d)))].sort((a, b) => a - b);
  if ($("metricDayFilter")) {
    $("metricDayFilter").innerHTML = `<option value="ALL">Todos los días</option>` +
      availableDays.map(d => `<option value="${d}" ${String(d) === String(dayFilter) ? "selected" : ""}>${esc(dayLabel(d))}</option>`).join("");
  }

  const cats = [...new Set(list.map(m => m.category))];
  if ($("metricCategoryFilter")) {
    $("metricCategoryFilter").innerHTML = `<option value="ALL">Todas las métricas</option>` +
      cats.map(c => `<option value="${esc(c)}" ${c === catFilter ? "selected" : ""}>${esc(c)}</option>`).join("");
  }

  renderDailyImprovementChart(catFilter === "ALL" ? list : list.filter(m => m.category === catFilter));

  const scores = filtered.map(m => m.score).filter(v => typeof v === "number" && v > 0);
  const byTrainee = TRAINEES.map((name, idx) => ({ name, avg: avg(filtered.filter(m => m.traineeIdx === idx).map(m => m.score)) }))
    .filter(x => x.avg != null).sort((a, b) => b.avg - a.avg);

  if ($("kpiMetricAvg")) $("kpiMetricAvg").textContent = fmtScore(avg(scores));
  if ($("kpiMetricCount")) $("kpiMetricCount").textContent = filtered.length;
  if ($("kpiMetricTop")) $("kpiMetricTop").textContent = byTrainee[0] ? fmtScore(byTrainee[0].avg) : "—";
  if ($("kpiMetricTopName")) $("kpiMetricTopName").textContent = byTrainee[0] ? byTrainee[0].name : "Sin datos aún";

  const lastTwo = scores.slice(-2);
  const delta = lastTwo.length === 2 ? Number((lastTwo[1] - lastTwo[0]).toFixed(1)) : null;
  if ($("kpiMetricDelta")) {
    $("kpiMetricDelta").textContent = delta == null ? "—" : `${delta >= 0 ? "+" : ""}${delta}`;
    $("kpiMetricDelta").className = `kpi-value ${delta > 0 ? "kpi-success" : delta < 0 ? "kpi-danger" : ""}`;
  }

  const mode = $("metricTrendMode")?.value || "byDay";
  const points = mode === "byTrainee"
    ? byTrainee.map(x => ({ label: x.name.replace(/^\d+\.\s*/, "").split(" ")[0], value: x.avg }))
    : [...filtered].sort((a, b) => a.day - b.day).map(m => ({ label: dayLabel(m.day), value: m.score }));
  renderTrendChart("metricTrendSvg", "metricTrendEmpty", points);

  if ($("metricBarsContainer")) {
    $("metricBarsContainer").innerHTML = byTrainee.length
      ? byTrainee.map(x => {
          const tone = x.avg >= 80 ? "good" : x.avg >= 65 ? "warn" : "bad";
          return barRow(x.name, `${x.avg} / 100`, x.avg, tone);
        }).join("")
      : `<div class="empty-state">Aún no hay métricas registradas.</div>`;
  }

  renderMetricsMatrix(matrixRows);
}

["metricCategoryFilter", "metricDayFilter", "metricTrendMode", "metricSearch"].forEach(id => {
  $(id)?.addEventListener("input", renderMetrics);
  $(id)?.addEventListener("change", renderMetrics);
});

/* =========================================================
   INCIDENTES (RESUMEN POR TRAINEE, FECHA REAL, FILTROS)
   ========================================================= */
function getIncidentDateKey(inc) {
  if (inc.dateKey) return inc.dateKey;
  if (inc.createdAt) {
    const dt = new Date(inc.createdAt);
    if (!Number.isNaN(dt.getTime())) {
      return `${dt.getFullYear()}-${pad(dt.getMonth() + 1)}-${pad(dt.getDate())}`;
    }
  }
  const d = Number(inc.day);
  return Number.isNaN(d) ? "" : `${YEAR}-12-${pad(d)}`;
}

function getFilteredIncidents() {
  const list = suiteState.incidents;
  const selectedDay = $("incidentFilterDay")?.value || "ALL";
  const selectedTrainee = $("incidentFilterTrainee")?.value || "ALL";
  const selectedType = normText($("incidentFilterType")?.value || "ALL");
  const selectedSop = $("incidentFilterSop")?.value || "ALL";

  return list
    .filter(i => {
      if (selectedTrainee !== "ALL" && String(i.traineeIdx) !== selectedTrainee) return false;
      if (selectedDay !== "ALL" && getIncidentDateKey(i) !== selectedDay) return false;
      if (selectedType && selectedType !== "all") {
        const blob = normText(`${i.type || ""} ${i.escalation || ""} ${i.description || ""}`);
        if (!blob.includes(selectedType)) return false;
      }
      if (selectedSop !== "ALL") {
        const sop = i.sopViolation || parseSopViolation(i.severity);
        if (sop !== selectedSop) return false;
      }
      return true;
    })
    .sort((a, b) => {
      const tsDiff = (b.createdAt || 0) - (a.createdAt || 0);
      if (tsDiff !== 0) return tsDiff;
      return (b.day || 0) - (a.day || 0);
    });
}

function renderIncidentTraineeSummary(list) {
  const summaryMap = new Map();

  for (const inc of list) {
    const label = inc.traineeIdx >= 0 && TRAINEES[inc.traineeIdx]
      ? TRAINEES[inc.traineeIdx]
      : (inc.rawOperatorLabel ? `Op. ${inc.rawOperatorLabel}` : "Desconocido");
    const key = inc.traineeIdx >= 0 ? `idx_${inc.traineeIdx}` : `raw_${normText(label)}`;

    if (!summaryMap.has(key)) {
      summaryMap.set(key, {
        name: label,
        total: 0,
        sopYes: 0,
        sopNo: 0
      });
    }

    const row = summaryMap.get(key);
    const isSop = (inc.sopViolation || parseSopViolation(inc.severity)) === "Yes";
    row.total += 1;
    if (isSop) row.sopYes += 1;
    else row.sopNo += 1;
  }

  const rows = [...summaryMap.values()].sort((a, b) =>
    b.total - a.total || b.sopYes - a.sopYes || a.name.localeCompare(b.name)
  );

  if ($("incidentSummaryCount")) {
    $("incidentSummaryCount").textContent = `${rows.length} ${rows.length === 1 ? "trainee" : "trainees"}`;
  }

  fillTable(
    "#incidentSummaryTable",
    4,
    rows.map(r => `<tr>
      <td>${esc(r.name)}</td>
      <td><strong>${r.total}</strong></td>
      <td><span class="status-pill ${r.sopYes > 0 ? "pill-high" : "pill-pending"}">${r.sopYes}</span></td>
      <td><span class="status-pill ${r.sopNo > 0 ? "pill-good" : "pill-pending"}">${r.sopNo}</span></td>
    </tr>`),
    "Ningún trainee tiene incidentes registrados."
  );
}

function renderIncidents() {
  const list = suiteState.incidents;
  const sopYes = list.filter(i => (i.sopViolation || parseSopViolation(i.severity)) === "Yes").length;
  const sopNo = list.length - sopYes;
  if ($("kpiIncidentsTotal")) $("kpiIncidentsTotal").textContent = list.length;
  if ($("kpiIncidentsSopYes")) $("kpiIncidentsSopYes").textContent = sopYes;
  if ($("kpiIncidentsSopNo")) $("kpiIncidentsSopNo").textContent = sopNo;
  if ($("kpiIncidentsTrainees")) $("kpiIncidentsTrainees").textContent = `${new Set(list.filter(i => i.traineeIdx >= 0).map(i => i.traineeIdx)).size} de ${TRAINEES.length}`;

  renderIncidentTraineeSummary(list);

  const counts = TRAINEES.map((name, idx) => ({ name, count: list.filter(i => i.traineeIdx === idx).length }))
    .filter(x => x.count > 0).sort((a, b) => b.count - a.count);
  const max = Math.max(...counts.map(x => x.count), 1);
  if ($("incidentBarsContainer")) {
    $("incidentBarsContainer").innerHTML = counts.length
      ? counts.map(x => barRow(x.name, `${x.count} incidente(s)`, Math.round((x.count / max) * 100), x.count >= 3 ? "bad" : x.count === 2 ? "warn" : "")).join("")
      : `<div class="empty-state">Sin incidentes registrados en la cohorte.</div>`;
  }

  const daySelect = $("incidentFilterDay");
  const currentDayFilter = daySelect?.value || "ALL";
  if (daySelect) {
    const dayMap = new Map();
    for (const inc of list) {
      const key = getIncidentDateKey(inc);
      if (!key) continue;
      if (!dayMap.has(key)) {
        const parts = key.split("-");
        const label = parts.length === 3 ? `${parts[2]}/${parts[1]}/${parts[0]}` : key;
        dayMap.set(key, label);
      }
    }
    const sortedDays = [...dayMap.entries()].sort((a, b) => b[0].localeCompare(a[0]));
    daySelect.innerHTML = `<option value="ALL">Todos los días</option>` +
      sortedDays.map(([k, lbl]) => `<option value="${esc(k)}" ${k === currentDayFilter ? "selected" : ""}>${esc(lbl)}</option>`).join("");
  }

  const typeSelect = $("incidentFilterType");
  const currentTypeFilter = typeSelect?.value || "ALL";
  if (typeSelect) {
    const typeOptions = [...new Set(
      list.flatMap(i => [i.type, i.escalation].map(v => String(v || "").trim()).filter(Boolean))
    )].sort((a, b) => a.localeCompare(b));
    typeSelect.innerHTML = `<option value="ALL">Todos los tipos</option>` +
      typeOptions.map(t => `<option value="${esc(t)}" ${t === currentTypeFilter ? "selected" : ""}>${esc(t)}</option>`).join("");
  }

  const filtered = getFilteredIncidents();
  if ($("incidentsLogCount")) $("incidentsLogCount").textContent = `${filtered.length} incidente(s)`;
  fillTable("#incidentsTable", 5, filtered.map(i => {
    const name = i.traineeIdx >= 0 && TRAINEES[i.traineeIdx]
      ? TRAINEES[i.traineeIdx]
      : (i.rawOperatorLabel ? `Op. ${i.rawOperatorLabel}` : "Desconocido");
    const sop = i.sopViolation || parseSopViolation(i.severity);
    const isSop = sop === "Yes";
    const pill = isSop ? "pill-high" : "pill-good";
    const label = isSop ? "Yes · SOP Violation" : "No";
    const key = i.issueKey || extractIssueKey(i.description);
    const linkPart = key ? ticketLinkHtml(key) : "";
    const detailText = key
      ? String(i.description || "").replace(new RegExp(`^${key}\\s*·?\\s*`), "")
      : (i.description || "");
    const descHtml = [linkPart, detailText ? esc(detailText) : ""].filter(Boolean).join(" · ") || "—";
    const dateText = i.createdLabel || dayLabel(i.day);
    return `<tr><td>${esc(dateText)}</td><td>${esc(name)}</td><td>${esc(i.type)}</td>
      <td><span class="status-pill ${pill}">${esc(label)}</span></td><td>${descHtml}</td></tr>`;
  }), "No hay incidentes para mostrar.");
}

$("incidentFilterDay")?.addEventListener("change", renderIncidents);
$("incidentFilterTrainee")?.addEventListener("change", renderIncidents);
$("incidentFilterType")?.addEventListener("change", renderIncidents);
$("incidentFilterSop")?.addEventListener("change", renderIncidents);

/* =========================================================
   AUDITORÍAS Y QUIZZES
   ========================================================= */
function evaluateQuizItem(x) {
  const email = String(x.email || "").trim().toLowerCase();
  const hasEmail = email.length > 0;
  const isRemotics = x.isRemoticsEmail !== undefined
    ? Boolean(x.isRemoticsEmail)
    : (!hasEmail || email.endsWith("@remotics.io"));
  const passedScore = Number(x.score) >= PASS_QUIZ;
  const approved = passedScore && isRemotics;

  let statusLabel = "Aprobado";
  if (!approved) {
    if (!isRemotics && !passedScore) statusLabel = "Repetir (<90 · No @remotics.io)";
    else if (!isRemotics) statusLabel = "Repetir (Correo no @remotics.io)";
    else statusLabel = "Repetir (<90)";
  }

  return { approved, isRemotics, passedScore, statusLabel, email };
}

function renderQuizHighLowChart(evaluations) {
  const chartEl = $("quizHighLowChart");
  const badgeEl = $("quizHighLowBadge");
  if (!chartEl) return;

  const total = evaluations.length;
  if (!total) {
    if (badgeEl) badgeEl.textContent = "0% / 0%";
    chartEl.innerHTML = `<div class="empty-state">Sin datos de quizzes para comparar puntajes.</div>`;
    return;
  }

  const highCount = evaluations.filter(e => e.ev.approved).length;
  const lowCount = total - highCount;
  const highPct = Number(((highCount / total) * 100).toFixed(1));
  const lowPct = Number((100 - highPct).toFixed(1));

  if (badgeEl) {
    badgeEl.textContent = `${highPct}% altos · ${lowPct}% bajos`;
  }

  chartEl.innerHTML = [
    barRow("Puntajes altos (≥90 y @remotics.io)", `${highPct}% (${highCount}/${total})`, highPct, "good"),
    barRow("Puntajes bajos / Repetir (<90 o externo)", `${lowPct}% (${lowCount}/${total})`, lowPct, "bad")
  ].join("");
}

function renderQuizzes() {
  const list = suiteState.quizzes;
  const scores = list.map(x => x.score);
  const evaluations = list.map(x => ({ item: x, ev: evaluateQuizItem(x) }));
  const passed = evaluations.filter(e => e.ev.approved).length;
  const rate = list.length ? Math.round((passed / list.length) * 100) : null;

  if ($("kpiQuizAvg")) $("kpiQuizAvg").textContent = fmtScore(avg(scores));
  if ($("kpiQuizRate")) $("kpiQuizRate").textContent = rate == null ? "—" : `${rate}%`;
  if ($("kpiQuizRateSub")) $("kpiQuizRateSub").textContent = list.length
    ? `${passed} de ${list.length} aprobados (≥${PASS_QUIZ} y @remotics.io)`
    : "Sin evaluaciones";
  if ($("kpiQuizCount")) $("kpiQuizCount").textContent = list.length;

  renderQuizHighLowChart(evaluations);

  const byT = TRAINEES.map((name, idx) => {
    const tItems = evaluations.filter(e => e.item.traineeIdx === idx);
    const tAvg = avg(tItems.map(e => e.item.score));
    const needsRetake = tItems.some(e => !e.ev.approved);
    return { name, avg: tAvg, needsRetake };
  })
    .filter(x => x.avg != null)
    .sort((a, b) => {
      if (a.needsRetake !== b.needsRetake) return a.needsRetake ? 1 : -1;
      return b.avg - a.avg;
    });

  if ($("kpiQuizBest")) {
    $("kpiQuizBest").textContent = byT[0] ? `${byT[0].name.replace(/^\d+\.\s*/, "").split(" ")[0]} (${byT[0].avg})` : "—";
  }

  if ($("quizBarsContainer")) {
    $("quizBarsContainer").innerHTML = byT.length
      ? byT.map(x => {
          const ok = x.avg >= PASS_QUIZ && !x.needsRetake;
          const label = x.needsRetake ? `${x.avg} / 100 · Repetir` : `${x.avg} / 100`;
          return barRow(x.name, label, x.avg, ok ? "good" : "bad");
        }).join("")
      : `<div class="empty-state">Sin quizzes registrados aún.</div>`;
  }

  const points = [...list].sort((a, b) => a.day - b.day).map(x => ({ label: `${dayLabel(x.day)} · ${x.topic}`, value: x.score }));
  renderTrendChart("quizTrendSvg", "quizTrendEmpty", points, PASS_QUIZ);

  if ($("quizzesCount")) {
    $("quizzesCount").textContent = `${list.length} ${list.length === 1 ? "registro" : "registros"}`;
  }

  fillTable("#quizzesTable", 6, [...evaluations].reverse().map(({ item: x, ev }) => {
    const traineeLabel = x.traineeIdx >= 0 && TRAINEES[x.traineeIdx]
      ? TRAINEES[x.traineeIdx]
      : (ev.email || "Correo no identificado");
    const topicCol = ev.email && !ev.isRemotics
      ? `${x.topic} · ${ev.email}`
      : x.topic;

    return `<tr>
      <td>${dayLabel(x.day)}</td>
      <td>${esc(traineeLabel)}</td>
      <td>${esc(topicCol)}</td>
      <td><strong>${x.score}</strong></td>
      <td><span class="status-pill ${ev.approved ? "pill-good" : "pill-high"}">${esc(ev.statusLabel)}</span></td>
      <td>${delBtn("quizzes", x, "quiz")}</td>
    </tr>`;
  }), "Aún no hay quizzes registrados.");
}

function renderEvalSection({ list, passMark, prefix, barsId, trendId, emptyId, countId, tableId, getCol2, noun }) {
  const scores = list.map(x => x.score);
  const passed = list.filter(x => x.score >= passMark).length;
  const rate = list.length ? Math.round((passed / list.length) * 100) : null;

  if ($(`${prefix}Avg`)) $(`${prefix}Avg`).textContent = fmtScore(avg(scores));
  if ($(`${prefix}Rate`)) $(`${prefix}Rate`).textContent = rate == null ? "—" : `${rate}%`;
  if ($(`${prefix}RateSub`)) $(`${prefix}RateSub`).textContent = list.length ? `${passed} de ${list.length} aprobados` : "Sin evaluaciones";
  if ($(`${prefix}Count`)) $(`${prefix}Count`).textContent = list.length;

  const byT = TRAINEES.map((name, idx) => ({ name, avg: avg(list.filter(x => x.traineeIdx === idx).map(x => x.score)) }))
    .filter(x => x.avg != null).sort((a, b) => b.avg - a.avg);
  if ($(`${prefix}Best`)) $(`${prefix}Best`).textContent = byT[0] ? `${byT[0].name.replace(/^\d+\.\s*/, "").split(" ")[0]} (${byT[0].avg})` : "—";

  if ($(barsId)) {
    $(barsId).innerHTML = byT.length
      ? byT.map(x => barRow(x.name, `${x.avg} / 100`, x.avg, x.avg >= passMark ? "good" : "bad")).join("")
      : `<div class="empty-state">Sin ${noun} registrados aún.</div>`;
  }

  const points = [...list].sort((a, b) => a.day - b.day).map(x => ({ label: `${dayLabel(x.day)} · ${getCol2(x)}`, value: x.score }));
  renderTrendChart(trendId, emptyId, points, passMark);

  if ($(countId)) $(countId).textContent = `${list.length} ${list.length === 1 ? "registro" : "registros"}`;
  fillTable(tableId, 6, [...list].reverse().map(x => {
    const ok = x.score >= passMark;
    return `<tr><td>${dayLabel(x.day)}</td><td>${esc(TRAINEES[x.traineeIdx] || "—")}</td><td>${esc(getCol2(x))}</td>
      <td><strong>${x.score}</strong></td>
      <td><span class="status-pill ${ok ? "pill-good" : "pill-high"}">${ok ? "Aprobado" : "Refuerzo"}</span></td>
      <td>${delBtn(prefix === "kpiAudit" ? "audits" : "quizzes", x, noun)}</td></tr>`;
  }), `Aún no hay ${noun} registrados.`);
}

const renderAudits = () => renderEvalSection({
  list: suiteState.audits, passMark: PASS_AUDIT, prefix: "kpiAudit",
  barsId: "auditBarsContainer", trendId: "auditTrendSvg", emptyId: "auditTrendEmpty",
  countId: "auditsCount", tableId: "#auditsTable", getCol2: x => x.process, noun: "auditorías"
});

bindForm("auditForm", () => {
  const score = parseScore($("auditScore")?.value, 100);
  if (score === null) return null;
  return ["audits", {
    traineeIdx: Number($("auditTrainee")?.value ?? 0),
    day: Number($("auditDay")?.value ?? defaultDay()),
    process: ($("auditProcess")?.value || "").trim() || "Auditoría general",
    score,
    note: ($("auditNote")?.value || "").trim()
  }];
}, ["auditScore", "auditNote"], "Auditoría registrada");

/* =========================================================
   RESUMEN GENERAL Y ÁREAS DE MEJORA
   ========================================================= */
const STATUS_RANK = {
  "Óptimo": 0,
  "Seguimiento": 1,
  "Área de oportunidad": 2,
  "Sin datos": 3
};

function buildImprovementAreaForTrainee({ attPct, p, a, mAvg, aAvg, qAvg, incCount, sopYesCount, hasRetake }) {
  const issues = [];

  if (incCount > 0) {
    issues.push({
      severity: sopYesCount > 0 ? 100 + incCount * 10 : 75 + incCount * 8,
      area: sopYesCount > 0 ? "Incidentes y SOP Violation" : "Reducción de incidentes",
      detail: sopYesCount > 0
        ? `${incCount} incidente(s) acumulado(s) (${sopYesCount} con SOP Violation)`
        : `${incCount} incidente(s) registrado(s) en bitácora`
    });
  }

  if (attPct != null && attPct < 90) {
    issues.push({
      severity: attPct < 75 ? 95 : 70,
      area: "Asistencia y puntualidad",
      detail: `${attPct}% de asistencia (${a} falta(s) en ${p + a} días marcados)`
    });
  }

  if (qAvg != null && (qAvg < PASS_QUIZ || hasRetake)) {
    issues.push({
      severity: qAvg < 85 ? 88 : 68,
      area: "Quizzes y retakes",
      detail: hasRetake
        ? `Promedio ${qAvg} / 100 · Tiene quiz a repetir (<${PASS_QUIZ} o correo externo)`
        : `Promedio ${qAvg} / 100 (meta ≥${PASS_QUIZ})`
    });
  }

  if (mAvg != null && mAvg < 80) {
    issues.push({
      severity: mAvg < 65 ? 92 : 66,
      area: "Métricas operativas (AP %, DTS, 1st Movement)",
      detail: `Promedio ${mAvg} / 100 en métricas diarias`
    });
  }

  if (aAvg != null && aAvg < PASS_AUDIT) {
    issues.push({
      severity: 72,
      area: "Auditorías de proceso",
      detail: `Promedio ${aAvg} / 100 (meta ≥${PASS_AUDIT})`
    });
  }

  if (!issues.length) {
    if (attPct == null && mAvg == null && qAvg == null && aAvg == null && incCount === 0) {
      return {
        area: "Sin datos suficientes",
        detail: "Aún no hay registros suficientes para evaluar áreas de mejora"
      };
    }
    return {
      area: "Sin área crítica pendiente",
      detail: "Mantiene buen desempeño en asistencia, evaluaciones y operación"
    };
  }

  issues.sort((x, y) => y.severity - x.severity);
  const top = issues[0];
  const extras = issues.slice(1).map(x => x.area);
  return {
    area: top.area,
    detail: extras.length ? `${top.detail} · También revisar: ${extras.join(", ")}` : top.detail
  };
}

function getSummaryRows() {
  const totalDays = ACTIVE_DAYS.length;
  const rows = TRAINEES.map((name, idx) => {
    let p = 0, a = 0, hrs = 0;
    for (const d of ACTIVE_DAYS) {
      const st = getStatus(d, idx);
      if (st === "present") p++; else if (st === "absent") a++;
      hrs += effectiveHours(d, idx);
    }
    const attPct = p + a ? Math.round((p / (p + a)) * 100) : null;
    const mAvg = avg(suiteState.metrics.filter(x => x.traineeIdx === idx && isAllowedMetricRecord(x)).map(x => x.score));
    const aAvg = avg(suiteState.audits.filter(x => x.traineeIdx === idx).map(x => x.score));
    const tQuizzes = suiteState.quizzes.filter(x => x.traineeIdx === idx);
    const qAvg = avg(tQuizzes.map(x => x.score));
    const hasRetake = tQuizzes.some(x => !evaluateQuizItem(x).approved);
    const tIncidents = suiteState.incidents.filter(x => x.traineeIdx === idx);
    const incCount = tIncidents.length;
    const sopYesCount = tIncidents.filter(x => (x.sopViolation || parseSopViolation(x.severity)) === "Yes").length;

    const parts = [attPct, mAvg, aAvg, qAvg].filter(v => v != null);
    const index = parts.length ? Number((parts.reduce((x, y) => x + y, 0) / parts.length).toFixed(1)) : null;

    let risk = ["Sin datos", "pill-pending"];
    if (index != null) {
      if (incCount >= 3 || (attPct != null && attPct < 75) || index < 70) risk = ["Área de oportunidad", "pill-high"];
      else if (incCount >= 1 || (attPct != null && attPct < 90) || index < 85) risk = ["Seguimiento", "pill-med"];
      else risk = ["Óptimo", "pill-good"];
    }

    const improvement = buildImprovementAreaForTrainee({
      attPct, p, a, mAvg, aAvg, qAvg, incCount, sopYesCount, hasRetake
    });

    return {
      name, p, a, totalDays, hrs: Number(hrs.toFixed(1)), attPct, mAvg, aAvg, qAvg, incCount, index, risk, improvement
    };
  });

  const sortBy = $("summarySort")?.value || "index";
  const keyMap = {
    index: r => r.index ?? -1,
    attendance: r => r.attPct ?? -1,
    hours: r => r.hrs,
    metrics: r => r.mAvg ?? -1,
    audits: r => r.aAvg ?? -1,
    quizzes: r => r.qAvg ?? -1,
    incidents: r => r.incCount
  };
  const getter = keyMap[sortBy] || keyMap.index;
  rows.sort((x, y) => {
    const rankDiff = (STATUS_RANK[x.risk[0]] ?? 99) - (STATUS_RANK[y.risk[0]] ?? 99);
    if (rankDiff !== 0) return rankDiff;
    return getter(y) - getter(x) || x.name.localeCompare(y.name);
  });
  return rows;
}

function renderSummary() {
  const totalDays = ACTIVE_DAYS.length;
  const rows = getSummaryRows();

  const indices = rows.map(r => r.index).filter(v => v != null);
  const attPcts = rows.map(r => r.attPct).filter(v => v != null);
  if ($("kpiSumIndex")) $("kpiSumIndex").textContent = fmtScore(avg(indices));
  if ($("kpiSumAtt")) $("kpiSumAtt").textContent = attPcts.length ? `${avg(attPcts)}%` : "—";
  if ($("kpiSumInc")) $("kpiSumInc").textContent = suiteState.incidents.length;
  if ($("kpiSumRisk")) $("kpiSumRisk").textContent = rows.filter(r => r.risk[0] === "Área de oportunidad").length;

  fillTable("#summaryTable", 10, rows.map(r => `<tr>
    <td>${esc(r.name)}</td>
    <td>${r.attPct == null ? "—" : `${r.attPct}%`}</td>
    <td>${r.p}/${totalDays}</td>
    <td>${r.a}</td>
    <td><strong>${r.hrs}h</strong></td>
    <td>${fmtScore(r.mAvg)}</td>
    <td>${fmtScore(r.aAvg)}</td>
    <td>${fmtScore(r.qAvg)}</td>
    <td>${r.incCount}</td>
    <td><span class="status-pill ${r.risk[1]}">${esc(r.risk[0])}</span></td>
  </tr>`), "Sin datos para mostrar.");

  if ($("improvementSummaryCount")) {
    $("improvementSummaryCount").textContent = `${rows.length} trainees`;
  }

  fillTable(
    "#improvementSummaryTable",
    4,
    rows.map(r => `<tr>
      <td>${esc(r.name)}</td>
      <td><strong>${esc(r.improvement.area)}</strong></td>
      <td>${esc(r.improvement.detail)}</td>
      <td><span class="status-pill ${r.risk[1]}">${esc(r.risk[0])}</span></td>
    </tr>`),
    "Sin áreas de mejora para mostrar."
  );
}

$("summarySort")?.addEventListener("change", renderSummary);

/* =========================================================
   EVENTOS GLOBALES, EXPORTACIÓN CONTEXTUAL Y ARRANQUE
   ========================================================= */
const TAB_RENDERERS = { attendance: renderAttendance, metrics: renderMetrics, incidents: renderIncidents, audits: renderAudits, quizzes: renderQuizzes, summary: renderSummary };
function renderTab(tab) { (TAB_RENDERERS[tab] || renderAttendance)(); }
function renderAll() { renderHeroRing(); updateExportButtonLabel(); renderTab(activeTab); if (activeTab !== "attendance") renderAttendance(); }

function populateSelects() {
  if ($("daySelect")) {
    $("daySelect").innerHTML = ACTIVE_DAYS.map(d => `<option value="${d}">${dayLabel(d)}</option>`).join("");
    $("daySelect").value = String(activeDay);
  }
  const opts = TRAINEES.map((n, i) => `<option value="${i}">${esc(n)}</option>`).join("");
  const dayOpts = ACTIVE_DAYS.map(d => `<option value="${d}">${dayLabel(d)}</option>`).join("");
  ["auditTrainee"].forEach(id => {
    const el = $(id);
    if (el) el.innerHTML = opts;
  });
  ["auditDay"].forEach(id => {
    const el = $(id);
    if (el) { el.innerHTML = dayOpts; el.value = String(activeDay); }
  });
  if ($("incidentFilterTrainee")) {
    $("incidentFilterTrainee").innerHTML = `<option value="ALL">Todos los new hires</option>${opts}`;
  }
}

$("daySelect")?.addEventListener("change", e => {
  activeDay = Number(e.target.value);
  ["auditDay"].forEach(id => {
    const el = $(id);
    if (el) el.value = String(activeDay);
  });
  renderAll();
});

$("searchInput")?.addEventListener("input", renderAttendance);
$("filterSelect")?.addEventListener("change", renderAttendance);
$("syncSheetsBtn")?.addEventListener("click", () => syncSheets(false));
document.querySelector(".tabs-bar")?.addEventListener("click", e => {
  const btn = e.target.closest(".tab-btn");
  if (btn) setTab(btn.dataset.tab);
});

$("rosterGrid")?.addEventListener("click", e => {
  const btn = e.target.closest("button[data-act]");
  if (btn) setStatus(activeDay, Number(btn.dataset.idx), btn.dataset.act);
});

const hoursModal = $("hoursModal");
$("calendarBody")?.addEventListener("click", e => {
  const cell = e.target.closest(".editable-cell");
  if (!cell || !hoursModal) return;
  const st = cell.dataset.status || getStatus(Number(cell.dataset.day), Number(cell.dataset.idx));
  if (st !== "present") {
    toast("Solo puedes editar la hora de llegada en celdas de asistencia (verde)");
    return;
  }
  const day = Number(cell.dataset.day), idx = Number(cell.dataset.idx), curTime = getTime(day, idx);
  if ($("hoursModalDay")) $("hoursModalDay").value = day;
  if ($("hoursModalIdx")) $("hoursModalIdx").value = idx;
  if ($("hoursModalTitle")) $("hoursModalTitle").textContent = `Hora de llegada · ${TRAINEES[idx]}`;
  if ($("hoursModalSub")) $("hoursModalSub").textContent = `${dayLabel(day)} · Formato HH:MM o HH:MM:SS (no borra tus horas registradas)`;
  const input = $("hoursModalInput");
  if (input) {
    input.type = "text";
    input.step = "";
    input.min = "";
    input.max = "";
    input.placeholder = "Ej. 14:15 o 14:15:00";
    input.value = curTime || "";
  }
  hoursModal.showModal();
  input?.focus();
});

$("hoursModalForm")?.addEventListener("submit", e => {
  e.preventDefault();
  const day = Number($("hoursModalDay")?.value), idx = Number($("hoursModalIdx")?.value), raw = ($("hoursModalInput")?.value || "").trim();
  if (raw === "") {
    setArrivalTime(day, idx, null);
    hoursModal?.close();
    toast("Hora de llegada limpiada (horas conservadas)");
    return;
  }
  const formatted = normalizeTimeInput(raw);
  if (!formatted) return toast("Usa formato HH:MM o HH:MM:SS (ej. 14:15)");
  setArrivalTime(day, idx, formatted);
  hoursModal?.close();
  toast("Hora de llegada guardada y enviada a la nube");
});

$("hoursModalClear")?.addEventListener("click", () => {
  setArrivalTime(Number($("hoursModalDay")?.value), Number($("hoursModalIdx")?.value), null);
  hoursModal?.close();
  toast("Se limpió la hora de llegada (horas conservadas)");
});

$("hoursModalCancel")?.addEventListener("click", () => hoursModal?.close());

document.addEventListener("click", e => {
  const btn = e.target.closest("button[data-del-sec]");
  if (!btn) return;
  const label = btn.dataset.delLabel || "registro";
  removeItem(btn.dataset.delSec, btn.dataset.delId, `${label[0].toUpperCase() + label.slice(1)} eliminado`);
});

$("resetDayBtn")?.addEventListener("click", () => {
  delete state.attendance[activeDay];
  delete state.hours[activeDay];
  TRAINEES.forEach((_, idx) => markDirty("attendance", `${activeDay}_${idx}`, true));
  renderAll();
  syncSave(`Se limpió ${dayLabel(activeDay)}`);
});

const csvCell = v => `"${String(v ?? "").replace(/"/g, '""')}"`;

function downloadCsv(filename, headers, rows) {
  const lines = [headers.map(csvCell).join(","), ...rows.map(r => r.map(csvCell).join(","))];
  const blob = new Blob(["\uFEFF" + lines.join("\n")], { type: "text/csv;charset=utf-8;" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
  URL.revokeObjectURL(a.href);
}

$("exportCsvBtn")?.addEventListener("click", () => {
  if (activeTab === "incidents") {
    const filtered = getFilteredIncidents();
    const dayTag = ($("incidentFilterDay")?.value || "ALL").replace(/[^a-z0-9_-]+/gi, "_");
    const typeTag = ($("incidentFilterType")?.value || "ALL").replace(/[^a-z0-9_-]+/gi, "_");
    const sopTag = ($("incidentFilterSop")?.value || "ALL").replace(/[^a-z0-9_-]+/gi, "_");
    downloadCsv(
      `incidentes_filtrados_${dayTag}_${typeTag}_${sopTag}.csv`,
      ["Fecha", "New hire", "ERP Criteria", "Escalation", "SOP Violation", "Ticket", "Detalle"],
      filtered.map(i => [
        i.createdLabel || dayLabel(i.day),
        i.traineeIdx >= 0 && TRAINEES[i.traineeIdx] ? TRAINEES[i.traineeIdx] : (i.rawOperatorLabel || "Desconocido"),
        i.type || "",
        i.escalation || "",
        i.sopViolation || parseSopViolation(i.severity),
        i.issueKey || extractIssueKey(i.description),
        i.description || ""
      ])
    );
    toast(`CSV de incidentes exportado (${filtered.length} filas)`);
    return;
  }

  if (activeTab === "metrics") {
    const { matrixRows } = getFilteredMetrics();
    const rows = deduplicateMetricItems(matrixRows);
    const dayTag = $("metricDayFilter")?.value || "ALL";
    downloadCsv(
      `metricas_dic_${dayTag}.csv`,
      ["Día", "Correo", ...METRIC_MATRIX_COLUMNS.map(c => c.header), "Score (0-100)"],
      rows.map(m => [
        dayLabel(m.day),
        m.email || (TRAINEES[m.traineeIdx] || "—"),
        ...METRIC_MATRIX_COLUMNS.map(c => m.matrixValues?.[c.key] ?? "—"),
        m.score ?? ""
      ])
    );
    toast(`CSV de métricas exportado (${rows.length} filas)`);
    return;
  }

  if (activeTab === "audits") {
    downloadCsv(
      `auditorias_${YEAR}_12.csv`,
      ["Día", "New hire", "Proceso", "Calificación", "Estado", "Observaciones"],
      suiteState.audits.map(x => [
        dayLabel(x.day),
        TRAINEES[x.traineeIdx] || "—",
        x.process,
        x.score,
        x.score >= PASS_AUDIT ? "Aprobado" : "Refuerzo",
        x.note || ""
      ])
    );
    toast(`CSV de auditorías exportado (${suiteState.audits.length} filas)`);
    return;
  }

  if (activeTab === "quizzes") {
    downloadCsv(
      `quizzes_${YEAR}_12.csv`,
      ["Día", "New hire", "Correo", "Tema", "Calificación", "Estado"],
      suiteState.quizzes.map(x => {
        const ev = evaluateQuizItem(x);
        return [
          dayLabel(x.day),
          TRAINEES[x.traineeIdx] || "Correo no identificado",
          ev.email || "",
          x.topic,
          x.score,
          ev.statusLabel
        ];
      })
    );
    toast(`CSV de quizzes exportado (${suiteState.quizzes.length} filas)`);
    return;
  }

  if (activeTab === "summary") {
    const rows = getSummaryRows();
    downloadCsv(
      `resumen_general_${YEAR}_12.csv`,
      ["New hire", "Asistencia %", "Asistió", "Días", "Faltas", "Total h", "Métricas", "Auditorías", "Quizzes", "Incidentes", "Índice", "Estatus", "Área principal de mejora", "Detalle"],
      rows.map(r => [
        r.name,
        r.attPct == null ? "" : `${r.attPct}%`,
        r.p,
        r.totalDays,
        r.a,
        r.hrs,
        r.mAvg ?? "",
        r.aAvg ?? "",
        r.qAvg ?? "",
        r.incCount,
        r.index ?? "",
        r.risk[0],
        r.improvement.area,
        r.improvement.detail
      ])
    );
    toast(`CSV de resumen exportado (${rows.length} filas)`);
    return;
  }

  const lines = [["New hire", ...ACTIVE_DAYS.map(d => `${dayLabel(d)} (estado)`), ...ACTIVE_DAYS.map(d => `${dayLabel(d)} (horas)`), "Total horas"].map(csvCell).join(",")];
  TRAINEES.forEach((name, idx) => {
    let sum = 0;
    const sts = ACTIVE_DAYS.map(d => getStatus(d, idx));
    const hrs = ACTIVE_DAYS.map(d => { const h = effectiveHours(d, idx); sum += h; return h; });
    lines.push([name, ...sts, ...hrs, Number(sum.toFixed(1))].map(csvCell).join(","));
  });
  const blob = new Blob(["\uFEFF" + lines.join("\n")], { type: "text/csv;charset=utf-8;" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `asistencia_new_hire_serve_${YEAR}_12.csv`;
  a.click();
  URL.revokeObjectURL(a.href);
  toast("CSV de asistencia exportado");
});

/* =========================================================
   CARGA INICIAL Y ACTUALIZACIÓN DE HORAS COMPLETADAS (8.5h)
   ========================================================= */
function normalizeCompletedShiftHours() {
  let updated = false;
  for (const [dStr, hrsMap] of Object.entries(state.hours || {})) {
    const day = Number(dStr);
    for (const [idxStr, h] of Object.entries(hrsMap || {})) {
      const idx = Number(idxStr);
      if (Number(h) === 8) {
        state.hours[day][idx] = MAX_HOURS;
        markDirty("attendance", `${day}_${idx}`);
        updated = true;
      }
    }
  }
  return updated;
}

function seedInitialAttendanceFromImages() {
  const hasAnyAtt = Object.keys(state.attendance || {}).length > 0;
  const hasAnyHrs = Object.keys(state.hours || {}).length > 0;
  if (hasAnyAtt || hasAnyHrs) {
    if (normalizeCompletedShiftHours()) persistLocal();
    return;
  }

  const entries = [
    // dic 7
    [7, 0, "present", "14:00:00", 8.5], [7, 1, "present", "14:00:00", 8.5], [7, 2, "present", "14:00:00", 8.5],
    [7, 3, "present", "14:00:00", 8.5], [7, 4, "present", "14:00:00", 8.5], [7, 5, "present", "14:00:00", 8.5],
    [7, 6, "present", "14:00:00", 8.5], [7, 7, "present", "14:00:00", 8.5], [7, 8, "present", "14:00:00", 8.5],
    [7, 9, "present", "14:00:00", 8.5], [7, 10, "present", "14:00:00", 8.5], [7, 11, "present", "14:00:00", 8.5],
    [7, 12, "present", "14:00:00", 8.5], [7, 13, "present", "14:00:00", 8.5], [7, 14, "present", "14:00:00", 8.5],
    [7, 15, "present", "14:00:00", 8.5], [7, 16, "present", "14:00:00", 8.5], [7, 17, "present", "14:00:00", 8.5],
    [7, 18, "present", "14:00:00", 8.5],

    // dic 8
    [8, 0, "present", "13:54:01", 8.5], [8, 1, "absent", null, 0], [8, 2, "present", "13:54:03", 8.5],
    [8, 3, "present", "14:19:08", 8.5], [8, 4, "present", "14:04:10", 8.5], [8, 5, "present", "14:04:24", 8.5],
    [8, 6, "present", "14:04:04", 8.5], [8, 7, "present", "14:04:59", 8.5], [8, 8, "present", "14:28:07", 8.5],
    [8, 9, "present", "14:50:43", 7.7], [8, 10, "absent", null, 0], [8, 11, "present", "14:05:08", 8.5],
    [8, 12, "present", "14:04:16", 8.5], [8, 13, "present", "14:04:33", 8.5], [8, 14, "present", "14:32:59", 8.5],
    [8, 15, "present", "14:03:46", 8.5], [8, 16, "present", "14:37:01", 7.9], [8, 17, "present", "14:32:53", 8.5],
    [8, 18, "present", "14:03:40", 8.5], [8, 19, "absent", null, 0],

    // dic 9
    [9, 0, "present", "17:12:16", 5.3], [9, 1, "present", "17:12:19", 5.3], [9, 2, "present", "17:12:25", 5.3],
    [9, 3, "present", "17:12:29", 5.3], [9, 4, "present", "17:12:34", 5.3], [9, 5, "present", "17:12:40", 5.3],
    [9, 6, "present", "17:13:48", 5.3], [9, 7, "present", "17:12:49", 5.3], [9, 8, "present", "17:12:53", 5.3],
    [9, 9, "absent", null, 0], [9, 10, "absent", null, 0], [9, 11, "present", "17:13:08", 5.3],
    [9, 12, "present", "17:13:12", 5.3], [9, 13, "present", "17:13:12", 5.3], [9, 14, "present", "17:13:18", 5.3],
    [9, 15, "present", "17:11:34", 5.3], [9, 16, "present", "17:13:25", 5.3], [9, 17, "present", "17:13:29", 5.3],
    [9, 18, "present", "17:13:33", 5.3], [9, 19, "absent", null, 0],

    // dic 10
    [10, 0, "present", "15:15:34", 7.2], [10, 1, "absent", null, 0], [10, 2, "present", "15:15:43", 7.2],
    [10, 3, "present", "15:17:18", 7.2], [10, 4, "present", "15:16:25", 7.2], [10, 5, "present", "15:15:50", 7.2],
    [10, 6, "present", "15:16:23", 7.2], [10, 7, "present", "15:15:05", 7.3], [10, 8, "present", "15:15:08", 7.3],
    [10, 9, "present", "15:17:50", 7.2], [10, 10, "absent", null, 0], [10, 11, "present", "15:14:39", 7.3],
    [10, 12, "present", "17:53:06", 4.6], [10, 13, "present", "15:15:56", 7.2], [10, 14, "present", "15:17:24", 7.2],
    [10, 15, "present", "15:17:06", 7.2], [10, 16, "present", "15:15:23", 7.2], [10, 17, "present", "15:14:51", 7.3],
    [10, 18, "present", "15:16:45", 7.2], [10, 19, "absent", null, 0],

    // dic 11
    [11, 0, "present", "15:01:02", 7.5], [11, 1, "present", "14:10:25", 8.5], [11, 2, "present", "14:10:28", 8.5],
    [11, 3, "present", "14:10:33", 8.5], [11, 4, "present", "14:10:37", 8.5], [11, 5, "present", "14:38:14", 7.9],
    [11, 6, "present", "14:10:46", 8.5], [11, 7, "present", "14:10:50", 8.5], [11, 8, "present", "14:10:54", 8.5],
    [11, 10, "present", "14:11:02", 8.5], [11, 11, "present", "14:11:06", 8.5], [11, 12, "present", "14:11:10", 8.5],
    [11, 13, "present", "14:18:29", 8.5], [11, 14, "present", "14:37:39", 7.9], [11, 15, "absent", null, 0],
    [11, 16, "present", "14:11:26", 8.5], [11, 17, "present", "14:11:29", 8.5], [11, 18, "absent", null, 0],
    [11, 19, "absent", null, 0],

    // dic 14
    [14, 0, "present", "14:10:02", 8.5], [14, 1, "present", "17:00:00", 5.5], [14, 2, "present", "14:10:10", 8.5],
    [14, 4, "present", "14:10:20", 8.5], [14, 5, "present", "14:10:24", 8.5], [14, 6, "present", "14:10:29", 8.5],
    [14, 7, "present", "14:10:33", 8.5], [14, 8, "present", "14:10:36", 8.5], [14, 11, "present", "14:10:48", 8.5],
    [14, 12, "present", "14:10:51", 8.5], [14, 13, "present", "14:10:54", 8.5], [14, 14, "present", "14:49:58", 7.7],
    [14, 15, "present", "14:41:14", 7.8], [14, 16, "present", "14:11:06", 8.5], [14, 17, "present", "14:23:45", 8.5],
    [14, 18, "present", "14:41:12", 7.8], [14, 19, "absent", null, 0],

    // dic 15
    [15, 0, "present", "14:03:16", 8.5], [15, 2, "present", "14:03:26", 8.5], [15, 3, "present", "14:22:59", 8.5],
    [15, 4, "present", "14:03:42", 8.5], [15, 5, "present", "14:03:46", 8.5], [15, 6, "present", "14:03:48", 8.5],
    [15, 7, "present", "14:11:27", 8.5], [15, 8, "present", "14:10:48", 8.5], [15, 11, "present", "14:04:05", 8.5],
    [15, 12, "present", "14:04:09", 8.5], [15, 13, "present", "14:10:45", 8.5], [15, 15, "present", "14:04:22", 8.5],
    [15, 16, "present", "14:04:25", 8.5], [15, 17, "present", "14:26:47", 8.5], [15, 18, "present", "14:04:32", 8.5],
    [15, 19, "absent", null, 0]
  ];

  for (const [day, idx, status, time, hrs] of entries) {
    applyAttendanceRecord(day, idx, status, time, status === "present" && hrs > 0 ? hrs : null, false);
  }
  persistLocal();
}

async function bootApp() {
  populateSelects();
  updateShiftClock();
  setInterval(updateShiftClock, 1000);
  seedInitialAttendanceFromImages();
  renderAll();

  if (CLOUD) {
    try {
      await enqueueCloudTask(async () => {
        await pushDirty();
        await pullCloud();
      });
      seedInitialAttendanceFromImages();
      renderAll();
    } catch {
      // Mantiene datos locales si Supabase aún no tiene tablas o está inaccesible
    }
    startRealtimePolling(POLL_INTERVAL_MS);
  }
  syncSheets(true);
}

bootApp();
