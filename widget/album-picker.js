// Variables used by Scriptable.
// These must be at the very top of the file. Do not edit.
// icon-color: deep-green; icon-glyph: compact-disc;

/* Album Picker: a Home Screen widget for Listening Log, run by the Scriptable app.

   Shows the album you picked last and two buttons. Each button picks a random album from a
   source of your choice: "In rotation" (albums reviewed "In rotation") or any list or folder,
   counting only albums you haven't played. The picked album then opens in Spotify.

   On a small (2x2) widget iOS allows a single tap target, so a tap opens a quick menu. On a
   medium widget each part is its own button: the cover opens the current pick, each button picks
   a new album, and "Options" changes what the buttons pick from.

   The data comes from the private gist that Listening Log keeps up to date (Backup & restore >
   Home Screen widget). The first run asks for that gist's ID. */

const GIST_FILE = "listening-log-widget.json";
const RECENT_MAX = 25;   // don't repeat any of the last 25 picks while the pool has others

const fm = FileManager.local();
const DIR = fm.joinPath(fm.documentsDirectory(), "album-picker");
if(!fm.fileExists(DIR)) fm.createDirectory(DIR);
const STATE_PATH = fm.joinPath(DIR, "state.json");
const DATA_PATH = fm.joinPath(DIR, "data.json");
const COVER_DIR = fm.joinPath(DIR, "covers");
if(!fm.fileExists(COVER_DIR)) fm.createDirectory(COVER_DIR);

// iOS system colours, light and dark, plus the app's green as the accent.
const BG = Color.dynamic(new Color("#ffffff"), new Color("#1c1c1e"));
const TEXT = Color.dynamic(new Color("#000000"), new Color("#ffffff"));
const TEXT2 = Color.dynamic(new Color("#3c3c43", 0.6), new Color("#ebebf5", 0.6));
const FILL = Color.dynamic(new Color("#787880", 0.12), new Color("#787880", 0.24));
const ACCENT = Color.dynamic(new Color("#3f7d0f"), new Color("#94d83b"));

/* ---------- storage ---------- */
function readJSON(path, fallback){
  try{ return fm.fileExists(path) ? JSON.parse(fm.readString(path)) : fallback; }
  catch(e){ return fallback; }
}
function writeJSON(path, value){ fm.writeString(path, JSON.stringify(value)); }

function loadState(){
  const s = readJSON(STATE_PATH, {});
  return {
    gistId: s.gistId || "",
    slots: Array.isArray(s.slots) ? s.slots : [null, null],
    current: s.current || null,
    recent: Array.isArray(s.recent) ? s.recent : []
  };
}
function saveState(state){ writeJSON(STATE_PATH, state); }

async function fetchData(gistId){
  const req = new Request("https://api.github.com/gists/" + gistId);
  req.headers = {"Accept": "application/vnd.github+json"};
  req.timeoutInterval = 12;
  const gist = await req.loadJSON();
  const file = gist && gist.files && gist.files[GIST_FILE];
  if(!file) throw new Error((gist && gist.message) || "That gist has no Listening Log widget data.");
  // The API cuts off files over about 1 MB; the raw URL always has the whole thing.
  const text = file.truncated ? await new Request(file.raw_url).loadString() : file.content;
  const data = JSON.parse(text);
  writeJSON(DATA_PATH, data);
  return data;
}
// Fresh data when GitHub answers, the last copy when it doesn't (offline, rate-limited).
async function loadData(state){
  const cached = readJSON(DATA_PATH, null);
  if(!state.gistId) return cached;
  try{ return await fetchData(state.gistId); }
  catch(e){
    if(cached) return cached;
    throw e;
  }
}

/* ---------- sources and picking ---------- */
// A row from the site is [artist, title, spotifyId, coverUrl].
function rowKey(row){ return (row[0] + "|||" + row[1]).toLowerCase(); }

