/* local_api.js — NumClash Cloud Backend (Firebase Firestore + localStorage fallback)
 * מסנכרן תלמידים, מורים, כיתות (בית ספר + עיר + שכבה + שם מורה),
 * 4 טבלאות שיאים (שחקנים / כיתות לפי שכבה / בתי ספר / ערים), 20 הישגים,
 * סקינים, וניתוח עמודות לוח הכפל בזמן אמת בין כל הטלפונים והמחשבים!
 */
(() => {
  const MAP_DATA = {"world_map": [[1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9], [1, 2, 2, 0, 0, 0, 2, 2, 1, 0, 0, 0, 0, 0, 8, 8, 8, 9, 8, 8, 8, 8, 8, 8, 8, 8, 8, 9], [1, 2, 2, 0, 1, 0, 2, 2, 0, 0, 1, 0, 0, 0, 8, 9, 8, 8, 8, 9, 8, 8, 8, 8, 8, 8, 8, 9], [1, 0, 0, 0, 1, 0, 0, 0, 0, 2, 2, 0, 0, 0, 8, 8, 8, 8, 8, 8, 8, 9, 8, 8, 8, 8, 8, 9], [1, 0, 1, 0, 0, 0, 1, 0, 0, 2, 2, 0, 10, 10, 10, 8, 8, 9, 8, 8, 8, 8, 8, 8, 8, 9, 8, 9], [1, 0, 0, 0, 2, 2, 0, 0, 0, 0, 0, 0, 10, 0, 0, 8, 8, 8, 8, 8, 9, 8, 8, 8, 8, 8, 8, 9], [1, 2, 2, 0, 2, 2, 0, 1, 0, 0, 10, 10, 10, 10, 10, 10, 10, 8, 8, 8, 8, 8, 8, 9, 8, 8, 8, 9], [1, 0, 0, 0, 0, 0, 0, 0, 0, 10, 10, 0, 0, 0, 0, 0, 10, 10, 5, 5, 5, 6, 5, 5, 5, 5, 5, 6], [1, 0, 0, 0, 10, 10, 10, 10, 10, 10, 0, 0, 0, 10, 0, 0, 0, 10, 5, 7, 7, 5, 5, 5, 7, 7, 5, 6], [3, 4, 4, 4, 4, 0, 0, 0, 0, 10, 0, 0, 10, 10, 10, 0, 0, 10, 5, 7, 7, 5, 6, 5, 7, 7, 5, 6], [3, 3, 4, 4, 4, 4, 0, 0, 0, 10, 10, 10, 10, 0, 10, 10, 10, 10, 5, 5, 5, 5, 5, 5, 5, 5, 5, 6], [3, 3, 3, 4, 4, 4, 4, 0, 0, 0, 0, 0, 0, 10, 0, 0, 0, 5, 5, 5, 6, 5, 5, 7, 7, 5, 5, 6], [3, 3, 3, 4, 4, 4, 4, 4, 0, 0, 1, 0, 0, 10, 0, 5, 5, 5, 5, 5, 5, 5, 5, 7, 7, 5, 5, 6], [3, 3, 4, 4, 3, 3, 4, 4, 4, 0, 0, 0, 0, 10, 5, 5, 6, 5, 7, 7, 5, 6, 5, 5, 5, 5, 5, 6], [3, 4, 4, 4, 3, 3, 4, 4, 4, 0, 0, 1, 0, 5, 5, 5, 5, 5, 7, 7, 5, 5, 5, 5, 6, 5, 5, 6], [3, 4, 4, 4, 4, 4, 4, 4, 0, 0, 0, 0, 0, 5, 7, 7, 5, 5, 5, 5, 5, 5, 7, 7, 5, 5, 5, 6], [3, 3, 4, 4, 4, 4, 3, 3, 4, 0, 1, 0, 5, 5, 7, 7, 5, 6, 5, 5, 5, 5, 7, 7, 5, 6, 5, 6], [3, 3, 4, 4, 4, 4, 3, 3, 4, 0, 0, 0, 5, 5, 5, 5, 5, 5, 5, 6, 5, 5, 5, 5, 5, 5, 5, 6], [3, 3, 3, 4, 4, 4, 4, 4, 4, 0, 0, 0, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 6], [3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 1, 1, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6]], "player_start": {"row": 9, "col": 13}, "creatures": [{"id": "c1", "name": "עליף", "element": "עשב", "color": "#16A34A", "max_hearts": 3, "row": 3, "col": 7, "difficulty": 1, "is_boss": false, "zone": "יער", "desc": "יצור יער ידידותי המתחבא בדשא הגבוה."}, {"id": "c2", "name": "מימו", "element": "מים", "color": "#0284C7", "max_hearts": 3, "row": 15, "col": 4, "difficulty": 1, "is_boss": false, "zone": "חוף ואגם", "desc": "יצור מים זריז המשתכשך ליד האגם."}, {"id": "c3", "name": "להבון", "element": "אש", "color": "#EA580C", "max_hearts": 4, "row": 10, "col": 23, "difficulty": 2, "is_boss": false, "zone": "מדבר ולהבה", "desc": "שועל אש שובב במזרח המדברי."}, {"id": "c4", "name": "ברקיק", "element": "ברק", "color": "#EAB308", "max_hearts": 4, "row": 16, "col": 19, "difficulty": 2, "is_boss": false, "zone": "מדבר ולהבה", "desc": "יצור חשמלי מהיר בין הקקטוסים."}, {"id": "c5", "name": "סלעון", "element": "אדמה", "color": "#78716C", "max_hearts": 4, "row": 4, "col": 22, "difficulty": 2, "is_boss": false, "zone": "הרי האבן", "desc": "גולם אבן קשוח עם גבישי ענבר."}, {"id": "boss", "name": "מגה-קלקול (בוס)", "element": "דרקון", "color": "#9333EA", "max_hearts": 5, "row": 2, "col": 25, "difficulty": 3, "is_boss": true, "zone": "מצודת הבוס", "desc": "הדרקון האגדי! מופיע רק לאחר הבסת 5 יצורים שונים."}], "chests": [{"id": "ch2", "column": 2, "row": 7, "col": 11}, {"id": "ch3", "column": 3, "row": 2, "col": 3}, {"id": "ch4", "column": 4, "row": 11, "col": 6}, {"id": "ch5", "column": 5, "row": 5, "col": 13}, {"id": "ch6", "column": 6, "row": 14, "col": 15}, {"id": "ch7", "column": 7, "row": 9, "col": 21}, {"id": "ch8", "column": 8, "row": 3, "col": 16}, {"id": "ch9", "column": 9, "row": 17, "col": 24}], "stations": [{"id": "shop", "kind": "shop", "label": "חנות", "row": 8, "col": 11}, {"id": "heal", "kind": "heal", "label": "ריפוי", "row": 8, "col": 15}]};
  const USERS_KEY = "numclash_users_v1";
  const CLASSES_KEY = "numclash_classes_v1";
  const SESSION_KEY = "numclash_session_v1";
  const DEFAULT_SCHOOL_CODE = "RAMON4";
  const DEFAULT_SCHOOL_NAME = 'בי"ס רמון';
  const DEFAULT_CITY = "חיפה";
  const DEFAULT_GRADE = "ד'";
  const DEFAULT_TEACHER = "הנהלה";
  const CODE_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

  // הגדרות Firebase לפרויקט numclash
  const FIREBASE_CONFIG = {
    apiKey: "AIzaSyCMJxi_BC2uHNHDKgHYp8eHyo5_d6eaALo",
    authDomain: "numclash-9b75b.firebaseapp.com",
    projectId: "numclash-9b75b",
    storageBucket: "numclash-9b75b.firebasestorage.app",
    messagingSenderId: "183914687564",
    appId: "1:183914687564:web:3bb32eec04f4960f2d58e9",
    measurementId: "G-692HTP57PG"
  };

  let firestoreDb = null;
  try {
    if (window.firebase && window.firebase.initializeApp) {
      if (!window.firebase.apps.length) {
        window.firebase.initializeApp(FIREBASE_CONFIG);
      }
      firestoreDb = window.firebase.firestore();
    }
  } catch (_) {
    firestoreDb = null;
  }

  const USERS_COL = "numclash_users";
  const CLASSES_COL = "numclash_classes";

  function normalizeCode(raw) {
    return String(raw || "").trim().toUpperCase().replace(/[^A-Z0-9א-ת_-]/g, "").slice(0, 12);
  }

  function normalizeLabel(raw) {
    return String(raw || "").trim().replace(/\s+/g, " ");
  }

  function normalizeGroupKey(raw) {
    return normalizeLabel(raw).replace(/["״'׳]/g, "").toLowerCase();
  }

  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function sample(arr, k) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy.slice(0, Math.min(k, copy.length));
  }

  function defaultAvatar() {
    return { shirt: "blue", hat: "cap", skin: "none", owned: ["shirt_blue", "hat_cap", "skin_none"] };
  }

  function defaultUpgrades() {
    return { extra_hearts: 0, coin_bonus: 0, extra_hand: 0 };
  }

  function seededClasses() {
    const today = new Date().toISOString().slice(0, 10);
    return [
      {
        code: DEFAULT_SCHOOL_CODE,
        school_name: DEFAULT_SCHOOL_NAME,
        city: DEFAULT_CITY,
        grade: DEFAULT_GRADE,
        teacher_name: DEFAULT_TEACHER,
        owner_username: "admin",
        created_at: today,
      },
    ];
  }

  function seededUsers() {
    const today = new Date().toISOString().slice(0, 10);
    return [
      {
        id: "player1",
        username: "player1",
        password: "1234",
        role: "child",
        school: DEFAULT_SCHOOL_CODE,
        school_name: DEFAULT_SCHOOL_NAME,
        city: DEFAULT_CITY,
        class_grade: DEFAULT_GRADE,
        teacher_name: DEFAULT_TEACHER,
        games_played: 0,
        play_time_seconds: 0,
        score: 0,
        creatures_captured: 0,
        created_at: today,
        achievements: [],
        avatar: defaultAvatar(),
        column_stats: {},
      },
      {
        id: "admin",
        username: "admin",
        password: "admin123",
        role: "admin",
        school: DEFAULT_SCHOOL_CODE,
        school_name: DEFAULT_SCHOOL_NAME,
        city: DEFAULT_CITY,
        class_grade: DEFAULT_GRADE,
        teacher_name: DEFAULT_TEACHER,
        games_played: 0,
        play_time_seconds: 0,
        score: 0,
        creatures_captured: 0,
        created_at: today,
        achievements: [],
        avatar: defaultAvatar(),
        column_stats: {},
      },
    ];
  }

  function loadLocalClasses() {
    try {
      const raw = localStorage.getItem(CLASSES_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (_) {}
    const s = seededClasses();
    localStorage.setItem(CLASSES_KEY, JSON.stringify(s));
    return s;
  }

  function saveLocalClasses(classes) {
    try { localStorage.setItem(CLASSES_KEY, JSON.stringify(classes)); } catch (_) {}
  }

  function loadLocalUsers() {
    try {
      const raw = localStorage.getItem(USERS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (_) {}
    const s = seededUsers();
    localStorage.setItem(USERS_KEY, JSON.stringify(s));
    return s;
  }

  function saveLocalUsers(users) {
    try { localStorage.setItem(USERS_KEY, JSON.stringify(users)); } catch (_) {}
  }

  function docIdFor(username) {
    return String(username || "").trim().toLowerCase();
  }

  async function ensureSeedClassesInCloud() {
    if (!firestoreDb) return;
    try {
      for (const c of seededClasses()) {
        const ref = firestoreDb.collection(CLASSES_COL).doc(c.code);
        const snap = await ref.get();
        if (!snap.exists) {
          await ref.set(c);
        }
      }
    } catch (_) {}
  }

  async function ensureSeedInCloud() {
    if (!firestoreDb) return;
    try {
      await ensureSeedClassesInCloud();
      for (const u of seededUsers()) {
        const ref = firestoreDb.collection(USERS_COL).doc(docIdFor(u.username));
        const snap = await ref.get();
        if (!snap.exists) {
          await ref.set(u);
        }
      }
    } catch (_) {}
  }

  async function fetchAllClasses() {
    if (firestoreDb) {
      try {
        const snap = await firestoreDb.collection(CLASSES_COL).get();
        if (snap.empty) {
          await ensureSeedClassesInCloud();
          const retry = await firestoreDb.collection(CLASSES_COL).get();
          const list = retry.docs.map((d) => ({ ...d.data(), code: normalizeCode(d.data().code || d.id) }));
          saveLocalClasses(list);
          return list;
        }
        const list = snap.docs.map((d) => ({ ...d.data(), code: normalizeCode(d.data().code || d.id) }));
        saveLocalClasses(list);
        return list;
      } catch (_) {}
    }
    return loadLocalClasses();
  }

  async function fetchClassByCode(rawCode) {
    const code = normalizeCode(rawCode);
    if (!code) return null;
    if (firestoreDb) {
      try {
        const snap = await firestoreDb.collection(CLASSES_COL).doc(code).get();
        if (snap.exists) {
          return { ...snap.data(), code: normalizeCode(snap.data().code || snap.id) };
        }
        if (code === DEFAULT_SCHOOL_CODE) {
          await ensureSeedClassesInCloud();
          const snap2 = await firestoreDb.collection(CLASSES_COL).doc(code).get();
          if (snap2.exists) return { ...snap2.data(), code };
        }
        return null;
      } catch (_) {}
    }
    const local = loadLocalClasses();
    return local.find((c) => normalizeCode(c.code) === code) || null;
  }

  async function upsertClass(classInfo) {
    const code = normalizeCode(classInfo.code);
    const data = { ...classInfo, code };
    const local = loadLocalClasses();
    const idx = local.findIndex((c) => normalizeCode(c.code) === code);
    if (idx >= 0) local[idx] = data;
    else local.push(data);
    saveLocalClasses(local);
    if (firestoreDb) {
      try {
        await firestoreDb.collection(CLASSES_COL).doc(code).set(data, { merge: true });
      } catch (_) {}
    }
    return data;
  }

  function generateUniqueClassCode(existingCodes) {
    const taken = new Set((existingCodes || []).map((c) => normalizeCode(c)));
    for (let attempt = 0; attempt < 50; attempt++) {
      let code = "";
      for (let i = 0; i < 5; i++) {
        code += CODE_ALPHABET[randInt(0, CODE_ALPHABET.length - 1)];
      }
      if (!taken.has(code)) return code;
    }
    return "C" + String(Date.now()).slice(-4);
  }

  async function fetchAllUsers() {
    if (firestoreDb) {
      try {
        const snap = await firestoreDb.collection(USERS_COL).get();
        if (snap.empty) {
          await ensureSeedInCloud();
          const retry = await firestoreDb.collection(USERS_COL).get();
          const list = retry.docs.map((d) => ({ ...d.data(), id: d.id }));
          saveLocalUsers(list);
          return list;
        }
        const list = snap.docs.map((d) => ({ ...d.data(), id: d.id }));
        saveLocalUsers(list);
        return list;
      } catch (_) {}
    }
    return loadLocalUsers();
  }

  async function fetchUserById(idOrUsername) {
    const key = docIdFor(idOrUsername);
    if (!key) return null;
    if (firestoreDb) {
      try {
        const snap = await firestoreDb.collection(USERS_COL).doc(key).get();
        if (snap.exists) {
          return { ...snap.data(), id: snap.id };
        }
        await ensureSeedInCloud();
        const snap2 = await firestoreDb.collection(USERS_COL).doc(key).get();
        if (snap2.exists) return { ...snap2.data(), id: snap2.id };
        return null;
      } catch (_) {}
    }
    const local = loadLocalUsers();
    return local.find((x) => docIdFor(x.username) === key || String(x.id) === String(idOrUsername)) || null;
  }

  async function upsertUser(u) {
    const key = docIdFor(u.username);
    const data = {
      ...u,
      id: key,
      school: normalizeCode(u.school),
    };
    const local = loadLocalUsers();
    const idx = local.findIndex((x) => docIdFor(x.username) === key);
    if (idx >= 0) local[idx] = data;
    else local.push(data);
    saveLocalUsers(local);

    if (firestoreDb) {
      try {
        await firestoreDb.collection(USERS_COL).doc(key).set(data, { merge: true });
      } catch (_) {}
    }
    return data;
  }

  async function deleteUserDoc(idOrUsername) {
    const key = docIdFor(idOrUsername);
    const local = loadLocalUsers().filter((x) => !(docIdFor(x.username) === key && x.role !== "admin"));
    saveLocalUsers(local);
    if (firestoreDb) {
      try {
        await firestoreDb.collection(USERS_COL).doc(key).delete();
      } catch (_) {}
    }
  }

  function loadSession() {
    try {
      return JSON.parse(localStorage.getItem(SESSION_KEY) || "null");
    } catch (_) {
      return null;
    }
  }

  function saveSession(sess) {
    if (!sess) localStorage.removeItem(SESSION_KEY);
    else localStorage.setItem(SESSION_KEY, JSON.stringify(sess));
  }

  function buildColumnAnalysis(colStats) {
    const entries = Object.entries(colStats || {})
      .map(([col, st]) => {
        const total = (st.correct || 0) + (st.wrong || 0);
        const acc = total > 0 ? Math.round(((st.correct || 0) / total) * 100) : 0;
        return { column: Number(col), correct: st.correct || 0, wrong: st.wrong || 0, total, accuracy: acc };
      })
      .filter((e) => e.total > 0);
    if (entries.length === 0) {
      return { strong: [], weak: [], recommendation: "אין עדיין נתוני תרגול" };
    }
    const strong = entries.filter((e) => e.accuracy >= 80).map((e) => `×${e.column} (${e.accuracy}%)`);
    const weakEntries = entries.filter((e) => e.accuracy < 70).sort((a, b) => a.accuracy - b.accuracy);
    const weak = weakEntries.map((e) => `×${e.column} (${e.accuracy}%)`);
    const recommendation = weakEntries.length
      ? `מומלץ לתרגל עוד את כפולות ×${weakEntries[0].column}`
      : "שליטה מצוינת בכל העמודות שתורגלו!";
    return { strong, weak, recommendation };
  }

  function publicUser(u) {
    return {
      id: docIdFor(u.username),
      username: u.username,
      role: u.role || "child",
      school: normalizeCode(u.school),
      school_name: normalizeLabel(u.school_name),
      city: normalizeLabel(u.city),
      class_grade: normalizeLabel(u.class_grade),
      teacher_name: normalizeLabel(u.teacher_name),
      games_played: u.games_played || 0,
      play_time_seconds: u.play_time_seconds || 0,
      score: u.score || 0,
      creatures_captured: u.creatures_captured || 0,
      created_at: u.created_at || "",
      achievements: u.achievements || [],
      achievements_count: (u.achievements || []).length,
      avatar: u.avatar || defaultAvatar(),
      upgrades: { ...defaultUpgrades(), ...(u.upgrades || {}) },
      column_stats: u.column_stats || {},
      analysis: buildColumnAnalysis(u.column_stats),
    };
  }

  function makeNumberCard(v) {
    return { type: "number", value: v, label: String(v) };
  }

  function makeSpecialCard(kind) {
    if (kind === "joker") return { type: "joker", value: null, label: "🃏" };
    if (kind === "double_dmg") {
      const v = randInt(2, 9);
      return { type: "double_dmg", value: v, label: `${v} ⚡×2` };
    }
    if (kind === "reroll") return { type: "reroll", value: null, label: "🎲 החלף מטרה" };
    return makeNumberCard(randInt(2, 9));
  }

  function generateStarterCards(count = 6) {
    const nums = sample([2, 3, 4, 5, 6, 7, 8, 9], Math.max(2, count - 2));
    return [...nums.map(makeNumberCard), makeSpecialCard("joker"), makeSpecialCard("double_dmg")];
  }

  function generateRewardCards(column, count = 3) {
    const pool = [column, ...sample([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], Math.max(1, count - 1))];
    const shuffled = sample(pool, pool.length);
    const cards = [];
    const specialKind = ["joker", "double_dmg", "reroll"][randInt(0, 2)];
    if (column >= 6 || Math.random() < 0.4) {
      cards.push(makeSpecialCard(specialKind));
      shuffled.slice(0, count - 1).forEach((v) => cards.push(makeNumberCard(v)));
    } else {
      shuffled.slice(0, count).forEach((v) => cards.push(makeNumberCard(v)));
    }
    return cards;
  }

  function generateColumnQuestions(column, count = 3, gradeLevel = "3-4") {
    const mults = sample([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], Math.min(count, 10));
    if (gradeLevel === "1-2") {
      return mults.map((m) =>
        Math.random() < 0.6
          ? { prompt: `${column} + ${m} = ?`, answer: column + m, column }
          : { prompt: `${column + m} - ${column} = ?`, answer: m, column }
      );
    }
    if (gradeLevel === "5-6") {
      return mults.map((m, idx) => {
        if (idx % 2 === 0) return { prompt: `${column * m} ÷ ${column} = ?`, answer: m, column };
        const extra = randInt(2, 9);
        return { prompt: `${extra} + ${column} × ${m} = ?`, answer: extra + column * m, column };
      });
    }
    return mults.map((m) => ({ prompt: `${column} × ${m} = ?`, answer: column * m, column, multiplier: m }));
  }

  function generateSolvableTarget(handValues, difficulty = 1, gradeLevel = "3-4", forceThree = false) {
    if (!handValues || handValues.length < 2) {
      const v = handValues && handValues[0] != null ? handValues[0] : 5;
      return [v, String(v)];
    }
    const useThree = forceThree || (difficulty >= 3 && handValues.length >= 3) || (gradeLevel === "5-6" && difficulty >= 2 && handValues.length >= 3);
    const k = useThree && handValues.length >= 3 ? 3 : 2;
    const chosen = sample(handValues, k);
    if (k === 2) {
      const [a, b] = chosen;
      const ops = gradeLevel === "1-2" ? ["+"] : ["+", "*"];
      if (a !== b) ops.push("-");
      const op = ops[randInt(0, ops.length - 1)];
      if (op === "-") {
        const hi = Math.max(a, b), lo = Math.min(a, b);
        return [hi - lo, `${hi} - ${lo}`];
      }
      if (op === "+") return [a + b, `${a} + ${b}`];
      return [a * b, `${a} × ${b}`];
    }
    const [a, b, c] = chosen;
    if (gradeLevel === "1-2") return [a + b + c, `${a} + ${b} + ${c}`];
    const patterns = [
      [a * b + c, `${a} × ${b} + ${c}`],
      [a + b + c, `${a} + ${b} + ${c}`],
    ];
    if (a * b > c) patterns.push([a * b - c, `${a} × ${b} - ${c}`]);
    return patterns[randInt(0, patterns.length - 1)];
  }

  function safeEval(expr) {
    const cleaned = String(expr || "").replace(/×/g, "*").replace(/÷/g, "/").trim();
    if (!cleaned || !/^[0-9+\-*/().\s]+$/.test(cleaned)) return null;
    try {
      const val = Function(`"use strict"; return (${cleaned});`)();
      if (typeof val !== "number" || !Number.isFinite(val)) return null;
      return val;
    } catch (_) {
      return null;
    }
  }

  async function handle(url, method = "GET", body = null) {
    const sess = loadSession();

    if (url === "/api/me") {
      if (!sess) return { user: null };
      if (sess.role === "guest") {
        return { user: { id: null, username: "אורח", role: "guest", school: "", games_played: sess.games_played || 0, play_time_seconds: sess.play_time_seconds || 0, score: 0, creatures_captured: 0, achievements: [], avatar: defaultAvatar() } };
      }
      const u = await fetchUserById(sess.user_id);
      return { user: u ? publicUser(u) : null };
    }

    if (url === "/api/class/lookup" && method === "POST") {
      const code = normalizeCode(body && body.code);
      if (!code) return { found: false, class_info: null };
      const info = await fetchClassByCode(code);
      return { found: !!info, class_info: info };
    }

    if (url === "/api/login" && method === "POST") {
      const uname = String((body && body.username) || "").trim();
      const pw = String((body && body.password) || "");
      const u = await fetchUserById(uname);
      if (!u || u.password !== pw) throw new Error("שם משתמש או סיסמה שגויים");
      saveSession({ user_id: docIdFor(u.username), role: u.role, school: normalizeCode(u.school) });
      return { user: publicUser(u) };
    }

    if (url === "/api/register" && method === "POST") {
      const uname = String((body && body.username) || "").trim();
      const pw = String((body && body.password) || "");
      const rawCode = normalizeCode(body && body.school);
      if (uname.length < 2) throw new Error("שם משתמש קצר מדי");
      if (pw.length < 3) throw new Error("סיסמה קצרה מדי");

      let classInfo = null;
      if (rawCode) {
        classInfo = await fetchClassByCode(rawCode);
        if (!classInfo) {
          throw new Error("קוד הכיתה לא נמצא. בדקו עם המורה או השאירו ריק למשחק חופשי");
        }
      }

      const existing = await fetchUserById(uname);
      if (existing) throw new Error("שם המשתמש כבר קיים");

      const newUser = {
        id: docIdFor(uname),
        username: uname,
        password: pw,
        role: "child",
        school: classInfo ? classInfo.code : "",
        school_name: classInfo ? normalizeLabel(classInfo.school_name) : "",
        city: classInfo ? normalizeLabel(classInfo.city) : "",
        class_grade: classInfo ? normalizeLabel(classInfo.grade) : "",
        teacher_name: classInfo ? normalizeLabel(classInfo.teacher_name) : "",
        games_played: 0,
        play_time_seconds: 0,
        score: 0,
        creatures_captured: 0,
        created_at: new Date().toISOString().slice(0, 10),
        achievements: [],
        avatar: defaultAvatar(),
        column_stats: {},
      };
      await upsertUser(newUser);
      saveSession({ user_id: newUser.id, role: "child", school: newUser.school });
      return { user: publicUser(newUser) };
    }

    if (url === "/api/teacher/register" && method === "POST") {
      const uname = String((body && body.username) || "").trim();
      const pw = String((body && body.password) || "");
      const schoolName = normalizeLabel(body && body.school_name);
      const city = "";
      const grade = "";
      const teacherName = normalizeLabel(body && body.teacher_name);

      if (uname.length < 2) throw new Error("שם משתמש קצר מדי");
      if (pw.length < 3) throw new Error("סיסמה קצרה מדי");
      if (schoolName.length < 2) throw new Error("נא להזין שם בית ספר");
      if (teacherName.length < 2) throw new Error("נא להזין שם מורה / כיתה");

      const existing = await fetchUserById(uname);
      if (existing) throw new Error("שם המשתמש כבר קיים");

      const allClasses = await fetchAllClasses();
      const code = generateUniqueClassCode(allClasses.map((c) => c.code));
      const today = new Date().toISOString().slice(0, 10);

      const classInfo = {
        code,
        school_name: schoolName,
        city,
        grade,
        teacher_name: teacherName,
        owner_username: uname,
        created_at: today,
      };
      await upsertClass(classInfo);

      const newTeacher = {
        id: docIdFor(uname),
        username: uname,
        password: pw,
        role: "admin",
        school: code,
        school_name: schoolName,
        city,
        class_grade: grade,
        teacher_name: teacherName,
        games_played: 0,
        play_time_seconds: 0,
        score: 0,
        creatures_captured: 0,
        created_at: today,
        achievements: [],
        avatar: defaultAvatar(),
        column_stats: {},
      };
      await upsertUser(newTeacher);
      saveSession({ user_id: newTeacher.id, role: "admin", school: code });
      return { user: publicUser(newTeacher), class_info: classInfo };
    }

    if (url === "/api/guest" && method === "POST") {
      const guestSess = { user_id: null, role: "guest", school: "", games_played: 0, play_time_seconds: 0 };
      saveSession(guestSess);
      return { user: { id: null, username: "אורח", role: "guest", school: "", games_played: 0, play_time_seconds: 0, score: 0, creatures_captured: 0, achievements: [], avatar: defaultAvatar() } };
    }

    if (url === "/api/logout" && method === "POST") {
      saveSession(null);
      return { ok: true };
    }

    if (url === "/api/game/start" && method === "POST") {
      let gamesPlayed = 1;
      if (sess && sess.user_id) {
        const u = await fetchUserById(sess.user_id);
        if (u) {
          u.games_played = (u.games_played || 0) + 1;
          gamesPlayed = u.games_played;
          await upsertUser(u);
        }
      } else if (sess) {
        sess.games_played = (sess.games_played || 0) + 1;
        gamesPlayed = sess.games_played;
        saveSession(sess);
      }
      return {
        world_map: MAP_DATA.world_map,
        player_start: MAP_DATA.player_start,
        creatures: JSON.parse(JSON.stringify(MAP_DATA.creatures)),
        chests: JSON.parse(JSON.stringify(MAP_DATA.chests)),
        stations: JSON.parse(JSON.stringify(MAP_DATA.stations)),
        starter_cards: generateStarterCards(6),
        games_played: gamesPlayed,
      };
    }

    if (url === "/api/heartbeat" && method === "POST") {
      const secs = Math.max(0, Math.min(120, Number((body && body.seconds) || 0)));
      if (sess && sess.user_id) {
        const u = await fetchUserById(sess.user_id);
        if (u) {
          u.play_time_seconds = (u.play_time_seconds || 0) + secs;
          await upsertUser(u);
        }
      } else if (sess) {
        sess.play_time_seconds = (sess.play_time_seconds || 0) + secs;
        saveSession(sess);
      }
      return { ok: true };
    }

    if (url === "/api/chest/questions" && method === "POST") {
      const col = Number((body && body.column) || 2);
      const grade = String((body && body.grade_level) || "3-4");
      return { questions: generateColumnQuestions(col, 3, grade) };
    }

    if (url === "/api/chest/reward" && method === "POST") {
      const col = Number((body && body.column) || 2);
      return { cards: generateRewardCards(col, 3) };
    }

    if (url === "/api/stats/column" && method === "POST") {
      if (sess && sess.user_id) {
        const u = await fetchUserById(sess.user_id);
        if (u) {
          const col = String((body && body.column) || 2);
          const correct = !!(body && body.correct);
          if (!u.column_stats) u.column_stats = {};
          if (!u.column_stats[col]) u.column_stats[col] = { correct: 0, wrong: 0 };
          if (correct) u.column_stats[col].correct += 1;
          else u.column_stats[col].wrong += 1;
          await upsertUser(u);
        }
      }
      return { ok: true };
    }

    if (url === "/api/shop/card" && method === "POST") {
      const kind = String((body && body.kind) || "joker");
      return { card: makeSpecialCard(kind) };
    }

    if (url === "/api/achievements/save" && method === "POST") {
      if (sess && sess.user_id) {
        const u = await fetchUserById(sess.user_id);
        if (u) {
          u.achievements = Array.isArray(body && body.achievements) ? body.achievements.map(String) : [];
          await upsertUser(u);
        }
      }
      return { ok: true };
    }

    if (url === "/api/avatar/save" && method === "POST") {
      if (sess && sess.user_id && body && body.avatar) {
        const u = await fetchUserById(sess.user_id);
        if (u) {
          u.avatar = body.avatar;
          await upsertUser(u);
        }
      }
      return { ok: true };
    }

    if (url === "/api/upgrades/save" && method === "POST") {
      if (sess && sess.user_id && body && body.upgrades) {
        const u = await fetchUserById(sess.user_id);
        if (u) {
          u.upgrades = { ...defaultUpgrades(), ...body.upgrades };
          await upsertUser(u);
        }
      }
      return { ok: true };
    }

    if (url === "/api/leaderboard") {
      const [users, classList] = await Promise.all([fetchAllUsers(), fetchAllClasses()]);
      const classByCode = {};
      classList.forEach((c) => { classByCode[normalizeCode(c.code)] = c; });

      const children = users.filter((u) => u.role === "child");

      // 1. דירוג אישי כללי (כולל שחקנים חופשיים)
      const leaders = children
        .slice()
        .sort((a, b) => (b.score || 0) - (a.score || 0))
        .slice(0, 20)
        .map((u) => {
          const code = normalizeCode(u.school);
          const ci = code ? classByCode[code] : null;
          return {
            username: u.username,
            school: code,
            school_name: (ci && ci.school_name) || u.school_name || "",
            city: (ci && ci.city) || u.city || "",
            class_grade: (ci && ci.grade) || u.class_grade || "",
            score: u.score || 0,
            creatures_captured: u.creatures_captured || 0,
            play_time_seconds: u.play_time_seconds || 0,
          };
        });

      // מקבצים רק ילדים המשויכים לכיתה אמיתית
      const classMap = {};
      const schoolMap = {};
      const cityMap = {};

      children.forEach((u) => {
        const code = normalizeCode(u.school);
        if (!code) return;
        const ci = classByCode[code] || {};
        const schoolName = normalizeLabel(ci.school_name || u.school_name || code);
        const cityName = normalizeLabel(ci.city || u.city || "");
        const gradeName = normalizeLabel(ci.grade || u.class_grade || "");
        const teacherName = normalizeLabel(ci.teacher_name || u.teacher_name || "");
        const score = u.score || 0;

        // 2. כיתות (בנפרד לפי קוד כיתה ושכבה)
        if (!classMap[code]) {
          classMap[code] = {
            code,
            school_name: schoolName,
            city: cityName,
            grade: gradeName,
            teacher_name: teacherName,
            students: 0,
            total_score: 0,
          };
        }
        classMap[code].students += 1;
        classMap[code].total_score += score;

        // 3. בתי ספר (מאחד את כל הכיתות באותו בית ספר ועיר)
        const sKey = `${normalizeGroupKey(schoolName)}|${normalizeGroupKey(cityName)}`;
        if (!schoolMap[sKey]) {
          schoolMap[sKey] = {
            school_name: schoolName,
            city: cityName,
            class_codes: new Set(),
            students: 0,
            total_score: 0,
          };
        }
        schoolMap[sKey].class_codes.add(code);
        schoolMap[sKey].students += 1;
        schoolMap[sKey].total_score += score;

        // 4. ערים
        if (cityName) {
          const cKey = normalizeGroupKey(cityName);
          if (!cityMap[cKey]) {
            cityMap[cKey] = {
              city: cityName,
              school_keys: new Set(),
              students: 0,
              total_score: 0,
            };
          }
          cityMap[cKey].school_keys.add(sKey);
          cityMap[cKey].students += 1;
          cityMap[cKey].total_score += score;
        }
      });

      const byAvg = (a, b) => b.avg_score - a.avg_score || b.total_score - a.total_score;

      const classes = Object.values(classMap)
        .map((c) => ({ ...c, avg_score: c.students > 0 ? Math.round(c.total_score / c.students) : 0 }))
        .sort(byAvg);

      const schools = Object.values(schoolMap)
        .map((s) => ({
          school_name: s.school_name,
          city: s.city,
          classes_count: s.class_codes.size,
          students: s.students,
          total_score: s.total_score,
          avg_score: s.students > 0 ? Math.round(s.total_score / s.students) : 0,
        }))
        .sort(byAvg);

      const cities = Object.values(cityMap)
        .map((c) => ({
          city: c.city,
          schools_count: c.school_keys.size,
          students: c.students,
          total_score: c.total_score,
          avg_score: c.students > 0 ? Math.round(c.total_score / c.students) : 0,
        }))
        .sort(byAvg);

      return { leaders, schools: classes };
    }

    if (url === "/api/battle/target" && method === "POST") {
      const hand = ((body && body.hand) || []).filter((x) => x !== null).map(Number);
      const diff = Number((body && body.difficulty) || 1);
      const grade = String((body && body.grade_level) || "3-4");
      const forceThree = !!(body && body.force_three_cards);
      const [target, hint] = generateSolvableTarget(hand, diff, grade, forceThree);
      return { target, hint };
    }

    if (url === "/api/battle/evaluate" && method === "POST") {
      const expr = String((body && body.expression) || "");
      const target = Number((body && body.target) || 0);
      const defeated = !!(body && body.defeated);
      const capturedCount = Number((body && body.captured_count) || 0);
      const result = safeEval(expr);
      if (result === null) {
        return { valid: false, hit: false, result: null, error: "ביטוי לא חוקי (בדקו סוגריים או חלוקה באפס)" };
      }
      const hit = Math.abs(result - target) < 1e-6;
      if (hit && sess && sess.user_id) {
        const u = await fetchUserById(sess.user_id);
        if (u) {
          u.score = (u.score || 0) + (defeated ? 150 : 50);
          u.creatures_captured = Math.max(u.creatures_captured || 0, capturedCount);
          await upsertUser(u);
        }
      }
      const displayRes = Number.isInteger(result) ? result : Math.round(result * 100) / 100;
      return { valid: true, hit, result: displayRes };
    }

    if (url === "/api/admin/users" && method === "GET") {
      const [users, adminUser] = await Promise.all([
        fetchAllUsers(),
        sess && sess.user_id ? fetchUserById(sess.user_id) : Promise.resolve(null),
      ]);
      const adminCode = adminUser ? normalizeCode(adminUser.school) : DEFAULT_SCHOOL_CODE;
      const classInfo = (await fetchClassByCode(adminCode)) || {
        code: adminCode,
        school_name: (adminUser && adminUser.school_name) || adminCode,
        city: (adminUser && adminUser.city) || "",
        grade: (adminUser && adminUser.class_grade) || "",
        teacher_name: (adminUser && adminUser.teacher_name) || "",
      };
      // המורה צופה רק בתלמידים מאותו קוד כיתה שלו!
      const filtered = users.filter(
        (u) => normalizeCode(u.school) === adminCode && u.role !== "admin"
      );
      return { school: adminCode, class_info: classInfo, users: filtered.map(publicUser) };
    }

    if (url.startsWith("/api/admin/users/") && method === "DELETE") {
      const id = decodeURIComponent(url.split("/").pop());
      const adminUser = sess && sess.user_id ? await fetchUserById(sess.user_id) : null;
      const targetUser = await fetchUserById(id);
      if (adminUser && targetUser && targetUser.role !== "admin") {
        if (normalizeCode(targetUser.school) === normalizeCode(adminUser.school)) {
          await deleteUserDoc(id);
        }
      }
      return { ok: true };
    }

    return { ok: true };
  }

  window.LocalMathMonAPI = { handle };
})();
