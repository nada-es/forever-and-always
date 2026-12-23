(() => {
  "use strict";
  const S = window.SYNC || {}, shared = !!(S.url && S.key);
  const head = { apikey: S.key, Authorization: `Bearer ${S.key}` };
  const KEY = "ours-items";
  let items = [], tab = "calendar", editing = null, month = new Date(), day = iso(new Date()), pick = "", msg = "";

  function iso(d) { return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; }
  function el(tag, props = {}, ...kids) { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; }
  const btn = (text, onclick, extra = {}) => el("button", { type: "button", textContent: text, onclick, ...extra });
  const safe = (u) => /^https?:\/\//i.test(u || "");

  async function api(path, opts = {}) {
    const r = await fetch(S.url.replace(/\/$/, "") + path, { ...opts, headers: { ...head, ...opts.headers } });
    if (!r.ok) throw new Error(r.status);
    return r;
  }
  async function load() {
    try {
      items = shared ? await (await api("/rest/v1/items?select=*&order=created_at")).json()
        : JSON.parse(localStorage.getItem(KEY) || "[]");
    } catch { msg = "Couldn’t load the lists. Check your connection and reopen."; }
  }
  async function change(item, remove) {
    try {
      if (shared) {
        if (remove) await api(`/rest/v1/items?id=eq.${item.id}`, { method: "DELETE" });
        else await api("/rest/v1/items", { method: "POST", headers: { "Content-Type": "application/json", Prefer: "resolution=merge-duplicates" }, body: JSON.stringify({ id: item.id, kind: item.kind, data: item.data }) });
      }
      const i = items.findIndex((x) => x.id === item.id);
      if (remove) items.splice(i, 1); else if (i < 0) items.push(item); else items[i] = item;
      if (!shared) localStorage.setItem(KEY, JSON.stringify(items));
      msg = "";
    } catch { msg = "That didn’t save. Please try again."; }
    editing = null; render();
  }

  /* uploaded songs: Supabase storage when shared, this browser's database when not */
  const db = () => new Promise((ok, no) => { const q = indexedDB.open("ours", 1); q.onupgradeneeded = () => q.result.createObjectStore("songs"); q.onsuccess = () => ok(q.result); q.onerror = no; });
  async function idb(mode, fn) { const d = await db(); return new Promise((ok, no) => { const t = d.transaction("songs", mode), q = fn(t.objectStore("songs")); t.oncomplete = () => ok(q.result); t.onerror = no; }); }
  async function upload(file, id) {
    if (!shared) { await idb("readwrite", (s) => s.put(file, id)); return "local:" + id; }
    const name = id + "." + file.name.split(".").pop().replace(/\W/g, "");
    await api(`/storage/v1/object/songs/${name}`, { method: "POST", headers: { "Content-Type": file.type || "audio/mpeg" }, body: file });
    return `${S.url.replace(/\/$/, "")}/storage/v1/object/public/songs/${name}`;
  }

  const player = el("div", { id: "player" });
  async function play(d) {
    const u = d.url, yt = u.match(/(?:youtu\.be\/|v=|shorts\/)([\w-]{11})/), sp = u.match(/spotify\.com\/(?:intl-\w+\/)?(track|album|playlist)\/(\w+)/);
    player.replaceChildren(el("p", { textContent: "Playing: " + d.title }));
    if (yt || sp) player.append(el("iframe", { height: yt ? 220 : 152, allow: "autoplay; encrypted-media", src: yt ? `https://www.youtube.com/embed/${yt[1]}?autoplay=1` : `https://open.spotify.com/embed/${sp[1]}/${sp[2]}` }));
    else {
      let src = u;
      if (u.startsWith("local:")) { const f = await idb("readonly", (s) => s.get(u.slice(6))); if (!f) return; src = URL.createObjectURL(f); }
      const a = el("audio", { controls: true, src }); player.append(a); a.play().catch(() => {});
    }
  }
  const TABS = {
    calendar: ["Calendar", "What’s happening?"],
    song: ["Playlist", "Song name"],
    date: ["Date ideas", "A date idea"],
    wish: ["Wishlist", "Something you wish for"],
    bucket: ["Bucket list", "Something to do together"],
  };

  const box = el("div"), page = el("section", { className: "ours", hidden: true }, box);
  page.setAttribute("aria-label", "Our corner");
  const opener = btn("Our corner", async () => { page.hidden = false; render(); await load(); render(); }, { className: "ours-btn" });
  document.body.append(opener, page);
  page.addEventListener("keydown", (e) => { e.stopPropagation(); if (e.key === "Escape") page.hidden = true; });

  function form(kind) {
    const old = editing?.kind === kind ? editing : null, d = old?.data || {};
    const title = el("input", { placeholder: TABS[kind][1], value: d.title || "", required: true, maxLength: 200 });
    const link = el("input", { type: "url", placeholder: kind === "song" ? "YouTube, Spotify or mp3 link" : "Link (optional)", value: safe(d.url) ? d.url : "" });
    const by = el("input", { placeholder: "Added by (optional)", value: d.by || "", maxLength: 40 });
    const file = el("input", { type: "file", accept: "audio/*" });
    const date = el("input", { type: "date", value: d.date || day, required: true });
    const repeat = el("select");
    [["none", "Does not repeat"], ["daily", "Every day"], ["monthly", "Every month"], ["yearly", "Every year"]]
      .forEach(([value, label]) => repeat.append(el("option", { value, textContent: label })));
    repeat.value = d.repeat || "none";
    const f = el("form", {}, title);
    if (kind === "calendar") f.append(date, el("label", {}, "Repeat ", repeat));
    if (kind === "song" || kind === "wish") f.append(link, by);
    if (kind === "song") f.append(el("label", {}, "or upload a song ", file));
    const save = el("button", { className: "main", textContent: old ? "Save changes" : "Add" });
    f.append(save);
    if (old) f.append(btn("Cancel", () => { editing = null; render(); }));
    f.onsubmit = async (e) => {
      e.preventDefault();
      const id = old?.id || crypto.randomUUID();
      let url = link.value || d.url || "";
      if (kind === "wish") url = link.value;
      save.disabled = true;
      if (kind === "song") {
        const up = file.files[0];
        if (up && up.size > 20e6) { msg = "Choose a song under 20 MB."; return render(); }
        try { if (up) url = await upload(up, crypto.randomUUID()); } catch { msg = "Upload failed. Try again."; return render(); }
        if (!url) { msg = "Add a link or choose a file."; return render(); }
      }
      if (kind === "calendar") { day = date.value; month = new Date(day + "T12:00"); }
      change({ id, kind, data: { ...d, title: title.value.trim(), url, by: by.value.trim(), date: kind === "calendar" ? date.value : "", repeat: kind === "calendar" ? repeat.value : "" } });
    };
    return f;
  }

  function row(it) {
    const d = it.data, li = el("li", { className: d.done ? "done" : "" });
    if (it.kind === "bucket") li.append(el("input", { type: "checkbox", checked: !!d.done, ariaLabel: "Done", onchange: (e) => change({ ...it, data: { ...d, done: e.target.checked } }) }));
    li.append(el("span", { textContent: d.title + (d.by ? ` (from ${d.by})` : "") }));
    if (it.kind === "song") li.append(btn("Play", () => play(d)));
    else if (safe(d.url)) li.append(el("a", { href: d.url, target: "_blank", rel: "noopener", textContent: "Open link" }));
    li.append(btn("Edit", () => { editing = it; render(); }));
    const del = btn("Delete", () => { if (del.dataset.sure) change(it, true); else { del.dataset.sure = 1; del.textContent = "Tap again to delete"; } });
    li.append(del);
    return li;
  }

  function calendar() {
    const y = month.getFullYear(), m = month.getMonth(), grid = el("div", { className: "cal" });
    const move = (n) => () => { month = new Date(y, m + n, 1); render(); };
    "SMTWTFS".split("").forEach((c) => grid.append(el("b", { textContent: c })));
    for (let i = new Date(y, m, 1).getDay(); i > 0; i--) grid.append(el("i"));
    for (let n = 1; n <= new Date(y, m + 1, 0).getDate(); n++) {
      const date = iso(new Date(y, m, n));
      const b = btn(n, () => { day = date; editing = null; render(); }, { className: items.some((x) => x.kind === "calendar" && occursOn(x.data, date)) ? "has" : "" });
      b.setAttribute("aria-pressed", date === day); grid.append(b);
    }
    return [el("p", {}, btn("Previous", move(-1)), ` ${month.toLocaleDateString("en", { month: "long", year: "numeric" })} `, btn("Next", move(1))), grid];
  }

  function occursOn(event, date) {
    if (!event.date || date < event.date) return false;
    if (event.repeat === "daily") return true;

    const [year, month, day] = date.split("-").map(Number);
    const startParts = event.date.split("-").map(Number);
    const startMonth = startParts[1], startDay = startParts[2];
    const dayOfMonth = Math.min(startDay, new Date(year, month, 0).getDate());
    if (event.repeat === "monthly") return day === dayOfMonth;
    if (event.repeat === "yearly") {
      const startDayOfYear = Math.min(startDay, new Date(year, startMonth, 0).getDate());
      return month === startMonth && day === startDayOfYear;
    }
    return date === event.date;
  }

  function render() {
    const nav = el("nav", {}, btn("Close", () => { page.hidden = true; opener.focus(); }));
    for (const k in TABS) { const b = btn(TABS[k][0], () => { tab = k; editing = null; msg = ""; render(); }); b.setAttribute("aria-pressed", k === tab); nav.append(b); }
    const list = items.filter((x) => x.kind === tab && (tab !== "calendar" || occursOn(x.data, day)));
    box.replaceChildren(nav, el("h2", { textContent: TABS[tab][0] }));
    if (!shared) box.append(el("p", { textContent: "Saved on this device only for now." }));
    if (msg) box.append(el("p", { role: "alert", textContent: msg }));
    if (tab === "calendar") box.append(...calendar());
    if (tab === "date") box.append(el("p", { className: "pick", textContent: pick }), btn("Pick a date for us", () => {
      const pool = list.map((x) => x.data.title).filter((t) => list.length < 2 || t !== pick);
      pick = pool[Math.floor(Math.random() * pool.length)] || "Add an idea first"; render();
    }, { className: "main" }));
    box.append(form(tab), el("ul", {}, ...list.map(row)));
    if (!list.length) box.append(el("p", { textContent: "Nothing here yet. Add the first one above." }));
    box.append(player);
    player.hidden = tab !== "song" && !player.querySelector("audio,iframe");
  }
})();