function defaultSlots(state, data){
  if(!state.slots[0]) state.slots[0] = {kind: "rotation"};
  if(!state.slots[1] && data){
    const critic = /list\s*critic/i;
    const folder = data.folders.find(f => critic.test(f.name));
    const list = data.lists.find(l => critic.test(l.title));
    if(folder) state.slots[1] = {kind: "folder", id: folder.id};
    else if(list) state.slots[1] = {kind: "list", id: list.id};
    else if(data.folders[0]) state.slots[1] = {kind: "folder", id: data.folders[0].id};
    else if(data.lists[0]) state.slots[1] = {kind: "list", id: data.lists[0].id};
  }
}
function sourceName(slot, data){
  if(!slot) return "Not set";
  if(slot.kind === "rotation") return "Rotation";
  if(!data) return slot.label || "…";
  if(slot.kind === "folder"){
    const f = data.folders.find(x => x.id === slot.id);
    return f ? f.name : "Missing folder";
  }
  const l = data.lists.find(x => x.id === slot.id);
  return l ? l.title : "Missing list";
}
function slotLabel(slot, data){ return (slot && slot.label) || sourceName(slot, data); }
function slotSymbol(slot){
  if(!slot) return "questionmark";
  return {rotation: "arrow.triangle.2.circlepath", folder: "folder", list: "list.bullet"}[slot.kind] || "music.note";
}
function poolFor(slot, data){
  if(!slot || !data) return [];
  if(slot.kind === "rotation") return data.rotation || [];
  if(slot.kind === "list"){
    const l = data.lists.find(x => x.id === slot.id);
    return l ? l.albums : [];
  }
  // A folder: every unplayed album in its lists, once each.
  const seen = new Set(), out = [];
  data.lists.filter(l => l.folder === slot.id).forEach(l => l.albums.forEach(row => {
    const k = rowKey(row);
    if(!seen.has(k)){ seen.add(k); out.push(row); }
  }));
  return out;
}
function pickFrom(slot, data, state){
  const pool = poolFor(slot, data);
  if(!pool.length) return null;
  const recent = new Set(state.recent);
  const unseen = pool.filter(row => !recent.has(rowKey(row)));
  const from = unseen.length ? unseen : pool;
  return from[Math.floor(Math.random() * from.length)];
}

/* ---------- Spotify ---------- */
function spotifyUrl(cur){
  return cur.id
    ? "spotify:album:" + cur.id
    : "spotify:search:" + encodeURIComponent(cur.a + " " + cur.t);
}
function openInSpotify(cur){ Safari.open(spotifyUrl(cur)); }

/* ---------- in-app actions ---------- */
function runUrl(params){
  const q = Object.keys(params).map(k => k + "=" + encodeURIComponent(params[k])).join("&");
  return "scriptable:///run/" + encodeURIComponent(Script.name()) + (q ? "?" + q : "");
}

async function say(title, message){
  const a = new Alert();
  a.title = title;
  a.message = message || "";
  a.addAction("OK");
  await a.present();
}
async function chooseFrom(title, message, options){
  const a = new Alert();
  a.title = title;
  if(message) a.message = message;
  options.forEach(o => a.addAction(o));
  a.addCancelAction("Cancel");
  const i = await a.presentSheet();
  return i === -1 ? null : i;
}

async function askGistId(state){
  const a = new Alert();
  a.title = "Connect Listening Log";
  a.message = "In Listening Log, open Backup & restore, add a GitHub token under Home Screen widget, then copy the gist ID shown there and paste it here.";
  a.addTextField("Gist ID or link", state.gistId);
  a.addAction("Save");
  a.addCancelAction("Cancel");
  if(await a.present() === -1) return false;
  const m = (a.textFieldValue(0) || "").match(/[0-9a-f]{20,}/i);
  if(!m){ await say("That doesn't look like a gist ID", "It's a long string of letters and numbers."); return false; }
  state.gistId = m[0];
  saveState(state);
  return true;
}

async function doPick(state, data, slotIndex){
  const slot = state.slots[slotIndex];
  const row = pickFrom(slot, data, state);
  if(!row){
    await say("Nothing to pick", slot
      ? "\"" + slotLabel(slot, data) + "\" has no unplayed albums right now."
      : "Choose what this button picks from in Options.");
    return;
  }
  state.current = {a: row[0], t: row[1], id: row[2] || "", img: row[3] || "", from: slotLabel(slot, data), at: Date.now()};
  state.recent = [rowKey(row)].concat(state.recent.filter(k => k !== rowKey(row))).slice(0, RECENT_MAX);
  saveState(state);
  openInSpotify(state.current);
}

