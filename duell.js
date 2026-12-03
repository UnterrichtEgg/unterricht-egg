/* Klassenduell: 1 gegen 1, Gegner aus der Klasse wählen · Echtzeit über Supabase Realtime (Broadcast + Presence) */
(function () {
  const THEMEN = [
    { key: "de-sprache", name: "Deutsch: Rechtschreibung und Grammatik", r: ["rrecht", "rgramm"], sek: 15 },
    { key: "de-rw", name: "Deutsch: Redewendungen", r: ["rwort"], sek: 15 },
    { key: "ma-zv", name: "Mathe: Zahl und Variable", r: ["mzv"], sek: 25 },
    { key: "ma-fr", name: "Mathe: Form und Raum", r: ["mfr"], sek: 25 },
    { key: "ma-gf", name: "Mathe: Grössen, Funktionen, Daten und Zufall", r: ["mgf"], sek: 25 },
    { key: "bv-log", name: "Beruf: Logistik", r: ["blog"], sek: 15 },
    { key: "bv-fage", name: "Beruf: Gesundheit (FaGe)", r: ["bfage"], sek: 15 },
    { key: "mix", name: "Gemischt (alle Themen)", r: ["rrecht", "rgramm", "rwort", "mzv", "mfr", "mgf", "blog", "bfage"], sek: 20 }
  ];
  const ANZAHL = 10;
  const themaVon = k => THEMEN.find(t => t.key === k) || THEMEN[0];
  const mische = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const zahl = (n, dec) => { const s = (Math.round(n * 10 ** dec) / 10 ** dec).toFixed(dec); return s.replace(".", ","); };
  const D = window.DUELL = { kanal: null, kanalKey: null, online: {}, einladungen: [], spiel: null, kd: null, ich: null };

  // ------------------------------------------------------------ Fragen aus den bestehenden Übungen
  function frageAus(b, it) {
    const aufgabe = b.a || "";
    const text = s => String(s || "").replace(/(\S)\{\}/, "$1 {}").replace("{}", "___");
    if (b.t === "wahl" && Array.isArray(it.o) && it.o.length >= 2) {
      const bildfrage = it.bild && /^Bild\b/.test(it.s);
      return { a: bildfrage ? "Welche Redewendung zeigt das Bild?" : aufgabe, q: bildfrage ? "" : text(it.s), o: it.o.slice(), k: it.k, bild: it.bild || null };
    }
    if ((b.t === "zuordnen" || b.t === "paare") && Array.isArray(b.o) && b.o.length >= 2) {
      let o = b.o.map((x, i) => ({ x, i }));
      if (o.length > 4) o = [o[it.k], ...mische(o.filter(z => z.i !== it.k)).slice(0, 3)];
      return { a: aufgabe, q: text(it.s), o: o.map(z => z.x), k: o.findIndex(z => z.i === it.k), bild: null };
    }
    if (b.t === "rechnen" && typeof it.k === "number" && isFinite(it.k)) {
      const k = it.k, dec = (String(k).split(".")[1] || "").length, e = it.e ? " " + it.e : "";
      const step = Math.abs(k) >= 20 ? Math.max(1, Math.round(Math.abs(k) * 0.1)) : dec ? 10 ** -dec * 5 : 1;
      const kand = [k * 2, k / 2, k + step, k - step, k * 10, k / 10, k + 2 * step].map(v => Math.round(v * 10 ** dec) / 10 ** dec)
        .filter(v => v !== k && (k < 0 || v >= 0));
      const dis = mische([...new Set(kand)]).slice(0, 3);
      if (dis.length < 2) return null;
      return { a: aufgabe, q: text(it.s), o: [k, ...dis].map(v => zahl(v, dec) + e), k: 0, bild: null };
    }
    return null;
  }
  function pool(themaKey) {
    const t = themaVon(themaKey), out = [];
    UNITS.filter(u => u.typ === "sprache" && t.r.includes(u.r)).forEach(u => [1, 2, 3].forEach(st => {
      const L = st === 1 ? u : (window.STUFEN && window.STUFEN[u.id] || {})[st];
      if (!L || !L.aufg) return;
      L.aufg.forEach(b => b.i.forEach(it => { const f = frageAus(b, it); if (f && f.k >= 0 && (f.q || f.bild)) out.push(f); }));
    }));
    return out;
  }
  function ziehe(themaKey, n) {
    return mische(pool(themaKey)).slice(0, n).map(f => {
      const idx = mische(f.o.map((_, i) => i));
      return { a: f.a, q: f.q, o: idx.map(i => f.o[i]), k: idx.indexOf(f.k), bild: f.bild };
    });
  }
  D.pool = pool; D.ziehe = ziehe; D.THEMEN = THEMEN;

  // ------------------------------------------------------------ Verbindung zur Klasse (Schüler/innen)
  function kanalName(gid) { return "ue-klasse-" + (gid || "ohne"); }
  function verbinden() {
    if (typeof sb === "undefined" || !sb || !S.email || S.isTeacher || !S.member) return;
    const key = kanalName(S.member.gruppe_id);
    if (D.kanal && D.kanalKey === key) return;
    if (D.kanal) { try { sb.removeChannel(D.kanal); } catch (e) {} }
    D.ich = { email: S.email, name: S.member.name || S.email.split("@")[0] };
    const ch = sb.channel(key, { config: { presence: { key: S.email }, broadcast: { self: false } } });
    ch.on("presence", { event: "sync" }, () => { D.online = ch.presenceState(); if (location.hash === "#duell") zeichneLobby(); })
      .on("broadcast", { event: "d" }, ({ payload }) => aufDuell(payload))
      .subscribe(st => { if (st === "SUBSCRIBED") status(); });
    D.kanal = ch; D.kanalKey = key;
  }
  function status() {
    if (!D.kanal) return;
    D.kanal.track({ name: D.ich.name, status: D.spiel ? "spielt" : "frei", seit: Date.now() }).catch(() => {});
  }
  const senden = (ev, payload) => D.kanal && D.kanal.send({ type: "broadcast", event: ev, payload });
  setInterval(() => { try { verbinden(); } catch (e) {} }, 1500);

  // ------------------------------------------------------------ Hinweise (Einladung, Klassenduell) überall auf der Seite
  function toast(html, id) {
    let box = document.getElementById("duelltoasts");
    if (!box) { box = document.createElement("div"); box.id = "duelltoasts"; box.setAttribute("aria-live", "polite"); document.body.appendChild(box); }
    const old = id && document.getElementById(id); if (old) old.remove();
    const el = document.createElement("div"); el.className = "dtoast"; if (id) el.id = id; el.innerHTML = html; box.appendChild(el);
    return el;
  }
  function weg(id) { const el = document.getElementById(id); if (el) el.remove(); }

  // ------------------------------------------------------------ DUELL 1 gegen 1
  function aufDuell(p) {
    if (!p || !D.ich) return;
    if (p.typ === "einladung" && p.an === D.ich.email) {
      if (D.spiel) { senden("d", { typ: "antwort", id: p.id, an: p.von, ok: false, grund: "spielt gerade" }); return; }
      D.einladungen = D.einladungen.filter(e => e.von !== p.von).concat(p);
      const el = toast(`<strong>⚔️ ${esc(p.vonName)}</strong> fordert dich zum Klassenduell heraus.<br><span class="hint">${esc(themaVon(p.thema).name)} · ${p.fragen.length} Fragen</span>
        <div class="row"><button class="btn" data-ja>Annehmen</button><button class="btn ghost" data-nein>Ablehnen</button></div>`, "einl-" + p.id);
      el.querySelector("[data-ja]").onclick = () => annehmen(p.id);
      el.querySelector("[data-nein]").onclick = () => ablehnen(p.id);
      if (location.hash === "#duell") zeichneLobby();
      return;
    }
    if (p.typ === "zurueck" ) { D.einladungen = D.einladungen.filter(e => e.id !== p.id); weg("einl-" + p.id); if (location.hash === "#duell") zeichneLobby(); return; }
    if (p.typ === "antwort" && p.an === D.ich.email && D.warte && D.warte.id === p.id) {
      const w = D.warte; D.warte = null;
      if (!p.ok) { meldung(`${esc(w.gegnerName)} hat abgelehnt${p.grund ? " (" + esc(p.grund) + ")" : ""}.`); return; }
      starte(w.id, { email: w.gegner, name: w.gegnerName }, w.thema, w.fragen);
      return;
    }
    const s = D.spiel;
    if (!s || p.id !== s.id || p.von === D.ich.email) return;
    if (p.typ === "stand") { s.gegner.nr = p.nr; s.gegner.richtig = p.richtig; s.gegner.zeit = p.zeit || 0; s.gegner.antworten = p.antworten || []; s.gegner.fertig = p.fertig; zeichneGegner(); if (s.fertig) ende(); }
    if (p.typ === "abbruch") { s.gegner.weg = true; s.gegner.fertig = true; zeichneGegner(); if (s.fertig) ende(); else meldung(`${esc(s.gegner.name)} hat das Duell verlassen. Spiel trotzdem fertig, dann gewinnst du.`); }
  }
  function herausfordern(email, name) {
    const sel = document.getElementById("dthema"), thema = sel ? sel.value : "mix";
    const fragen = ziehe(thema, ANZAHL);
    if (fragen.length < 5) return meldung("Zu diesem Thema gibt es zu wenig Fragen.");
    const id = Math.random().toString(36).slice(2, 10);
    D.warte = { id, gegner: email, gegnerName: name, thema, fragen, seit: Date.now() };
    senden("d", { typ: "einladung", id, von: D.ich.email, vonName: D.ich.name, an: email, thema, fragen });
    zeichneLobby();
    setTimeout(() => { if (D.warte && D.warte.id === id) { D.warte = null; senden("d", { typ: "zurueck", id }); meldung(`${esc(name)} hat nicht geantwortet.`); zeichneLobby(); } }, 45000);
  }
  function annehmen(id) {
    const p = D.einladungen.find(e => e.id === id); weg("einl-" + id);
    D.einladungen = D.einladungen.filter(e => e.id !== id);
    if (!p) return;
    D.einladungen.forEach(e => { senden("d", { typ: "antwort", id: e.id, an: e.von, ok: false, grund: "spielt schon" }); weg("einl-" + e.id); });
    D.einladungen = [];
    senden("d", { typ: "antwort", id, an: p.von, ok: true });
    starte(id, { email: p.von, name: p.vonName }, p.thema, p.fragen);
  }
  function ablehnen(id) {
    const p = D.einladungen.find(e => e.id === id); weg("einl-" + id);
    D.einladungen = D.einladungen.filter(e => e.id !== id);
    if (p) senden("d", { typ: "antwort", id, an: p.von, ok: false });
    if (location.hash === "#duell") zeichneLobby();
  }
  function starte(id, gegner, thema, fragen) {
    D.spiel = { id, gegner: { ...gegner, nr: 0, richtig: 0, zeit: 0, antworten: [], fertig: false }, thema, fragen, nr: 0, punkte: 0, richtig: 0, zeit: 0, antworten: [], fertig: false };
    status();
    if (location.hash !== "#duell") location.hash = "duell"; else zeichne();
    let n = 3; const cd = () => { const el = document.getElementById("dmain"); if (el) el.innerHTML = `<div class="dcount">${n}</div><p class="hint" style="text-align:center">Gleich geht es los …</p>`; if (n-- > 0) setTimeout(cd, 900); else frage(); };
    setTimeout(cd, 50);
  }
  function frage() {
    const s = D.spiel; if (!s) return;
    if (s.nr >= s.fragen.length) { s.fertig = true; senden("d", { typ: "stand", id: s.id, von: D.ich.email, nr: s.nr, richtig: s.richtig, zeit: s.zeit, antworten: s.antworten, fertig: true }); return ende(); }
    const f = s.fragen[s.nr], sek = themaVon(s.thema).sek, t0 = Date.now();
    const el = document.getElementById("dmain"); if (!el) return;
    el.innerHTML = frageHtml(f, s.nr + 1, s.fragen.length) + `<div class="dtimer"><span id="dbar"></span></div>`;
    let fertig = false;
    const wahl = i => {
      if (fertig) return; fertig = true; clearInterval(tick);
      const rest = Math.max(0, sek * 1000 - (Date.now() - t0)), ok = i === f.k;
      const ms = Math.min(sek * 1000, Date.now() - t0), pts = ok ? 1 : 0;
      s.punkte += pts; s.zeit += ms; if (ok) s.richtig++; s.antworten.push({ ok, ms, w: i }); s.nr++;
      el.querySelectorAll(".dopt").forEach((b, j) => { b.disabled = true; if (j === f.k) b.classList.add("ok"); else if (j === i) b.classList.add("no"); });
      const fb = document.createElement("p"); fb.className = "dfb " + (ok ? "ok" : "no"); fb.textContent = (ok ? "Richtig!" : i < 0 ? "Zeit abgelaufen." : "Leider falsch.") + ` (${(ms / 1000).toFixed(1).replace(".", ",")} s)`; el.appendChild(fb);
      zeichneIch();
      senden("d", { typ: "stand", id: s.id, von: D.ich.email, nr: s.nr, richtig: s.richtig, zeit: s.zeit, antworten: s.antworten, fertig: s.nr >= s.fragen.length });
      setTimeout(frage, ok ? 900 : 1700);
    };
    el.querySelectorAll(".dopt").forEach(b => b.onclick = () => wahl(+b.dataset.i));
    const tick = setInterval(() => { const r = 1 - (Date.now() - t0) / (sek * 1000); const bar = document.getElementById("dbar"); if (bar) bar.style.width = Math.max(0, r * 100) + "%"; if (r <= 0) wahl(-1); if (!document.getElementById("dmain")) clearInterval(tick); }, 100);
  }
  function frageHtml(f, nr, n) {
    return `<div class="dq"><span class="eyebrow">Frage ${nr} von ${n}</span>
      ${f.a ? `<p class="hint">${esc(f.a)}</p>` : ""}
      ${f.bild ? `<img class="spbild" src="${esc(f.bild)}" alt="Bild zur Frage">` : ""}
      ${f.q ? `<h2>${esc(f.q)}</h2>` : ""}
      <div class="dopts">${f.o.map((o, i) => `<button class="dopt" data-i="${i}"><span class="dlet">${"ABCD"[i] || i + 1}</span>${esc(o)}</button>`).join("")}</div></div>`;
  }
  const sek = ms => (ms / 1000).toFixed(1).replace(".", ",") + " s";
  function balken(name, nr, n, richtig, zeit, cls) {
    return `<div class="dpl ${cls}"><div class="dpn"><strong>${esc(name)}</strong><span>${richtig} richtig · ${sek(zeit)}</span></div><div class="dprog"><span style="width:${Math.round(100 * nr / n)}%"></span></div><span class="hint">${nr} / ${n} Fragen</span></div>`;
  }
  function zeichneIch() { const s = D.spiel, el = document.getElementById("dich"); if (s && el) el.innerHTML = balken("Du", s.nr, s.fragen.length, s.richtig, s.zeit, "ich"); }
  function zeichneGegner() { const s = D.spiel, el = document.getElementById("dgeg"); if (s && el) el.innerHTML = balken(s.gegner.name + (s.gegner.weg ? " (weg)" : s.gegner.fertig ? " ✓" : ""), s.gegner.nr, s.fragen.length, s.gegner.richtig, s.gegner.zeit, "geg"); }
  async function ende() {
    const s = D.spiel; if (!s) return;
    const el = document.getElementById("dmain"); if (!el) return;
    if (!s.gegner.fertig) { el.innerHTML = `<div class="dq"><h2>Geschafft!</h2><p class="lead">Du hast ${s.richtig} von ${s.fragen.length} Fragen richtig, Zeit: ${sek(s.zeit)}.</p><p class="hint">Warte auf ${esc(s.gegner.name)} …</p></div>`; return; }
    if (s.gespeichert) return; s.gespeichert = true;
    const g = s.gegner, n = s.fragen.length;
    const erg = g.weg && g.nr < n ? "sieg" : s.richtig !== g.richtig ? (s.richtig > g.richtig ? "sieg" : "niederlage") : s.zeit !== g.zeit ? (s.zeit < g.zeit ? "sieg" : "niederlage") : "unentschieden";
    const grund = g.weg && g.nr < n ? `${esc(g.name)} hat das Duell verlassen.`
      : s.richtig !== g.richtig ? `Entscheidend waren die richtigen Antworten: ${s.richtig} zu ${g.richtig}.`
      : s.zeit !== g.zeit ? `Gleich viele richtige Antworten (${s.richtig}). Entschieden hat die Zeit: ${sek(s.zeit)} zu ${sek(g.zeit)}.` : "Gleich viele richtige Antworten und genau gleich schnell.";
    const zelle = a => !a ? `<td class="hint">–</td>` : `<td class="${a.ok ? "dok" : "dno"}">${a.ok ? "✓" : "✗"} ${sek(a.ms)}</td>`;
    const zeilen = s.fragen.map((f, i) => `<tr><td>${i + 1}</td><td class="dfr">${esc(f.q || f.a || "Bildfrage")}<br><span class="hint">Richtig: ${esc(f.o[f.k])}</span></td>${zelle(s.antworten[i])}${zelle(g.antworten[i])}</tr>`).join("");
    el.innerHTML = `<div class="dq dres ${erg}"><div class="dbig">${erg === "sieg" ? "🏆" : erg === "niederlage" ? "💪" : "🤝"}</div>
      <h2>${erg === "sieg" ? "Du hast gewonnen!" : erg === "niederlage" ? `${esc(g.name)} hat gewonnen.` : "Unentschieden!"}</h2>
      <p>${grund}</p>
      <table class="vtab"><tr><th></th><th>Richtig</th><th>Zeit total</th><th>Ø pro Frage</th></tr>
        <tr><td><strong>Du</strong></td><td>${s.richtig} / ${n}</td><td>${sek(s.zeit)}</td><td>${sek(s.zeit / n)}</td></tr>
        <tr><td>${esc(g.name)}${g.weg ? " (weg)" : ""}</td><td>${g.richtig} / ${n}</td><td>${sek(g.zeit)}</td><td>${sek(g.zeit / Math.max(1, g.nr))}</td></tr></table>
      <p class="hint" id="dsave">Ergebnis wird gespeichert …</p>
      <div class="row"><button class="btn" id="dnochmal">Neues Duell</button></div></div>
      <section class="block"><h3>Auswertung Frage für Frage</h3><div class="hwrap"><table class="vtab dausw"><thead><tr><th>Nr.</th><th>Frage</th><th>Du</th><th>${esc(g.name)}</th></tr></thead><tbody>${zeilen}</tbody></table></div></section>`;
    document.getElementById("dnochmal").onclick = () => { D.spiel = null; status(); zeichne(); };
    const { error } = await sb.from("ergebnisse").insert({ email: S.email, unit_id: "duell", punkte: s.richtig, total: n,
      antworten: { typ: "duell", thema: s.thema, themaName: themaVon(s.thema).name, gegner: g.email, gegnerName: g.name, zeit: s.zeit, gegnerRichtig: g.richtig, gegnerZeit: g.zeit, ergebnis: erg } });
    (S.myResults = S.myResults || []).unshift({ unit_id: "duell", punkte: s.richtig, total: n, created_at: new Date().toISOString() });
    const sv = document.getElementById("dsave"); if (sv) sv.textContent = error ? "Das Ergebnis konnte nicht gespeichert werden." : "Ergebnis gespeichert. Deine Lehrperson sieht es im Verlauf.";
    D.spiel = null; status();
  }
  function meldung(t) { const el = document.getElementById("dmeld"); if (el) { el.innerHTML = t; el.hidden = false; } else toast(t, "dmeldt"); }

  // Lobby
  function zeichneLobby() {
    const box = document.getElementById("dlobby"); if (!box) return;
    const leute = Object.entries(D.online).filter(([k]) => k !== S.email).map(([email, arr]) => ({ email, ...(arr[arr.length - 1] || {}) }))
      .sort((a, b) => String(a.name).localeCompare(String(b.name), "de"));
    box.innerHTML = !D.kanal ? `<p class="hint">Verbindung wird aufgebaut …</p>`
      : `${D.einladungen.length ? `<section class="block"><h3>Einladungen an dich</h3>${D.einladungen.map(e => `<div class="dperson"><span><strong>${esc(e.vonName)}</strong> · ${esc(themaVon(e.thema).name)}</span><span class="row"><button class="btn" data-ja="${e.id}">Annehmen</button><button class="btn ghost" data-nein="${e.id}">Ablehnen</button></span></div>`).join("")}</section>` : ""}
      <section class="block"><h3>Wer ist gerade online? (${leute.length})</h3>
        ${leute.length ? leute.map(p => `<div class="dperson"><span><span class="dot ${p.status === "spielt" ? "busy" : ""}"></span><strong>${esc(p.name || p.email)}</strong>${p.status === "spielt" ? ` <span class="hint">spielt gerade</span>` : ""}</span>
          ${D.warte && D.warte.gegner === p.email ? `<span class="hint">wartet auf Antwort …</span>` : `<button class="btn" data-fordern="${esc(p.email)}" data-name="${esc(p.name || p.email)}" ${p.status === "spielt" || D.warte ? "disabled" : ""}>Herausfordern</button>`}</div>`).join("")
          : `<p class="note">Im Moment ist niemand aus deiner Klasse online. Sobald jemand die Seite öffnet, erscheint er oder sie hier.</p>`}
      </section>`;
    box.querySelectorAll("[data-fordern]").forEach(b => b.onclick = () => herausfordern(b.dataset.fordern, b.dataset.name));
    box.querySelectorAll("[data-ja]").forEach(b => b.onclick = () => annehmen(b.dataset.ja));
    box.querySelectorAll("[data-nein]").forEach(b => b.onclick = () => ablehnen(b.dataset.nein));
  }
  function zeichne() {
    document.title = "Klassenduell · Unterricht Egg";
    const s = D.spiel;
    const meine = (S.myResults || []).filter(e => e.unit_id === "duell");
    app.innerHTML = topbar() + `<a class="back" href="#">← Fächer</a>
      <header class="top"><span class="eyebrow">Spiel · Echtzeit</span><h1>⚔️ Klassenduell</h1>
        <p class="lead">Wähle ein Thema und fordere jemanden aus deiner Klasse heraus. Ihr beantwortet gleichzeitig dieselben ${ANZAHL} Fragen. Gewonnen hat, wer mehr richtig hat. Bei Gleichstand gewinnt, wer schneller war.</p></header>
      <p class="note" id="dmeld" hidden></p>
      ${s ? `<div class="dscore"><div id="dich"></div><div id="dgeg"></div></div><div id="dmain"></div>`
        : `<div class="toolbar"><label for="dthema">Thema</label><select id="dthema">${THEMEN.map(t => `<option value="${t.key}" ${S.dThema === t.key ? "selected" : ""}>${esc(t.name)}</option>`).join("")}</select></div>
           <div id="dlobby"></div>${meine.length ? `<p class="hint">Du hast schon ${meine.length} ${meine.length === 1 ? "Duell" : "Duelle"} gespielt.</p>` : ""}`}`;
    bindTop();
    if (s) { zeichneIch(); zeichneGegner(); } else { const sel = document.getElementById("dthema"); sel.onchange = () => { S.dThema = sel.value; }; zeichneLobby(); }
  }
  window.renderDuell = function () {
    if (S.isTeacher) { location.hash = "lehrperson"; return; }
    verbinden(); zeichne();
  };
  window.addEventListener("beforeunload", () => { if (D.spiel && !D.spiel.fertig) senden("d", { typ: "abbruch", id: D.spiel.id, von: D.ich.email }); });
  window.addEventListener("hashchange", () => { if (D.spiel && !D.spiel.fertig && location.hash !== "#duell") { senden("d", { typ: "abbruch", id: D.spiel.id, von: D.ich.email }); D.spiel = null; status(); } });

  // ------------------------------------------------------------ Stil
  const css = document.createElement("style");
  css.textContent = `
  #duelltoasts { position: fixed; right: 16px; bottom: 16px; z-index: 50; display: grid; gap: 10px; max-width: min(360px, calc(100vw - 32px)); }
  .dtoast { background: var(--card, #fff); border: 2px solid var(--accent); border-radius: 14px; padding: 14px 16px; box-shadow: 0 10px 30px rgba(0,0,0,.18); }
  .dtoast .row, .dq .row, .block .row { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 10px; }
  .dscore { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 14px; }
  .dpl { background: var(--card, #fff); border: 1px solid var(--line); border-radius: 14px; padding: 12px 14px; }
  .dpl.ich { border-color: var(--accent); }
  .dpn { display: flex; justify-content: space-between; gap: 8px; margin-bottom: 6px; }
  .dprog { height: 10px; border-radius: 6px; background: color-mix(in srgb, var(--line) 50%, transparent); overflow: hidden; }
  .dprog span { display: block; height: 100%; background: var(--accent); transition: width .4s; }
  .dpl.geg .dprog span { background: #e8890c; }
  .dq { background: var(--card, #fff); border: 1px solid var(--line); border-radius: 16px; padding: 20px; }
  .dq h2 { margin: 6px 0 14px; font-size: 1.35rem; line-height: 1.35; }
  .dopts { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
  @media (max-width: 640px) { .dopts, .dscore { grid-template-columns: 1fr; } }
  .dopt { display: flex; align-items: center; gap: 10px; text-align: left; padding: 14px; border-radius: 12px; border: 2px solid var(--line); background: var(--bg); font: inherit; font-size: 1.02rem; cursor: pointer; color: inherit; }
  .dopt:hover:not(:disabled) { border-color: var(--accent); }
  .dopt.ok { border-color: #1f9d55; background: color-mix(in srgb, #1f9d55 15%, transparent); }
  .dopt.no { border-color: #d64545; background: color-mix(in srgb, #d64545 15%, transparent); }
  .dopt.sel { border-color: var(--accent); background: color-mix(in srgb, var(--accent) 15%, transparent); }
  .dlet { flex: 0 0 30px; height: 30px; border-radius: 8px; display: grid; place-items: center; font-weight: 700; color: #fff; background: var(--accent); }
  .dopt:nth-child(2) .dlet { background: #e8890c; } .dopt:nth-child(3) .dlet { background: #1f9d55; } .dopt:nth-child(4) .dlet { background: #b0306a; }
  .dtimer { height: 8px; border-radius: 6px; background: color-mix(in srgb, var(--line) 50%, transparent); overflow: hidden; margin-top: 14px; }
  .dtimer span { display: block; height: 100%; width: 100%; background: linear-gradient(90deg, #d64545, #e8890c, #1f9d55); transition: width .15s linear; }
  .dausw td { vertical-align: top; } .dausw .dfr { min-width: 220px; } .dok { color: #1f9d55; font-weight: 700; white-space: nowrap; } .dno { color: #d64545; font-weight: 700; white-space: nowrap; }
  .dfb { font-weight: 700; margin-top: 12px; } .dfb.ok { color: #1f9d55; } .dfb.no { color: #d64545; }
  .dcount { font-size: 5rem; font-weight: 800; text-align: center; color: var(--accent); padding: 30px 0 10px; }
  .dres { text-align: center; } .dres .vtab { max-width: 420px; margin: 12px auto; } .dres .row { justify-content: center; }
  .dbig { font-size: 3.4rem; }
  .dperson { display: flex; justify-content: space-between; align-items: center; gap: 10px; padding: 10px 0; border-bottom: 1px solid var(--line); flex-wrap: wrap; }
  .dot { display: inline-block; width: 10px; height: 10px; border-radius: 50%; background: #1f9d55; margin-right: 8px; } .dot.busy { background: #e8890c; }
  .drang { list-style: none; padding: 0; margin: 10px auto; max-width: 460px; counter-reset: r; text-align: left; }
  .drang li { counter-increment: r; display: flex; justify-content: space-between; gap: 10px; padding: 8px 12px; border-radius: 10px; margin-bottom: 4px; background: color-mix(in srgb, var(--line) 25%, transparent); }
  .drang li span::before { content: counter(r) ". "; font-weight: 700; }
  .drang li.me { background: color-mix(in srgb, var(--accent) 22%, transparent); font-weight: 700; }
  .kleute { display: flex; flex-wrap: wrap; gap: 6px; margin: 10px 0; }
  .kbeamer .dq h2 { font-size: 1.8rem; } .kbeamer .dopt { font-size: 1.25rem; padding: 18px; }
  .podest { display: flex; justify-content: center; align-items: flex-end; gap: 12px; margin: 16px 0; }
  .pod { display: grid; gap: 4px; padding: 14px 18px; border-radius: 14px; background: color-mix(in srgb, var(--accent) 14%, transparent); min-width: 120px; }
  .pod span:first-child { font-size: 2rem; } .pod.p1 { order: 2; padding-top: 30px; } .pod.p2 { order: 1; } .pod.p3 { order: 3; }`;
  document.head.appendChild(css);
})();
