(() => {
  "use strict";

  const LOVE = window.LOVE || { letters: [] };
  let letters = LOVE.letters || [];
  let n = letters.length;
  const $ = (id) => document.getElementById(id);
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const ms = (t) => (reduceMotion ? Math.min(t, 200) : t);

  const desk = $("desk"), stack = $("stack"), counter = $("counter");
  const reader = $("reader"), paper = $("paper");
  const SEEN_KEY = "openwhen-seen";
  const seen = new Set(JSON.parse(localStorage.getItem(SEEN_KEY) || "[]"));
  let photoRequest = 0;

  let current = 0;      // index of the letter on top of the stack
  let busy = true;      // blocks input while something is animating
  let envs = [];

  /* ---------- stack geometry ---------- */
  const SLOTS = [
    { y: 0, r: 0, s: 1 },
    { y: 14, r: -3.2, s: 0.955 },
    { y: 27, r: 2.6, s: 0.915 },
    { y: 38, r: -1.6, s: 0.875 },
  ];
  const slot = (d) => SLOTS[Math.min(d, SLOTS.length - 1)];
  const T = (p, x = 0) => `translate(${x}px, ${p.y}px) rotate(${p.r}deg) scale(${p.s})`;
  const depth = (i) => (i - current + n) % n;
  const opacityFor = (d) => (d < SLOTS.length ? 1 : 0);

  function layout(skip) {
    envs.forEach((el, i) => {
      const d = depth(i);
      el.tabIndex = d === 0 ? 0 : -1;
      el.setAttribute("aria-hidden", d === 0 ? "false" : "true");
      el.style.pointerEvents = d === 0 ? "" : "none";
      if (el === skip) return;
      el.style.transform = T(slot(d));
      el.style.opacity = opacityFor(d);
      el.style.zIndex = n - d;
    });
    counter.textContent = `${current + 1} of ${n}`;
  }

  /* ---------- build ---------- */
  function buildEnvelope(letter, i) {
    const el = document.createElement("div");
    el.className = "env" + (seen.has(letter.when) ? " seen" : "");
    el.dataset.color = letter.color || "blush";
    el.dataset.i = i;
    el.setAttribute("role", "listitem");
    el.setAttribute("aria-label", `Open when ${letter.when}`);
    el.innerHTML = `
      <div class="env-shadow"></div>
      <div class="env-back"></div>
      <div class="env-letter"></div>
      <div class="env-pocket"></div>
      <div class="env-flapwrap"><div class="env-flap"></div></div>
      <div class="seal"><i></i><i></i></div>
      <div class="env-label"><small>open when</small><span></span></div>
      <div class="env-no">n° ${i + 1}</div>`;
    el.querySelector(".env-label span").textContent = letter.when;
    if (letter.when.length > 24) el.classList.add("long-label");
    return el;
  }

  envs = letters.map(buildEnvelope);
  envs.forEach((el) => stack.appendChild(el));

  window.addEventListener("ours:letters-changed", (event) => {
    const dynamic = Array.isArray(event.detail?.letters) ? event.detail.letters : [];
    letters = [...(LOVE.letters || []), ...dynamic];
    n = letters.length;
    current = 0;
    stack.replaceChildren();
    envs = letters.map(buildEnvelope);
    envs.forEach((el) => stack.appendChild(el));
    if (reader.hidden) busy = false;
    layout();
  });

  /* ---------- shuffle ---------- */
  const width = () => stack.getBoundingClientRect().width;

  // A shuffle never blocks input: a new one snaps the running one to its end.
  let shuffle = null;
  let lastShuffle = 0;

  function settleShuffle() {
    if (!shuffle) return;
    const s = shuffle;
    shuffle = null;
    clearTimeout(s.zt);
    s.anim.onfinish = null;
    s.anim.cancel();
    s.el.style.transition = "";
    layout();
  }

  // quick taps in a row get a snappier animation
  function shuffleDur() {
    const now = performance.now();
    const rapid = now - lastShuffle < 650;
    lastShuffle = now;
    return ms(rapid ? 320 : 520);
  }

  function track(el, anim, zt) {
    shuffle = { el, anim, zt };
    anim.onfinish = () => { if (shuffle && shuffle.anim === anim) settleShuffle(); };
  }

  function next(dir = 1, from) {
    if (busy || n < 2) return;
    settleShuffle();
    const el = envs[current];
    current = (current + 1) % n;
    layout(el);

    const backD = n - 1;
    const back = slot(backD);
    const W = width();
    const dur = shuffleDur();

    el.style.transition = "none";
    el.style.transform = T(back);
    el.style.opacity = opacityFor(backD);

    const anim = el.animate(
      [
        { transform: from || T(SLOTS[0]), opacity: 1 },
        { transform: `translate(${dir * W * 1.08}px, -34px) rotate(${dir * 17}deg) scale(.98)`, opacity: 1, offset: 0.42 },
        { transform: `translate(${dir * W * 0.5}px, ${back.y + 8}px) rotate(${dir * 7}deg) scale(${back.s})`, opacity: 1, offset: 0.72 },
        { transform: T(back), opacity: opacityFor(backD) },
      ],
      { duration: dur, easing: "cubic-bezier(.45,0,.25,1)" }
    );
    track(el, anim, setTimeout(() => (el.style.zIndex = 0), dur * 0.42));
  }

  function prev() {
    if (busy || n < 2) return;
    settleShuffle();
    const i = (current - 1 + n) % n;
    const el = envs[i];
    const fromD = depth(i);
    current = i;
    layout(el);

    const W = width();
    const dur = shuffleDur();
    el.style.transition = "none";
    el.style.transform = T(SLOTS[0]);
    el.style.opacity = 1;
    el.style.zIndex = 1;

    const anim = el.animate(
      [
        { transform: T(slot(fromD)), opacity: opacityFor(fromD) },
        { transform: `translate(${-W * 0.5}px, ${slot(fromD).y + 8}px) rotate(-7deg) scale(.92)`, opacity: 1, offset: 0.28 },
        { transform: `translate(${-W * 1.08}px, -34px) rotate(-17deg) scale(.98)`, opacity: 1, offset: 0.55 },
        { transform: T(SLOTS[0]), opacity: 1 },
      ],
      { duration: dur, easing: "cubic-bezier(.45,0,.25,1)" }
    );
    el.style.zIndex = 0;
    track(el, anim, setTimeout(() => (el.style.zIndex = n + 1), dur * 0.55));
  }

  // jump straight to any letter (from the list)
  function jumpTo(i) {
    if (busy || i === current) return;
    settleShuffle();
    current = i;
    layout();
  }

  /* ---------- all-letters list ---------- */
  const list = $("list"), listItems = $("listItems");

  function openList() {
    if (busy) return;
    settleShuffle();
    listItems.innerHTML = "";
    letters.forEach((l, i) => {
      const li = document.createElement("li");
      const b = document.createElement("button");
      b.type = "button";
      b.className = "list-item" + (i === current ? " current" : "") + (seen.has(l.when) ? " read" : "");
      b.dataset.color = l.color || "blush";
      b.innerHTML = `<i aria-hidden="true"></i><span></span><small></small>`;
      b.querySelector("span").textContent = l.when;
      b.querySelector("small").textContent = seen.has(l.when) ? "opened" : "";
      b.addEventListener("click", () => { closeList(); jumpTo(i); });
      li.appendChild(b);
      listItems.appendChild(li);
    });
    list.hidden = false;
    requestAnimationFrame(() => list.classList.add("show"));
    const cur = listItems.children[current];
    cur && cur.scrollIntoView({ block: "center" });
    cur && cur.firstChild.focus({ preventScroll: true });
  }

  function closeList() {
    list.classList.remove("show");
    setTimeout(() => { list.hidden = true; }, ms(250));
    $("listBtn").focus({ preventScroll: true });
  }

  $("listBtn").addEventListener("click", openList);
  $("listScrim").addEventListener("click", closeList);

  /* ---------- drag / tap ---------- */
  let drag = null;

  stack.addEventListener("pointerdown", (e) => {
    const el = e.target.closest(".env");
    if (!el || busy) return;
    settleShuffle();
    if (depth(+el.dataset.i) !== 0) return;
    drag = { el, x: e.clientX, y: e.clientY, t: performance.now(), dx: 0, moved: false };
    el.setPointerCapture(e.pointerId);
  });

  stack.addEventListener("pointermove", (e) => {
    if (!drag) return;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (!drag.moved && Math.hypot(dx, dy) < 7) return;
    drag.moved = true;
    drag.dx = dx;
    drag.el.classList.add("dragging");
    drag.el.style.transform = `translate(${dx}px, ${dy * 0.18}px) rotate(${dx / 16}deg)`;
  });

  function endDrag(e) {
    if (!drag) return;
    const { el, moved, dx, t } = drag;
    drag = null;
    el.classList.remove("dragging");
    if (!moved) {
      if (e.type === "pointerup") openLetter();
      return;
    }
    const v = Math.abs(dx) / (performance.now() - t);
    if (Math.abs(dx) > width() * 0.26 || v > 0.6) {
      next(Math.sign(dx) || 1, el.style.transform);
    } else {
      layout(); // spring back via CSS transition
    }
  }
  stack.addEventListener("pointerup", endDrag);
  stack.addEventListener("pointercancel", endDrag);

  $("nextBtn").addEventListener("click", () => next(1));
  $("prevBtn").addEventListener("click", prev);

  document.addEventListener("keydown", (e) => {
    if (!reader.hidden) {
      if (e.key === "Escape") closeReader();
      return;
    }
    if (!list.hidden) {
      if (e.key === "Escape") closeList();
      return;
    }
    if (!desk.classList.contains("on")) return;
    if (e.key === "ArrowRight") next(1);
    else if (e.key === "ArrowLeft") prev();
    else if ((e.key === "Enter" || e.key === " ") && document.activeElement === envs[current]) {
      e.preventDefault();
      openLetter();
    }
  });

  /* ---------- open / read / close ---------- */
  let openEl = null;

  function openLetter() {
    if (busy) return;
    settleShuffle();
    busy = true;
    desk.classList.add("busy");
    openEl = envs[current];
    openEl.classList.add("open");
    fillReader(letters[current]);
    setTimeout(showReader, ms(1550));
  }

  function fillReader(letter) {
    $("readerTitle").textContent = letter.when;
    const body = $("readerBody");
    body.innerHTML = "";
    letter.message.trim().split(/\n\s*\n/).forEach((chunk) => {
      const p = document.createElement("p");
      p.textContent = chunk.trim();
      body.appendChild(p);
    });
    $("readerSign").textContent = letter.sign || `love, ${LOVE.fromName || "me"}`;

    const photo = $("readerPhoto");
    const request = ++photoRequest;
    const img = photo.querySelector("img");
    img.removeAttribute("src");
    img.alt = "";
    photo.hidden = !letter.photo;
    if (letter.photo) {
      img.alt = `Photo for “${letter.when}”`;
      img.onerror = () => { if (request === photoRequest) photo.hidden = true; };
      img.onload = () => { if (request === photoRequest) photo.hidden = false; };
      try {
        img.src = new URL(letter.photo, document.baseURI).href;
      } catch {
        img.src = letter.photo;
      }
    }

    // stagger order for the reveal
    const parts = [
      paper.querySelector(".paper-kicker"),
      $("readerTitle"),
      letter.photo ? photo : null,
      ...body.children,
      $("readerSign"),
    ].filter(Boolean);
    paper.querySelectorAll(".reveal").forEach((x) => x.classList.remove("reveal"));
    parts.forEach((x, k) => {
      x.classList.add("reveal");
      x.style.setProperty("--d", k);
    });
  }

  function flipFrom(rect) {
    const p = paper.getBoundingClientRect();
    return `translate(${rect.left - p.left}px, ${rect.top - p.top}px) scale(${rect.width / p.width}, ${rect.height / p.height})`;
  }

  function showReader() {
    const letterEl = openEl.querySelector(".env-letter");
    const from = letterEl.getBoundingClientRect();
    reader.hidden = false;
    paper.querySelector(".paper-inner").scrollTop = 0;
    const start = flipFrom(from);
    openEl.classList.add("reading");
    paper.animate([{ transform: start }, { transform: "none" }], {
      duration: ms(750),
      easing: "cubic-bezier(.22,1,.36,1)",
    });
    requestAnimationFrame(() => reader.classList.add("show"));
    setTimeout(() => {
      $("readerClose").focus({ preventScroll: true });
    }, ms(800));
  }

  function closeReader() {
    if (reader.hidden || reader.classList.contains("closing")) return;
    reader.classList.add("closing");
    reader.classList.remove("show");
    const el = openEl;
    const to = flipFrom(el.querySelector(".env-letter").getBoundingClientRect());
    const anim = paper.animate([{ transform: "none" }, { transform: to }], {
      duration: ms(560),
      easing: "cubic-bezier(.55,0,.75,.3)",
      fill: "forwards",
    });
    anim.onfinish = () => {
      reader.hidden = true;
      reader.classList.remove("closing");
      anim.cancel();
      el.classList.remove("reading");
      const key = letters[+el.dataset.i].when;
      seen.add(key);
      localStorage.setItem(SEEN_KEY, JSON.stringify([...seen]));
      requestAnimationFrame(() => {
        el.classList.add("seen");
        el.classList.remove("open");
      });
      setTimeout(() => {
        busy = false;
        desk.classList.remove("busy");
        el.focus({ preventScroll: true });
      }, ms(1150));
    };
  }

  $("readerClose").addEventListener("click", closeReader);
  $("readerScrim").addEventListener("click", closeReader);

  /* ---------- intro + deal-in ---------- */
  $("introName").textContent = LOVE.herName || "you";
  $("introText").textContent = LOVE.intro || "";

  function dealIn() {
    layout();
    const order = envs.map((_, i) => i).sort((a, b) => depth(b) - depth(a)); // back first
    let last;
    order.forEach((i, k) => {
      const el = envs[i];
      const d = depth(i);
      el.style.transition = "none";
      last = el.animate(
        [
          { transform: `translate(${(k % 2 ? 1 : -1) * 40}px, 70vh) rotate(${(k % 2 ? 1 : -1) * 14}deg) scale(.9)`, opacity: 0 },
          { opacity: opacityFor(d), offset: 0.3 },
          { transform: T(slot(d)), opacity: opacityFor(d) },
        ],
        { duration: ms(900), delay: ms(450 + k * 90), easing: "cubic-bezier(.22,1,.36,1)", fill: "backwards" }
      );
      last.onfinish = () => (el.style.transition = "");
    });
    const total = ms(450 + (order.length - 1) * 90 + 900);
    setTimeout(() => { busy = false; envs[current].focus({ preventScroll: true }); }, total);
  }

  $("introBtn").addEventListener("click", () => {
    $("intro").classList.add("gone");
    desk.classList.add("on");
    desk.setAttribute("aria-hidden", "false");
    dealIn();
  });

  layout();

  /* ---------- petals ---------- */
  if (!reduceMotion) {
    const box = document.querySelector(".petals");
    const tones = ["#e0336b", "#ff8fc7", "#8b4fe8", "#c81e4a", "#4a6cff"];
    for (let i = 0; i < 10; i++) {
      const p = document.createElement("span");
      p.className = "petal";
      const size = 8 + Math.random() * 10;
      p.style.cssText = `left:${Math.random() * 100}%;width:${size}px;height:${size * 0.85}px;background:${tones[i % tones.length]};animation-duration:${16 + Math.random() * 14}s;animation-delay:${-Math.random() * 30}s;`;
      box.appendChild(p);
    }
  }
})();