async function chooseSource(state, data, slotIndex){
  const choices = [{kind: "rotation", text: "In rotation (" + (data.rotation || []).length + ")"}];
  data.folders.forEach(f => {
    const n = poolFor({kind: "folder", id: f.id}, data).length;
    choices.push({kind: "folder", id: f.id, text: "📁 " + f.name + " (" + n + " unplayed)"});
  });
  data.lists.slice().sort((x, y) => x.title.localeCompare(y.title)).forEach(l => {
    choices.push({kind: "list", id: l.id, text: l.title + " (" + l.albums.length + " of " + l.total + " unplayed)"});
  });
  const i = await chooseFrom((slotIndex === 0 ? "Top" : "Bottom") + " button picks from", null, choices.map(c => c.text));
  if(i === null) return;
  const slot = {kind: choices[i].kind};
  if(choices[i].id) slot.id = choices[i].id;

  // A short label keeps the button readable; the source's own name is the default.
  const a = new Alert();
  a.title = "Button label";
  a.addTextField("Label", sourceName(slot, data));
  a.addAction("Save");
  a.addCancelAction("Use the name");
  if(await a.present() !== -1){
    const label = (a.textFieldValue(0) || "").trim();
    if(label && label !== sourceName(slot, data)) slot.label = label;
  }
  state.slots[slotIndex] = slot;
  saveState(state);
}

async function showOptions(state, data){
  for(;;){
    const i = await chooseFrom("Options", null, [
      "Top button: " + slotLabel(state.slots[0], data),
      "Bottom button: " + slotLabel(state.slots[1], data),
      "Change gist ID",
      "Clear recent picks (" + state.recent.length + ")"
    ]);
    if(i === null) return;
    if(i === 0 || i === 1) await chooseSource(state, data, i);
    if(i === 2) await askGistId(state);
    if(i === 3){ state.recent = []; saveState(state); }
  }
}

async function showMenu(state, data){
  const cur = state.current;
  const options = [], handlers = [];
  if(cur){
    options.push("Open \"" + cur.t + "\" in Spotify");
    handlers.push(() => openInSpotify(cur));
  }
  [0, 1].forEach(n => {
    const slot = state.slots[n];
    options.push("New pick: " + slotLabel(slot, data) + " (" + poolFor(slot, data).length + ")");
    handlers.push(() => doPick(state, data, n));
  });
  options.push("Options");
  handlers.push(() => showOptions(state, data));
  if(!config.runsWithSiri && !args.queryParameters.action){
    options.push("Preview widget");
    handlers.push(async () => (await buildWidget(state, data, "small")).presentSmall());
  }
  const i = await chooseFrom(cur ? cur.t + " — " + cur.a : "Album Picker", cur && cur.from ? "Picked from " + cur.from : null, options);
  if(i !== null) await handlers[i]();
}

/* ---------- the widget ---------- */
async function coverImage(cur){
  if(!cur || !cur.img) return null;
  const name = cur.img.replace(/[^a-z0-9]/gi, "").slice(-48) + ".jpg";
  const path = fm.joinPath(COVER_DIR, name);
  if(fm.fileExists(path)) return fm.readImage(path);
  try{
    const img = await new Request(cur.img).loadImage();
    fm.listContents(COVER_DIR).forEach(f => fm.remove(fm.joinPath(COVER_DIR, f)));   // only the current one is kept
    fm.writeImage(path, img);
    return img;
  }catch(e){ return null; }
}

// Small widgets are 141–170pt square depending on the phone; size everything from that.
function widgetSide(){
  const w = Device.screenSize().width;
  if(w >= 428) return 170;
  if(w >= 414) return 169;
  if(w >= 390) return 158;
  if(w >= 375) return 155;
  return 141;
}

function addText(stack, text, font, color, lines){
  const t = stack.addText(text);
  t.font = font;
  t.textColor = color;
  t.lineLimit = lines || 1;
  t.minimumScaleFactor = 0.8;
  return t;
}

function addButton(parent, slot, data, size, horizontal, url){
  const b = parent.addStack();
  b.size = size;
  b.backgroundColor = FILL;
  b.cornerRadius = 12;
  b.setPadding(4, horizontal ? 10 : 4, 4, horizontal ? 10 : 4);
  b.centerAlignContent();
  if(horizontal) b.layoutHorizontally(); else b.layoutVertically();
  if(!horizontal) b.addSpacer();

  const icon = b.addImage(SFSymbol.named(slotSymbol(slot)).image);
  icon.imageSize = new Size(18, 18);
  icon.tintColor = ACCENT;
  b.addSpacer(horizontal ? 8 : 4);

  const label = addText(b, slotLabel(slot, data), Font.semiboldSystemFont(13), TEXT, 2);
  label.minimumScaleFactor = 0.65;
  if(!horizontal) label.centerAlignText();
  b.addSpacer();
  if(url) b.url = url;
}

