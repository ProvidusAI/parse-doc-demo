import type { PaiCopy } from "./copy";

/** The ProvidusAI homepage's script, from the design's HTML prototype: reveals, typing line, heading scramble, the
 * dotted globe of documents, the flow's dot planes, deployment tabs and art, nav menus, and the contact form.
 * Scoped to `root`; returns a function that stops every timer, frame and listener. */
export function initPai(root: HTMLElement, words: PaiCopy["form"]): () => void {
  const stops: (() => void)[] = [];
  const later = (fn: () => void, ms: number) => {
    const t = window.setTimeout(fn, ms);
    stops.push(() => clearTimeout(t));
  };
  const on = <E extends Event>(el: EventTarget, type: string, fn: (e: E) => void) => {
    el.addEventListener(type, fn as EventListener);
    stops.push(() => el.removeEventListener(type, fn as EventListener));
  };
  const $ = <T extends Element = HTMLElement>(s: string) => root.querySelector<T>(s);
  const $$ = <T extends Element = HTMLElement>(s: string) => [...root.querySelectorAll<T>(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const css = (n: string) => getComputedStyle(root).getPropertyValue(n).trim();

  const onView = (els: Element[], fn: (el: Element) => void, rootMargin = "0px 0px -10% 0px") => {
    if (!("IntersectionObserver" in window)) return els.forEach(fn);
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { fn(e.target); io.unobserve(e.target); } }), { rootMargin });
    els.forEach((el) => io.observe(el));
    stops.push(() => io.disconnect());
  };

  /* reveals */
  onView($$(".rv"), (el) => el.classList.add("is-in"), "0px 0px -6% 0px");

  /* typing line */
  $$("[data-type]").forEach((el) => {
    if (reduce) return;
    const list: string[] = JSON.parse(el.dataset.type!), out = el.querySelector("[data-type-text]")!;
    let w = 0;
    const type = (t: string, i: number, done: () => void) => {
      el.classList.add("is-typing"); out.textContent = t.slice(0, i);
      if (i < t.length) later(() => type(t, i + 1, done), 60); else { el.classList.remove("is-typing"); done(); }
    };
    const erase = (t: string, i: number, done: () => void) => {
      el.classList.add("is-typing"); out.textContent = t.slice(0, i);
      if (i > 0) later(() => erase(t, i - 1, done), 28); else done();
    };
    const cycle = () => type(list[w], 0, () => later(() => erase(list[w], list[w].length, () => { w = (w + 1) % list.length; cycle(); }), 2600));
    out.textContent = "";
    later(cycle, 500);
  });

  /* scramble headings into place (Latin glyphs only make sense over Latin text) */
  const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/<>#%";
  const scramble = (el: HTMLElement, dur = 700) => {
    const final = el.dataset.final || (el.dataset.final = el.textContent ?? "");
    if (reduce || !final.trim() || root.dir === "rtl") return;
    const t0 = performance.now();
    const frame = (now: number) => {
      const p = Math.min(1, (now - t0) / dur), n = Math.floor(final.length * p);
      let s = final.slice(0, n);
      for (let i = n; i < final.length; i++) s += final[i] === " " ? " " : GLYPHS[(Math.random() * GLYPHS.length) | 0];
      el.textContent = p < 1 ? s : final;
      if (p < 1) requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  };
  const heads = $$("[data-scramble]");
  heads.forEach((h) => {
    h.setAttribute("aria-label", (h.textContent ?? "").replace(/\s+/g, " ").trim());
    h.querySelectorAll(".ln").forEach((l) => l.setAttribute("aria-hidden", "true"));
  });
  onView(heads, (h) => h.querySelectorAll<HTMLElement>(".ln").forEach((l, i) => later(() => scramble(l), i * 140)));

  /* ---------- HERO: dotted sphere of document pages ---------- */
  const cv = $<HTMLCanvasElement>("[data-globe]");
  const ctx = cv?.getContext("2d");
  let size = () => {};
  if (cv && ctx) {
    const D2R = Math.PI / 180, TILT = 14 * D2R;
    const C = { bg: css("--color-border-stronger"), page: css("--color-text-muted"), line: css("--color-text-tertiary"), field: css("--color-accent") };
    const PAGES = [[30, 0], [30, 45], [30, 90], [30, 135], [30, 180], [30, 225], [30, 270], [30, 315],
      [50, 22], [50, 74], [50, 126], [50, 178], [50, 230], [50, 282], [50, 334],
      [68, 0], [68, 90], [68, 180], [68, 270]].map(([lat, lon], i) => ({ lat, lon, ph: (i * 0.37) % 1 }));
    const PW = 7.2, PH = 9.4; // half size in local degrees
    const la0: number[] = [], lo0: number[] = [], k0: number[] = [], ph0: number[] = [];
    const add = (la: number, lo: number, k: number, p: number) => { la0.push(la * D2R); lo0.push(lo * D2R); k0.push(k); ph0.push(p); };
    for (let la = -20; la <= 88; la += 1.2) { const step = 1.2 / Math.max(0.15, Math.cos(la * D2R)); for (let lo = 0; lo < 360; lo += step) add(la, lo, 0, 0); }
    const S = 0.55;
    const rows = [-6.6, -4.4, -2.2, 0, 2.2, 4.4, 6.6], lens = [0.55, 0.9, 0.8, 0.95, 0.7, 0.85, 0.5], fields = [1, 4];
    PAGES.forEach((p) => {
      const k = Math.cos(p.lat * D2R);
      for (let dy = -PH; dy <= PH + 0.01; dy += S) for (let dx = -PW; dx <= PW + 0.01; dx += S) {
        const edge = Math.abs(Math.abs(dx) - PW) < S / 2 || Math.abs(Math.abs(dy) - PH) < S / 2;
        let t = edge ? 1 : 0;
        rows.forEach((r, ri) => { if (Math.abs(dy - r) < S / 2 && dx > -PW + 1.4 && dx < -PW + 1.4 + (PW * 2 - 2.8) * lens[ri]) t = fields.includes(ri) ? 3 : 2; });
        if (t) add(p.lat - dy, p.lon + dx / k, t, p.ph + (t === 3 && dy > 0 ? 0.5 : 0));
      }
    });
    const lon = Float32Array.from(lo0), kind = Uint8Array.from(k0), ph = Float32Array.from(ph0);
    const sinLa = Float32Array.from(la0, Math.sin), cosLa = Float32Array.from(la0, Math.cos);
    let W = 0, H = 0, R = 0, cx = 0, cy = 0, dpr = 1;
    size = () => {
      dpr = Math.min(2, devicePixelRatio || 1);
      W = cv.clientWidth; H = cv.clientHeight;
      cv.width = W * dpr; cv.height = H * dpr;
      R = Math.max(W * 0.54, 300); cx = W / 2; cy = R + 6;
    };
    const cT = Math.cos(TILT), sT = Math.sin(TILT);
    const draw = (t: number) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      const rot = t * 0.00004;
      const groups: number[][] = [[], [], [], []];
      for (let i = 0; i < lon.length; i++) {
        const l = lon[i] + rot, X = cosLa[i] * Math.sin(l), Z0 = cosLa[i] * Math.cos(l), Y0 = sinLa[i];
        const Y = Y0 * cT - Z0 * sT, Z = Y0 * sT + Z0 * cT;
        if (Z <= 0.02) continue;
        const sx = cx + R * X, sy = cy - R * Y;
        if (sy > H + 4 || sy < -4) continue;
        groups[kind[i]].push(sx, sy, Z, i);
      }
      const dot = (g: number[], color: string, base: number, sz: number, flash = false) => {
        ctx.fillStyle = color;
        for (let j = 0; j < g.length; j += 4) {
          const z = g[j + 2];
          let a = base * (0.25 + 0.75 * z);
          if (flash) { const f = (t * 0.00012 + ph[g[j + 3]]) % 1; a *= f < 0.45 ? 1 : f < 0.6 ? 1 - ((f - 0.45) / 0.15) * 0.8 : 0.2; }
          ctx.globalAlpha = a;
          const s = sz * (0.6 + 0.4 * z);
          ctx.fillRect(g[j] - s / 2, g[j + 1] - s / 2, s, s);
        }
      };
      dot(groups[0], C.bg, 1, 1.6);
      dot(groups[1], C.page, 0.9, 1.7);
      dot(groups[2], C.line, 1, 1.8);
      dot(groups[3], C.field, 1, 2.6, !reduce);
      ctx.globalAlpha = 1;
    };
    let raf = 0, last = 0;
    const loop = (t: number) => { raf = requestAnimationFrame(loop); if (t - last < 33) return; last = t; draw(t); };
    size(); draw(0);
    stops.push(() => cancelAnimationFrame(raf));
    if (!reduce) {
      const io = new IntersectionObserver(([e]) => { cancelAnimationFrame(raf); if (e.isIntersecting) raf = requestAnimationFrame(loop); });
      io.observe(cv);
      stops.push(() => io.disconnect());
    }
    let rz = 0;
    on(window, "resize", () => { clearTimeout(rz); rz = window.setTimeout(() => { size(); draw(performance.now()); }, 150); });
    stops.push(() => clearTimeout(rz));
  }

  /* ---------- flow: isometric dot planes ---------- */
  const plane = (g: Element | null, pcx: number, pcy: number, accent: boolean, seed: number) => {
    if (!g) return;
    let s = seed, h = "";
    const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280;
    h += `<path class="ln2" d="M${pcx} ${pcy - 46} L${pcx + 110} ${pcy} L${pcx} ${pcy + 46} L${pcx - 110} ${pcy}Z"/>`;
    for (let i = 1; i < 10; i++) for (let j = 1; j < 10; j++) {
      const x = pcx - 110 + (i + j) * 11, y = pcy + (j - i) * 4.6;
      const lit = accent && rnd() < 0.42;
      h += `<rect class="${lit ? "acf pulse" : "tx"}"${lit ? ` style="--i:${(rnd() * 3) | 0}"` : ""} x="${x - 1.6}" y="${y - 1.6}" width="3.2" height="3.2"/>`;
    }
    g.innerHTML = h;
  };
  plane($('[data-plane="a"]'), 820, 96, true, 7);
  plane($('[data-plane="b"]'), 820, 224, false, 3);

  /* ---------- deploy: tabs (roving tabindex, arrows / Home / End; arrows follow the reading direction) ---------- */
  const tabs = $$<HTMLButtonElement>(".dep__tab");
  const pick = (t: HTMLButtonElement, focus = false) => {
    tabs.forEach((b) => {
      const sel = b === t, p = root.querySelector<HTMLElement>(`#${b.getAttribute("aria-controls")}`)!;
      b.setAttribute("aria-selected", String(sel)); b.tabIndex = sel ? 0 : -1;
      p.hidden = !sel; p.classList.toggle("is-shown", sel && !reduce);
    });
    if (focus) t.focus();
  };
  tabs.forEach((t, i) => {
    on(t, "click", () => pick(t));
    on(t, "keydown", (e: KeyboardEvent) => {
      const fwd = root.dir === "rtl" ? -1 : 1;
      const k = ({ ArrowRight: i + fwd, ArrowLeft: i - fwd, Home: 0, End: tabs.length - 1 } as Record<string, number>)[e.key];
      if (k === undefined) return;
      e.preventDefault(); pick(tabs[(k + tabs.length) % tabs.length], true);
    });
  });

  /* ---------- deploy: isometric line art ---------- */
  type Pt = [number, number, number];
  type Proj = (x: number, y: number, z: number) => string;
  const iso = (ox: number, oy: number, s: number): Proj => (x, y, z) => `${(ox + (x - y) * 0.866 * s).toFixed(1)} ${(oy + (x + y) * 0.5 * s - z * s).toFixed(1)}`;
  const poly = (P: Proj, pts: Pt[], cls: string) => `<path class="${cls}" d="M${pts.map((p) => P(...p)).join(" L")}Z"/>`;
  const seg = (P: Proj, a: Pt, b: Pt, cls: string) => `<path class="${cls}" d="M${P(...a)} L${P(...b)}"/>`;
  const box = (P: Proj, x: number, y: number, z: number, w: number, d: number, h: number, cls: string) =>
    poly(P, [[x, y + d, z + h], [x + w, y + d, z + h], [x + w, y + d, z], [x, y + d, z]], cls) +
    poly(P, [[x + w, y, z + h], [x + w, y + d, z + h], [x + w, y + d, z], [x + w, y, z]], cls) +
    poly(P, [[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]], cls);
  const rack = (P: Proj, x: number, y: number, z: number, w: number, d: number, h: number, lit: boolean) => {
    let s = box(P, x, y, z, w, d, h, lit ? "acp" : "pg");
    for (let k = 1; k <= 5; k++) {
      const zz = z + h - k * (h / 6);
      s += seg(P, [x + w * 0.18, y + d, zz], [x + w * 0.82, y + d, zz], lit ? "ac" : "ln2");
    }
    if (lit) for (let k = 1; k <= 3; k++) {
      const [px, py] = P(x + w * 0.9, y + d, z + h - k * (h / 6) + 3).split(" ");
      s += `<circle class="acf pulse" style="--i:${k - 1}" cx="${px}" cy="${py}" r="1.8"/>`;
    }
    return s;
  };
  const art = (k: number, h: string) => { const el = $(`[data-dep-art="${k}"]`); if (el) el.innerHTML = h; };
  {
    // 1 — on-premise: racks on your own floor
    let P = iso(196, 96, 0.84), h = box(P, 0, 0, 0, 230, 170, 8, "pg");
    const spots: [number, number][] = [];
    [16, 88, 160].forEach((x) => [18, 96].forEach((y) => spots.push([x, y])));
    spots.sort((a, b) => a[0] + a[1] - (b[0] + b[1])).forEach(([x, y]) => { h += rack(P, x, y, 8, 50, 52, 96, x === 88 && y === 96); });
    art(0, h);

    // 2 — private cloud: your boxes inside a dashed boundary, kept apart from others
    P = iso(214, 90, 0.8);
    h = poly(P, [[-120, 20, 0], [-40, 20, 0], [-40, 120, 0], [-120, 120, 0]], "ln");
    h += box(P, -104, 40, 0, 44, 44, 40, "pg");
    h += poly(P, [[0, 0, 0], [240, 0, 0], [240, 180, 0], [0, 180, 0]], "acd");
    [[28, 26, 70], [28, 104, 54], [134, 26, 54], [134, 104, 80]].forEach(([x, y, hh], i) => { h += box(P, x, y, 0, 62, 50, hh, i === 3 ? "acp" : "pg"); });
    const t = P(240, 180, 0).split(" ");
    h += `<text class="lbl lbl--ac" x="${+t[0] + 10}" y="${+t[1] - 4}">VPC</text>`;
    art(1, h);

    // 3 — cloud API: pages in, one endpoint, structured data out
    P = iso(110, 80, 0.9);
    h = seg(P, [30, 30, 14], [150, 30, 30], "flow");
    [0, 8, 16].forEach((z) => { h += box(P, 0, 0, z, 56, 64, 2, "pg"); });
    h += box(P, 150, -4, 0, 76, 72, 60, "acp");
    const a = P(188, 32, 60).split(" ");
    h += `<text class="lbl lbl--ac" x="${+a[0] - 10}" y="${+a[1] + 4}">API</text>`;
    h += seg(P, [226, 30, 30], [292, 30, 6], "flow");
    h += box(P, 292, 0, 0, 56, 64, 3, "acp");
    [12, 24, 36, 48].forEach((y, i) => { h += seg(P, [302, y, 3], [302 + (i % 2 ? 24 : 36), y, 3], "ac"); });
    art(2, h);
  }

  stops.push(initNav(root));

  /* ---------- contact form: validate, then hand the message to the visitor's email app ---------- */
  const form = $<HTMLFormElement>("[data-contact]");
  if (form) {
    const status = form.querySelector<HTMLElement>(".form__status")!;
    const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const rules: Record<string, (v: string) => string> = {
      "f-name": (v) => (v.trim() ? "" : words.name),
      "f-email": (v) => (!v.trim() ? words.emailEmpty : EMAIL.test(v.trim()) ? "" : words.emailBad),
      "f-msg": (v) => (v.trim().length >= 10 ? "" : words.message),
    };
    const field = (id: string) => form.querySelector<HTMLInputElement>(`#${id}`)!;
    const check = (id: string) => {
      const el = field(id), msg = rules[id](el.value);
      el.setAttribute("aria-invalid", msg ? "true" : "false");
      form.querySelector(`#e-${id.slice(2)}`)!.textContent = msg;
      return !msg;
    };
    Object.keys(rules).forEach((id) => on(field(id), "blur", () => { if (field(id).value) check(id); }));
    on(form, "submit", (e: SubmitEvent) => {
      e.preventDefault();
      status.textContent = ""; status.className = "form__status";
      const bad = Object.keys(rules).filter((id) => !check(id));
      if (bad.length) {
        status.textContent = bad.length > 1 ? words.fixMany.replace("{n}", String(bad.length)) : words.fixOne;
        status.classList.add("is-err"); field(bad[0]).focus();
        return;
      }
      // site: there is no demo-request endpoint yet, so the message goes out through the visitor's own email app
      const v = (id: string) => field(id).value.trim();
      const subject = v("f-title") || "ProvidusAI demo request";
      const body = `${v("f-msg")}\n\n${v("f-name")} <${v("f-email")}>`;
      window.location.href = `mailto:hello@providus.ai?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      status.textContent = words.opening; status.classList.add("is-ok");
    });
  }

  return () => stops.forEach((s) => s());
}

/** The nav's dropdown menus and mobile panel, on its own so pages that only borrow the nav can run it. */
export function initNav(root: HTMLElement): () => void {
  const stops: (() => void)[] = [];
  const on = <E extends Event>(el: EventTarget, type: string, fn: (e: E) => void) => {
    el.addEventListener(type, fn as EventListener);
    stops.push(() => el.removeEventListener(type, fn as EventListener));
  };
  const $ = <T extends Element = HTMLElement>(s: string) => root.querySelector<T>(s);
  const $$ = <T extends Element = HTMLElement>(s: string) => [...root.querySelectorAll<T>(s)];
  const drops = $$(".nav__drop");
  const canHover = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const trig = (d: Element) => d.querySelector(".nav__trig")!;
  const shut = (keep?: Element) => drops.forEach((d) => { if (d !== keep) trig(d).setAttribute("aria-expanded", "false"); });
  drops.forEach((d) => {
    const b = trig(d);
    if (b.tagName === "A") {
      // a link trigger goes to its page on click; tabbing onto it opens the menu, so the menu's links come next
      on(b, "focus", () => { shut(d); b.setAttribute("aria-expanded", "true"); });
    } else {
      on(b, "click", () => { const open = b.getAttribute("aria-expanded") !== "true"; shut(d); b.setAttribute("aria-expanded", String(open)); });
    }
    if (canHover) {
      on(d, "mouseenter", () => { shut(d); b.setAttribute("aria-expanded", "true"); });
      on(d, "mouseleave", () => b.setAttribute("aria-expanded", "false"));
    }
    on(d, "focusout", (e: FocusEvent) => { if (!d.contains(e.relatedTarget as Node | null)) b.setAttribute("aria-expanded", "false"); });
  });
  const burger = $(".nav__burger"), panel = $("#nav-panel");
  if (burger && panel) {
    const setPanel = (open: boolean) => { burger.setAttribute("aria-expanded", String(open)); panel.hidden = !open; };
    on(burger, "click", () => setPanel(!!panel.hidden));
    on(panel, "click", (e: MouseEvent) => { if ((e.target as Element).closest("a")) setPanel(false); });
    on(document, "click", (e: MouseEvent) => { if (!(e.target as Element).closest(".nav__drop")) shut(); });
    on(document, "keydown", (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      const open = $<HTMLElement>('.nav__trig[aria-expanded="true"]');
      if (open) { shut(); open.focus(); } else if (!panel.hidden) { setPanel(false); burger.focus(); }
    });
    const wide = matchMedia("(min-width: 1081px)");
    on(wide, "change", (e: MediaQueryListEvent) => { if (e.matches) setPanel(false); });
  }
  return () => stops.forEach((s) => s());
}
