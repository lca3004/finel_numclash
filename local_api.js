/* local_api.js
 * שכבת שרת מקומית (localStorage) עבור GitHub Pages — ללא צורך ב-Python/Flask או Render.
 * תומכת בכל התכונות: התחברות, הרשמה, אורח, שמירת זמן ומשחקים, 20 הישגים,
 * סקינים/מלתחה, ניתוח לוח הכפל, טבלת שיאים ולוח מנהל (admin).
 */
(() => {
  const MAP_DATA = {"world_map": [[1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9], [1, 2, 2, 0, 0, 0, 2, 2, 1, 0, 0, 0, 0, 0, 8, 8, 8, 9, 8, 8, 8, 8, 8, 8, 8, 8, 8, 9], [1, 2, 2, 0, 1, 0, 2, 2, 0, 0, 1, 0, 0, 0, 8, 9, 8, 8, 8, 9, 8, 8, 8, 8, 8, 8, 8, 9], [1, 0, 0, 0, 1, 0, 0, 0, 0, 2, 2, 0, 0, 0, 8, 8, 8, 8, 8, 8, 8, 9, 8, 8, 8, 8, 8, 9], [1, 0, 1, 0, 0, 0, 1, 0, 0, 2, 2, 0, 10, 10, 10, 8, 8, 9, 8, 8, 8, 8, 8, 8, 8, 9, 8, 9], [1, 0, 0, 0, 2, 2, 0, 0, 0, 0, 0, 0, 10, 0, 0, 8, 8, 8, 8, 8, 9, 8, 8, 8, 8, 8, 8, 9], [1, 2, 2, 0, 2, 2, 0, 1, 0, 0, 10, 10, 10, 10, 10, 10, 10, 8, 8, 8, 8, 8, 8, 9, 8, 8, 8, 9], [1, 0, 0, 0, 0, 0, 0, 0, 0, 10, 10, 0, 0, 0, 0, 0, 10, 10, 5, 5, 5, 6, 5, 5, 5, 5, 5, 6], [1, 0, 0, 0, 10, 10, 10, 10, 10, 10, 0, 0, 0, 10, 0, 0, 0, 10, 5, 7, 7, 5, 5, 5, 7, 7, 5, 6], [3, 4, 4, 4, 4, 0, 0, 0, 0, 10, 0, 0, 10, 10, 10, 0, 0, 10, 5, 7, 7, 5, 6, 5, 7, 7, 5, 6], [3, 3, 4, 4, 4, 4, 0, 0, 0, 10, 10, 10, 10, 0, 10, 10, 10, 10, 5, 5, 5, 5, 5, 5, 5, 5, 5, 6], [3, 3, 3, 4, 4, 4, 4, 0, 0, 0, 0, 0, 0, 10, 0, 0, 0, 5, 5, 5, 6, 5, 5, 7, 7, 5, 5, 6], [3, 3, 3, 4, 4, 4, 4, 4, 0, 0, 1, 0, 0, 10, 0, 5, 5, 5, 5, 5, 5, 5, 5, 7, 7, 5, 5, 6], [3, 3, 4, 4, 3, 3, 4, 4, 4, 0, 0, 0, 0, 10, 5, 5, 6, 5, 7, 7, 5, 6, 5, 5, 5, 5, 5, 6], [3, 4, 4, 4, 3, 3, 4, 4, 4, 0, 0, 1, 0, 5, 5, 5, 5, 5, 7, 7, 5, 5, 5, 5, 6, 5, 5, 6], [3, 4, 4, 4, 4, 4, 4, 4, 0, 0, 0, 0, 0, 5, 7, 7, 5, 5, 5, 5, 5, 5, 7, 7, 5, 5, 5, 6], [3, 3, 4, 4, 4, 4, 3, 3, 4, 0, 1, 0, 5, 5, 7, 7, 5, 6, 5, 5, 5, 5, 7, 7, 5, 6, 5, 6], [3, 3, 4, 4, 4, 4, 3, 3, 4, 0, 0, 0, 5, 5, 5, 5, 5, 5, 5, 6, 5, 5, 5, 5, 5, 5, 5, 6], [3, 3, 3, 4, 4, 4, 4, 4, 4, 0, 0, 0, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 6], [3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 1, 1, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6]], "player_start": {"row": 9, "col": 13}, "creatures": [{"id": "c1", "name": "עליף", "element": "עשב", "color": "#16A34A", "max_hearts": 3, "row": 3, "col": 7, "difficulty": 1, "is_boss": false, "zone": "יער", "desc": "יצור יער ידידותי המתחבא בדשא הגבוה."}, {"id": "c2", "name": "מימו", "element": "מים", "color": "#0284C7", "max_hearts": 3, "row": 15, "col": 4, "difficulty": 1, "is_boss": false, "zone": "חוף ואגם", "desc": "יצור מים זריז המשתכשך ליד האגם."}, {"id": "c3", "name": "להבון", "element": "אש", "color": "#EA580C", "max_hearts": 4, "row": 10, "col": 23, "difficulty": 2, "is_boss": false, "zone": "מדבר ולהבה", "desc": "שועל אש שובב במזרח המדברי."}, {"id": "c4", "name": "ברקיק", "element": "ברק", "color": "#EAB308", "max_hearts": 4, "row": 16, "col": 19, "difficulty": 2, "is_boss": false, "zone": "מדבר ולהבה", "desc": "יצור חשמלי מהיר בין הקקטוסים."}, {"id": "c5", "name": "סלעון", "element": "אדמה", "color": "#78716C", "max_hearts": 4, "row": 4, "col": 22, "difficulty": 2, "is_boss": false, "zone": "הרי האבן", "desc": "גולם אבן קשוח עם גבישי ענבר."}, {"id": "boss", "name": "מגה-קלקול (בוס)", "element": "דרקון", "color": "#9333EA", "max_hearts": 5, "row": 2, "col": 25, "difficulty": 3, "is_boss": true, "zone": "מצודת הבוס", "desc": "הדרקון האגדי! מופיע רק לאחר הבסת 5 יצורים שונים."}], "chests": [{"id": "ch2", "column": 2, "row": 7, "col": 11}, {"id": "ch3", "column": 3, "row": 2, "col": 3}, {"id": "ch4", "column": 4, "row": 11, "col": 6}, {"id": "ch5", "column": 5, "row": 5, "col": 13}, {"id": "ch6", "column": 6, "row": 14, "col": 15}, {"id": "ch7", "column": 7, "row": 9, "col": 21}, {"id": "ch8", "column": 8, "row": 3, "col": 16}, {"id": "ch9", "column": 9, "row": 17, "col": 24}], "stations": [{"id": "shop", "kind": "shop", "label": "חנות", "row": 8, "col": 11}, {"id": "heal", "kind": "heal", "label": "ריפוי", "row": 8, "col": 15}]};
  const USERS_KEY = "numclash_users_v1";
  const SESSION_KEY = "numclash_session_v1";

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

  function loadUsers() {
    try {
      const raw = localStorage.getItem(USERS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (_) {}
    const seeded = [
      {
        id: 1,
        username: "player1",
        password: "1234",
        role: "child",
        games_played: 0,
        play_time_seconds: 0,
        score: 0,
        creatures_captured: 0,
        created_at: new Date().toISOString().slice(0, 10),
        achievements: [],
        avatar: defaultAvatar(),
        column_stats: {},
      },
      {
        id: 2,
        username: "admin",
        password: "admin123",
        role: "admin",
        games_played: 0,
        play_time_seconds: 0,
        score: 0,
        creatures_captured: 0,
        created_at: new Date().toISOString().slice(0, 10),
        achievements: [],
        avatar: defaultAvatar(),
        column_stats: {},
      },
    ];
    localStorage.setItem(USERS_KEY, JSON.stringify(seeded));
    return seeded;
  }

  function saveUsers(users) {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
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
      id: u.id,
      username: u.username,
      role: u.role,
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
    const users = loadUsers();
    const sess = loadSession();
    const getCurUser = () => (sess && sess.user_id ? users.find((u) => u.id === sess.user_id) : null);

    if (url === "/api/me") {
      if (!sess) return { user: null };
      if (sess.role === "guest") {
        return { user: { id: null, username: "אורח", role: "guest", games_played: sess.games_played || 0, play_time_seconds: sess.play_time_seconds || 0, score: 0, creatures_captured: 0, achievements: [], avatar: defaultAvatar() } };
      }
      const u = getCurUser();
      return { user: u ? publicUser(u) : null };
    }

    if (url === "/api/login" && method === "POST") {
      const uname = String((body && body.username) || "").trim();
      const pw = String((body && body.password) || "");
      const u = users.find((x) => x.username.toLowerCase() === uname.toLowerCase() && x.password === pw);
      if (!u) throw new Error("שם משתמש או סיסמה שגויים");
      saveSession({ user_id: u.id, role: u.role });
      return { user: publicUser(u) };
    }

    if (url === "/api/register" && method === "POST") {
      const uname = String((body && body.username) || "").trim();
      const pw = String((body && body.password) || "");
      if (uname.length < 2) throw new Error("שם משתמש קצר מדי");
      if (pw.length < 3) throw new Error("סיסמה קצרה מדי");
      if (users.some((x) => x.username.toLowerCase() === uname.toLowerCase())) throw new Error("שם המשתמש כבר קיים");
      const newId = users.reduce((m, x) => Math.max(m, x.id), 0) + 1;
      const newUser = {
        id: newId,
        username: uname,
        password: pw,
        role: "child",
        games_played: 0,
        play_time_seconds: 0,
        score: 0,
        creatures_captured: 0,
        created_at: new Date().toISOString().slice(0, 10),
        achievements: [],
        avatar: defaultAvatar(),
        column_stats: {},
      };
      users.push(newUser);
      saveUsers(users);
      saveSession({ user_id: newId, role: "child" });
      return { user: publicUser(newUser) };
    }

    if (url === "/api/guest" && method === "POST") {
      const guestSess = { user_id: null, role: "guest", games_played: 0, play_time_seconds: 0 };
      saveSession(guestSess);
      return { user: { id: null, username: "אורח", role: "guest", games_played: 0, play_time_seconds: 0, score: 0, creatures_captured: 0, achievements: [], avatar: defaultAvatar() } };
    }

    if (url === "/api/logout" && method === "POST") {
      saveSession(null);
      return { ok: true };
    }

    if (url === "/api/game/start" && method === "POST") {
      let gamesPlayed = 1;
      const u = getCurUser();
      if (u) {
        u.games_played = (u.games_played || 0) + 1;
        gamesPlayed = u.games_played;
        saveUsers(users);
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
      const u = getCurUser();
      if (u) {
        u.play_time_seconds = (u.play_time_seconds || 0) + secs;
        saveUsers(users);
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
      const u = getCurUser();
      if (u) {
        const col = String((body && body.column) || 2);
        const correct = !!(body && body.correct);
        if (!u.column_stats) u.column_stats = {};
        if (!u.column_stats[col]) u.column_stats[col] = { correct: 0, wrong: 0 };
        if (correct) u.column_stats[col].correct += 1;
        else u.column_stats[col].wrong += 1;
        saveUsers(users);
      }
      return { ok: true };
    }

    if (url === "/api/shop/card" && method === "POST") {
      const kind = String((body && body.kind) || "joker");
      return { card: makeSpecialCard(kind) };
    }

    if (url === "/api/achievements/save" && method === "POST") {
      const u = getCurUser();
      if (u) {
        u.achievements = Array.isArray(body && body.achievements) ? body.achievements.map(String) : [];
        saveUsers(users);
      }
      return { ok: true };
    }

    if (url === "/api/avatar/save" && method === "POST") {
      const u = getCurUser();
      if (u && body && body.avatar) {
        u.avatar = body.avatar;
        saveUsers(users);
      }
      return { ok: true };
    }

    if (url === "/api/leaderboard") {
      const leaders = users
        .filter((u) => u.role === "child")
        .sort((a, b) => (b.score || 0) - (a.score || 0))
        .slice(0, 5)
        .map((u) => ({
          username: u.username,
          score: u.score || 0,
          creatures_captured: u.creatures_captured || 0,
          play_time_seconds: u.play_time_seconds || 0,
        }));
      return { leaders };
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
      const u = getCurUser();
      if (hit && u) {
        u.score = (u.score || 0) + (defeated ? 150 : 50);
        u.creatures_captured = Math.max(u.creatures_captured || 0, capturedCount);
        saveUsers(users);
      }
      const displayRes = Number.isInteger(result) ? result : Math.round(result * 100) / 100;
      return { valid: true, hit, result: displayRes };
    }

    if (url === "/api/admin/users" && method === "GET") {
      return { users: users.map(publicUser) };
    }

    if (url.startsWith("/api/admin/users/") && method === "DELETE") {
      const id = Number(url.split("/").pop());
      const filtered = users.filter((u) => !(u.id === id && u.role !== "admin"));
      saveUsers(filtered);
      return { ok: true };
    }

    return { ok: true };
  }

  window.LocalMathMonAPI = { handle };
})();
