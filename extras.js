(() => {
  "use strict";
  const S = window.SYNC || {}, shared = !!(S.url && S.key);
  const head = { apikey: S.key, Authorization: `Bearer ${S.key}` };
  const KEY = "ours-items";
  const USER_KEY = "ours-user";
  const savedUser = (localStorage.getItem(USER_KEY) || "").toLowerCase();
  let currentUser = savedUser === "nada" || savedUser === "max" ? savedUser : "";
  let items = [], tab = "calendar", editing = null, month = new Date(), day = iso(new Date()), pick = "", msg = "";

  function iso(d) { return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; }
  function displayName(name) { return name === "nada" ? "Nada" : "Max"; }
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

  function playlistEmbed(value) {
    try {
      const url = new URL(value);
      const host = url.hostname.toLowerCase().replace(/^www\./, "");
      if (host === "open.spotify.com" || host === "spotify.com") {
        const match = url.pathname.match(/^\/(?:intl-[^/]+\/)?playlist\/([A-Za-z0-9]+)\/?$/i);
        if (match) return `https://open.spotify.com/embed/playlist/${match[1]}`;
      }
      if (["youtube.com", "m.youtube.com", "music.youtube.com", "youtu.be", "youtube-nocookie.com"].includes(host)) {
        const id = url.searchParams.get("list");
        if (id && /^[A-Za-z0-9_-]+$/.test(id)) {
          return `https://www.youtube-nocookie.com/embed/videoseries?list=${encodeURIComponent(id)}`;
        }
      }
    } catch {
      return "";
    }
    return "";
  }
  const isPlaylistItem = (item) => item.kind === "playlist" || (item.kind === "song" && !!playlistEmbed(item.data?.url));
  const savedPlaylist = () => items.find(isPlaylistItem);

  const TABS = {
    calendar: ["Calendar", "What’s happening?"],
    playlist: ["Playlist", "Playlist name"],
    date: ["Date ideas", "A date idea"],
    wish: ["Wishlist", "Something you wish for"],
    bucket: ["Bucket list", "Something to do together"],
  };

  const box = el("div"), page = el("section", { className: "ours", hidden: true }, box);
  page.setAttribute("aria-label", "Our corner");
  const opener = btn("Our corner", async () => {
    page.hidden = false;
    render();
    if (currentUser) { await load(); render(); }
  }, { className: "ours-btn" });
  document.body.append(opener, page);
  page.addEventListener("keydown", (e) => { e.stopPropagation(); if (e.key === "Escape") page.hidden = true; });

  function form(kind) {
    const playlist = kind === "playlist", existingPlaylist = playlist ? savedPlaylist() : null;
    const old = editing && (editing.kind === kind || (playlist && isPlaylistItem(editing))) ? editing : null;
    const d = old?.data || existingPlaylist?.data || {};
    const title = el("input", { placeholder: TABS[kind][1], value: d.title || "", required: true, maxLength: 200 });
    const link = el("input", { type: "url", placeholder: playlist ? "Spotify or YouTube playlist link" : "Link (optional)", value: safe(d.url) ? d.url : "", required: playlist });
    const by = el("input", { placeholder: "Added by (optional)", value: d.by || displayName(currentUser), maxLength: 40 });
    const date = el("input", { type: "date", value: d.date || day, required: true });
    const repeat = el("select");
    [["none", "Does not repeat"], ["daily", "Every day"], ["monthly", "Every month"], ["yearly", "Every year"]]
      .forEach(([value, label]) => repeat.append(el("option", { value, textContent: label })));
    repeat.value = d.repeat || "none";
    const f = el("form", {}, title);
    if (playlist) f.append(link);
    if (kind === "calendar") f.append(date, el("label", {}, "Repeat ", repeat));
    if (kind === "wish") f.append(link, by);
    const save = el("button", { className: "main", textContent: playlist ? (existingPlaylist ? "Save playlist" : "Add playlist") : old ? "Save changes" : "Add" });
    f.append(save);
    if (old) f.append(btn("Cancel", () => { editing = null; render(); }));
    f.onsubmit = async (e) => {
      e.preventDefault();
      const id = old?.id || existingPlaylist?.id || crypto.randomUUID();
      let url = link.value || d.url || "";
      if (kind === "wish") url = link.value;
      save.disabled = true;
      if (playlist) {
        if (!playlistEmbed(url)) {
          msg = "Enter a Spotify or YouTube playlist link.";
          return render();
        }
        change({ id, kind: "playlist", data: { ...d, title: title.value.trim(), url: url.trim(), by: d.by || displayName(currentUser) } });
        return;
      }
      if (kind === "calendar") { day = date.value; month = new Date(day + "T12:00"); }
      change({ id, kind, data: { ...d, title: title.value.trim(), url, by: by.value.trim() || d.by || displayName(currentUser), date: kind === "calendar" ? date.value : "", repeat: kind === "calendar" ? repeat.value : "" } });
    };
    return f;
  }

  function row(it) {
    const d = it.data, li = el("li", { className: d.done ? "done" : "" });
    if (it.kind === "bucket") li.append(el("input", { type: "checkbox", checked: !!d.done, ariaLabel: "Done", onchange: (e) => change({ ...it, data: { ...d, done: e.target.checked } }) }));
    li.append(el("span", { textContent: d.title + (d.by ? ` (from ${d.by})` : "") }));
    if (isPlaylistItem(it)) {
      const frame = el("iframe", {
        title: `${d.title} playlist`,
        src: playlistEmbed(d.url),
        loading: "lazy",
        allow: "autoplay; clipboard-write; encrypted-media; picture-in-picture",
        allowFullscreen: true,
      });
      li.append(el("div", { className: "playlist-embed" }, frame));
    }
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
    if (currentUser) {
      nav.append(el("span", { className: "ours-user", textContent: `Signed in as ${displayName(currentUser)}` }));
      nav.append(btn("Sign out", () => {
        currentUser = "";
        localStorage.removeItem(USER_KEY);
        items = [];
        msg = "";
        render();
      }));
    }
    if (!currentUser) {
      const name = el("input", { placeholder: "Enter Nada or Max", autocomplete: "off", required: true, maxLength: 40 });
      const signIn = el("form", {}, name, el("button", { className: "main", textContent: "Continue" }));
      signIn.onsubmit = async (e) => {
        e.preventDefault();
        const entered = name.value.trim().toLowerCase();
        if (entered !== "nada" && entered !== "max") {
          msg = "Enter Nada or Max to continue.";
          return render();
        }
        currentUser = entered;
        localStorage.setItem(USER_KEY, currentUser);
        msg = "";
        render();
        await load();
        render();
      };
      box.replaceChildren(nav, el("h2", { textContent: "Sign in" }));
      if (msg) box.append(el("p", { role: "alert", textContent: msg }));
      box.append(el("p", { textContent: "Enter Nada or Max to open the shared lists." }), signIn);
      return;
    }
    for (const k in TABS) { const b = btn(TABS[k][0], () => { tab = k; editing = null; msg = ""; render(); }); b.setAttribute("aria-pressed", k === tab); nav.append(b); }
    const list = tab === "playlist"
      ? items.filter(isPlaylistItem).slice(0, 1)
      : items.filter((x) => x.kind === tab && (tab !== "calendar" || occursOn(x.data, day)));
    box.replaceChildren(nav, el("h2", { textContent: TABS[tab][0] }));
    if (!shared) box.append(el("p", { textContent: "Shared sync isn’t configured; changes are saved on this device only." }));
    if (msg) box.append(el("p", { role: "alert", textContent: msg }));
    if (tab === "calendar") box.append(...calendar());
    if (tab === "date") box.append(el("p", { className: "pick", textContent: pick }), btn("Pick a date for us", () => {
      const pool = list.map((x) => x.data.title).filter((t) => list.length < 2 || t !== pick);
      pick = pool[Math.floor(Math.random() * pool.length)] || "Add an idea first"; render();
    }, { className: "main" }));
    box.append(form(tab), el("ul", {}, ...list.map(row)));
    if (!list.length) box.append(el("p", { textContent: "Nothing here yet. Add the first one above." }));
  }
})();
