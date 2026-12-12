// RayChat の動き（index.html から分けた。2026-12-12）
"use strict";
/* Lucide のアイコン（アプリに入れておき、ネットから読まない） */
const ICON = {
  "map-pin": '<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',
  "map-pin-off": '<path d="M12.75 7.09a3 3 0 0 1 2.16 2.16"/><path d="M17.072 17.072c-1.634 2.17-3.527 3.912-4.471 4.727a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 1.432-4.568"/><path d="m2 2 20 20"/><path d="M8.475 2.818A8 8 0 0 1 20 10c0 1.183-.31 2.377-.81 3.533"/><path d="M9.13 9.13a3 3 0 0 0 3.74 3.74"/>',
  map: '<path d="M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"/><path d="M15 5.764v15"/><path d="M9 3.236v15"/>',
  lightbulb: '<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/>',
  eye: '<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/>',
  smile: '<circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" x2="9.01" y1="9" y2="9"/><line x1="15" x2="15.01" y1="9" y2="9"/>',
  "book-open": '<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>',
  calendar: '<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>',
  "list-checks": '<path d="m3 17 2 2 4-4"/><path d="m3 7 2 2 4-4"/><path d="M13 6h8"/><path d="M13 12h8"/><path d="M13 18h8"/>',
  "chart-column": '<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',
  wallet: '<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>',
  dumbbell: '<path d="M17.596 12.768a2 2 0 1 0 2.829-2.829l-1.768-1.767a2 2 0 0 0 2.828-2.829l-2.828-2.828a2 2 0 0 0-2.829 2.828l-1.767-1.768a2 2 0 1 0-2.829 2.829z"/><path d="m2.5 21.5 1.4-1.4"/><path d="m20.1 3.9 1.4-1.4"/><path d="M5.343 21.485a2 2 0 1 0 2.829-2.828l1.767 1.768a2 2 0 1 0 2.829-2.829l-6.364-6.364a2 2 0 1 0-2.829 2.829l1.768 1.767a2 2 0 0 0-2.828 2.829z"/><path d="m9.6 14.4 4.8-4.8"/>',
  "chevron-left": '<path d="m15 18-6-6 6-6"/>',
  "chevron-right": '<path d="m9 18 6-6-6-6"/>',
  circle: '<circle cx="12" cy="12" r="10"/>',
  copy: '<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  "refresh-cw": '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',
  "bell-off": '<path d="M10.268 21a2 2 0 0 0 3.464 0"/><path d="M17 17H4a1 1 0 0 1-.74-1.673C4.59 13.956 6 12.499 6 8a6 6 0 0 1 .258-1.742"/><path d="m2 2 20 20"/><path d="M8.668 3.01A6 6 0 0 1 18 8c0 2.687.77 4.653 1.707 6.05"/>',
  search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  flag: '<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" x2="4" y1="22" y2="15"/>',
  clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
  inbox: '<polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',
  folder: '<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',
  "arrow-up": '<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>',
  square: '<rect width="14" height="14" x="5" y="5" rx="2"/>',
  plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
  x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  "audio-lines": '<path d="M2 10v3"/><path d="M6 6v11"/><path d="M10 3v18"/><path d="M14 8v7"/><path d="M18 5v13"/><path d="M22 10v3"/>',
  "volume-2": '<path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"/><path d="M16 9a5 5 0 0 1 0 6"/><path d="M19.364 18.364a9 9 0 0 0 0-12.728"/>',
  "volume-x": '<path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"/><line x1="22" x2="16" y1="9" y2="15"/><line x1="16" x2="22" y1="9" y2="15"/>',
  "message-circle": '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
  mic: '<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" x2="12" y1="19" y2="22"/>',
  timer: '<line x1="10" x2="14" y1="2" y2="2"/><line x1="12" x2="15" y1="14" y2="11"/><circle cx="12" cy="14" r="8"/>',
  pause: '<rect x="14" y="4" width="4" height="16" rx="1"/><rect x="6" y="4" width="4" height="16" rx="1"/>',
  bell: '<path d="M10.268 21a2 2 0 0 0 3.464 0"/><path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"/>',
  "triangle-alert": '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
  loader: '<path d="M12 2v4"/><path d="m16.2 7.8 2.9-2.9"/><path d="M18 12h4"/><path d="m16.2 16.2 2.9 2.9"/><path d="M12 18v4"/><path d="m4.9 19.1 2.9-2.9"/><path d="M2 12h4"/><path d="m4.9 4.9 2.9 2.9"/>',
  "circle-help": '<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>',
  "circle-check": '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
  "wifi-off": '<path d="M12 20h.01"/><path d="M8.5 16.429a5 5 0 0 1 7 0"/><path d="M5 12.859a10 10 0 0 1 5.17-2.69"/><path d="M19 12.859a10 10 0 0 0-2.007-1.523"/><path d="M2 8.82a15 15 0 0 1 4.177-2.643"/><path d="M22 8.82a15 15 0 0 0-11.288-3.764"/><path d="m2 2 20 20"/>',
  "thumbs-up": '<path d="M7 10v12"/><path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z"/>',
  "thumbs-down": '<path d="M17 14V2"/><path d="M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88Z"/>',
  "panel-left": '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/>',
  "square-pen": '<path d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z"/>',
  pencil: '<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/>',
  "trash-2": '<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/>',
  bot: '<path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/>',
  image: '<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',
  "calendar-clock": '<path d="M16 14v2.2l1.6 1"/><path d="M16 2v3"/><path d="M21 7.338V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h2.338"/><path d="M3 9h5.859"/><path d="M8 2v3"/><circle cx="16" cy="16" r="6"/>',
  "calendar-days": '<path d="M8 2v3"/><path d="M16 2v3"/><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/><path d="M8 13h.01"/><path d="M12 13h.01"/><path d="M16 13h.01"/><path d="M8 17h.01"/><path d="M12 17h.01"/><path d="M16 17h.01"/>',
  "list-todo": '<path d="M13 5h8"/><path d="M13 12h8"/><path d="M13 19h8"/><path d="m3 17 2 2 4-4"/><rect x="3" y="4" width="6" height="6" rx="1"/>',
  "notebook-text": '<path d="M2 6h4"/><path d="M2 10h4"/><path d="M2 14h4"/><path d="M2 18h4"/><rect width="16" height="20" x="4" y="2" rx="2"/><path d="M9.5 8h5"/><path d="M9.5 12H16"/><path d="M9.5 16H14"/>',
  "file-text": '<path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"/><path d="M14 2v5a1 1 0 0 0 1 1h5"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',
  "folder-kanban": '<path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"/><path d="M8 10v4"/><path d="M12 10v2"/><path d="M16 10v6"/>',
  table: '<path d="M12 3v18"/><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M3 15h18"/>',
  "list-ordered": '<path d="M11 5h10"/><path d="M11 12h10"/><path d="M11 19h10"/><path d="M4 4h1v5"/><path d="M4 9h2"/><path d="M6.5 20H3.4c0-1 2.6-1.925 2.6-3.5a1.5 1.5 0 0 0-2.6-1.02"/>',
  "calendar-check": '<path d="M8 2v3"/><path d="M16 2v3"/><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/><path d="m9 15 2 2 4-4"/>',
  "heart-pulse": '<path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"/><path d="M3.22 13H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27"/>',
  newspaper: '<path d="M15 18h-5"/><path d="M18 14h-8"/><path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-4 0v-9a2 2 0 0 1 2-2h2"/><rect width="8" height="4" x="10" y="6" rx="1"/>',
  "sliders-horizontal": '<line x1="21" x2="14" y1="4" y2="4"/><line x1="10" x2="3" y1="4" y2="4"/><line x1="21" x2="12" y1="12" y2="12"/><line x1="8" x2="3" y1="12" y2="12"/><line x1="21" x2="16" y1="20" y2="20"/><line x1="12" x2="3" y1="20" y2="20"/><line x1="14" x2="14" y1="2" y2="6"/><line x1="8" x2="8" y1="10" y2="14"/><line x1="16" x2="16" y1="18" y2="22"/>',
  "external-link": '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
};
function icon(name) {
  const s = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("class", "i"); s.setAttribute("aria-hidden", "true");
  s.innerHTML = ICON[name] || "";
  return s;
}
const $ = (id) => document.getElementById(id);
for (const [id, name] of [["toRay", "audio-lines"], ["attach", "plus"], ["unattach", "x"], ["send", "arrow-up"], ["menu", "panel-left"], ["closeSide", "x"], ["unedit", "x"], ["searchBox", "search"]]) $(id).append(icon(name));
$("newChat").append(icon("square-pen"), "新しいチャット");

const REMOTE = !!window.RAY_REMOTE;  // サーバーの Ray（iPhone から）
const DEMO = !window.RAY_BOOT || new URLSearchParams(location.search).has("demo");  // Ray の外で開いた：見本で動かす
const SUGGEST = ["今日の予定は？", "やることを見せて", "明日の天気は？", "Inbox に牛乳を買うを追加して"];

/* ---------- 声でも答える（机の Ray だけ。iPhone のサーバーの Ray では、声は声の画面が鳴らす） ---------- */
let voiceOn = !REMOTE && localStorage.getItem("raychat.voice") === "1";
function drawVoice() {
  const b = $("voice"), label = `声でも答える：${voiceOn ? "入" : "切"}`;
  b.hidden = REMOTE;
  b.classList.toggle("on", voiceOn);
  b.title = label; b.setAttribute("aria-label", label); b.setAttribute("aria-pressed", String(voiceOn));
  b.replaceChildren(icon(voiceOn ? "volume-2" : "volume-x"));
}
$("voice").addEventListener("click", () => {
  voiceOn = !voiceOn; localStorage.setItem("raychat.voice", voiceOn ? "1" : "0"); drawVoice();
  toast(voiceOn ? "Ray が声でも答えるようにしました" : "Ray が文字だけで答えるようにしました");
});
drawVoice();

/* ---------- 答えるモデル（おまかせ・Groq・Gemini・Claude） ---------- */
// お金・予定・体調などの話は、選んでも外の無料枠には渡さない（Ray がいつもの振り分けにして、理由を出す）
let brains = [{ id: "auto", name: "おまかせ", ready: true }];
let pick = localStorage.getItem("raychat.pick") || "auto";
const PICK_HELP = { auto: "Ray が話の中身で選びます（無料枠から先に試します）", claude: "ほかを試さずに Claude が答えます" };
function drawPick() {
  if (!brains.some((b) => b.id === pick && b.ready)) pick = "auto";
  const seg = $("pick");
  seg.replaceChildren(...brains.map((b) => {
    const btn = document.createElement("button");
    btn.type = "button"; btn.textContent = b.name; btn.disabled = !b.ready;
    btn.setAttribute("role", "radio"); btn.setAttribute("aria-checked", String(b.id === pick));
    btn.className = b.id === pick ? "on" : "";
    btn.title = b.ready ? (PICK_HELP[b.id] || `${b.name}が答えます（持ち主の記録が要る話は、いつもの振り分け）`) : `${b.name}は今は使えません（鍵が無いか、今日の枠を使い切りました）`;
    btn.addEventListener("click", () => { pick = b.id; localStorage.setItem("raychat.pick", pick); drawPick(); });
    return btn;
  }));
}
async function loadBrains() {
  if (DEMO) { brains = [{ id: "auto", name: "おまかせ", ready: true }, { id: "groq", name: "Groq", ready: true }, { id: "gemini", name: "Gemini", ready: true }, { id: "claude", name: "Claude", ready: true }]; drawPick(); return; }
  try {
    const d = await (await fetch("/api/brains", { headers: { "X-Ray": "1" }, cache: "no-store", credentials: "same-origin" })).json();
    if (Array.isArray(d.brains) && d.brains.length) brains = d.brains;
  } catch (e) { /* 前の Ray：おまかせだけ */ }
  drawPick();
}
drawPick();
const BY = {  // 答えた頭の名前（Ray の記録の brain と同じ）
  claude: "Claude", gemini: "Gemini", groq: "Groq", mistral: "Mistral", cloudflare: "Cloudflare", openrouter: "OpenRouter",
  codex: "Codex", codex_cmd: "Codex", opencode: "OpenCode", aider: "Aider", local: "ローカル", canned: "決まった返事", ray: "Ray（AI なし）",
};
const byName = (by) => BY[by] || by;

/* ---------- お知らせ ---------- */
let toastTimer = 0;
function toast(text, warn) {
  const t = $("toast");
  t.textContent = text; t.classList.toggle("warn", !!warn); t.classList.add("show");
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("show"), 2600);
}

/* ---------- 状態（声の Ray と同じ状態を、アイコンと文字で） ---------- */
const STATES = {
  idle: ["circle-check", "待っています"], listening: ["mic", "聞いています"], thinking: ["loader", "考えています"],
  speaking: ["volume-2", "答えています"], confirm: ["circle-help", "確認を待っています"], down: ["wifi-off", "Ray につながりません。Ray が動いているか確かめてください"],
};
let state = "idle", stateText = "";
function drawStatus() {
  const [name, label] = STATES[state] || STATES.idle;
  const s = $("status");
  s.className = "status" + (state === "thinking" ? " busy" : "") + (state === "confirm" ? " confirm" : "") + (state === "down" ? " down" : "");
  const span = document.createElement("span");
  span.textContent = state === "speaking" && voiceOn ? "話しています" : label;
  s.replaceChildren(icon(name), span);
  const busy = state === "thinking" || state === "speaking" || state === "listening";
  const send = $("send");
  send.classList.toggle("stop", busy && !hasInput());
  send.replaceChildren(icon(busy && !hasInput() ? "square" : "arrow-up"));
  const t = busy && !hasInput() ? "止める" : "送る";
  send.title = t; send.setAttribute("aria-label", t);
  send.disabled = state === "down" || (!busy && !hasInput());
  drawTyping();
  drawConfirm();
}