async function buildWidget(state, data, family){
  const medium = family === "medium" || family === "large";
  const side = widgetSide();
  const pad = side >= 155 ? 12 : 10;
  const inner = side - pad * 2;
  const gap = 8;
  const leftW = Math.round(inner * (medium ? 0.58 : 0.47));
  const cover = leftW;
  const btnW = medium ? Math.round(side * 2.13) - pad * 2 - leftW - 12 : inner - leftW - gap;
  const btnH = Math.floor((inner - gap) / 2);

  const w = new ListWidget();
  w.backgroundColor = BG;
  w.setPadding(pad, pad, pad, pad);
  w.refreshAfterDate = new Date(Date.now() + 30 * 60000);
  if(!medium) w.url = runUrl({action: "menu"});

  if(!state.gistId){
    addText(w, "Album Picker", Font.semiboldSystemFont(15), TEXT);
    w.addSpacer(4);
    addText(w, "Tap to connect Listening Log.", Font.systemFont(12), TEXT2, 3);
    w.url = runUrl({action: "menu"});
    return w;
  }

  const row = w.addStack();
  row.layoutHorizontally();

  const left = row.addStack();
  left.layoutVertically();
  left.size = new Size(leftW, inner);
  const cur = state.current;
  const img = await coverImage(cur);
  if(img){
    const ci = left.addImage(img);
    ci.imageSize = new Size(cover, cover);
    ci.cornerRadius = 8;
  }else{
    const ph = left.addStack();
    ph.size = new Size(cover, cover);
    ph.backgroundColor = FILL;
    ph.cornerRadius = 8;
    ph.centerAlignContent();
    const note = ph.addImage(SFSymbol.named("music.note").image);
    note.imageSize = new Size(cover * 0.35, cover * 0.35);
    note.tintColor = TEXT2;
  }
  left.addSpacer(5);
  if(cur){
    addText(left, cur.t, Font.semiboldSystemFont(12), TEXT);
    addText(left, cur.a, Font.systemFont(11), TEXT2);
  }else{
    addText(left, "Nothing picked yet", Font.systemFont(11), TEXT2, 2);
  }
  left.addSpacer();
  const opts = left.addStack();
  opts.centerAlignContent();
  const gear = opts.addImage(SFSymbol.named("slider.horizontal.3").image);
  gear.imageSize = new Size(11, 11);
  gear.tintColor = TEXT2;
  opts.addSpacer(4);
  addText(opts, "Options", Font.mediumSystemFont(11), TEXT2);
  if(medium){
    opts.url = runUrl({action: "options"});
    if(cur) left.url = runUrl({action: "open"});
  }

  row.addSpacer(medium ? 12 : gap);

  const right = row.addStack();
  right.layoutVertically();
  addButton(right, state.slots[0], data, new Size(btnW, btnH), medium, medium ? runUrl({action: "pick", slot: 0}) : null);
  right.addSpacer(gap);
  addButton(right, state.slots[1], data, new Size(btnW, btnH), medium, medium ? runUrl({action: "pick", slot: 1}) : null);
  return w;
}

/* ---------- entry ---------- */
const state = loadState();

if(config.runsInWidget){
  let data = null;
  try{ data = await loadData(state); }catch(e){}
  defaultSlots(state, data);
  saveState(state);
  Script.setWidget(await buildWidget(state, data, config.widgetFamily));
}else{
  const q = args.queryParameters || {};
  let ready = !!state.gistId || await askGistId(state);
  let data = null;
  if(ready){
    try{ data = await loadData(state); }
    catch(e){
      await say("Couldn't load your albums", String(e && e.message || e) + "\n\nCheck the gist ID in Options, and that Listening Log has synced.");
      ready = false;
    }
  }
  if(ready && data){
    defaultSlots(state, data);
    saveState(state);
    if(q.action === "pick") await doPick(state, data, parseInt(q.slot, 10) || 0);
    else if(q.action === "open" && state.current) openInSpotify(state.current);
    else if(q.action === "options") await showOptions(state, data);
    else await showMenu(state, data);
  }
}
Script.complete();
