// Antwortreihenfolge fest pro Frage mischen (gleich auf der Plattform und in den Lernwelt-Spielen)
window.antwortenMischen = function (UNITS) {
  const hash = t => { let h = 2166136261; for (const c of String(t)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
  const perm = (n, t) => { let x = hash(t) || 1; const p = [...Array(n).keys()]; for (let i = n - 1; i > 0; i--) { x = Math.imul(x ^ (x >>> 15), 2246822507) >>> 0; x = (x ^ (x >>> 13)) >>> 0; const j = x % (i + 1); [p[i], p[j]] = [p[j], p[i]]; } return p; };
  const mc = m => { if (!m || !Array.isArray(m.o) || m.perm || typeof m.a !== "number") return; const p = perm(m.o.length, m.q + "|" + m.o.join("|")); m.perm = p; m.o = p.map(i => m.o[i]); m.a = p.indexOf(m.a); };
  const sp = (b, it) => {
    if (it.perm || !Array.isArray(it.o)) return;
    if (b.t === "wahl" && typeof it.k === "number") { const p = perm(it.o.length, it.s + "|" + it.o.join("|")); it.perm = p; it.o = p.map(i => it.o[i]); it.k = p.indexOf(it.k); }
    if (b.t === "mehrfach" && Array.isArray(it.k)) { const p = perm(it.o.length, it.s + "|" + it.o.join("|")); it.perm = p; it.o = p.map(i => it.o[i]); it.k = it.k.map(k => p.indexOf(k)).sort((a, c) => a - c); }
  };
  const stufe = v => { if (!v) return; (v.mc || []).forEach(mc); (v.aufg || []).forEach(b => (b.i || []).forEach(it => sp(b, it))); };
  UNITS.forEach(u => { stufe(u); const st = window.STUFEN && window.STUFEN[u.id]; if (st) Object.values(st).forEach(stufe); });
};
