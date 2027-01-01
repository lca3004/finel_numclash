/* local_api.js — NumClash Cloud Backend (Firebase Firestore + localStorage fallback)
 * מסנכרן משתמשים, קודי בתי ספר, טבלת שיאים (תלמידים ובתי ספר), 20 הישגים,
 * סקינים, וניתוח עמודות לוח הכפל בזמן אמת בין כל הטלפונים והמחשבים!
 */
(() => {
  const MAP_DATA = {"world_map": [[1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9], [1, 2, 2, 0, 0, 0, 2, 2, 1, 0, 0, 0, 0, 0, 8, 8, 8, 9, 8, 8, 8, 8, 8, 8, 8, 8, 8, 9], [1, 2, 2, 0, 1, 0, 2, 2, 0, 0, 1, 0, 0, 0, 8, 9, 8, 8, 8, 9, 8, 8, 8, 8, 8, 8, 8, 9], [1, 0, 0, 0, 1, 0, 0, 0, 0, 2, 2, 0, 0, 0, 8, 8, 8, 8, 8, 8, 8, 9, 8, 8, 8, 8, 8, 9], [1, 0, 1, 0, 0, 0, 1, 0, 0, 2, 2, 0, 10, 10, 10, 8, 8, 9, 8, 8, 8, 8, 8, 8, 8, 9, 8, 9], [1, 0, 0, 0, 2, 2, 0, 0, 0, 0, 0, 0, 10, 0, 0, 8, 8, 8, 8, 8, 9, 8, 8, 8, 8, 8, 8, 9], [1, 2, 2, 0, 2, 2, 0, 1, 0, 0, 10, 10, 10, 10, 10, 10, 10, 8, 8, 8, 8, 8, 8, 9, 8, 8, 8, 9], [1, 0, 0, 0, 0, 0, 0, 0, 0, 10, 10, 0, 0, 0, 0, 0, 10, 10, 5, 5, 5, 6, 5, 5, 5, 5, 5, 6], [1, 0, 0, 0, 10, 10, 10, 10, 10, 10, 0, 0, 0, 10, 0, 0, 0, 10, 5, 7, 7, 5, 5, 5, 7, 7, 5, 6], [3, 4, 4, 4, 4, 0, 0, 0, 0, 10, 0, 0, 10, 10, 10, 0, 0, 10, 5, 7, 7, 5, 6, 5, 7, 7, 5, 6], [3, 3, 4, 4, 4, 4, 0, 0, 0, 10, 10, 10, 10, 0, 10, 10, 10, 10, 5, 5, 5, 5, 5, 5, 5, 5, 5, 6], [3, 3, 3, 4, 4, 4, 4, 0, 0, 0, 0, 0, 0, 10, 0, 0, 0, 5, 5, 5, 6, 5, 5, 7, 7, 5, 5, 6], [3, 3, 3, 4, 4, 4, 4, 4, 0, 0, 1, 0, 0, 10, 0, 5, 5, 5, 5, 5, 5, 5, 5, 7, 7, 5, 5, 6], [3, 3, 4, 4, 3, 3, 4, 4, 4, 0, 0, 0, 0, 10, 5, 5, 6, 5, 7, 7, 5, 6, 5, 5, 5, 5, 5, 6], [3, 4, 4, 4, 3, 3, 4, 4, 4, 0, 0, 1, 0, 5, 5, 5, 5, 5, 7, 7, 5, 5, 5, 5, 6, 5, 5, 6], [3, 4, 4, 4, 4, 4, 4, 4, 0, 0, 0, 0, 0, 5, 7, 7, 5, 5, 5, 5, 5, 5, 7, 7, 5, 5, 5, 6], [3, 3, 4, 4, 4, 4, 3, 3, 4, 0, 1, 0, 5, 5, 7, 7, 5, 6, 5, 5, 5, 5, 7, 7, 5, 6, 5, 6], [3, 3, 4, 4, 4, 4, 3, 3, 4, 0, 0, 0, 5, 5, 5, 5, 5, 5, 5, 6, 5, 5, 5, 5, 5, 5, 5, 6], [3, 3, 3, 4, 4, 4, 4, 4, 4, 0, 0, 0, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 6], [3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 1, 1, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6]], "player_start": {"row": 9, "col": 13}, "creatures": [{"id": "c1", "name": "עליף", "element": "עשב", "color": "#16A34A", "max_hearts": 3, "row": 3, "col": 7, "difficulty": 1, "is_boss": false, "zone": "יער", "desc": "יצור יער ידידותי המתחבא בדשא הגבוה."}, {"id": "c2", "name": "מימו", "element": "מים", "color": "#0284C7", "max_hearts": 3, "row": 15, "col": 4, "difficulty": 1, "is_boss": false, "zone": "חוף ואגם", "desc": "יצור מים זריז המשתכשך ליד האגם."}, {"id": "c3", "name": "להבון", "element": "אש", "color": "#EA580C", "max_hearts": 4, "row": 10, "col": 23, "difficulty": 2, "is_boss": false, "zone": "מדבר ולהבה", "desc": "שועל אש שובב במזרח המדברי."}, {"id": "c4", "name": "ברקיק", "element": "ברק", "color": "#EAB308", "max_hearts": 4, "row": 16, "col": 19, "difficulty": 2, "is_boss": false, "zone": "מדבר ולהבה", "desc": "יצור חשמלי מהיר בין הקקטוסים."}, {"id": "c5", "name": "סלעון", "element": "אדמה", "color": "#78716C", "max_hearts": 4, "row": 4, "col": 22, "difficulty": 2, "is_boss": false, "zone": "הרי האבן", "desc": "גולם אבן קשוח עם גבישי ענבר."}, {"id": "boss", "name": "מגה-קלקול (בוס)", "element": "דרקון", "color": "#9333EA", "max_hearts": 5, "row": 2, "col": 25, "difficulty": 3, "is_boss": true, "zone": "מצודת הבוס", "desc": "הדרקון האגדי! מופיע רק לאחר הבסת 5 יצורים שונים."}], "chests": [{"id": "ch2", "column": 2, "row": 7, "col": 11}, {"id": "ch3", "column": 3, "row": 2, "col": 3}, {"id": "ch4", "column": 4, "row": 11, "col": 6}, {"id": "ch5", "column": 5, "row": 5, "col": 13}, {"id": "ch6", "column": 6, "row": 14, "col": 15}, {"id": "ch7", "column": 7, "row": 9, "col": 21}, {"id": "ch8", "column": 8, "row": 3, "col": 16}, {"id": "ch9", "column": 9, "row": 17, "col": 24}], "stations": [{"id": "shop", "kind": "shop", "label": "חנות", "row": 8, "col": 11}, {"id": "heal", "kind": "heal", "label": "ריפוי", "row": 8, "col": 15}]};
  const USERS_KEY = "numclash_users_v1";
  const SESSION_KEY = "numclash_session_v1";
  const DEFAULT_SCHOOL = "RAMON4";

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

  function normalizeSchool(raw) {
    const cleaned = String(raw || DEFAULT_SCHOOL).trim().toUpperCase().replace(/[^A-Z0-9א-ת_-]/g, "");
    return cleaned.slice(0, 12) || DEFAULT_SCHOOL;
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

  function seededUsers() {
    const today = new Date().toISOString().slice(0, 10);
    return [
      {
        id: "player1",
        username: "player1",
        password: "1234",
        role: "child",
        school: DEFAULT_SCHOOL,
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
        school: DEFAULT_SCHOOL,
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

  async function ensureSeedInCloud() {
    if (!firestoreDb) return;
    try {
      const seeds = seededUsers();
      for (const u of seeds) {
        const ref = firestoreDb.collection(USERS_COL).doc(docIdFor(u.username));
        const snap = await ref.get();
        if (!snap.exists) {
          await ref.set(u);
        }
      }
    } catch (_) {}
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
      school: normalizeSchool(u.school),
    };
    // עדכון מקומי מיידי (גיבוי)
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
      school: normalizeSchool(u.school),
      games_played: u.games_played || 0,
      play_time_seconds: u.play_time_seconds || 0,
      score: u.score || 0,
      creatures_captured: u.creatures_captured || 0,
      created_at: u.created_at || "",
      achievements: u.achievements || [],
      achievements_count: (u.achievements || []).length,
      avatar: u.avatar || defaultAvatar(),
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
    if (kind === "reroll") return { type: "reroll", value: null, label: "🔄 מטרה" };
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
        return { user: { id: null, username: "אורח", role: "guest", school: DEFAULT_SCHOOL, games_played: sess.games_played || 0, play_time_seconds: sess.play_time_seconds || 0, score: 0, creatures_captured: 0, achievements: [], avatar: defaultAvatar() } };
      }
      const u = await fetchUserById(sess.user_id);
      return { user: u ? publicUser(u) : null };
    }

    if (url === "/api/login" && method === "POST") {
      const uname = String((body && body.username) || "").trim();
      const pw = String((body && body.password) || "");
      const u = await fetchUserById(uname);
      if (!u || u.password !== pw) throw new Error("שם משתמש או סיסמה שגויים");
      saveSession({ user_id: docIdFor(u.username), role: u.role, school: normalizeSchool(u.school) });
      return { user: publicUser(u) };
    }

    if (url === "/api/register" && method === "POST") {
      const uname = String((body && body.username) || "").trim();
      const pw = String((body && body.password) || "");
      const school = normalizeSchool(body && body.school);
      if (uname.length < 2) throw new Error("שם משתמש קצר מדי");
      if (pw.length < 3) throw new Error("סיסמה קצרה מדי");
      const existing = await fetchUserById(uname);
      if (existing) throw new Error("שם המשתמש כבר קיים");
      const newUser = {
        id: docIdFor(uname),
        username: uname,
        password: pw,
        role: "child",
        school,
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
      saveSession({ user_id: newUser.id, role: "child", school });
      return { user: publicUser(newUser) };
    }

    if (url === "/api/guest" && method === "POST") {
      const guestSess = { user_id: null, role: "guest", school: DEFAULT_SCHOOL, games_played: 0, play_time_seconds: 0 };
      saveSession(guestSess);
      return { user: { id: null, username: "אורח", role: "guest", school: DEFAULT_SCHOOL, games_played: 0, play_time_seconds: 0, score: 0, creatures_captured: 0, achievements: [], avatar: defaultAvatar() } };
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

    if (url === "/api/leaderboard") {
      const users = await fetchAllUsers();
      const children = users.filter((u) => u.role === "child");
      const leaders = children
        .slice()
        .sort((a, b) => (b.score || 0) - (a.score || 0))
        .slice(0, 10)
        .map((u) => ({
          username: u.username,
          school: normalizeSchool(u.school),
          score: u.score || 0,
          creatures_captured: u.creatures_captured || 0,
          play_time_seconds: u.play_time_seconds || 0,
        }));

      // דירוג בתי ספר הוגן לפי ממוצע נקודות לתלמיד!
      const schoolMap = {};
      children.forEach((u) => {
        const code = normalizeSchool(u.school);
        if (!schoolMap[code]) schoolMap[code] = { school: code, students: 0, total_score: 0 };
        schoolMap[code].students += 1;
        schoolMap[code].total_score += (u.score || 0);
      });
      const schools = Object.values(schoolMap)
        .map((s) => ({
          ...s,
          avg_score: s.students > 0 ? Math.round(s.total_score / s.students) : 0,
        }))
        .sort((a, b) => b.avg_score - a.avg_score || b.total_score - a.total_score);

      return { leaders, schools };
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
      const users = await fetchAllUsers();
      const adminUser = sess && sess.user_id ? await fetchUserById(sess.user_id) : null;
      const adminSchool = adminUser ? normalizeSchool(adminUser.school) : DEFAULT_SCHOOL;
      // האדמין צופה רק בתלמידים מאותו קוד בית ספר שלו!
      const filtered = users.filter(
        (u) => normalizeSchool(u.school) === adminSchool && u.role !== "admin"
      );
      return { school: adminSchool, users: filtered.map(publicUser) };
    }

    if (url.startsWith("/api/admin/users/") && method === "DELETE") {
      const id = decodeURIComponent(url.split("/").pop());
      await deleteUserDoc(id);
      return { ok: true };
    }

    return { ok: true };
  }

  window.LocalMathMonAPI = { handle };
})();