/* ---------- 答えの書き方（Markdown）：人の書いた文字は textContent で入れる ---------- */
function inline(text) {  // `コード`・**太字**・[文字](https://…)・https://…
  const out = [], re = /(`[^`\n]+`)|(\*\*[^*\n]+\*\*)|\[([^\]\n]+)\]\((https?:\/\/[^\s)]+)\)|(https?:\/\/[^\s<>()（）「」、。]+)/g;
  let at = 0, m;
  while ((m = re.exec(text))) {
    if (m.index > at) out.push(document.createTextNode(text.slice(at, m.index)));
    let el;
    if (m[1]) { el = document.createElement("code"); el.textContent = m[1].slice(1, -1); }
    else if (m[2]) { el = document.createElement("strong"); el.textContent = m[2].slice(2, -2); }
    else { el = document.createElement("a"); el.href = m[4] || m[5]; el.textContent = m[3] || m[5]; el.target = "_blank"; el.rel = "noopener noreferrer"; }
    out.push(el); at = re.lastIndex;
  }
  if (at < text.length) out.push(document.createTextNode(text.slice(at)));
  return out;
}
const cells = (l) => l.trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim());
function md(text) {
  const box = document.createDocumentFragment(), lines = String(text || "").replace(/\r/g, "").split("\n");
  let list = null, para = null;
  const end = () => { list = null; para = null; };
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i];
    if (/^\s*```/.test(l)) {  // コードの囲み（写すボタンつき）
      end();
      const body = [];
      while (++i < lines.length && !/^\s*```/.test(lines[i])) body.push(lines[i]);
      const pre = document.createElement("pre"), code = document.createElement("code");
      code.textContent = body.join("\n"); pre.append(code, copyBtn(() => code.textContent, "コードを写す"));
      box.append(pre); continue;
    }
    if (/^\s*\|.*\|\s*$/.test(l) && /^\s*\|?\s*:?-{2,}/.test(lines[i + 1] || "")) {  // 表
      end();
      const wrap = document.createElement("div"), t = document.createElement("table"), hr = document.createElement("tr");
      wrap.className = "tbl";
      for (const c of cells(l)) { const th = document.createElement("th"); th.append(...inline(c)); hr.append(th); }
      const thead = document.createElement("thead"), tb = document.createElement("tbody");
      thead.append(hr); i++;
      while (i + 1 < lines.length && /^\s*\|.*\|\s*$/.test(lines[i + 1])) {
        const tr = document.createElement("tr");
        for (const c of cells(lines[++i])) { const td = document.createElement("td"); td.append(...inline(c)); tr.append(td); }
        tb.append(tr);
      }
      t.append(thead, tb); wrap.append(t); box.append(wrap); continue;
    }
    let m;
    if ((m = /^\s*#{1,6}\s+(.+)$/.exec(l))) { end(); const h = document.createElement("h4"); h.append(...inline(m[1].replace(/\*\*/g, ""))); box.append(h); continue; }
    if ((m = /^\s*(?:[-*・]|(\d+)[.)．])\s+(.*)$/.exec(l))) {
      const kind = m[1] ? "OL" : "UL";
      if (!list || list.tagName !== kind) { para = null; list = document.createElement(kind.toLowerCase()); if (m[1] && m[1] !== "1") list.start = +m[1]; box.append(list); }
      const li = document.createElement("li"); li.append(...inline(m[2])); list.append(li); continue;
    }
    if (!l.trim()) { end(); continue; }
    if (list && /^\s{2,}\S/.test(l)) { list.lastChild.append(document.createElement("br"), ...inline(l.trim())); continue; }
    list = null;
    if (!para) { para = document.createElement("p"); box.append(para); } else para.append("\n");
    para.append(...inline(l));
  }
  return box;
}
function setMd(bubble, text) { bubble.classList.add("md"); bubble.replaceChildren(md(text)); }
async function copyText(t) {
  try { await navigator.clipboard.writeText(t); toast("写しました"); }
  catch (e) { toast("写せませんでした。長押しで選んで写してください", true); }
}
function copyBtn(get, label) {
  const b = document.createElement("button");
  b.type = "button"; b.className = "iconBtn"; b.title = label; b.setAttribute("aria-label", label); b.append(icon("copy"));
  b.addEventListener("click", () => copyText(get()));
  return b;
}
function addActs(r, text, { redo, edit } = {}) {  // 吹き出しの下：写す・作り直す・直して送る
  const a = document.createElement("div");
  a.className = "acts2";
  if (text) a.append(copyBtn(() => text, "写す"));
  for (const [on, name, label, fn] of [[redo, "refresh-cw", "作り直す", redo], [edit, "pencil", "直して送る", edit]]) {
    if (!on) continue;
    const b = document.createElement("button");
    b.type = "button"; b.className = "iconBtn"; b.title = label; b.setAttribute("aria-label", label); b.append(icon(name));
    b.addEventListener("click", fn);
    a.append(b);
  }
  if (a.children.length) { const m = r.querySelector(".meta"); r.classList.contains("you") ? m.prepend(a) : m.append(a); }
}
let suggestRow = null, suggestFor = "";
function drawSuggest(list) {  // 次に聞くことの候補（答えの最後の「候補：…」）
  suggestRow?.remove(); suggestRow = null;
  if (!list || !list.length) return;
  suggestRow = document.createElement("div");
  suggestRow.className = "chips left suggest";
  for (const t of list) {
    const b = document.createElement("button");
    b.type = "button"; b.className = "btn white"; b.textContent = t;
    b.addEventListener("click", () => send(t));
    suggestRow.append(b);
  }
  $("log").append(suggestRow);
}

/* ---------- 会話 ---------- */
let answerRow = null;  // 今の答えの吹き出し（全文が届いたら置きかえる）
let rows = 0, lastKind = "", lastRay = null, pending = null, typing = null, confirmRow = null;
const atEnd = () => { const L = $("log"); return L.scrollHeight - L.scrollTop - L.clientHeight < 80; };
const toEnd = () => { const L = $("log"); L.scrollTop = L.scrollHeight; };

function showText(text) {  // 画像や現在地をつけた頼みは、送った文を読みやすく戻す
  const img = /^添付画像を確認して、質問に答えてください。画像の場所：.*?。質問：([\s\S]*)$/.exec(text);
  if (img) return { text: img[1], image: true };
  return { text: text.replace(/（現在地はおよそ緯度[-\d.]+、経度[-\d.]+）$/, "（現在地つき）"), image: false };
}
function row(kind, text, at, extra) {
  const r = document.createElement("div");
  r.className = `row ${kind}`;
  const b = document.createElement("div");
  b.className = "bubble"; b.textContent = text;
  const m = document.createElement("div");
  m.className = "meta";
  if (extra?.image) { m.append(icon("image")); }
  if (at) { const t = document.createElement("span"); t.textContent = at.slice(0, 5); m.append(t); }
  r.append(b, m);
  return r;
}
function note(kind, text, at) {
  const n = document.createElement("div");
  n.className = `note ${kind === "warn" ? "warn" : ""}`;
  const s = document.createElement("span");
  s.textContent = (at ? `${at.slice(0, 5)}  ` : "") + text;
  n.append(icon(kind === "warn" ? "triangle-alert" : "bell"), s);
  return n;
}
function clearEmpty() { $("log").querySelector(".empty")?.remove(); }
function drawEmpty() {
  if (rows || pending) return;
  const e = document.createElement("div");
  e.className = "empty";
  const b = document.createElement("b"), p = document.createElement("p"), c = document.createElement("div");
  b.textContent = current ? "新しいチャット" : "まだ今日の会話はありません";
  p.textContent = current ? "ここで始めた話は、ほかのチャットや声の Ray とは別に続きます。"
    : "下に書いて、Ray に頼めます。声で話した分も、ここに出ます。";
  c.className = "chips";
  for (const s of SUGGEST) {
    const btn = document.createElement("button");
    btn.type = "button"; btn.className = "btn white"; btn.textContent = s;
    btn.addEventListener("click", () => send(s));
    c.append(btn);
  }
  e.append(icon("message-circle"), b, p, c);
  $("log").append(e);
}
function addItems(items) {
  const end = atEnd() || !rows;
  const L = $("log");
  for (const i of items) {
    if (i.kind === "info") continue;  // Ray の中の動き（どの頭が答えたかなど）は、チャットには出さない
    clearEmpty();
    if (i.kind === "answer") {  // 答えの全文：1文ずつ足した吹き出しを、書き方を残した全文に置きかえて、答えた頭を出す
      let r = answerRow;
      if (!r) { r = row("ray", "", i.at); L.insertBefore(r, typing && typing.parentNode === L ? typing : null); }
      if (i.text) setMd(r.querySelector(".bubble"), i.text);
      decorate(r, i.by, i.note);
      drawScenes(r, i.scenes);
      drawSteps(r, i.steps);
      addActs(r, i.text);
      drawSuggest(i.suggest);
      answerRow = null; lastRay = null; lastKind = "answer"; rows++;
      continue;
    }
    if (i.kind === "ray") {
      if (lastKind === "ray" && lastRay) {  // 1文ずつ届くので、続きは同じ吹き出しに足す
        lastRay.querySelector(".bubble").textContent += i.text;
      } else {
        lastRay = row("ray", i.text, i.at);
        L.insertBefore(lastRay, typing && typing.parentNode === L ? typing : null);
      }
      answerRow = lastRay;
    } else if (i.kind === "you") {
      if (pending) { pending.remove(); pending = null; }
      drawSuggest(null);
      const s = showText(i.text);
      L.insertBefore(row("you", s.text, i.at, s), typing && typing.parentNode === L ? typing : null);
      lastRay = null; answerRow = null;
    } else {
      L.insertBefore(note(i.kind, i.text, i.at), typing && typing.parentNode === L ? typing : null);
      lastRay = null;
    }
    lastKind = i.kind; rows++;
  }
  while (L.children.length > 300) L.firstChild.remove();
  drawTyping();
  if (end) toEnd();
}
function decorate(r, by, note) {  // 答えた頭と、選んだ頭で答えなかった理由
  const m = r.querySelector(".meta");
  if (by) { const b = document.createElement("span"); b.className = "by"; b.append(icon("bot"), byName(by)); m.append("·", b); }
  if (note) { const w = document.createElement("div"); w.className = "why"; w.append(icon("triangle-alert"), note); r.append(w); }
}
// いま動いている頼みが、見ている所（声と共有／このチャット）のものか
const here = () => (current && current !== "new" ? hubThread === current : !hubThread);
function drawTyping() {
  const busy = (state === "thinking" || state === "speaking") && here();
  // 声と共有では、話している文が1文ずつ会話に足される。チャットでは、答え終わるまで、話している文をここに出す
  const want = (state === "thinking" && here()) || (pending && state !== "speaking") || (busy && current && state === "speaking");
  if (want) { suggestRow?.remove(); suggestRow = null; }
  if (want && !typing) {
    typing = document.createElement("div");
    typing.className = "row ray";
    typing.setAttribute("aria-label", "Ray が考えています");
    typing.append(document.createElement("div"));
  }
  if (want) {
    const end = atEnd();  // 吹き出しが大きくなる前に決める（大きくなったあとで測ると、下にいたのに「下にいない」になる）
    const b = typing.firstChild;
    if (current && hubPartial) {  // 答え終わる前から、届いた分を出す（同じ文なら、作り直さない）
      if (b.dataset.partial !== hubPartial || !b.classList.contains("md")) { b.className = "bubble"; setMd(b, hubPartial); b.dataset.partial = hubPartial; }
    }
    else if (current && state === "speaking" && stateText) { b.className = "bubble"; b.textContent = stateText; delete b.dataset.partial; }
    else if (!b.classList.contains("typing")) { b.className = "bubble typing"; b.innerHTML = "<b></b><b></b><b></b>"; delete b.dataset.partial; }
    // 進み具合は、中身が変わったときだけ作り直す（届くたびに消して付け直すと、点の動きがちらつく）
    const sig = current && hubSteps.length ? JSON.stringify(hubSteps.slice(-5).map((x) => [x.text, x.sec | 0])) : "";
    if (typing.dataset.sig !== sig || (sig && !typing.querySelector(".steps"))) {
      typing.querySelector(".steps")?.remove();
      if (sig) typing.append(stepsBox(hubSteps, true));
      typing.dataset.sig = sig;
    }
    if (!thinkSince) thinkSince = Date.now();
    tickThink();
    clearEmpty();
    const L = $("log");
    if (typing.parentNode !== L || typing !== L.lastElementChild) L.append(typing);  // 付け直すのは、最後でないときだけ
    if (end && !rendering) toEnd();
  } else if (typing) { typing.remove(); thinkSince = 0; }
}
/* 進み具合：だれに聞いたか・どのファイルを読んだか（Ray の progress.py）。考えている間は最後の数行と経った秒、答えのあとは開いて見られる */
let hubSteps = [], thinkSince = 0, thinkTimer = 0;
const fmtSec = (n) => (n >= 60 ? `${Math.floor(n / 60)}分${Math.round(n % 60)}秒` : `${Math.round(n)}秒`);
function tickThink() {
  const t = typing?.querySelector(".steps .took");
  if (t && thinkSince) t.textContent = fmtSec((Date.now() - thinkSince) / 1000);
  clearTimeout(thinkTimer);
  if (typing && typing.isConnected !== false && thinkSince) thinkTimer = setTimeout(tickThink, 1000);
}
function stepsBox(list, live) {
  const ok = list.filter((x) => x && typeof x.text === "string");
  const box = el(live ? "div" : "details", "steps" + (live ? " live" : ""));
  const head = el(live ? "div" : "summary", "sh");
  head.append(icon("list-checks"), el("span", "", live ? "進み具合" : `進み具合 ${ok.length}件`), el("small", "took", fmtSec(ok.length ? ok[ok.length - 1].sec || 0 : 0)));
  box.append(head);
  const ol = el("ol");
  (live ? ok.slice(-5) : ok).forEach((x, i, a) => {
    const now = live && i === a.length - 1;
    const li = el("li", now ? "now" : "");
    li.append(el("i"), el("span", "", x.text), el("small", "", fmtSec(x.sec || 0)));
    ol.append(li);
  });
  box.append(ol);
  return box;
}
function drawSteps(r, list) {
  const was = r.querySelector("details.steps");
  const wasOpen = was?.open;
  was?.remove();
  if (Array.isArray(list) && list.length) {
    const box = stepsBox(list, false);
    if (wasOpen) box.open = true;
    r.insertBefore(box, r.querySelector(".meta"));
  }
}
function drawConfirm() {  // 「〜しますか？」への答えを、押して返せるようにする
  if (state !== "confirm" || askedIn !== current) { confirmRow?.remove(); confirmRow = null; return; }
  if (confirmRow) return;
  const end = atEnd();
  confirmRow = document.createElement("div");
  confirmRow.className = "chips left";
  for (const [text, name] of [["はい", "thumbs-up"], ["いいえ", "thumbs-down"]]) {
    const b = document.createElement("button");
    b.type = "button"; b.className = "btn white"; b.append(icon(name), text);
    b.addEventListener("click", () => send(text));
    confirmRow.append(b);
  }
  $("log").append(confirmRow);
  if (end && !rendering) toEnd();  // 下を見ているときだけ、下へ（上を読んでいる人は動かさない）
}

/* ---------- チャット（ChatGPT のように話ごとに分ける） ---------- */
// current：""＝声の Ray と共有（その日の会話ログ）、"new"＝まだ作っていない新しいチャット、ほか＝チャットの番号
let current = localStorage.getItem("raychat.chat") || "";
if (current === "new") current = "";
let chats = [], hubThread = "", chatsStamp = 0, askedIn = "", pendingBase = 0, hubPartial = "";
let rendering = false;  // 会話を作り直している最中（この間は、各部品が下へ動かさない）
let renderedSig = "";  // 最後に描いた会話の中身（変わっていなければ、作り直さない）
function resetLog() {
  renderedSig = "";
  $("log").replaceChildren(); rows = 0; lastKind = ""; lastRay = null; answerRow = null; typing = null; confirmRow = null; suggestRow = null;
}
function titleOf(id) {
  if (!id) return "声の Ray と共有";
  if (id === "new") return "新しいチャット";
  return (chats.find((c) => c.id === id) || {}).title || "チャット";
}
function drawHead() {
  $("title").textContent = titleOf(current);
  document.title = current ? `${titleOf(current)} – Ray チャット` : "Ray チャット";
  $("foot").textContent = DEMO ? "見本で動いています。Ray の /chat で開くと、Ray とつながります"
    : "";
}
function groupOf(t) {  // 一覧の見出し：今日・昨日・7日以内・それより前
  const d = new Date(t * 1000), n = new Date(), day = 86400000;
  const start = new Date(n.getFullYear(), n.getMonth(), n.getDate()).getTime();
  if (d >= start) return "今日";
  if (d >= start - day) return "昨日";
  if (d >= start - 6 * day) return "7日以内";
  return "それより前";
}
function drawSide() {
  const L = $("list"), items = [];
  const item = (id, title, iconName) => {
    const a = document.createElement("div");
    a.className = "thread" + (id === current ? " on" : ""); a.tabIndex = 0; a.setAttribute("role", "button");
    a.setAttribute("aria-current", String(id === current));
    if (iconName) a.append(icon(iconName));
    const t = document.createElement("span"); t.className = "t"; t.textContent = title; a.append(t);
    if (hubThread && hubThread === id && state !== "idle") { const b = document.createElement("span"); b.className = "busy"; b.title = "答えています"; b.append(icon("loader")); a.append(b); }
    if (id && id !== "new") {
      const acts = document.createElement("span"); acts.className = "acts";
      for (const [name, label, fn] of [["pencil", "名前を変える", renameChat], ["trash-2", "消す", deleteChat]]) {
        const b = document.createElement("button");
        b.type = "button"; b.className = "iconBtn"; b.title = label; b.setAttribute("aria-label", `${title}の${label}`); b.append(icon(name));
        b.addEventListener("click", (e) => { e.stopPropagation(); fn(id); });
        acts.append(b);
      }
      a.append(acts);
    }
    a.addEventListener("click", () => select(id));
    a.addEventListener("keydown", (e) => { if (e.key === "Enter") select(id); });
    return a;
  };
  if (searchQ) {  // 探しているとき：見つかったチャットと、見つかった所
    for (const c of found) {
      const a = item(c.id, c.title);
      a.classList.add("hit");
      a.querySelector(".acts")?.remove();
      const sm = document.createElement("small"); sm.textContent = c.snippet || ""; a.append(sm);
      items.push(a);
    }
    if (!found.length) { const h = document.createElement("div"); h.className = "grp"; h.textContent = searching ? "探しています…" : "見つかりませんでした"; items.push(h); }
    L.replaceChildren(...items);
    return;
  }
  items.push(item("", "声の Ray と共有", "audio-lines"));
  if (current === "new") items.push(item("new", "新しいチャット", "square-pen"));
  const recent = tasks.filter((k) => k.state === "running" || Date.now() / 1000 - (k.finished || 0) < 86400).slice(0, 4);
  if (recent.length) {  // 頼みごと：動いているもの（いまの進み具合つき）と、この1日にできたもの
    const h = document.createElement("div"); h.className = "grp"; h.textContent = "頼みごと"; items.push(h);
    for (const k of recent) {
      const a = document.createElement("div");
      a.className = "thread task " + k.state; a.tabIndex = 0; a.setAttribute("role", "button");
      const ti = document.createElement("span"); ti.className = "ti"; ti.append(icon(k.state === "running" ? "loader" : k.state === "done" ? "circle-check" : "triangle-alert"));
      const tx = document.createElement("span"); tx.className = "tx";
      const t = document.createElement("span"); t.className = "t"; t.textContent = k.title || "頼みごと";
      const sm = document.createElement("small");
      const last = (k.steps || []).slice(-1)[0];
      if (k.state === "running") {  // 手順は、スマホ（一覧が引き出し）のときだけ。左に一覧が出たままの幅では、会話の「進み具合」と二重になる
        for (const [cls, text] of [["stepNow", last ? last.text : "始めています…"], ["stepWide", "動いています…"]]) {
          const x = document.createElement("span"); x.className = cls; x.textContent = text; sm.append(x);
        }
      } else sm.textContent = k.state === "done" ? `できました${k.sec != null ? `・${Math.round(k.sec)}秒` : ""}${k.by ? `・${k.by}` : ""}` : `止まりました：${k.result || ""}`;
      tx.append(t, sm); a.append(ti, tx);
      const go = () => select(k.thread || "");
      a.addEventListener("click", go); a.addEventListener("keydown", (e) => { if (e.key === "Enter") go(); });
      items.push(a);
    }
  }
  let group = "";
  for (const c of chats) {
    const g = groupOf(c.updated || 0);
    if (g !== group) { group = g; const h = document.createElement("div"); h.className = "grp"; h.textContent = g; items.push(h); }
    items.push(item(c.id, c.title));
  }
  L.replaceChildren(...items);
}
let tasks = [];
async function loadTasks() {  // 頼みごとの記録（Ray が書く）。前の Ray には無いので、読めなければ出さない
  if (DEMO) return;
  try {
    const r = await fetch("/api/tasks", { headers: { "X-Ray": "1" }, cache: "no-store", credentials: "same-origin" });
    if (!r.ok) return;
    const next = (await r.json()).tasks || [];
    if (JSON.stringify(next) !== JSON.stringify(tasks)) { tasks = next; if (!searchQ) drawSide(); }
  } catch (e) { /* つながらないときは前のまま */ }
}
async function loadChats() {
  if (DEMO) { drawSide(); return; }
  try {
    const d = await (await fetch("/api/chats", { headers: { "X-Ray": "1" }, cache: "no-store", credentials: "same-origin" })).json();
    chats = d.chats || [];
    if (current && current !== "new" && !chats.some((c) => c.id === current)) select("");  // ほかの画面で消された
  } catch (e) { /* 前の Ray：声と共有だけ */ }
  drawSide(); drawHead();
}
let searchQ = "", found = [], searching = false, searchTimer = 0;
$("search").addEventListener("input", () => {
  searchQ = $("search").value.trim();
  clearTimeout(searchTimer);
  if (!searchQ) { found = []; drawSide(); return; }
  searching = true; drawSide();
  searchTimer = setTimeout(async () => {
    const q = searchQ;
    if (DEMO) {
      found = Object.values(DEMO_THREADS).filter((t) => (t.title + t.messages.map((m) => m.text).join(" ")).toLowerCase().includes(q.toLowerCase()))
        .map((t) => ({ id: t.id, title: t.title, snippet: (t.messages.find((m) => m.text.toLowerCase().includes(q.toLowerCase())) || {}).text || t.title }));
    } else {
      try { found = (await (await fetch(`/api/chats?q=${encodeURIComponent(q)}`, { headers: { "X-Ray": "1" }, cache: "no-store", credentials: "same-origin" })).json()).chats || []; }
      catch (e) { found = []; }
    }
    if (q === searchQ) { searching = false; drawSide(); }
  }, 250);
});
$("search").addEventListener("keydown", (e) => { if (e.key === "Escape") { $("search").value = ""; searchQ = ""; found = []; drawSide(); } });
function openSide(on) { $("shell").classList.toggle("open", on); }
$("menu").addEventListener("click", () => openSide(true));
$("closeSide").addEventListener("click", () => openSide(false));
$("scrim").addEventListener("click", () => openSide(false));
$("newChat").addEventListener("click", () => { select("new"); $("ask").focus(); });
function select(id) {
  current = id; localStorage.setItem("raychat.chat", id);
  pending = null; resetLog(); drawHead(); drawSide(); openSide(false);
  if (!id) { logLast = 0; logBoot = ""; pollLog(); }
  else if (id === "new") drawEmpty();
  else loadThread();
  drawStatus();
}
let loading = 0;
async function loadThread() {
  const id = current;
  if (!id || id === "new") return;
  const n = ++loading;
  let d;
  if (DEMO) d = DEMO_THREADS[id];
  else {
    try {
      const r = await fetch(`/api/chats/${id}`, { headers: { "X-Ray": "1" }, cache: "no-store", credentials: "same-origin" });
      if (r.status === 404) { toast("そのチャットは消されています"); select(""); loadChats(); return; }
      d = await r.json();
    } catch (e) { state = "down"; drawStatus(); return; }
  }
  if (n !== loading || current !== id || !d) return;
  renderThread(d);
  if (state === "down") { state = "idle"; drawStatus(); }
}
let shownKey = "";
function renderThread(d) {
  const key = lastKey(d);
  if (staleLast) { if (key === staleLast) return; staleLast = ""; }
  shownKey = key;
  const keep = pending && (d.messages || []).length <= pendingBase ? pending : null;  // 送った頼みが、まだ残っていない
  const msgs = d.messages || [];
  const idle = !(hubThread === d.id && state !== "idle" && state !== "confirm");
  // 4秒ごとの読み直しで中身が同じなら、作り直さない（作り直すと、スクロール・選んだ文字・開いた所が飛ぶ）
  const sig = JSON.stringify([d.id, d.title, msgs, idle, !!keep, current, state, askedIn, hubThread]);
  if (rows && sig === renderedSig) return;
  const L0 = $("log"), end = atEnd() || !rows, top = L0.scrollTop;
  // 作り直しても、開いていた「進み具合」はそのまま開いておく（何番目の答えかで覚える）
  const openSteps = new Set([...document.querySelectorAll("#log .row[data-k]")].filter((x) => x.querySelector("details.steps[open]")).map((x) => x.dataset.k));
  resetLog();
  const L = $("log");
  let day = "";
  const lastYou = msgs.map((m) => m.role).lastIndexOf("you");
  msgs.forEach((m, k) => {
    if (m.date && m.date !== day) {
      day = m.date;
      const h = document.createElement("div"); h.className = "day"; h.textContent = day; L.append(h);
    }
    if (m.role === "you") {
      const s = showText(m.text);
      const r = row("you", s.text, m.at, s);
      // 最後の頼みは、直して送れる（画像の頼みは、文だけ直す）
      addActs(r, "", { edit: k === lastYou && idle && !keep ? () => startEdit(m.text) : null });
      L.append(r);
    } else {
      const r = row("ray", "", m.at);
      setMd(r.querySelector(".bubble"), m.text || "");
      decorate(r, m.by, m.note);
      drawScenes(r, m.scenes);
      drawSteps(r, m.steps);
      r.dataset.k = String(k);
      if (openSteps.has(String(k))) r.querySelector("details.steps")?.setAttribute("open", "");
      addActs(r, m.text, { redo: k === msgs.length - 1 && k > lastYou && lastYou >= 0 && idle && !keep ? () => redo(msgs[lastYou].text) : null });
      L.append(r);
    }
    rows++;
  });
  const last = msgs[msgs.length - 1];
  if (last && last.role === "ray" && idle && !keep) drawSuggest(last.suggest);
  pending = keep;
  if (pending) L.append(pending);
  if (!rows && !pending) drawEmpty();
  if (d.title && chats.some((c) => c.id === d.id)) { chats.find((c) => c.id === d.id).title = d.title; drawSide(); drawHead(); }
  rendering = true;  // 作り直している間は、下へ動かさない（最後に、ここで1回だけ位置を決める）
  drawTyping(); drawConfirm();
  rendering = false;
  if (end) toEnd(); else L.scrollTop = top;  // 上を読んでいたなら、その場所に戻す
  renderedSig = sig;
}

/* 名前を変える・消す（ダイアログ） */
function dialog({ title, msg, input, yes, danger }) {
  const g = $("dlg");
  $("dlgTitle").textContent = title; $("dlgMsg").textContent = msg;
  $("dlgInput").hidden = input === undefined; $("dlgInput").value = input || "";
  $("dlgYes").textContent = yes; $("dlgYes").className = `btn ${danger ? "danger" : "primary"}`;
  g.returnValue = "";
  g.showModal();
  (input === undefined ? $("dlgNo") : $("dlgInput")).focus();  // まちがえて Enter を押しても、消えないように
  return new Promise((resolve) => g.addEventListener("close", () => resolve(g.returnValue === "yes" ? $("dlgInput").value.trim() || true : false), { once: true }));
}
async function renameChat(id) {
  const title = await dialog({ title: "名前を変える", msg: "一覧に出る名前です。", input: titleOf(id), yes: "変える" });
  if (!title || title === true) return;
  if (DEMO) { DEMO_THREADS[id].title = title; chats.find((c) => c.id === id).title = title; drawSide(); drawHead(); return; }
  const ok = await post(`/api/chats/${id}/rename`, { title }).catch(() => false);
  if (!ok) { toast("名前を変えられませんでした", true); return; }
  chats.find((c) => c.id === id).title = title; drawSide(); drawHead(); toast("名前を変えました");
}
async function deleteChat(id) {
  const ok = await dialog({ title: "このチャットを消しますか？", msg: `「${titleOf(id)}」のやり取りと、話の続きが消えます。Cmd に残した記録（Data/ray）と、声の Ray の会話は残ります。`, yes: "消す", danger: true });
  if (!ok) return;
  if (!DEMO && !(await post(`/api/chats/${id}/delete`).catch(() => false))) { toast("消せませんでした", true); return; }
  chats = chats.filter((c) => c.id !== id);
  if (current === id) select(""); else drawSide();
  toast("チャットを消しました");
}

/* ---------- Ray とのやり取り ---------- */
async function post(path, body) {
  const r = await fetch(path, { method: "POST", credentials: "same-origin",
    headers: { "Content-Type": "application/json", "X-Ray": "1" }, body: JSON.stringify(body || {}) });
  return r.ok;
}
let logLast = 0, logBoot = "", polling = false;
async function pollLog() {
  if (polling || DEMO || current) return;  // チャットでは、そのチャットの中身を読む（loadThread）
  polling = true;
  try {
    let d = await (await fetch(`/api/log?after=${logLast}`, { headers: { "X-Ray": "1" }, cache: "no-store", credentials: "same-origin" })).json();
    if (logBoot && d.boot !== logBoot) {  // Ray が起動し直した：番号が変わるので、はじめから読む
      resetLog();
      d = await (await fetch("/api/log?after=0", { headers: { "X-Ray": "1" }, cache: "no-store", credentials: "same-origin" })).json();
    }
    logBoot = d.boot; logLast = d.last;
    addItems(d.items || []);
    drawEmpty();
    if (state === "down") { state = "idle"; drawStatus(); }
  } catch (e) {
    state = "down"; drawStatus();
  } finally { polling = false; }
}
let usageNow = null;  // Ray が /events で流す「使える残り」（Claude・Codex・Gemini・無料枠・検索）
/* タイマー：Ray が /events の timers で流す（at は終わる時刻のミリ秒、止めている間は paused と left）。残りはここで数える */
let timersNow = [], timersEnded = [];
const mmss = (ms) => {
  const s = Math.max(0, Math.ceil(ms / 1000)), h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60);
  return h ? `${h}:${String(m).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}` : `${m}:${String(s % 60).padStart(2, "0")}`;
};
function takeTimers(list) {
  const next = Array.isArray(list) ? list : [], now = Date.now();
  for (const t of timersNow) if (!next.some((n) => n.id === t.id) && !t.paused && t.at <= now + 3000) timersEnded.push({ ...t, until: now + 10000 });  // 鳴った：10秒は「時間です」を残す
  timersNow = next;
  drawTimers();
}
function drawTimers() {
  const bar = $("timerBar"), now = Date.now();
  timersEnded = timersEnded.filter((e) => e.until > now);
  const rows = [
    ...timersEnded.map((e) => ({ label: e.label, text: "時間です", cls: "done", ic: "bell" })),
    ...timersNow.map((t) => t.paused ? { label: t.label, text: `${mmss(t.left || 0)}（停止中）`, cls: "paused", ic: "pause" }
      : t.at <= now ? { label: t.label, text: "時間です", cls: "done", ic: "bell" } : { label: t.label, text: mmss(t.at - now), cls: "", ic: "timer" }),
  ];
  bar.hidden = !rows.length;
  if (!rows.length) { bar.replaceChildren(); return; }
  bar.replaceChildren(...rows.map((r) => {
    const d = el("div", "tm " + r.cls);
    d.append(icon(r.ic), el("span", "nm", r.label || "タイマー"), el("span", "t", r.text));
    return d;
  }));
}
setInterval(() => { if (timersNow.length || timersEnded.length) drawTimers(); }, 1000);
function listen() {
  if (DEMO) return;
  const es = new EventSource("/events", { withCredentials: true });
  es.onmessage = (e) => {
    let d; try { d = JSON.parse(e.data); } catch (x) { return; }
    const thread = d.thread || "";
    if ((d.partial || "") !== hubPartial) { hubPartial = d.partial || ""; drawTyping(); }
    const st = Array.isArray(d.steps) ? d.steps : [];
    if (JSON.stringify(st) !== JSON.stringify(hubSteps)) { hubSteps = st; drawTyping(); }
    if ("timers" in d && JSON.stringify(d.timers) !== JSON.stringify(timersNow)) takeTimers(d.timers);
    if (d.usage && JSON.stringify(d.usage) !== JSON.stringify(usageNow)) {
      usageNow = d.usage;
      if (tab === "records" && vs.sub === "usage") draw("usage", usageNow);
    }
    if (d.chats && d.chats !== chatsStamp) { chatsStamp = d.chats; loadChats(); if (current && current !== "new") loadThread(); }
    if (d.state !== state || d.text !== stateText || thread !== hubThread) {
      const was = state;
      state = d.state || "idle"; stateText = d.text || ""; hubThread = thread;
      drawStatus(); drawSide(); pollLog();  // 状態が変わったら、会話もすぐ読む
      if (current && current !== "new" && state !== was) loadThread();
    }
  };
  es.onerror = () => { state = "down"; drawStatus(); };
}

let attached = null;
function attach(file) {
  attached = file;
  $("attached").hidden = !file;
  if (file) {
    $("thumb").src = URL.createObjectURL(file);
    $("attname").textContent = file.name || "画像";
  }
  drawStatus();
}
$("attach").addEventListener("click", () => $("file").click());
$("file").addEventListener("change", () => {
  const f = $("file").files[0];
  $("file").value = "";
  if (!f) return;
  if (!/^image\/(png|jpeg|webp)$/.test(f.type)) { toast("画像は PNG・JPEG・WebP にしてください", true); return; }
  if (f.size > 8 * 1024 * 1024) { toast("画像は 8MB 以下にしてください", true); return; }
  attach(f);
});
$("unattach").addEventListener("click", () => attach(null));
document.addEventListener("dragover", (e) => e.preventDefault());
document.addEventListener("drop", (e) => {
  e.preventDefault();
  const f = [...e.dataTransfer.files].find((x) => /^image\/(png|jpeg|webp)$/.test(x.type));
  if (f) attach(f); else toast("画像は PNG・JPEG・WebP にしてください", true);
});

const hasInput = () => !!($("ask").value.trim() || attached);
function grow() { const t = $("ask"); t.style.height = "auto"; t.style.height = Math.min(t.scrollHeight, 160) + "px"; drawStatus(); }
$("ask").addEventListener("input", grow);
// スマホ：書いている間は下のタブを隠す（キーボードの上に出さない）
// 入力中は下のタブを隠す。タブが下に出るスマホの幅（900px まで）のときだけ、body に印をつける
// 「typing」は考え中の点の吹き出しの名前なので使わない（つけると画面全体がその形になって左に寄っていた）
const phone = matchMedia("(max-width: 900px)");
const setWriting = (on) => document.body.classList.toggle("writing", on && phone.matches);
$("ask").addEventListener("focus", () => setWriting(true));
$("ask").addEventListener("blur", () => setTimeout(() => setWriting(document.activeElement === $("ask")), 150));
phone.addEventListener("change", () => setWriting(document.activeElement === $("ask")));
$("ask").addEventListener("keydown", (e) => {
  // Enter で送る（Shift+Enter は改行）。日本語の変換中の Enter では送らない
  if (e.key === "Enter" && !e.shiftKey && !e.isComposing && e.keyCode !== 229 && matchMedia("(hover: hover)").matches) {
    e.preventDefault(); $("form").requestSubmit();
  }
});
$("form").addEventListener("submit", (e) => {
  e.preventDefault();
  const busy = state === "thinking" || state === "speaking" || state === "listening";
  if (!hasInput() && busy) { stop(); return; }
  send($("ask").value);
});
async function stop() {
  if (DEMO) { demoStop(); return; }
  try { await post("/api/stop"); toast("止めました"); } catch (e) { toast("止められませんでした。Ray が動いているか確かめてください", true); }
}

function showPending(text, image) {
  pending?.remove();
  clearEmpty();
  pending = row("you", text, "", { image });
  pendingBase = rows;  // チャットでは、残ったやり取りがこれより増えたら、この仮の吹き出しを消す
  pending.classList.add("pending");
  $("log").append(pending); lastRay = null; lastKind = "you";
  drawTyping(); toEnd();
}
async function ask(text, opts = {}) {
  if (DEMO) return demoAsk(text, opts);
  let thread = current;
  if (thread === "new") {  // 新しいチャットは、最初に送ったときに作る（空のチャットを残さない）
    try {
      const r = await fetch("/api/chats", { method: "POST", credentials: "same-origin", headers: { "Content-Type": "application/json", "X-Ray": "1" }, body: "{}" });
      if (!r.ok) throw new Error();
      thread = (await r.json()).id;
      current = thread; localStorage.setItem("raychat.chat", current);
      chats.unshift({ id: thread, title: showText(text).text.slice(0, 40), updated: Date.now() / 1000 }); drawSide();
    } catch (e) { pending?.remove(); pending = null; drawTyping(); toast("チャットを作れませんでした。Ray が動いているか確かめてください", true); return; }
  }
  askedIn = current;
  const ok = await post("/api/ask", { text, chat: true, quiet: !voiceOn, pick, thread, ...(opts.redo && thread ? { redo: true } : {}) }).catch(() => false);
  if (!ok) { pending?.remove(); pending = null; drawTyping(); toast("送れませんでした。Ray が動いているか確かめてください", true); }
  setTimeout(() => (current ? loadThread() : pollLog()), 300);
}
/* 作り直す・直して送る（チャットの最後の頼みだけ）：Ray が最後の頼みと答えを消して、話の続きを頼む前に戻す */
let editing = "", staleLast = "";  // staleLast：消す前の最後の答え（Ray が消すまでに読んだ古い中身を出さない）
const lastKey = (d) => { const m = (d.messages || []).slice(-1)[0]; return m ? `${m.role}|${m.date}|${m.at}|${m.text}` : ""; };
function startEdit(text) {
  editing = text;
  const img = /^(添付画像を確認して、質問に答えてください。画像の場所：.*?。質問：)([\s\S]*)$/.exec(text);
  $("ask").value = img ? img[2] : text.replace(/（現在地はおよそ緯度[-\d.]+、経度[-\d.]+）$/, "");
  $("editing").hidden = false; grow(); $("ask").focus();
}
function stopEdit() { editing = ""; $("editing").hidden = true; }
$("unedit").addEventListener("click", () => { stopEdit(); $("ask").value = ""; grow(); });
function redo(text, edited) {
  if (!current || current === "new") return;
  staleLast = shownKey;
  const L = $("log"), you = [...L.querySelectorAll(".row.you")].pop();
  // 消える頼みと答えを、先に画面から外す
  if (you) { let n = you; while (n) { const next = n.nextSibling; if (n !== typing) n.remove(); n = next; } }
  drawSuggest(null);
  const s = showText(edited || text);
  rows = L.querySelectorAll(".row").length;
  showPending(s.text, s.image);
  const img = /^(添付画像を確認して、質問に答えてください。画像の場所：.*?。質問：)/.exec(text);
  return ask(edited ? (img ? img[1] + edited : edited) : text, { redo: true });
}
async function send(raw) {
  let text = String(raw || "").trim();
  const file = attached;
  if (!text && !file) return;
  $("ask").value = ""; grow();
  if (editing && current && current !== "new") { const was = editing; stopEdit(); return redo(was, text); }
  stopEdit();
  if (file) {
    attach(null);
    if (!text) text = "この画像を説明してください";
    showPending(text, true);
    if (DEMO) return demoAsk(text);
    try {
      const data = await new Promise((resolve, reject) => { const r = new FileReader(); r.onload = () => resolve(r.result); r.onerror = reject; r.readAsDataURL(file); });
      const up = await fetch("/api/image", { method: "POST", credentials: "same-origin", headers: { "Content-Type": "application/json", "X-Ray": "1" }, body: JSON.stringify({ data }) });
      if (!up.ok) throw new Error();
      const { path } = await up.json();
      return ask(`添付画像を確認して、質問に答えてください。画像の場所：${path}。質問：${text}`);
    } catch (e) {
      pending?.remove(); pending = null; drawTyping();
      toast("画像を送れませんでした。もう一度ためしてください", true); return;
    }
  }
  showPending(text, false);
  if (/現在地|今いる場所|ここはどこ|ここから近い|近くの/.test(text) && navigator.geolocation) {
    // 質問の文は外（検索など）や記録に渡るので、およそ1キロまで粗くしてから送る（Ray の側でも粗くする）
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => ask(`${text}（現在地はおよそ緯度${coords.latitude.toFixed(2)}、経度${coords.longitude.toFixed(2)}）`),
      () => ask(`${text}（位置情報を取得できませんでした。許可と通信環境を確認してください）`),
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 60000 });
    return;
  }
  return ask(text);
}

/* ---------- 知らせ（答えができたら、画面を見ていない端末に。iPhone はホーム画面のアプリだけ） ---------- */
let pushInfo = null, pushSub = null;
const canPush = () => !DEMO && "serviceWorker" in navigator && "PushManager" in window && "Notification" in window;
const standalone = () => matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
const isIOS = /iPhone|iPad|iPod/.test(navigator.userAgent);
const u8 = (b64) => Uint8Array.from(atob(b64.replace(/-/g, "+").replace(/_/g, "/") + "=".repeat((4 - b64.length % 4) % 4)), (c) => c.charCodeAt(0));
function drawBell() {
  const b = $("bell"), on = !!pushSub, label = `答えができたら知らせる：${on ? "入" : "切"}`;
  b.hidden = DEMO || !pushInfo;
  b.classList.toggle("on", on);
  b.title = label; b.setAttribute("aria-label", label); b.setAttribute("aria-pressed", String(on));
  b.replaceChildren(icon(on ? "bell" : "bell-off"));
}
async function swReg() { return "serviceWorker" in navigator ? navigator.serviceWorker.getRegistration("/chat") : null; }
async function loadPush() {
  if (DEMO) return;
  try { pushInfo = await (await fetch("/api/push", { headers: { "X-Ray": "1" }, cache: "no-store", credentials: "same-origin" })).json(); }
  catch (e) { return; }
  const reg = canPush() ? await swReg() : null;
  pushSub = reg ? await reg.pushManager.getSubscription().catch(() => null) : null;
  if (pushSub && pushInfo.enabled) {  // Ray が覚えていなければ（作り直したなど）、もう一度伝える
    const d = await (await fetch(`/api/push?endpoint=${encodeURIComponent(pushSub.endpoint)}`, { headers: { "X-Ray": "1" }, cache: "no-store", credentials: "same-origin" })).json().catch(() => ({}));
    if (!d.subscribed) await post("/api/push/subscribe", { sub: pushSub.toJSON() }).catch(() => false);
  }
  drawBell(); seen(true);
}
$("bell").addEventListener("click", async () => {
  if (!canPush()) {
    toast(isIOS && !standalone() ? "ホーム画面に追加したアプリで開くと、知らせをオンにできます（共有 → ホーム画面に追加）" : "このブラウザでは知らせを使えません", true);
    return;
  }
  if (!pushInfo?.enabled) { toast(pushInfo?.why || "Ray が知らせを使えません", true); return; }
  if (pushSub) {
    const ep = pushSub.endpoint;
    await pushSub.unsubscribe().catch(() => {});
    await post("/api/push/unsubscribe", { endpoint: ep }).catch(() => false);
    pushSub = null; drawBell(); toast("知らせを切りました"); return;
  }
  try {
    if (await Notification.requestPermission() !== "granted") { toast("知らせが許可されていません。設定 → 通知 で Ray チャットを許可してください", true); return; }
    const reg = await swReg();
    if (!reg) throw new Error("no sw");
    pushSub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: u8(pushInfo.key) });
    if (!(await post("/api/push/subscribe", { sub: pushSub.toJSON() }))) throw new Error("server");
    drawBell(); seen(true);
    toast("知らせをオンにしました。画面を閉じている間に答えができたら知らせます");
  } catch (e) {
    pushSub = null; drawBell(); toast("知らせをオンにできませんでした。もう一度ためしてください", true);
  }
});
let seenAt = 0;
function seen(visible) {  // 画面を見ている間は、知らせを送らないでもらう
  if (!pushSub) return;
  if (visible && Date.now() - seenAt < 15000) return;
  seenAt = visible ? Date.now() : 0;
  fetch("/api/push/seen", { method: "POST", keepalive: true, credentials: "same-origin", headers: { "Content-Type": "application/json", "X-Ray": "1" },
    body: JSON.stringify({ endpoint: pushSub.endpoint, visible }) }).catch(() => {});
}

/* ---------- 見本（Ray の外で開いたとき。画面の確かめ用） ---------- */
let demoTimer = 0, demoN = 0;
const now = () => new Date().toTimeString().slice(0, 8);
const DEMO_THREADS = {
  a1b2c3d4e5f60718: { id: "a1b2c3d4e5f60718", title: "旅行の持ち物", messages: [
    { role: "you", text: "2泊3日の旅行の持ち物を教えて", at: "08:10:02", date: "2026-12-05" },
    { role: "ray", text: "2泊3日なら、次のものがあれば安心です。\n- 着替え2日分と下着\n- 充電器とモバイルバッテリー\n- 常備薬と保険証\n- 折りたたみ傘", by: "groq", at: "08:10:04", date: "2026-12-05" },
  ] },
  b1b2c3d4e5f60718: { id: "b1b2c3d4e5f60718", title: "応用情報の勉強のしかた", messages: [
    { role: "you", text: "応用情報の午後の勉強のしかたは？", at: "21:02:11", date: "2026-12-04" },
    { role: "ray", text: "午後は、選ぶ分野を先に決めて、過去問を時間を計って解くのがいちばんの近道です。", by: "gemini", at: "21:02:15", date: "2026-12-04" },
  ] },
};
function demoAsk(text, opts = {}) {
  if (current) return demoThreadAsk(text, opts);
  state = "thinking"; drawStatus();
  clearTimeout(demoTimer);
  demoTimer = setTimeout(() => {
    addItems([{ kind: "you", text, at: now() }]);
    state = "speaking"; drawStatus();
    const parts = ["これは見本の返事です。", "Ray の中で開くと、声の Ray と同じ頭が答えます。"];
    let k = 0;
    const next = () => {
      if (k < parts.length) { addItems([{ kind: "ray", text: parts[k++], at: now() }]); demoTimer = setTimeout(next, 500); }
      else { addItems([{ kind: "answer", text: parts.join(""), by: pick === "auto" ? "groq" : pick, at: now() }]); state = "idle"; drawStatus(); }
    };
    next();
  }, 900);
}
function demoThreadAsk(text, opts = {}) {
  if (current === "new") {
    const id = Math.random().toString(16).slice(2, 10).padEnd(16, "0");
    DEMO_THREADS[id] = { id, title: showText(text).text.slice(0, 40), messages: [] };
    chats.unshift({ id, title: DEMO_THREADS[id].title, updated: Date.now() / 1000 });
    current = id; drawSide(); drawHead();
  }
  const t = DEMO_THREADS[current], at = now(), date = new Date().toISOString().slice(0, 10);
  if (opts.redo) { const k = t.messages.map((m) => m.role).lastIndexOf("you"); if (k >= 0) t.messages.splice(k); }
  hubThread = current; state = "thinking"; drawStatus(); drawSide();
  clearTimeout(demoTimer);
  demoTimer = setTimeout(() => {
    t.messages.push({ role: "you", text, at, date });
    t.messages.push({ role: "ray", text: "これは見本の返事です。\n- このチャットの中だけで、話が続きます\n- **太字**や `コード` も出せます", by: pick === "auto" ? "groq" : pick, at: now(), date,
      suggest: ["もっと詳しく", "別の例は？"] });
    hubThread = ""; state = "idle"; drawStatus(); drawSide(); renderThread(t);
  }, 900);
}
function demoStop() { clearTimeout(demoTimer); pending?.remove(); pending = null; state = "idle"; drawStatus(); toast("止めました"); }
function demoStart() {
  $("toRay").hidden = true;
  chats = Object.values(DEMO_THREADS).map((t, i) => ({ id: t.id, title: t.title, updated: Date.now() / 1000 - i * 86400 }));
  const q = new URLSearchParams(location.search);
  if (q.has("chat")) { current = q.get("chat") === "new" ? "new" : Object.keys(DEMO_THREADS)[0]; }
  drawSide(); drawHead();
  if (current) { select(current); return; }
  if (q.has("empty")) { drawEmpty(); return; }
  addItems([
    { kind: "you", text: "今日の予定は？", at: "09:12:03" },
    { kind: "ray", text: "今日は2件です。", at: "09:12:05" },
    { kind: "ray", text: "10時から歯医者、15時から副業の打ち合わせです。", at: "09:12:06" },
    { kind: "answer", text: "今日は2件です。\n- 10:00 歯医者\n- 15:00 副業の打ち合わせ", by: "codex_cmd", at: "09:12:06",
      scenes: [{ kind: "calendar", data: { title: "今日の予定", events: [{ date: todayStr(), start: "10:00", end: "11:00", title: "歯医者" }, { date: todayStr(), start: "15:00", title: "副業の打ち合わせ" }] } }] },
    { kind: "you", text: "朝のルーティンを整える手順を教えて", at: "09:20:00" },
    { kind: "answer", text: "### ポイント\n- **起きる時間**を先に決める\n- 前の晩に準備しておく", by: "claude", at: "09:20:09",
      steps: [{ text: "Claude に頼みました", sec: 0 }, { text: "読んでいます：Rayの覚え書き.md", sec: 2.1 }, { text: "探しています：「朝」", sec: 3.4 }, { text: "まとめました", sec: 8.7 }],
      scenes: [{ kind: "steps", data: { title: "朝のルーティン", steps: ["起きる時間を固定する", "水を1杯飲む", "5分だけ体を動かす", "今日のやることを3つ決める"] } },
        { kind: "chart", data: { title: "起きた時刻", type: "line", unit: "時", labels: ["月", "火", "水", "木", "金"], series: [{ name: "起床", values: [7.5, 7, 6.8, 6.5, 6.5] }] } },
        { kind: "table", data: { title: "比べ", columns: ["やり方", "続けやすさ"], rows: [["一気に変える", "低い"], ["1つずつ足す", "高い"]], highlight: [1] } }] },
    { kind: "notice", text: "n8n：部屋の温度が28度をこえました", at: "09:40:11" },
    { kind: "you", text: "Inbox に牛乳を買うを追加して", at: "09:41:20" },
    { kind: "ray", text: "Inbox に「牛乳を買う」を追加しました。", at: "09:41:21" },
    { kind: "answer", text: "Inbox に「牛乳を買う」を追加しました。", by: "ray", at: "09:41:21" },
    { kind: "you", text: "家計の残高は？", at: "09:50:02" },
    { kind: "ray", text: "今の残高は12万3千円です。", at: "09:50:09" },
    { kind: "answer", text: "今の残高は12万3千円です。", by: "claude", note: "持ち主の記録や調べものが要る話なので、Groqではなく、いつもの振り分けで答えました", at: "09:50:09" },
  ]);
}

/* ---------- タブ：チャット・予定・やること・記録（お金・筋トレ） ---------- */
// 中身は Ray を動かす Mac の Cmd（MD Workstation と同じ書き方）。AI は呼ばない
const TABS = [["chat", "message-circle", "チャット"], ["calendar", "calendar", "予定"], ["todos", "list-checks", "やること"], ["news", "newspaper", "ニュース"], ["records", "chart-column", "記録"]];
let tab = localStorage.getItem("raychat.tab") || "chat";
if (!TABS.some((t) => t[0] === tab)) tab = "chat";
const vs = { month: "", sel: "", filter: "all", sub: localStorage.getItem("raychat.records") || "diary", mmonth: "", dday: "", data: {}, at: {} };
function drawTabs() {
  $("tabs").replaceChildren(...TABS.map(([id, name, label]) => {
    const b = document.createElement("button");
    b.type = "button"; b.className = id === tab ? "on" : ""; b.setAttribute("aria-current", String(id === tab));
    const p = document.createElement("span"); p.className = "pill"; p.append(icon(name));
    const t = document.createElement("span"); t.textContent = label;
    b.append(p, t);
    b.addEventListener("click", () => setTab(id));
    return b;
  }));
}
function setTab(id) {
  tab = id; localStorage.setItem("raychat.tab", id);
  $("shell").dataset.tab = id; drawTabs();
  if (id === "chat") { drawHead(); refresh(); } else { document.title = `${TABS.find((t) => t[0] === id)[2]} – Ray チャット`; loadView(); }
}
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; };
const todayStr = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
const md2 = (s) => { const [, m, d] = s.split("-"); return `${+m}/${+d}`; };
const WEEK = "日月火水木金土";
const dowOf = (s) => WEEK[new Date(s + "T00:00:00").getDay()];
function viewHead(eyebrow, title, ...right) {
  const h = el("header"), t = el("div", "ttl");
  t.append(el("div", "eyebrow", eyebrow), el("h1", "", title));
  h.append(t, ...right);
  return h;
}
function empty(name, title, msg) {
  const e = el("div", "loadmsg");
  e.append(icon(name), el("b", "", title));
  if (msg) e.append(el("span", "", msg));
  return e;
}

async function fetchView(kind, params) {
  if (DEMO) return demoView(kind, params);
  const q = new URLSearchParams(params).toString();
  const r = await fetch(`/api/view/${kind}${q ? "?" + q : ""}`, { headers: { "X-Ray": "1" }, cache: "no-store", credentials: "same-origin" });
  if (r.status === 404) throw new Error("old");
  return r.json();
}
let viewN = 0;
async function loadView(quiet) {
  const kind = tab === "records" ? vs.sub : tab;
  if (tab === "chat") return;
  if (kind === "usage") { draw("usage", usageNow || {}); return; }  // 残りは Ray の /events で届くので、読みに行かない
  const params = kind === "calendar" ? { month: vs.month } : kind === "money" ? { month: vs.mmonth } : kind === "diary" ? { date: vs.dday } : {};
  const key = kind + JSON.stringify(params);
  if (quiet && Date.now() - (vs.at[key] || 0) < 30000) return;  // 開いている間は30秒ごとに読み直す
  const n = ++viewN;
  if (vs.data[key]) draw(kind, vs.data[key]); else if (!quiet) $("viewIn").replaceChildren(viewHeadFor(kind), empty("loader", "読んでいます…"));
  let d;
  try { d = await fetchView(kind, params); }
  catch (e) {
    if (n !== viewN) return;
    $("viewIn").replaceChildren(viewHeadFor(kind), e.message === "old"
      ? empty("triangle-alert", "Ray を新しくしてください", "Mac で actionwithvoice を git pull して、Ray を起動し直すと出ます。")
      : empty("wifi-off", "Ray につながりません", "Ray が動いているか確かめてください。"));
    return;
  }
  if (n !== viewN) return;
  const same = JSON.stringify(vs.data[key]) === JSON.stringify(d);
  const typingNow = $("viewIn").contains(document.activeElement) && /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName);
  vs.data[key] = d; vs.at[key] = Date.now();
  if (quiet && (same || typingNow)) return;  // 自動の読み直しで、中身が同じ・入力中なら、描き直さない（書きかけの文字が消える）
  draw(kind, d);
}
const viewHeadFor = (kind) => viewHead("RAY チャット", { calendar: "予定", todos: "やること", news: "ニュース", money: "記録", workout: "記録", usage: "記録", diary: "記録" }[kind]);
let lastDrawn = null;
function draw(kind, d) {
  lastDrawn = { kind, d };
  const box = $("viewIn"), sc = $("view").scrollTop;
  if (d.error) { box.replaceChildren(viewHeadFor(kind), empty("triangle-alert", "読めませんでした", d.error)); return; }
  box.replaceChildren(...({ calendar: drawCalendar, todos: drawTodos, news: drawNews, money: drawMoney, workout: drawWorkout, usage: drawUsage, diary: drawDiary }[kind])(d));
  $("view").scrollTop = sc;
}

/* DataStore（MD Workstation）の部品：作り方も名前もそちらと同じ */
const keyOf = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const addDaysK = (k, n) => { const d = new Date(k + "T00:00:00"); d.setDate(d.getDate() + n); return keyOf(d); };
const mdDay = (k) => `${+k.slice(5, 7)}月${+k.slice(8)}日(${dowOf(k)})`;
function relDay(k) {
  const t = todayStr();
  return k === t ? "今日" : k === addDaysK(t, 1) ? "明日" : k === addDaysK(t, -1) ? "昨日" : mdDay(k);
}
function btn(cls, content, onClick, label) {
  const b = el("button", cls); b.type = "button";
  for (const c of [].concat(content ?? [])) b.append(typeof c === "string" && ICON[c] ? icon(c) : c);
  if (label) { b.setAttribute("aria-label", label); b.title = label; }
  if (onClick) b.addEventListener("click", (e) => { e.stopPropagation(); onClick(e); });
  return b;
}
function panelHead(ic, text, right) {
  const h = el("h3"); h.append(icon(ic), text);
  if (right != null) { const r = el("span", "right"); [].concat(right).forEach((x) => r.append(x)); h.append(r); }
  return h;
}
const panel = (cls = "") => el("section", "panel " + cls);
const noData = (t) => el("div", "noData", t);
const narrow = matchMedia("(max-width: 700px)");

/* 予定（カレンダー：DataStore の月のカレンダーと、スマホの「選んだ日の一覧」） */
const KIND = { event: "予定", due: "期限", milestone: "節目" };
const calOrder = (e) => (e.kind === "milestone" ? 0 : e.kind === "event" && !e.start ? 1 : e.kind === "event" ? 2 : 3);
function drawCalendar(d) {
  vs.month = d.month;
  const t = todayStr();
  if (!vs.sel || vs.sel.slice(0, 7) !== d.month) vs.sel = t.slice(0, 7) === d.month ? t : d.start;
  const head = viewHead("RAY チャット", "予定");
  const bar = el("div", "calBar" + (narrow.matches ? " m" : "")), nv = el("div", "calNav");
  nv.append(btn("btn white small", "今日", () => { vs.month = ""; vs.sel = ""; loadView(); }),
    btn("iconBtn", "chevron-left", () => { vs.month = d.prev; loadView(); }, "前の月"),
    btn("iconBtn", "chevron-right", () => { vs.month = d.next; loadView(); }, "次の月"),
    el("h2", "calTtl", d.title));
  bar.append(nv);
  const byDay = {};
  for (const e of d.events) (byDay[e.date] ||= []).push(e);
  for (const k in byDay) byDay[k].sort((a, b) => calOrder(a) - calOrder(b) || (a.start || "").localeCompare(b.start || ""));
  return [head, bar, monthGrid(d, byDay, narrow.matches), dayAgenda(vs.sel, byDay[vs.sel] || [])];
}
function monthGrid(d, byDay, compact) {
  const t = todayStr();
  const wrap = el("div", "cm" + (compact ? " compact" : ""));
  const wd = el("div", "cmWd");
  "月火水木金土日".split("").forEach((w, i) => wd.append(el("span", i >= 5 ? "we" : "", w)));
  const grid = el("div", "cmGrid");
  grid.setAttribute("role", "grid"); grid.setAttribute("aria-label", d.title);
  const lead = (new Date(d.start + "T00:00:00").getDay() + 6) % 7, start = addDaysK(d.start, -lead);
  const weeks = Math.ceil((lead + d.days.length) / 7);
  let anyLate = false;
  for (let w = 0; w < weeks; w++) {
    const row = el("div", "cmWeek");
    row.style.gridTemplateRows = "auto minmax(0, 1fr)";
    for (let c = 0; c < 7; c++) {
      const k = addDaysK(start, w * 7 + c), out = k < d.start || k > d.end;
      const st = (out ? " out" : "") + (c >= 5 ? " we" : "") + (k === t ? " today" : "") + (k === vs.sel ? " sel" : "");
      const evs = out ? [] : byDay[k] || [];
      const go = () => { vs.sel = k; if (out) { vs.month = k.slice(0, 7); loadView(); } else draw("calendar", d); };
      const cell = el("div", "cmCell c" + (c + 1) + st);
      cell.style.gridColumn = c + 1; cell.style.gridRow = "1 / -1";
      cell.addEventListener("click", go);
      const top = el("div", "cmTop" + st); top.style.gridColumn = c + 1; top.style.gridRow = 1;
      top.append(btn("cmNum", String(+k.slice(8)), go, `${mdDay(k)}${evs.length ? `、${evs.length}件` : ""}`));
      const ls = el("div", compact ? "cmMini" + st : "cmList");
      ls.style.gridColumn = c + 1; ls.style.gridRow = 2;
      const MAX = compact ? 3 : 4;
      for (const e of evs.slice(0, MAX)) {
        const late = e.kind === "due" && !e.done && k < t;
        anyLate ||= late;
        const cls = (e.kind === "due" ? " todo" : e.kind === "milestone" ? " ms" : !e.start ? " allday" : "") + (late ? " late" : "") + (e.done ? " done" : "");
        if (compact) { ls.append(el("span", "mi" + cls, e.title)); continue; }
        const ch = el("div", "calChip" + cls); ch.title = `${e.start ? e.start + " " : ""}${e.title}`;
        if (e.kind === "due") ch.append(el("i", "ck")); else if (e.start) ch.append(el("i", "dt"));
        if (e.start) ch.append(el("time", "", e.start));
        ch.append(el("span", "", e.title));
        ls.append(ch);
      }
      if (evs.length > MAX) ls.append(compact ? el("span", "miMore", `+${evs.length - MAX}`) : btn("calMore", `ほか ${evs.length - MAX} 件`, go));
      ls.addEventListener("click", go);
      row.append(cell, top, ls);
    }
    grid.append(row);
  }
  const lg = el("div", "cmLegend");
  lg.append(el("span", "ev", "予定"), el("span", "td", "期限"), el("span", "ms", "節目"));
  if (anyLate) lg.append(el("span", "late", "期限切れ"));
  wrap.append(wd, grid, lg);
  return wrap;
}
function dayAgenda(k, evs) {
  const t = todayStr();
  const p = panel("dayPanel"), hd = el("div", "dayHead");
  hd.append(el("b", "", mdDay(k)));
  if (k === t) hd.append(el("span", "chip ok", "今日"));
  p.append(hd);
  const ev = evs.filter((e) => e.kind !== "due"), td = evs.filter((e) => e.kind === "due");
  p.append(panelHead("calendar-clock", "予定", el("span", "", `${ev.length}件`)));
  if (!ev.length) p.append(noData("この日の予定はありません"));
  for (const e of ev) {
    const r = el("div", "plan" + (e.kind === "milestone" ? " ms" : "") + (e.done ? " done" : ""));
    r.title = e.source || "";
    r.append(el("time", "", e.start ? (e.end ? `${e.start}–${e.end}` : e.start) : e.kind === "milestone" ? "節目" : "終日"), el("i", "pl"));
    const tx = el("span", "ptx"); tx.append(el("b", "", e.title));
    if (e.source) tx.append(el("small", "", srcName(e.source)));
    r.append(tx);
    p.append(r);
  }
  p.append(panelHead("list-todo", "やること", el("span", "", `${td.filter((i) => i.done).length}/${td.length}`)));
  if (!td.length) p.append(noData("この日が期限のやることはありません"));
  for (const e of td) {
    const r = el("div", "trow" + (e.done ? " done" : "")), ck = el("span", "tchk" + (e.done ? " on" : ""));
    ck.append(icon("check"));
    const ttl = el("div", "ttl"), meta = el("small");
    if (e.source) meta.append(icon(srcIcon(e.source)), srcName(e.source));
    if (!e.done && k < t) meta.append(el("em", "bad", "期限切れ"));
    ttl.append(el("b", "", e.title), meta);
    r.append(ck, ttl);
    p.append(r);
  }
  return p;
}
// ファイルの名前：「2026/12/06/デイリー.md」は「12/6のノート」、ほかは名前だけ
function srcName(s) {
  const m = /(\d{4})\/(\d{2})\/(\d{2})\/デイリー(\.md)?$/.exec(s);
  if (m) return `${+m[2]}/${+m[3]}のノート`;
  if (s === "デイリー") return "デイリー";
  return s.split("/").pop().replace(/\.md$/, "");
}
const srcIcon = (s) => (s === "Inbox.md" ? "inbox" : /デイリー/.test(s) ? "notebook-text" : "file-text");

/* やること */
const GROUPS = [["late", "期限切れ", "triangle-alert"], ["today", "今日", "calendar-days"], ["week", "7日以内", "calendar-days"], ["later", "それより先", "calendar-days"], ["none", "期限なし", "list-todo"]];
function groupTodo(i, t) {
  if (!i.due) return "none";
  if (i.due < t) return "late";
  if (i.due === t) return "today";
  return i.due <= addDaysK(t, 7) ? "week" : "later";
}
let shownNone = 40;
const keepDone = new Set();
function drawTodos(d) {
  const t = d.today;
  const head = viewHead("RAY チャット", "やること");
  const bar = el("div", "gtool"), seg = el("div", "seg");
  for (const [id, label] of [["all", "すべて"], ["due", "期限あり"], ["project", "プロジェクト"]])
    seg.append(btn(id === vs.filter ? "on" : "", label, () => { vs.filter = id; draw("todos", d); }));
  bar.append(seg);
  const add = panel();
  add.append(panelHead("inbox", "Inbox に足す"));
  const f = el("form", "addRow"), inp = el("input", "inp"), due = el("input", "inp"), b = btn("iconBtn dark", "plus", null, "足す");
  inp.placeholder = "やることを足して Enter"; inp.setAttribute("aria-label", "足すやること"); inp.maxLength = 200; inp.enterKeyHint = "done";
  due.type = "date"; due.setAttribute("aria-label", "期限（なくてもよい）"); due.title = "期限（なくてもよい）";
  b.type = "submit";
  f.append(inp, due, b);
  f.addEventListener("submit", async (e) => {
    e.preventDefault();
    const text = inp.value.trim();
    if (!text) { inp.focus(); return; }
    b.disabled = true;
    const ok = DEMO ? (demoData.todos.items.unshift({ title: text, due: due.value, done: false, project: "", source: "Inbox.md", line: 999, raw: `- [ ] ${text}` }), true)
      : await post("/api/view/todo/add", { text, due: due.value }).catch(() => false);
    b.disabled = false;
    if (!ok) { toast("足せませんでした。Ray が動いているか確かめてください", true); return; }
    inp.value = ""; due.value = ""; toast("Inbox に足しました");
    vs.at = {}; loadView();
  });
  add.append(f);
  const out = [head, bar, add];
  let items = d.items.filter((i) => !i.done || keepDone.has(`${i.source}:${i.line}`));  // 今おわりにしたものは、戻せるように残す
  if (vs.filter === "due") items = items.filter((i) => i.due);
  if (vs.filter === "project") items = items.filter((i) => i.project);
  if (!items.length) {
    const p = panel(), e = el("div", "loadmsg");
    e.append(icon("circle-check"), el("span", "", "該当するやることはありません"));
    p.append(e); out.push(p);
  }
  const groups = {};
  for (const i of items) (groups[vs.filter === "project" ? i.project : groupTodo(i, t)] ||= []).push(i);
  const order = vs.filter === "project" ? Object.keys(groups).sort().map((k) => [k, k, "folder-kanban"]) : GROUPS;
  for (const [id, label, ic] of order) {
    const list = groups[id];
    if (!list) continue;
    list.sort((a, b) => (a.due || "9999").localeCompare(b.due || "9999"));
    const p = panel(), h = panelHead(ic, label, el("span", "", `${list.length}件`));
    if (vs.filter === "project") { const dt = el("i", "pdot"); dt.style.setProperty("--c", d.colors[id] || "var(--sub)"); h.firstChild.replaceWith(dt); }
    p.append(h);
    const shown = id === "none" ? list.slice(0, shownNone) : list;
    for (const i of shown) p.append(todoRow(i, d, t, { noDate: id === "today", inProj: vs.filter === "project" }));
    if (shown.length < list.length) p.append(btn("btn small moreBtn", ["chevron-right", `ほか ${list.length - shown.length} 件`], () => { shownNone = 1e9; draw("todos", d); }));
    out.push(p);
  }
  if (d.projects.length && vs.filter !== "project") {
    const p = panel();
    p.append(panelHead("folder-kanban", "プロジェクトの進み", el("span", "", `${d.projects.length}件`)));
    for (const pr of d.projects) {
      const r = el("div", "pj"), n = el("b"), dt = el("i", "pdot");
      r.style.setProperty("--c", d.colors[pr.name] || "var(--text)");
      n.append(dt, pr.name);
      const bar2 = el("div", "pbar"), fill = el("i");
      fill.style.width = `${pr.total ? Math.round(pr.done / pr.total * 100) : 0}%`;
      bar2.append(fill);
      bar2.setAttribute("role", "img"); bar2.setAttribute("aria-label", `${pr.name}：${pr.total}件のうち${pr.done}件おわり`);
      r.append(n, el("small", "", `${pr.done}/${pr.total}`), bar2);
      p.append(r);
    }
    out.push(p);
  }
  return out;
}
// やること1行（DataStore の todoRow と同じ形）
function todoRow(i, d, t, opt = {}) {
  const r = el("div", "trow" + (i.done ? " done" : ""));
  const label = i.done ? `「${i.title}」をまだにする` : `「${i.title}」を完了にする`;
  const ck = btn("tchk" + (i.done ? " on" : ""), "check", () => toggleTodo(i, d), label);
  ck.setAttribute("aria-pressed", String(i.done));
  const ttl = el("div", "ttl"), meta = el("small");
  if (i.project && !opt.inProj) { const dt = el("i", "pdot"); dt.style.setProperty("--c", d.colors[i.project] || "var(--sub)"); meta.append(dt, i.project); }
  else meta.append(icon(srcIcon(i.source)), srcName(i.source));
  const sep = () => (meta.childNodes.length ? " ・ " : "");
  if (i.milestone) meta.append(sep(), el("span", "tagc", "節目"));
  if (!opt.noDate && i.due) meta.append(sep(), relDay(i.due));
  if (!i.done && i.due && i.due < t) meta.append(el("em", "bad", "期限切れ"));
  ttl.append(el("b", "", i.title), meta);
  r.append(ck, ttl);
  return r;
}
async function toggleTodo(i, d) {
  const done = !i.done;
  keepDone.add(`${i.source}:${i.line}`);
  if (DEMO) { i.done = done; draw("todos", d); toast(done ? "完了にしました" : "まだにしました"); return; }
  i.done = done; draw("todos", d);  // 先に画面を変える
  const r = await fetch("/api/view/todo", { method: "POST", credentials: "same-origin", headers: { "Content-Type": "application/json", "X-Ray": "1" },
    body: JSON.stringify({ source: i.source, line: i.line, raw: i.raw, done }) }).catch(() => null);
  const j = r ? await r.json().catch(() => ({})) : {};
  if (!r || !r.ok) { i.done = !done; draw("todos", d); toast(j.error || "変えられませんでした。Ray が動いているか確かめてください", true); vs.at = {}; loadView(); return; }
  i.raw = j.line || i.raw;
  toast(done ? `「${i.title}」を完了にしました` : `「${i.title}」をまだにしました`);
}

/* ニュース：RSS を Ray が読んで届ける。出どころと用語は Cmd の Notes/ニュースの設定.md に保存 */
vs.nf = "all"; vs.nset = false;
function newsTime(iso) {
  if (!iso) return "";
  const d = new Date(iso), n = new Date(), m = Math.round((n - d) / 60000);
  if (m < 1) return "いま";
  if (m < 60) return `${m}分前`;
  if (m < 60 * 24 && keyOf(d) === keyOf(n)) return `${Math.floor(m / 60)}時間前`;
  return `${md2(keyOf(d))} ${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
}
async function saveNews(cfg, d) {
  if (DEMO) { d.sources = cfg.sources; d.terms = cfg.terms; draw("news", d); return; }
  const r = await fetch("/api/view/news/set", { method: "POST", credentials: "same-origin", headers: { "Content-Type": "application/json", "X-Ray": "1" }, body: JSON.stringify(cfg) }).catch(() => null);
  const j = r ? await r.json().catch(() => ({})) : {};
  if (!r || !r.ok) { toast(j.error || "保存できませんでした。Ray が動いているか確かめてください", true); return; }
  vs.data = {}; vs.at = {}; vs.nf = "all"; loadView();
}
function drawNews(d) {
  const gear = btn("iconBtn" + (vs.nset ? " dark" : ""), "sliders-horizontal", () => { vs.nset = !vs.nset; draw("news", d); }, "出どころと用語を選ぶ");
  const out = [viewHead("RAY チャット", "ニュース", gear)];
  const cfg = () => ({ sources: d.sources.map((x) => ({ name: x.name, url: x.url })), terms: [...d.terms] });
  if (vs.nset) {
    const p = panel("nSet");
    p.append(panelHead("newspaper", "出どころ", `${d.sources.length}件`));
    const have = new Set(d.sources.map((x) => x.url));
    for (const pr of d.presets) {
      const row = el("div", "nOpt"), t = el("span", "", pr.name);
      t.append(el("small", "", pr.group));
      const on = have.has(pr.url);
      row.append(t, btn("btn small " + (on ? "" : "white"), [icon(on ? "check" : "plus"), on ? "選んでいる" : "足す"], () => {
        const c = cfg();
        c.sources = on ? c.sources.filter((x) => x.url !== pr.url) : [...c.sources, { name: pr.name, url: pr.url }];
        saveNews(c, d);
      }));
      p.append(row);
    }
    for (const s of d.sources.filter((x) => !d.presets.some((pr) => pr.url === x.url))) {
      const row = el("div", "nOpt"), t = el("span", "", s.name);
      t.append(el("small", "", s.url));
      row.append(t, btn("iconBtn", "x", () => { const c = cfg(); c.sources = c.sources.filter((x) => x.url !== s.url); saveNews(c, d); }, "外す"));
      p.append(row);
    }
    const f = el("form", "addRow"), nm = el("input", "inp"), ur = el("input", "inp");
    nm.placeholder = "名前（なくてもよい）"; nm.maxLength = 60; ur.placeholder = "RSS のアドレス（https://…）"; ur.type = "url"; ur.maxLength = 500; ur.setAttribute("aria-label", "足す RSS のアドレス");
    f.append(nm, ur, btn("iconBtn dark", "plus", null, "足す"));
    f.addEventListener("submit", (e) => {
      e.preventDefault(); if (!ur.value.trim()) { ur.focus(); return; }
      const c = cfg(); c.sources.push({ name: nm.value.trim(), url: ur.value.trim() }); saveNews(c, d);
    });
    p.append(f, panelHead("search", "用語", "当たった記事に印をつけます"));
    const tw = el("div", "nTerms");
    for (const t of d.terms) {
      const c = el("span", "chip", t);
      c.append(btn("", "x", () => { const k = cfg(); k.terms = k.terms.filter((x) => x !== t); saveNews(k, d); }, `${t} を外す`));
      tw.append(c);
    }
    if (!d.terms.length) tw.append(noData("まだありません。例：生成AI、円安、地震"));
    const tf = el("form", "addRow"), ti = el("input", "inp");
    ti.placeholder = "用語を足して Enter"; ti.maxLength = 40; ti.enterKeyHint = "done"; ti.setAttribute("aria-label", "足す用語");
    tf.append(ti, btn("iconBtn dark", "plus", null, "足す"));
    tf.addEventListener("submit", (e) => {
      e.preventDefault(); if (!ti.value.trim()) { ti.focus(); return; }
      const k = cfg(); k.terms.push(ti.value.trim()); saveNews(k, d);
    });
    p.append(tw, tf);
    out.push(p);
  }
  if (d.empty) { out.push(empty("newspaper", "出どころがありません", "右上の調整ボタンで、読みたいサイトを選んでください。")); return out; }
  const nHit = d.items.filter((i) => i.hit.length).length;
  const opts = [["all", "すべて"], ...(d.terms.length ? [["hit", `用語 ${nHit}`]] : []), ...d.sources.map((x) => [x.url, x.name])];
  if (!opts.some((o) => o[0] === vs.nf)) vs.nf = "all";
  const seg = el("div", "seg");
  for (const [id, label] of opts) seg.append(btn(id === vs.nf ? "on" : "", label, () => { vs.nf = id; draw("news", d); }));
  out.push(seg);
  const list = d.items.filter((i) => vs.nf === "all" || (vs.nf === "hit" ? i.hit.length : i.url === vs.nf));
  const p = panel();
  for (const [u, why] of Object.entries(d.errors || {})) {
    const s = d.sources.find((x) => x.url === u);
    if (s && (vs.nf === "all" || vs.nf === u)) p.append(noData(`${s.name}：${why}`));
  }
  if (!list.length) p.append(noData(vs.nf === "hit" ? "選んだ用語に当たる記事は、いまありません。" : "記事がありません。"));
  for (const i of list.slice(0, 120)) {
    const a = el("a", "nRow"); a.href = i.link; a.target = "_blank"; a.rel = "noopener noreferrer";
    a.append(el("b", "", i.title));
    if (i.summary) a.append(el("p", "", i.summary));
    const m = el("div", "nMeta");
    m.append(el("span", "", i.source), el("span", "", newsTime(i.date)));
    for (const h of i.hit) m.append(el("span", "chip hit", h));
    a.append(m); p.append(a);
  }
  out.push(p);
  return out;
}

/* 記録：DataStore のお金・ヘルスの部品（.fin） */
function recSeg() {
  const seg = el("div", "seg");
  for (const [id, label] of [["diary", "日記"], ["money", "お金"], ["workout", "筋トレ"], ["usage", "残り"]])
    seg.append(btn(id === vs.sub ? "on" : "", label, () => { vs.sub = id; localStorage.setItem("raychat.records", id); loadView(); }));
  return seg;
}
const yen = (n) => `${n < 0 ? "−" : ""}¥${Math.abs(Math.round(n)).toLocaleString("ja-JP")}`;
const cum = (arr) => { let s = 0; return arr.map((v) => (s += v)); };
const daysIn = (ym) => { const [y, m] = ym.split("-").map(Number); return new Date(y, m, 0).getDate(); };
// 家計アプリと同じカテゴリの色（名前で引く）
const CAT_COLOR = { 食費: "#f76b15", 日用品: "#12a594", 交通: "#0090ff", 交通費: "#0090ff", 住まい: "#6e56cf", 家賃: "#6e56cf", 水道光熱: "#e2a336", 水道光熱費: "#e2a336", 通信: "#05a2c2", 通信費: "#05a2c2",
  趣味: "#8e4ec6", 交際: "#d6409f", 交際費: "#d6409f", 衣服: "#e54666", 美容: "#ab4aba", 医療: "#e5484d", 教育: "#30a46c", サブスク: "#3e63dd", カフェ: "#a07553", その他: "#8b8b93",
  給与: "#30a46c", 給料: "#30a46c", 副業: "#12a594", 臨時収入: "#d6409f" };
const CC = ["#fb923c", "#38bdf8", "#a78bfa", "#4ade80", "#f472b6", "#facc15"];
const catColor = (name, i = 0) => CAT_COLOR[name] || CC[i % CC.length];
function smoothPath(pts) {
  if (pts.length < 2) return pts.length ? `M${pts[0][0]},${pts[0][1]}` : "";
  const ys = pts.map((p) => p[1]), lo = Math.min(...ys), hi = Math.max(...ys), cy = (y) => Math.max(lo, Math.min(hi, y));
  let s = `M${pts[0][0].toFixed(1)},${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, cy(p1[1] + (p2[1] - p0[1]) / 6)], c2 = [p2[0] - (p3[0] - p1[0]) / 6, cy(p2[1] - (p3[1] - p1[1]) / 6)];
    s += ` C${c1[0].toFixed(1)},${c1[1].toFixed(1)} ${c2[0].toFixed(1)},${c2[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`;
  }
  return s;
}
let svgId = 0;
// 小さな線のグラフ（下を色でうすくぬる）
function spark(vals, color, w = 120, h = 56, fromZero = true) {
  const id = "sg" + ++svgId, max = fromZero ? Math.max(1, ...vals) : Math.max(...vals), min = fromZero ? Math.min(0, ...vals) : Math.min(...vals);
  const pts = vals.map((v, i) => [vals.length < 2 ? w : (i / (vals.length - 1)) * w, h - 3 - ((v - min) / (max - min || 1)) * (h - 8)]);
  const line = smoothPath(pts);
  return `<svg class="fSpark" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true">
    <defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${color}" stop-opacity=".38"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></linearGradient></defs>
    <path d="${line} L${w},${h} L0,${h} Z" fill="url(#${id})"/><path d="${line}" fill="none" stroke="${color}" stroke-width="2" vector-effect="non-scaling-stroke" class="fGlow" style="--g:${color}"/></svg>`;
}
// 大きな線のグラフ：押す・マウスを乗せると、その日の額
function bigChart(vals, keys, color, fmt) {
  const W = 600, H = 200, id = "bg" + ++svgId, max = Math.max(1, ...vals) * 1.12;
  const pts = vals.map((v, i) => [(i / Math.max(1, vals.length - 1)) * W, H - 6 - (v / max) * (H - 18)]);
  const box = el("div", "fBig");
  box.setAttribute("role", "img");
  box.setAttribute("aria-label", vals.map((v, i) => `${md2(keys[i])} ${fmt(v)}`).join("、"));
  box.innerHTML = `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true">
    <defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${color}" stop-opacity=".32"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></linearGradient></defs>
    <g class="fGrid">${[0.25, 0.5, 0.75].map((y) => `<line x1="0" x2="${W}" y1="${H * y}" y2="${H * y}"/>`).join("")}</g>
    <path d="${smoothPath(pts)} L${W},${H} L0,${H} Z" fill="url(#${id})"/>
    <path d="${smoothPath(pts)}" fill="none" stroke="${color}" stroke-width="2.2" vector-effect="non-scaling-stroke" class="fGlow" style="--g:${color}"/></svg>`;
  const tip = el("div", "fTip"); tip.hidden = true;
  const dot = el("i", "fDot"); dot.hidden = true; dot.style.setProperty("--g", color);
  const vl = el("i", "fVline"); vl.hidden = true;
  box.append(vl, dot, tip);
  const at = (x) => {
    const r = box.getBoundingClientRect(), i = Math.max(0, Math.min(vals.length - 1, Math.round(((x - r.left) / r.width) * (vals.length - 1))));
    const px = (pts[i][0] / W) * r.width, py = (pts[i][1] / H) * r.height;
    dot.hidden = tip.hidden = vl.hidden = false;
    dot.style.left = px + "px"; dot.style.top = py + "px"; vl.style.left = px + "px"; vl.style.top = py + "px";
    tip.textContent = `${mdDay(keys[i])}  ${fmt(vals[i])}`;
    tip.style.left = Math.max(50, Math.min(r.width - 50, px)) + "px"; tip.style.top = Math.max(0, py - 38) + "px";
  };
  box.addEventListener("pointermove", (e) => at(e.clientX));
  box.addEventListener("pointerdown", (e) => at(e.clientX));
  box.addEventListener("pointerleave", () => { dot.hidden = tip.hidden = vl.hidden = true; });
  return box;
}
// 棒のグラフ（ヘルスの「歩数」「週ごとの総挙上量」と同じ）
function bars(vals, labels, color, fmt, onIdx = -1) {
  const TH = 84, box = el("div", "hBars"), max = Math.max(1, ...vals.map((v) => v || 0)) * 1.08;
  box.setAttribute("role", "img");
  box.setAttribute("aria-label", vals.map((v, i) => `${labels[i]} ${v ? fmt(v) : "なし"}`).join("、"));
  const every = Math.ceil(vals.length / 7);
  vals.forEach((v, i) => {
    const c = el("div", "hBar" + (!v ? " none" : "") + (i === onIdx ? " on" : ""));
    c.title = `${labels[i]}  ${v ? fmt(v) : "記録なし"}`;
    const t = el("span", "t"), b2 = el("i");
    b2.style.height = !v ? "3px" : Math.max(3, (v / max) * TH) + "px"; b2.style.setProperty("--g", color); t.append(b2);
    c.append(t, el("small", "", (vals.length - 1 - i) % every === 0 ? labels[i] : ""));
    box.append(c);
  });
  return box;
}
const fCard = (cls, title, sub) => { const c = el("div", "fCard " + cls); c.append(el("h3", "", title)); if (sub) c.append(el("p", "fSub", sub)); return c; };
function fKpi(title, sub, val, color, vals, delta, fromZero = true) {
  const c = fCard("fKpi", title, sub);
  const v = el("div", "fVal"); [].concat(val).forEach((x) => v.append(x)); c.append(v);
  if (delta) c.append(delta);
  const ok = vals.filter((x) => x != null);
  if (new Set(ok.map((x) => x.toFixed(2))).size > 1) { const sp = el("div", "fSpk"); sp.innerHTML = spark(ok, color, 120, 56, fromZero); c.append(sp); }
  return c;
}
const fDelta = (b, cls, rest) => { const s = el("span", "fDelta"); if (b) s.append(el("b", cls || "", b)); if (rest) s.append(rest); return s; };
const yenVal = (n) => [el("small", "", n < 0 ? "−¥" : "¥"), Math.round(Math.abs(n)).toLocaleString("ja-JP")];
function fFoot(l, r) {
  const f = el("div", "fFoot"), a = el("div"); a.append(el("small", "", l[0]), el("b", "", l[1])); f.append(a);
  if (r) { const b = el("div", "r"); b.append(el("small", "", r[0]), el("span", "", r[1])); f.append(b); }
  return f;
}

/* 答えにつく図・表・カード（Ray の「@画面」の場面）。声の Ray がプレゼンテーションのように出す絵を、チャットでも答えの下に出す */
const SCN_ICON = { table: "table", steps: "list-ordered", calc: "list-ordered", chart: "chart-column", diagram: "folder-kanban",
  calendar: "calendar-days", todos: "list-todo", habits: "calendar-check", body: "heart-pulse", kakei: "chart-column",
  workout: "chart-column", weather: "calendar-clock", note: "notebook-text", diff: "file-text", web: "external-link", sources: "external-link" };
const SCN_NAME = { table: "表", steps: "手順", calc: "計算", chart: "グラフ", diagram: "図", calendar: "予定", todos: "やること",
  habits: "習慣", body: "からだ", kakei: "家計", workout: "筋トレ", weather: "天気", note: "ノート", diff: "変えたところ", web: "ウェブ", sources: "調べたページ" };
const str = (x) => (x == null ? "" : String(x));
const arr = (x) => (Array.isArray(x) ? x : []);
function drawScenes(r, list) {
  const ok = arr(list).filter((s) => s && typeof s === "object" && s.data && typeof s.data === "object");
  if (!ok.length) return;
  r.querySelector(".scns")?.remove();
  const box = el("div", "scns");
  for (const s of ok.slice(0, 4)) {
    let body = null;
    try { body = (SCN[s.kind] || (() => null))(s.data); } catch (e) { body = null; }
    if (!body) continue;
    const c = el("section", "scn"), h = el("div", "scnHead");
    h.append(icon(SCN_ICON[s.kind] || "file-text"), el("span", "k", SCN_NAME[s.kind] || s.kind));
    if (s.data.title) h.append(el("b", "", str(s.data.title)));
    c.append(h, body);
    box.append(c);
  }
  if (box.children.length) r.insertBefore(box, r.querySelector(".meta"));
}
const scnList = (items, cls = "scnList") => { const u = el("ul", cls); items.forEach((x) => u.append(x)); return u; };
const li = (...kids) => { const l = el("li"); kids.forEach((k) => l.append(typeof k === "string" ? el("span", "", k) : k)); return l; };
// 線のグラフ（いくつかの系列）
function lineChart(labels, series, unit) {
  const W = 600, H = 180, all = series.flatMap((s) => s.values).filter((v) => typeof v === "number");
  if (!all.length) return null;
  let lo = Math.min(...all), hi = Math.max(...all); const pad = (hi - lo || Math.abs(hi) || 1) * 0.12; lo -= pad; hi += pad;
  const n = Math.max(2, labels.length || Math.max(...series.map((s) => s.values.length)));
  const box = el("div", "scnChart");
  box.setAttribute("role", "img");
  box.setAttribute("aria-label", series.map((s) => `${s.name}：` + s.values.map((v, i) => `${str(labels[i])} ${v}${unit}`).join("、")).join("。"));
  const paths = series.map((s, k) => {
    const pts = s.values.map((v, i) => (typeof v === "number" ? [(i / (n - 1)) * W, H - 6 - ((v - lo) / (hi - lo)) * (H - 14)] : null)).filter(Boolean);
    const c = catColor("", k);
    return `<path d="${smoothPath(pts)}" fill="none" stroke="${c}" stroke-width="2.2" vector-effect="non-scaling-stroke" class="fGlow" style="--g:${c}"/>`;
  }).join("");
  box.innerHTML = `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true"><g class="fGrid">${[0.25, 0.5, 0.75].map((y) => `<line x1="0" x2="${W}" y1="${H * y}" y2="${H * y}"/>`).join("")}</g>${paths}</svg>`;
  const ax = el("div", "scnAxis"); ax.append(el("span", "", str(labels[0])), el("span", "", str(labels[labels.length - 1]))); box.append(ax);
  if (series.length > 1 || series[0].name) {
    const lg = el("div", "scnLegend");
    series.forEach((s, k) => { const i = el("span"); const d = el("i"); d.style.background = catColor("", k); i.append(d, str(s.name)); lg.append(i); });
    box.append(lg);
  }
  const last = el("div", "scnRange"); last.textContent = `${Math.round(Math.min(...all) * 10) / 10}〜${Math.round(Math.max(...all) * 10) / 10}${unit}`; box.append(last);
  return box;
}
let scnMermaid = null;
function scnLoadMermaid() {
  if (!scnMermaid) scnMermaid = new Promise((ok, ng) => {
    const sc = document.createElement("script"); sc.src = "/vendor/mermaid.min.js";
    sc.onload = () => (window.mermaid ? ok(window.mermaid) : ng(new Error("no mermaid")));
    sc.onerror = () => { sc.remove(); scnMermaid = null; ng(new Error("load")); };
    document.head.appendChild(sc);
  });
  return scnMermaid;
}
const SCN = {
  table(d) {
    const cols = arr(d.columns), rows = arr(d.rows); if (!rows.length) return null;
    const wrap = el("div", "scnTable md"), t = el("table"), hl = new Set(arr(d.highlight).map(Number));
    if (cols.length) { const tr = el("tr"); cols.forEach((c) => tr.append(el("th", "", str(c)))); const th = el("thead"); th.append(tr); t.append(th); }
    const tb = el("tbody");
    rows.forEach((row, i) => { const tr = el("tr", hl.has(i) ? "hl" : ""); arr(row).forEach((c) => tr.append(el("td", "", str(c)))); tb.append(tr); });
    t.append(tb); wrap.append(t); return wrap;
  },
  steps(d) {
    const st = arr(d.steps); if (!st.length) return null;
    const o = el("ol", "scnSteps");
    st.forEach((s, i) => { const l = el("li"); /* 話している番号（current）は声のときだけ */ l.append(el("i", "", String(i + 1)), el("span", "", str(s))); o.append(l); });
    return o;
  },
  calc(d) {
    const b = el("div", "scnCalc");
    if (d.expr) b.append(el("code", "", str(d.expr)));
    arr(d.steps).forEach((s) => b.append(el("div", "st", "= " + str(s).replace(/^=\s*/, ""))));
    if (d.result != null) b.append(el("div", "res", str(d.result)));
    return b.children.length ? b : null;
  },
  chart(d) {
    const labels = arr(d.labels).map(str), series = arr(d.series).map((s) => ({ name: str(s?.name), values: arr(s?.values).map(Number).filter((v) => !Number.isNaN(v)) })).filter((s) => s.values.length);
    if (!series.length) return null;
    const unit = str(d.unit);
    if (d.type === "bar" && series.length === 1) {
      const b = el("div"); b.append(bars(series[0].values, labels, CC[1], (v) => `${v.toLocaleString("ja-JP")}${unit}`));
      const lst = scnList(series[0].values.map((v, i) => li(str(labels[i]), el("b", "", `${v.toLocaleString("ja-JP")}${unit}`))), "scnKv"); b.append(lst);
      return b;
    }
    return lineChart(labels, series, unit);
  },
  diagram(d) {
    const b = el("div", "scnDiagram");
    if (d.code) {
      const pre = el("pre", "src", str(d.code)); b.append(pre);
      scnLoadMermaid().then(async (m) => {
        const dark = matchMedia("(prefers-color-scheme: dark)").matches;
        m.initialize({ startOnLoad: false, securityLevel: "strict", theme: dark ? "dark" : "neutral", fontFamily: "inherit" });
        const { svg } = await m.render("scnm" + ++svgId, str(d.code));
        const g = el("div", "svg"); g.innerHTML = svg; pre.replaceWith(g);
      }).catch(() => {});
      return b;
    }
    const nodes = arr(d.nodes); if (!nodes.length) return null;
    const names = Object.fromEntries(nodes.map((n) => [str(n.id), str(n.text).split("\n")[0]]));
    const edges = arr(d.edges);
    if (edges.length) b.append(scnList(edges.map((e) => li(names[str(e.a)] || str(e.a), el("i", "arr", "→"), names[str(e.b)] || str(e.b), e.text ? el("small", "", str(e.text)) : ""))));
    else b.append(scnList(nodes.map((n) => li(names[str(n.id)]))));
    return b;
  },
  calendar(d) {
    const ev = arr(d.events); if (!ev.length) return el("p", "scnNone", "この期間の予定はありません");
    const by = {}; ev.forEach((e) => (by[e.date] = by[e.date] || []).push(e));
    const b = el("div", "scnCal");
    Object.keys(by).sort().slice(0, 14).forEach((k) => {
      const g = el("div", "cd"); g.append(el("div", "dh", /^\d{4}-\d\d-\d\d$/.test(k) ? mdDay(k) : k));
      by[k].forEach((e) => { const l = el("div", "ev" + (e.done ? " done" : "")); l.append(el("span", "tm", e.start ? str(e.start) + (e.end ? "–" + str(e.end) : "") : "終日"), el("span", "", str(e.title))); g.append(l); });
      b.append(g);
    });
    return b;
  },
  todos(d) {
    const it = arr(d.items); if (!it.length) return el("p", "scnNone", "やることはありません");
    return scnList(it.slice(0, 12).map((t) => {
      const l = li(el("i", "chk" + (t.done ? " on" : "")), el("span", "t", str(t.title)));
      if (t.due) l.append(el("small", t.overdue ? "late" : "", relDay(t.due)));
      if (t.done) l.classList.add("done");
      return l;
    }), "scnTodo");
  },
  habits(d) {
    const hs = arr(d.habits); if (!hs.length) return null;
    return scnList(hs.map((h) => {
      const cells = el("span", "cells");
      arr(h.cells).forEach((c) => { const i = el("i", str(c.state)); i.title = `${str(c.date)} ${str(c.state)}`; if (c.state === "done") i.style.background = h.color || "var(--text)"; cells.append(i); });
      return li(el("span", "t", str(h.name)), cells, el("small", "", h.streak ? `${h.streak}日続く` : `${h.done || 0}/${h.due || 0}`));
    }), "scnHabit");
  },
  body(d) { return scnSeries(arr(d.series).map((s) => ({ name: str(s.name), unit: str(s.unit), pts: arr(s.points), change: s.change }))); },
  workout(d) { return scnSeries(arr(d.series).map((s) => ({ name: str(s.name), unit: "kg", pts: arr(s.points).map((p) => ({ date: p.date, value: p.e1rm ?? p.weight })) }))); },
  kakei(d) {
    const b = el("div", "scnKakei"), k = el("div", "kpis");
    const kp = (t, v) => { const x = el("div"); x.append(el("small", "", t), el("b", "", v)); k.append(x); };
    kp("収入", yen(d.income || 0)); kp("支出", yen(d.expense || 0)); if (d.remaining != null) kp("予算の残り", yen(d.remaining));
    b.append(k);
    const cats = arr(d.categories).filter((c) => c.amount > 0).sort((a, c) => c.amount - a.amount).slice(0, 8);
    const max = Math.max(1, ...cats.map((c) => c.amount));
    cats.forEach((c, i) => { const r = el("div", "cat"), bar = el("i"); bar.style.width = (c.amount / max) * 100 + "%"; bar.style.background = catColor(c.name, i); r.append(el("span", "", str(c.name)), el("span", "bar"), el("b", "", yen(c.amount))); r.querySelector(".bar").append(bar); b.append(r); });
    return b;
  },
  weather(d) {
    const b = el("div", "scnWx"), k = el("div", "kpis");
    const kp = (t, v) => { const x = el("div"); x.append(el("small", "", t), el("b", "", v)); k.append(x); };
    if (d.max != null) kp("最高", `${d.max}°`); if (d.min != null) kp("最低", `${d.min}°`); if (d.pop != null) kp("降水", `${d.pop}%`);
    b.append(k);
    const hrs = arr(d.hours).filter((_, i) => i % 3 === 0).slice(0, 8);
    if (hrs.length) { const h = el("div", "hrs"); hrs.forEach((x) => { const c = el("div"); c.append(el("small", "", str(x.time)), el("span", "", str(x.sky)), el("b", "", `${x.temp}°`)); h.append(c); }); b.append(h); }
    return b;
  },
  note(d) {
    const b = el("div", "scnNote"); b.append(el("div", "path", str(d.path)));
    const hit = arr(d.lines).filter((l) => l.hit);
    const lines = (hit.length ? hit : arr(d.lines)).slice(0, 6);
    lines.forEach((l) => b.append(el("blockquote", "", str(l.text))));
    return b;
  },
  diff(d) {
    const fs = arr(d.files); if (!fs.length) return el("p", "scnNone", "変えたところはありません");
    return scnList(fs.slice(0, 12).map((f) => {
      const ls = arr(f.lines), add = ls.filter((l) => /^\+(?!\+\+)/.test(str(l.text ?? l))).length, del = ls.filter((l) => /^-(?!--)/.test(str(l.text ?? l))).length;
      return li(el("code", "", str(f.path)), el("small", "add", `+${add}`), el("small", "del", `−${del}`));
    }), "scnDiff");
  },
  web(d) { return d.url ? scnLink(d) : null; },
  sources(d) { const it = arr(d.items).filter((x) => x && x.url); return it.length ? scnList(it.slice(0, 8).map((x) => { const l = el("li"); l.append(scnLink(x)); return l; }), "scnSrc") : null; },
};
function scnLink(d) {
  let u; try { u = new URL(str(d.url)); } catch (e) { return el("span", "", str(d.title || d.url)); }
  if (!/^https?:$/.test(u.protocol)) return el("span", "", str(d.title || d.url));
  const a = el("a", "scnLink"); a.href = u.href; a.target = "_blank"; a.rel = "noopener noreferrer";
  a.append(el("b", "", str(d.title || u.hostname)), el("small", "", str(d.site || u.hostname)));
  if (d.quote) a.append(el("q", "", str(d.quote)));
  return a;
}
function scnSeries(list) {
  const ok = list.filter((s) => s.pts.filter((p) => typeof p.value === "number").length);
  if (!ok.length) return el("p", "scnNone", "記録がありません");
  const b = el("div", "scnSeries");
  ok.slice(0, 4).forEach((s, k) => {
    const pts = s.pts.filter((p) => typeof p.value === "number"), vals = pts.map((p) => p.value), last = vals[vals.length - 1];
    const c = el("div", "one"), top = el("div", "top");
    const ch = s.change ?? (vals.length > 1 ? last - vals[0] : null);
    top.append(el("span", "", s.name), el("b", "", `${Math.round(last * 10) / 10}${s.unit}`));
    if (ch != null && vals.length > 1) top.append(el("small", "", `${ch > 0 ? "+" : ch < 0 ? "−" : "±"}${Math.abs(Math.round(ch * 10) / 10)}${s.unit}`));
    c.append(top);
    if (new Set(vals).size > 1) { const sp = el("div", "spk"); sp.innerHTML = spark(vals, catColor("", k), 300, 56, false); c.append(sp); }
    const ax = el("div", "scnAxis"); ax.append(el("span", "", md2(str(pts[0].date))), el("span", "", md2(str(pts[pts.length - 1].date)))); c.append(ax);
    b.append(c);
  });
  return b;
}

/* 記録：お金 */
let moneyCat = null;
function drawMoney(d) {
  vs.mmonth = d.month;
  const t = todayStr(), ym = d.month, [yy, mm] = ym.split("-").map(Number);
  const isNow = ym === t.slice(0, 7), upto = isNow ? +t.slice(8) : ym > t.slice(0, 7) ? 0 : daysIn(ym), n1 = Math.max(upto, 1);
  const head = viewHead("RAY チャット", "記録", recSeg());
  const wrap = el("div", "fin");
  const bar = el("div", "fBar");
  bar.append(btn("iconBtn", "chevron-left", () => { vs.mmonth = d.prev; moneyCat = null; loadView(); }, "前の月"),
    el("h2", "fTtl", `${yy}年${mm}月`), btn("iconBtn", "chevron-right", () => { vs.mmonth = d.next; moneyCat = null; loadView(); }, "次の月"));
  if (!isNow) bar.append(btn("btn small white", "今月", () => { vs.mmonth = ""; moneyCat = null; loadView(); }));
  bar.append(el("span", "fPill", `${d.txs.length}件`));
  if (isNow && d.days_left) bar.append(el("span", "fSub fLast", `今月はあと${d.days_left}日`));
  wrap.append(bar);
  // 日ごとの出入り（この月の記録から）
  const day = Array.from({ length: daysIn(ym) }, () => ({ in: 0, out: 0 }));
  for (const x of d.txs) { const i = +x.date.slice(8) - 1; if (day[i]) day[i][x.type === "income" ? "in" : "out"] += x.amount; }
  const mi = d.months.findIndex((x) => x.month === ym), prev = mi > 0 ? d.months[mi - 1] : null;
  const delta = (a, b, good) => {
    if (!b) return fDelta("", "", a ? "先月の記録はなし" : "");
    const r = ((a - b) / Math.abs(b)) * 100, up = r >= 0;
    return fDelta(`${up ? "+" : ""}${r.toFixed(1)}%`, up === good ? "g" : "r", " 先月から");
  };
  const ks = el("div", "fKpis");
  ks.append(
    fKpi("収入", `${mm}月に入ったお金`, yenVal(d.income), "#4ade80", cum(day.map((x) => x.in)), delta(d.income, prev?.income, true)),
    fKpi("出費", `${mm}月につかったお金`, yenVal(d.expense), "#fb923c", cum(day.map((x) => x.out)), delta(d.expense, prev?.expense, false)),
    fKpi("のこり", "収入 − 出費", yenVal(d.income - d.expense), "#a78bfa", cum(day.map((x) => x.in - x.out)), prev ? delta(d.income - d.expense, prev.income - prev.expense, true) : null));
  wrap.append(ks);
  // 出費の推移 ＋ 口座
  const row = el("div", "fRow");
  const ch = fCard("fChart", "出費の推移", `1日ごとの出費・${mm}月1日〜${n1}日`);
  const dvals = day.slice(0, n1).map((x) => x.out), dkeys = dvals.map((_, i) => `${ym}-${String(i + 1).padStart(2, "0")}`);
  ch.append(dvals.length > 1 && d.expense ? bigChart(dvals, dkeys, "#4ade80", yen) : el("div", "fEmpty", "この月の出費はまだありません"));
  ch.append(fFoot(["1日あたり", yen(d.expense / n1)], ["期間", `${yy}/${mm}/1 – ${yy}/${mm}/${n1}`]));
  row.append(ch);
  if (d.balances.length) {
    const ac = fCard("fAccts", "口座", "いまの残高（口座の最初の残高＋記録した出入り）");
    d.balances.forEach((b, i) => {
      const r = el("div", "fCat"), ic = el("span", "fIc", b.name.slice(0, 1));
      ic.style.background = /銀行/.test(b.name) ? "#0090ff" : /カード/.test(b.name) ? "#f76b15" : /現金/.test(b.name) ? "#30a46c" : CC[(i + 1) % CC.length];
      const nm = el("span", "fNm"); nm.append(el("b", "", b.name), el("small", "", yen(b.balance)));
      r.append(ic, nm); ac.append(r);
    });
    ac.append(fFoot(["合計", yen(d.total)]));
    row.append(ac);
  }
  wrap.append(row);
  // カテゴリ ＋ 6か月
  const row2 = el("div", "fRow");
  const cats = fCard("fCats", "カテゴリ", "出費の多い順（押すと記録をしぼる）");
  if (!d.categories.length) cats.append(el("div", "fEmpty", "出費がまだありません"));
  d.categories.slice(0, 7).forEach((c, i) => {
    const r = btn("fCat" + (moneyCat === c.name ? " on" : ""), [], () => { moneyCat = moneyCat === c.name ? null : c.name; draw("money", d); }, c.name);
    r.setAttribute("aria-pressed", String(moneyCat === c.name));
    const ic = el("span", "fIc", c.name.slice(0, 1)); ic.style.background = catColor(c.name, i);
    const nm = el("span", "fNm"); nm.append(el("b", "", c.name), el("small", "", `${yen(c.amount)}・${d.expense ? Math.round((c.amount / d.expense) * 100) : 0}%`));
    const per = Array(daysIn(ym)).fill(0);
    for (const x of d.txs) if (x.type !== "income" && x.category === c.name) per[+x.date.slice(8) - 1] += x.amount;
    const sp = el("span", "fCs"); sp.innerHTML = spark(cum(per.slice(0, Math.max(n1, 2))), "#4ade80", 90, 26);
    r.append(ic, nm, sp); cats.append(r);
  });
  row2.append(cats);
  const six = fCard("hSide", "6か月の出費", "月ごとの使ったお金");
  six.append(bars(d.months.map((x) => x.expense), d.months.map((x) => `${+x.month.slice(5)}月`), "#fb923c", yen, mi));
  const avg = d.months.length ? d.months.reduce((a, x) => a + x.expense, 0) / d.months.length : 0;
  six.append(fFoot(["1か月の平均", yen(avg)], ["入ったお金の平均", yen(d.months.length ? d.months.reduce((a, x) => a + x.income, 0) / d.months.length : 0)]));
  row2.append(six);
  wrap.append(row2);
  // 記録の一覧
  const lc = el("div", "fCard fList"), lh = el("div", "fHead");
  lh.append(el("h3", "", moneyCat ? `記録・${moneyCat}` : "記録"));
  if (moneyCat) lh.append(btn("btn small white", ["x", "しぼりこみを外す"], () => { moneyCat = null; draw("money", d); }));
  lc.append(lh);
  const rows = d.txs.filter((x) => !moneyCat || x.category === moneyCat).slice().sort((a, b) => b.date.localeCompare(a.date)).slice(0, 60);
  if (!rows.length) lc.append(el("div", "fEmpty", "この月の記録はありません。家計のアプリで記録すると、ここに出ます。"));
  for (const x of rows) {
    const inc = x.type === "income", r = el("div", "fRec");
    const ic = el("span", "fIc sm", x.category.slice(0, 1)); ic.style.background = CAT_COLOR[x.category] || (inc ? "#30a46c" : "#8b8b93");
    const nm = el("span", "fRn"); nm.append(el("b", "", x.memo || x.category), el("small", "", [mdDay(x.date), x.category, x.account].filter(Boolean).join("・")));
    r.append(ic, nm, el("span", "fRa" + (inc ? " in" : ""), (inc ? "+" : "−") + yen(x.amount)));
    lc.append(r);
  }
  wrap.append(lc);
  return [head, wrap];
}

/* 記録：筋トレ（DataStore のヘルスの筋トレの部分） */
const LIFT = "#fb923c";
/* 残り：Ray の /events の usage（Claude・Codex は「残り何％」、Gemini と無料枠は「今日の回数」） */
function usageRow(name, left, sub, note) {
  // left は残りの割合（0〜100）。分からないときは null（帯は出さない）
  const r = el("div", "uRow"), top = el("div", "uTop");
  top.append(el("b", "", name), el("span", "uVal", left == null ? (note || "不明") : `残り ${left}%`));
  r.append(top);
  if (left != null) {
    const bar = el("div", "uBar"), fill = el("i", left <= 10 ? "low" : left <= 30 ? "mid" : "");
    fill.style.width = `${Math.max(2, left)}%`;
    bar.append(fill); bar.setAttribute("role", "img"); bar.setAttribute("aria-label", `${name}の残り ${left}パーセント`);
    r.append(bar);
  }
  if (sub) r.append(el("div", "uSub", sub));
  return r;
}
function resetText(iso) {
  if (!iso) return "";
  const t = new Date(iso);
  if (isNaN(t)) return "";
  const hm = `${t.getHours()}:${String(t.getMinutes()).padStart(2, "0")}`;
  return keyOf(t) === todayStr() ? `今日 ${hm} にもどる` : `${md2(keyOf(t))} ${hm} にもどる`;
}
function drawUsage(u) {
  const head = viewHead("RAY チャット", "記録", recSeg());
  const out = [head];
  if (!u || !Object.keys(u).length) {
    out.push(empty("loader", "まだ読めていません", "Ray が残りを調べています。少し待つと出ます。使えない設定のときは、Ray の設定の ui の usage を確かめてください。"));
    return out;
  }
  const p1 = panel(); p1.append(panelHead("bot", "Claude と Codex", el("span", "", u.checked ? `${u.checked} 時点` : "")));
  const c = u.claude;
  if (c && c.ok) {
    if (c.five_hour) p1.append(usageRow("Claude 5時間", c.five_hour.left, resetText(c.five_hour.resets_at)));
    if (c.seven_day) p1.append(usageRow("Claude 1週間", c.seven_day.left, resetText(c.seven_day.resets_at)));
    if (c.as_of) p1.append(el("div", "uSub", `聞けなかったので ${c.as_of} の数です`));
  } else p1.append(usageRow("Claude", null, c && c.why ? c.why : "", "不明"));
  const x = u.codex;
  if (x && x.ok) for (const w of x.windows) p1.append(usageRow(`Codex ${w.name}`, w.left, resetText(w.resets_at)));
  else if (x) p1.append(usageRow("Codex", null, x.why || "", "不明"));
  out.push(p1);

  const rows = [];
  const g = u.gemini;
  if (g) {
    if (!g.ok) rows.push(usageRow("Gemini", null, g.why || "", "使えません"));
    else rows.push(usageRow("Gemini", g.limit ? Math.round((g.left / g.limit) * 100) : null, `今日あと ${g.left}回（上限 ${g.limit}回・${g.reset_hour}時にもどる）`, `今日あと ${g.left}回`));
  }
  for (const f of u.free || []) {
    if (!f.ok) { rows.push(usageRow(f.name, null, f.why || "", "使えません")); continue; }
    if (f.limit) rows.push(usageRow(f.name, Math.round((f.left / f.limit) * 100), `今日 ${f.used}回 ／ 上限 ${f.limit}回（${f.reset_hour}時にもどる）`));
    else rows.push(usageRow(f.name, f.exhausted ? 0 : null, `上限は分かりません`, `今日 ${f.used}回`));
  }
  const tv = u.tavily;
  if (tv) rows.push(tv.ok ? usageRow("検索（Tavily）", Math.round((tv.left / tv.limit) * 100), `今月あと ${tv.left}回 ／ ${tv.limit}回`) : usageRow("検索（Tavily）", null, tv.why || "", "不明"));
  if (rows.length) { const p2 = panel(); p2.append(panelHead("search", "無料枠・検索")); rows.forEach((r) => p2.append(r)); out.push(p2); }
  out.push(el("div", "noData", "トークンの数ではなく、枠の残りです。Claude と Codex は割合、無料枠は回数で出ます。"));
  return out;
}
function drawWorkout(d) {
  const head = viewHead("RAY チャット", "記録", recSeg());
  const wrap = el("div", "fin");
  const s = d.sessions || [], t = todayStr();
  const bar = el("div", "fBar");
  bar.append(el("h2", "fTtl", "筋トレ"), el("span", "fPill", `${s.length}回`));
  if (s[0]) bar.append(el("span", "fSub fLast", `記録：${mdDay(s[0].date)} まで`));
  wrap.append(bar);
  const wk0 = addDaysK(t, -((new Date(t + "T00:00:00").getDay() + 6) % 7));   // 今週の月曜
  const weekOf = (i) => { const a = addDaysK(wk0, (i - 7) * 7); return [a, addDaysK(a, 6)]; };
  const wkVol = Array.from({ length: 8 }, (_, i) => { const [a, b] = weekOf(i); return s.filter((x) => x.date >= a && x.date <= b).reduce((v, x) => v + (x.volume || 0), 0); });
  const wkCnt = Array.from({ length: 8 }, (_, i) => { const [a, b] = weekOf(i); return s.filter((x) => x.date >= a && x.date <= b).length; });
  const thisWeek = s.filter((x) => x.date >= wk0);
  const in30 = s.filter((x) => x.date >= addDaysK(t, -29)).length;
  const ks = el("div", "fKpis hKpis");
  ks.append(
    fKpi("前にやった日", s[0] ? (s[0].date === t ? "今日" : `${Math.round((new Date(t + "T00:00:00") - new Date(s[0].date + "T00:00:00")) / 864e5)}日前`) : "まだ記録がありません",
      s[0] ? `${md2(s[0].date)}（${dowOf(s[0].date)}）` : "—", LIFT, [], s[0]?.start ? fDelta(s[0].start, "", " から") : null),
    fKpi("筋トレ", "今週（月曜から）", [String(thisWeek.length), el("small", "", " 回")], LIFT, wkVol,
      fDelta(`${Math.round(thisWeek.reduce((a, x) => a + (x.volume || 0), 0)).toLocaleString("ja-JP")}kg`, "", " 今週の総挙上量")),
    fKpi("この30日", "やった日の数", [String(in30), el("small", "", " 回")], LIFT, wkCnt),
    fKpi("前回の総挙上量", s[0] ? `${s[0].sets}セット` : "—", s[0] ? [Math.round(s[0].volume || 0).toLocaleString("ja-JP"), el("small", "", " kg")] : "—", LIFT, s.slice(0, 8).reverse().map((x) => x.volume || 0)));
  wrap.append(ks);
  // 種目ごとの重さ ＋ 週の挙上量
  const row = el("div", "fRow");
  const lc = fCard("fCats", "種目ごとの重さ", "推定1RM の流れ（重さ×回数から）");
  const series = (d.series || []).filter((x) => x.points.length);
  if (!series.length) lc.append(el("div", "fEmpty", "まだ記録がありません。筋トレメモのバックアップを Cmd に入れると出ます。"));
  for (const se of series.slice(0, 8)) {
    const val = (p) => p.e1rm || p.weight, lst = se.points[se.points.length - 1], prv = se.points[se.points.length - 2];
    const diff = prv ? val(lst) - val(prv) : 0;
    const r = el("div", "fCat"), ic = el("span", "fIc", se.name.slice(0, 1)); ic.style.background = LIFT;
    r.title = se.points.map((p) => `${md2(p.date)} ${val(p)}kg`).join("、");
    const nm = el("span", "fNm");
    nm.append(el("b", "", se.name), el("small", "", `${md2(lst.date)}・最高 ${lst.weight}kg・1RM ${(+val(lst)).toFixed(1)}kg${prv ? `（${diff >= 0 ? "+" : ""}${diff.toFixed(1)}）` : ""}`));
    const sp = el("span", "fCs"); sp.innerHTML = spark(se.points.map(val), LIFT, 90, 26, false);
    r.append(ic, nm, sp); lc.append(r);
  }
  row.append(lc);
  const vc = fCard("hSide", "週ごとの総挙上量", "直近8週（重さ×回数）");
  vc.append(bars(wkVol, Array.from({ length: 8 }, (_, i) => md2(weekOf(i)[0])), LIFT, (v) => Math.round(v).toLocaleString("ja-JP") + "kg", 7));
  const total = wkCnt.reduce((a, b) => a + b, 0);
  vc.append(fFoot(["8週の回数", `${total}回`], ["1週あたり", `${(total / 8).toFixed(1)}回`]));
  row.append(vc);
  wrap.append(row);
  // 最近のトレーニング ＋ メニュー
  const row2 = el("div", "fRow");
  const lc2 = el("div", "fCard fList"), lh = el("div", "fHead"); lh.append(el("h3", "", "最近のトレーニング")); lc2.append(lh);
  if (!s.length) lc2.append(el("div", "fEmpty", "まだ記録がありません。"));
  for (const x of s.slice(0, 8)) {
    const r = el("div", "fRec"), ic = el("span", "fIc sm", "筋"); ic.style.background = LIFT;
    r.title = x.exercises.map((e) => `${e.name} ${e.best}`).join("、");
    const nm = el("span", "fRn"); nm.append(el("b", "", x.exercises.map((e) => e.name).join("・") || "筋トレ"), el("small", "", [mdDay(x.date), x.start, `${x.sets}セット`].filter(Boolean).join("・")));
    r.append(ic, nm, el("span", "fRa", `${Math.round(x.volume || 0).toLocaleString("ja-JP")}kg`));
    lc2.append(r);
  }
  row2.append(lc2);
  const menu = fCard("fMenu", "メニュー", "Notes/筋トレメニュー.md");
  for (const m of d.menus || []) {
    const det = el("details", "menu"), ul = el("ul");
    for (const it of m.items) { const li = el("li", "", `${it.name}${it.target ? " ／ " + it.target : ""}`); if (it.memo) li.append(el("small", "", it.memo)); ul.append(li); }
    det.append(el("summary", "", m.name), ul); menu.append(det);
  }
  if (!(d.menus || []).length) menu.append(el("div", "fEmpty", "メニューはまだありません。"));
  row2.append(menu);
  wrap.append(row2);
  return [head, wrap];
}

// スマホの幅とPCの幅で、カレンダーの形を変える
narrow.addEventListener("change", () => { if (tab !== "chat" && lastDrawn && !lastDrawn.d.error) draw(lastDrawn.kind, lastDrawn.d); });

/* 見本のデータ（Ray の外で開いたとき） */
/* 記録：日記（行った場所とデイリー。AI は使わず、記録を日記のように並べる） */
const photoUrl = new Map();  // 場所 → 写真の URL（Google のもの。この画面を開いている間だけ覚える。写真は保存しない）
function placePhoto(v) {
  const box = el("div", "dPh");
  box.append(icon("map-pin"));
  if (!v.photo || !v.place_id) return box;
  if (!photoUrl.has(v.place_id)) photoUrl.set(v.place_id, fetchView("diary-photo", { place: v.place_id, w: Math.min(1600, Math.round(520 * (devicePixelRatio || 1))) }).catch(() => ({ url: "" })));
  photoUrl.get(v.place_id).then((p) => {
    if (!p || !/^https:\/\/|^data:image\//.test(p.url || "")) return;
    const img = new Image();
    img.alt = v.name || "行った場所"; img.decoding = "async"; img.referrerPolicy = "no-referrer";
    img.onload = () => { box.replaceChildren(img); if (p.by?.length) box.append(el("div", "by", `写真：${p.by.join("・")}（Google）`)); };
    img.src = p.url;
  });
  return box;
}
function visitCard(v) {
  const card = el("div", "dPlace");
  if (!v.named) card.append(placePhoto(v));
  const info = el("div", "dInfo"), txt = el("div");
  txt.append(el("div", "dName", v.name || "名前のわからない場所"),
    el("div", "dMeta", [minText(v.minutes), v.type, v.address].filter(Boolean).join("・")));
  info.append(...(v.named ? [icon("map-pin")] : []), txt);
  if (v.maps && /^https:\/\//.test(v.maps)) {
    const a = el("a", "iconBtn"); a.href = v.maps; a.target = "_blank"; a.rel = "noopener noreferrer";
    a.title = "Google マップで開く"; a.setAttribute("aria-label", a.title); a.append(icon("map"));
    info.append(a);
  }
  card.append(info);
  return card;
}
const minText = (m) => (!m ? "" : m >= 60 ? `${Math.floor(m / 60)}時間${m % 60 ? `${m % 60}分` : ""}` : `${m}分`);
function dLine(ic, text) { const r = el("div", "dLine"); r.append(icon(ic), el("span", "", text)); return r; }
function dList(items, done) {
  const ul = el("ul", "dList" + (done ? " done" : ""));
  for (const it of items) {
    const li = el("li");
    if (done) li.append(icon("circle-check"));
    if (typeof it === "string") li.append(el("span", "", it));
    else { const b = el("span"); b.append(el("b", "", it.title)); if (it.lead) b.append(el("span", "lead", it.lead)); li.append(b); }
    ul.append(li);
  }
  return ul;
}
function diarySetup(d) {
  const p = panel("dSetup");
  p.append(panelHead("map-pin-off", "位置の記録をはじめる"));
  p.append(el("p", "", "iPhone の Overland（無料のアプリ）が、行った場所を Ray に送ります。位置そのものは Mac の中だけに置き、終わった日の「行った場所」だけを Cmd に残します。"));
  const ol = el("ol");
  for (const t of ["App Store で「Overland GPS Tracker」を入れる", "Overland の Settings → Receiver Endpoint に、下のアドレスを貼る", "Tracking Enabled をオンにし、位置は「常に許可」にする", "iPhone の Tailscale はつないだままにする（切れている間は Overland がためておいて、あとで送る）"])
    ol.append(el("li", "", t));
  p.append(ol);
  const box = el("div");
  p.append(box);
  if (location.protocol !== "https:" && !DEMO) {
    box.append(el("p", "", "アドレスは、iPhone のホーム画面の「Ray チャット」で開くと出ます（この Mac の画面のアドレスには、iPhone から送れません）。"));
  } else {
    fetchView("diary-setup", {}).then((s) => {
      if (!s?.token) return;
      const url = `${location.origin}${s.path}?token=${encodeURIComponent(s.token)}`;
      box.append(el("code", "", url), btn("btn small white", ["copy", "アドレスを写す"], () => copyText(url)));
      if (!s.photos) box.append(el("p", "", "写真を出すには、Mac の keys.env に Google の鍵（GOOGLE_MAPS_API_KEY）を入れて、Ray を起動し直します。"));
    }).catch(() => {});
  }
  return p;
}
function drawDiary(d) {
  vs.dday = d.date;
  const head = viewHead("RAY チャット", "記録", recSeg());
  const wrap = el("div", "fin"), isToday = d.date === d.today;
  const bar = el("div", "fBar");
  const next = btn("iconBtn", "chevron-right", () => { vs.dday = d.next; loadView(); }, "次の日");
  next.disabled = !d.next;
  bar.append(btn("iconBtn", "chevron-left", () => { vs.dday = d.prev; loadView(); }, "前の日"), el("h2", "fTtl", d.title), next);
  if (!isToday) bar.append(btn("btn small white", "今日", () => { vs.dday = ""; loadView(); }));
  if (d.visits.length) bar.append(el("span", "fPill", `${d.visits.length}か所`));
  wrap.append(bar);
  const dl = d.daily;
  // 書き出し：決まった形の1〜3文と、気分・体重・毎日確認
  const lead = panel("dLead");
  lead.append(el("p", "dSum", d.summary));
  const chips = el("div", "dChips");
  for (const m of dl.moods) chips.append(el("span", "chip", `気分 ${m.score}/5`));
  if (dl.weight) chips.append(el("span", "chip", `体重 ${dl.weight}kg`));
  for (const c of dl.checks) { const x = el("span", "chip"); x.append(icon("check"), c); chips.append(x); }
  if (chips.childElementCount) lead.append(chips);
  wrap.append(lead);
  if (!d.location.ready && isToday) wrap.append(diarySetup(d));
  // その日の流れ：行った場所（写真）・予定・筋トレ
  const tl = panel();
  tl.append(panelHead("clock", "その日の流れ"));
  if (!d.timeline.length) tl.append(noData(d.location.ready ? "行った場所と、時刻のある予定はありません。" : "時刻のある予定はありません。"));
  const list = el("div", "dTl");
  for (const t of d.timeline) {
    const row = el("div", "dItem"), time = el("div", "dTime", t.time || "");
    if (t.end && t.end !== t.time) time.append(el("small", "", `〜${t.end}`));
    const rail = el("div", "dRail"), dot = el("i", t.kind === "visit" ? "" : "soft");
    rail.append(dot);
    const body = el("div", "dBody");
    if (t.kind === "visit") body.append(visitCard(d.visits[t.i]));
    else if (t.kind === "workout") body.append(dLine("dumbbell", `筋トレ（${d.workout.exercises.slice(0, 3).join("・")}${d.workout.exercises.length > 3 ? " など" : ""}・${d.workout.sets}セット）`));
    else body.append(dLine("calendar-clock", t.title));
    row.append(time, rail, body);
    list.append(row);
  }
  if (d.timeline.length) tl.append(list);
  wrap.append(tl);
  // デイリーに書いたこと
  const nt = panel();
  nt.append(panelHead("notebook-text", "デイリー", dl.left ? `のこりのやること ${dl.left}` : null));
  const parts = [["lightbulb", "思いついたこと", dl.ideas], ["pencil", "メモ", dl.memo], ["eye", "観察", dl.observe], ["circle-help", "悩み", dl.worries],
    ["book-open", "振り返り", dl.review]];
  let any = false;
  for (const [ic, name, items] of parts) if (items.length) { nt.append(panelHead(ic, name), dList(items)); any = true; }
  if (dl.done.length) { nt.append(panelHead("circle-check", "やったこと"), dList(dl.done, true)); any = true; }
  if (dl.notes.length) { nt.append(panelHead("file-text", "この日のノート"), dList(dl.notes)); any = true; }
  if (!any) nt.append(noData(dl.exists ? "まだ何も書いていません。" : "この日のデイリーはありません。"));
  wrap.append(nt);
  // お金
  if (d.money) {
    const mp = panel();
    mp.append(panelHead("wallet", "使ったお金", yen(d.money.expense)));
    mp.append(dList(d.money.items.map((x) => `${x.category}${x.memo ? `（${x.memo}）` : ""}　${yen(x.amount)}`)));
    wrap.append(mp);
  }
  return [head, wrap];
}

const demoData = (() => {
  const t = new Date(), ym = `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}`, day = (n) => `${ym}-${String(n).padStart(2, "0")}`;
  const last = new Date(t.getFullYear(), t.getMonth() + 1, 0).getDate(), td = todayStr();
  const days = []; for (let i = 1; i <= last; i++) days.push({ date: day(i), dow: WEEK[new Date(day(i) + "T00:00:00").getDay()] });
  return {
    calendar: { month: ym, prev: ym, next: ym, start: day(1), end: day(last), title: `${t.getFullYear()}年${t.getMonth() + 1}月`, days, events: [
      { date: td, start: "10:00", end: "11:00", title: "歯医者", kind: "event", source: "デイリー" },
      { date: td, start: "15:00", end: "", title: "副業の打ち合わせ", kind: "event", source: "デイリー" },
      { date: td, start: "", end: "", title: "洗濯", kind: "due", done: false, source: "デイリー" },
      { date: day(Math.min(last, 20)), start: "", end: "", title: "物件を見る", kind: "milestone", source: "Projects/引越し.md" },
      { date: day(Math.min(last, 12)), start: "18:45", end: "", title: "筋トレ 下半身B", kind: "event", source: "デイリー" }] },
    news: { empty: false, sources: [{ name: "NHK 主要ニュース", url: "https://www3.nhk.or.jp/rss/news/cat0.xml" }], terms: ["生成AI"], errors: {},
      presets: [{ group: "一般", name: "NHK 主要ニュース", url: "https://www3.nhk.or.jp/rss/news/cat0.xml" }, { group: "IT", name: "ITmedia NEWS", url: "https://rss.itmedia.co.jp/rss/2.0/news_bursts.xml" }],
      items: [{ title: "生成AIの新しい決まりを発表", link: "https://example.com/a", date: new Date().toISOString(), summary: "見本のニュースです。", source: "NHK 主要ニュース", url: "https://www3.nhk.or.jp/rss/news/cat0.xml", hit: ["生成AI"] }] },
    todos: { today: td, colors: { "引越し貯金": "#ff7a1a", "応用情報技術者試験": "#8a4dff" }, items: [
      { title: "ZOZOTOWN の後払いを払う", due: day(1), done: false, project: "", source: "Inbox.md" },
      { title: "洗濯", due: td, done: false, project: "", source: `${td.replaceAll("-", "/")}/デイリー.md` },
      { title: "過去問を1回分とく", due: day(Math.min(last, 20)), done: false, project: "応用情報技術者試験", source: "Projects/応用情報技術者試験.md" },
      { title: "物件を見る", due: day(Math.min(last, 20)), done: false, project: "引越し貯金", milestone: true, source: "Projects/引越し貯金.md" },
      { title: "Ray の画面のアイコンを Lucide に変える", due: "", done: false, project: "", source: "Inbox.md" }],
      projects: [{ name: "引越し貯金", done: 5, total: 17 }, { name: "応用情報技術者試験", done: 9, total: 21 }] },
    money: { month: ym, prev: ym, next: ym, income: 230000, expense: 86420, days_left: last - t.getDate() + 1, total: 412300,
      months: [5, 4, 3, 2, 1, 0].map((k, i) => { const d = new Date(t.getFullYear(), t.getMonth() - k, 1); return { month: `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`, income: 230000, expense: [92000, 78000, 101000, 88000, 95000, 86420][i] }; }),
      categories: [{ name: "食費", amount: 38200 }, { name: "日用品", amount: 12400 }, { name: "通信費", amount: 8800 }, { name: "その他", amount: 27020 }],
      balances: [{ name: "楽天銀行", balance: 210000 }, { name: "三菱UFJ銀行", balance: 202300 }],
      txs: [{ date: td, type: "expense", amount: 910, category: "食費", memo: "昼ごはん", account: "三菱UFJ銀行" },
        ...[[2, 3200, "食費", "スーパー"], [3, 8800, "通信費", "スマホ"], [4, 1480, "日用品", "洗剤"], [5, 12000, "その他", "本"], [Math.max(1, t.getDate() - 1), 2400, "食費", "夜ごはん"]]
          .filter(([n]) => n <= t.getDate()).map(([n, amount, category, memo]) => ({ date: day(n), type: "expense", amount, category, memo, account: "楽天銀行" })),
        { date: day(1), type: "income", amount: 230000, category: "給料", memo: "", account: "楽天銀行" }] },
    diary: { date: td, today: td, title: `${t.getMonth() + 1}月${t.getDate()}日（${"日月火水木金土"[t.getDay()]}）`, prev: td, next: "",
      summary: "2か所に出かけました。いちばん長くいたのは横浜美術館（2時間10分）。予定は1件。やることを2個終えました。筋トレをしました（ベンチプレス・懸垂）。気分は 4/5「よく寝た」。",
      visits: [{ start: "07:40", end: "09:20", minutes: 100, name: "家", named: true },
        { start: "10:05", end: "12:15", minutes: 130, name: "横浜美術館", type: "美術館", address: "横浜市西区みなとみらい3丁目", place_id: "demoPlace0001", maps: "https://maps.google.com/", photo: true },
        { start: "12:30", end: "13:10", minutes: 40, name: "喫茶ひかり", type: "カフェ", address: "横浜市西区高島2丁目", place_id: "demoPlace0002", maps: "https://maps.google.com/", photo: true },
        { start: "18:40", end: "23:50", minutes: 310, name: "家", named: true }],
      timeline: [{ time: "07:40", end: "09:20", kind: "visit", i: 0 }, { time: "10:05", end: "12:15", kind: "visit", i: 1 }, { time: "12:30", end: "13:10", kind: "visit", i: 2 },
        { time: "15:00", end: "16:00", kind: "event", title: "歯医者" }, { time: "18:40", end: "23:50", kind: "visit", i: 3 }, { time: "20:54", end: "", kind: "workout", title: "筋トレ" }],
      daily: { exists: true, ideas: ["日記のタブを作る"], memo: ["牛乳が安かった"], observe: ["散歩した → 気分がいい"], worries: [], review: ["よく歩けた一日だった"],
        events: [{ start: "15:00", end: "16:00", title: "歯医者" }], done: ["洗濯", "美術館の予約"], left: 3, moods: [{ score: 4, note: "よく寝た" }], weight: 70.2,
        checks: ["運動", "体重をはかる"], notes: [{ title: "MTG メモ", path: "x", lead: "来週の進め方を決めた" }] },
      workout: { sets: 10, volume: 2300, start: "20:54", exercises: ["ベンチプレス", "懸垂"] },
      money: { expense: 2150, items: [{ category: "食費", amount: 650, memo: "コーヒー" }, { category: "趣味", amount: 1500, memo: "美術館" }] },
      location: { ready: !new URLSearchParams(location.search).has("nolocation"), photos: true } },
    "diary-setup": { path: "/api/location", token: "demo-xxxxxxxxxxxxxxxxxxxxxxxx", photos: false, ready: false },
    "diary-photo": { url: "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="800" height="450"><defs><linearGradient id="g" x2="1" y2="1"><stop offset="0" stop-color="#9fb8c8"/><stop offset="1" stop-color="#d9c9a8"/></linearGradient></defs><rect width="800" height="450" fill="url(#g)"/></svg>'), by: ["見本"] },
    workout: { series: [{ name: "ベンチプレス", points: [{ date: day(1), weight: 65, e1rm: 76 }, { date: day(3), weight: 67.5, e1rm: 78 }, { date: day(5), weight: 67.5, e1rm: 79 }] },
      { name: "シーテッドロウ", points: [{ date: day(1), weight: 70, e1rm: 80 }, { date: day(5), weight: 75, e1rm: 86 }] }],
      sessions: [{ date: td, start: "20:54", sets: 10, volume: 2300, exercises: [{ name: "ベンチプレス", best: "67.5kg×5" }, { name: "懸垂", best: "8回" }] },
        ...[3, 6, 10, 13, 17, 24, 31, 38].map((n, i) => { const d = new Date(t); d.setDate(d.getDate() - n); return { date: `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`, start: "19:30", sets: 9 + (i % 3), volume: 2600 - i * 90, exercises: [{ name: i % 2 ? "シーテッドロウ" : "ベンチプレス", best: "65kg×5" }, { name: "スクワット", best: "80kg×5" }] }; })],
      menus: [{ name: "上半身 • 序", items: [{ name: "ベンチプレス 2セット", target: "5回 67.5kg", memo: "胸を重く" }] }] },
  };
})();
async function demoView(kind) { return demoData[kind]; }
if (DEMO) usageNow = {
  claude: { ok: true, five_hour: { left: 62, resets_at: new Date(Date.now() + 3 * 3600e3).toISOString() }, seven_day: { left: 24, resets_at: new Date(Date.now() + 3 * 864e5).toISOString() } },
  codex: { ok: true, windows: [{ name: "5時間", left: 88, resets_at: null }, { name: "1週間", left: 7, resets_at: null }] },
  gemini: { ok: true, left: 380, limit: 450, reset_hour: 17 },
  free: [{ name: "Groq", ok: true, used: 120, limit: 900, left: 780, reset_hour: 9 }, { name: "Mistral", ok: true, used: 14, limit: 0, left: null, reset_hour: 9 }, { name: "OpenRouter", ok: false, why: "鍵がありません" }],
  tavily: { ok: true, used: 40, limit: 1000, left: 960 }, checked: "17:10" };

/* ---------- ホーム画面のアプリ（PWA） ---------- */
// Ray の中で開いたときだけ。つながらないときも、前に開いた画面が出る（sw.js）
if (!DEMO && "serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
  navigator.serviceWorker.register("/chat-sw.js", { scope: "/chat" }).catch(() => {});
}
// アプリに戻ってきたら、すぐ会話を読み直す（iPhone は裏にいる間、つながりを切る）
window.addEventListener("pageshow", () => refresh());
window.addEventListener("online", () => refresh());

const refresh = () => { if (DEMO) return; seen(true); loadTasks(); if (tab !== "chat") { loadView(true); return; } if (current && current !== "new") loadThread(); else pollLog(); };
drawTabs(); $("shell").dataset.tab = tab;
drawStatus();
loadBrains();
if (DEMO) { current = ""; demoStart(); const qt = new URLSearchParams(location.search).get("tab"); if (qt) setTab(qt); else if (tab !== "chat") loadView(); }
else {
  const c = new URLSearchParams(location.search).get("c");  // 知らせから開いた：そのチャットを出す
  if (c) { current = c === "voice" ? "" : c; setTab("chat"); history.replaceState(null, "", "/chat"); }
  drawHead(); drawSide(); loadChats(); loadTasks(); loadPush();
  select(current);
  listen(); setInterval(() => { if (!document.hidden) { refresh(); } }, 4000);
  if (tab !== "chat") loadView();
}
document.addEventListener("visibilitychange", () => { if (!document.hidden) { refresh(); loadChats(); } else seen(false); });
