/* Klassenduell: Sessions mit 1 bis 22 Personen aus der Klasse · Echtzeit über Supabase Realtime (Broadcast + Presence) */
(function () {
  const THEMEN = [
    { key: "de-recht", name: "Deutsch: Rechtschreibung", r: ["rrecht"], sek: 15 },
    { key: "de-gramm", name: "Deutsch: Grammatik", r: ["rgramm"], sek: 15 },
    { key: "de-sprache", name: "Deutsch: Rechtschreibung und Grammatik", r: ["rrecht", "rgramm"], sek: 15 },
    { key: "pb", name: "Politische Bildung: So regiert sich die Schweiz", r: ["polit"], sek: 20 },
    { key: "de-praet", name: "Deutsch: Präteritum", r: ["rgramm"], u: "sp-praet", sek: 15 },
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
    if (b.t === "tabelle" && Array.isArray(it.k) && it.k.length) {
      const frei = it.k.map((_, j) => j).filter(j => !(it.g || []).includes(j)), j = frei[Math.floor(Math.random() * frei.length)];
      if (j == null) return null;
      const richtig = it.k[j][0], andere = mische([...new Set(it.k.map(f => f[0]))].filter(f => !it.k[j].includes(f))).slice(0, 3);
      if (andere.length < 2) return null;
      return { a: "Welche Präteritumform passt?", q: `${it.s} · ${it.p[j]} ___`, o: [richtig, ...andere], k: 0, bild: null };
    }
    if (b.t === "fehler" && it.s && it.f >= 0) {
      const tok = String(it.s).split(/\s+/).filter(Boolean), sauber = w => w.replace(/[.,!?;:«»"()]/g, "");
      const falsch = sauber(tok[it.f]); if (!falsch) return null;
      const andere = mische([...new Set(tok.map(sauber).filter((w, j) => j !== it.f && w.length > 2 && w !== falsch))]).slice(0, 3);
      if (andere.length < 2) return null;
      return { a: "In diesem Satz ist ein Wort falsch. Welches?", q: it.s, o: [falsch, ...andere], k: 0, bild: null, x: it.r ? `Richtig: «${it.r}»` : "" };
    }
    if (b.t === "komma" && it.s && Array.isArray(it.k)) {
      const tok = String(it.s).split(/\s+/).filter(Boolean), n = tok.length - 1;
      const satz = ks => tok.map((w, j) => w + (ks.includes(j) ? "," : "")).join(" ");
      const key = ks => ks.slice().sort((x, y) => x - y).join("-");
      const richtig = it.k.slice(), var_ = new Map([[key(richtig), richtig]]);
      const kand = [[], ...richtig.map(k => richtig.map(x => x === k ? Math.max(0, k - 1) : x)), ...richtig.map(k => richtig.map(x => x === k ? Math.min(n - 1, k + 1) : x)), richtig.slice(1), [Math.floor(n / 2)], richtig.concat(Math.max(0, Math.min(n - 1, (richtig[0] || 1) + 2)))];
      mische(kand).forEach(ks => { if (var_.size < 4) { const u = [...new Set(ks)]; if (!var_.has(key(u))) var_.set(key(u), u); } });
      if (var_.size < 3) return null;
      return { a: "Wo stehen die Kommas richtig?", q: "", o: [...var_.values()].map(satz), k: 0, bild: null };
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
  // ------------------------------------------------------------ Zusätzliche Rechtschreibfragen (nur Klassenduell), Schweizer Schreibung ohne ß
  // [Aufgabe, Satz/Frage, richtig, falsch1, falsch2, (falsch3), Niveau]
  const RS = [
    // seid / seit, wider / wieder, end- / ent-
    ["seit oder seid?", "Ihr ___ heute aber früh da!", "seid", "seit", 1],
    ["seit oder seid?", "Ich wohne ___ drei Jahren in Wetzikon.", "seit", "seid", 1],
    ["seit oder seid?", "___ wann spielst du Fussball?", "Seit", "Seid", 1],
    ["seit oder seid?", "___ bitte leise, das Baby schläft.", "Seid", "Seit", 2],
    ["wider oder wieder?", "Wir sehen uns morgen ___.", "wieder", "wider", 1],
    ["wider oder wieder?", "Das ist ein ___spruch: Zuerst sagst du Ja, dann Nein.", "Wider", "Wieder", 2],
    ["wider oder wieder?", "Kannst du den Satz bitte ___holen?", "wieder", "wider", 1],
    ["wider oder wieder?", "Sie hat sich lange ___setzt, aber am Ende nachgegeben.", "wider", "wieder", 3],
    ["end oder ent?", "Am ___e des Films weinten alle.", "End", "Ent", 1],
    ["end oder ent?", "Wir haben uns ___schieden, ans Meer zu fahren.", "ent", "end", 1],
    ["end oder ent?", "Die Prüfung war ___lich vorbei.", "end", "ent", 2],
    ["end oder ent?", "Das ist ein ___scheidender Moment.", "ent", "end", 2],
    ["end oder ent?", "Er wartete ___los lange auf den Bus.", "end", "ent", 3],
    // Welche Schreibung ist richtig? (häufige Fehlerwörter)
    ["Welches Wort ist richtig geschrieben?", "", "vielleicht", "vieleicht", "fielleicht", "vielleich", 1],
    ["Welches Wort ist richtig geschrieben?", "", "eigentlich", "eigendlich", "eigentlig", "eigenlich", 1],
    ["Welches Wort ist richtig geschrieben?", "", "nämlich", "nähmlich", "nemlich", "nämmlich", 1],
    ["Welches Wort ist richtig geschrieben?", "", "endlich", "entlich", "endlig", "ehndlich", 1],
    ["Welches Wort ist richtig geschrieben?", "", "wahrscheinlich", "warscheinlich", "wahrscheinlig", "wahrschenlich", 2],
    ["Welches Wort ist richtig geschrieben?", "", "Rhythmus", "Rythmus", "Rhytmus", "Rytmus", 3],
    ["Welches Wort ist richtig geschrieben?", "", "Maschine", "Maschiene", "Machine", "Maschinne", 2],
    ["Welches Wort ist richtig geschrieben?", "", "Mannschaft", "Manschaft", "Mannschafft", "Mannshaft", 1],
    ["Welches Wort ist richtig geschrieben?", "", "Interesse", "Interresse", "Intresse", "Interese", 2],
    ["Welches Wort ist richtig geschrieben?", "", "Standard", "Standart", "Stantard", "Standarte", 3],
    ["Welches Wort ist richtig geschrieben?", "", "Reparatur", "Reperatur", "Raparatur", "Reparratur", 2],
    ["Welches Wort ist richtig geschrieben?", "", "Ingenieur", "Ingeneur", "Inschenieur", "Ingenör", 3],
    ["Welches Wort ist richtig geschrieben?", "", "Lehrling", "Lerling", "Lehrlink", "Leerling", 1],
    ["Welches Wort ist richtig geschrieben?", "", "spazieren", "spatzieren", "spaziren", "schpazieren", 1],
    ["Welches Wort ist richtig geschrieben?", "", "Krankenwagen", "Krankenwaagen", "Kranckenwagen", "Krankenwahgen", 1],
    ["Welches Wort ist richtig geschrieben?", "", "Bewerbung", "Bewärbung", "Beverbung", "Bewerpung", 1],
    ["Welches Wort ist richtig geschrieben?", "", "Lebenslauf", "Lebenslaauf", "Lebenslauff", "Läbenslauf", 1],
    ["Welches Wort ist richtig geschrieben?", "", "Termin", "Thermin", "Termien", "Terrmin", 2],
    ["Welches Wort ist richtig geschrieben?", "", "Garage", "Garasche", "Garrage", "Garahge", 2],
    ["Welches Wort ist richtig geschrieben?", "", "Portemonnaie", "Portemonaie", "Portmonnaie", "Portemonnai", 3],
    ["Welches Wort ist richtig geschrieben?", "", "Physik", "Füsik", "Phüsik", "Fysik", 2],
    ["Welches Wort ist richtig geschrieben?", "", "Theater", "Teater", "Theather", "Thehater", 2],
    ["Welches Wort ist richtig geschrieben?", "", "Diskussion", "Diskusion", "Diskussjon", "Disskussion", 2],
    ["Welches Wort ist richtig geschrieben?", "", "Kommission", "Komission", "Kommision", "Komision", 3],
    ["Welches Wort ist richtig geschrieben?", "", "Entschuldigung", "Endschuldigung", "Entschuldiegung", "Entschultigung", 1],
    // ä oder e, äu oder eu
    ["Welches Wort ist richtig geschrieben?", "Abgeleitet von «Hand»:", "Hände", "Hende", 1],
    ["Welches Wort ist richtig geschrieben?", "Abgeleitet von «kalt»:", "Kälte", "Kelte", 1],
    ["Welches Wort ist richtig geschrieben?", "Abgeleitet von «Haus»:", "Häuser", "Heuser", 1],
    ["Welches Wort ist richtig geschrieben?", "Verwandt mit «laut»:", "läuten", "leuten", 2],
    ["Welches Wort ist richtig geschrieben?", "Viele ___ warten auf den Bus.", "Leute", "Läute", 2],
    ["Welches Wort ist richtig geschrieben?", "Abgeleitet von «Wald»:", "Wälder", "Welder", 1],
    ["Welches Wort ist richtig geschrieben?", "Verwandt mit «Land»:", "Gelände", "Gelende", "Geländä", 3],
    ["Welches Wort ist richtig geschrieben?", "", "Geschäft", "Gescheft", "Geschäfft", 2],
    ["Welches Wort ist richtig geschrieben?", "", "Ärger", "Erger", "Ärgär", 1],
    // f, v, pf, ph
    ["f oder v?", "Der ___ogel singt im Baum.", "V", "F", 1],
    ["f oder v?", "Wir fahren in die ___erien.", "F", "V", 1],
    ["f oder v?", "Ich habe den Schlüssel ___erloren.", "v", "f", 1],
    ["f oder v?", "Das ist eine ___alsche Antwort.", "f", "v", 1],
    ["f oder v?", "Mein Bruder ist ___ier Jahre alt.", "v", "f", 1],
    ["f oder v?", "Der ___ulkan ist ausgebrochen.", "V", "F", 2],
    ["f oder v?", "Er hat einen guten ___orschlag gemacht.", "V", "F", 2],
    ["f oder pf?", "Die ___lanze braucht Wasser.", "Pf", "F", 1],
    ["f oder pf?", "Ich trinke gern ___efferminztee.", "Pf", "F", 2],
    ["f, v oder ph?", "Im Unterricht machen wir ein ___oto.", "F", "Ph", "V", 2],
    ["f, v oder ph?", "Die ___ilosophie fragt nach dem Sinn des Lebens.", "Ph", "F", "V", 3],
    // Doppelkonsonanten / einfache Konsonanten
    ["Welches Wort ist richtig geschrieben?", "", "kommen", "komen", "kommmen", 1],
    ["Welches Wort ist richtig geschrieben?", "", "Sonne", "Sone", "Sonnne", 1],
    ["Welches Wort ist richtig geschrieben?", "", "Wasser", "Waser", "Wassser", 1],
    ["Welches Wort ist richtig geschrieben?", "", "rennen", "renen", "rännen", 1],
    ["Welches Wort ist richtig geschrieben?", "", "Ergebnis", "Ergebniss", "Ergäbnis", 2],
    ["Welches Wort ist richtig geschrieben?", "", "Zeugnis", "Zeugniss", "Zeügnis", 2],
    ["Welches Wort ist richtig geschrieben?", "", "Kenntnis", "Kentnis", "Kenntniss", 3],
    ["Welches Wort ist richtig geschrieben?", "", "Programm", "Program", "Progamm", 2],
    ["Welches Wort ist richtig geschrieben?", "", "Kommentar", "Komentar", "Kommmentar", 2],
    ["Welches Wort ist richtig geschrieben?", "", "Paket", "Packet", "Pakett", 2],
    ["Welches Wort ist richtig geschrieben?", "", "Plakat", "Plackat", "Plakkat", 2],
    ["Welches Wort ist richtig geschrieben?", "", "Tipp", "Tip", "Tiep", 2],
    // Tageszeiten und Wochentage
    ["Gross oder klein?", "Wir treffen uns am ___ um acht Uhr.", "Morgen", "morgen", 1],
    ["Gross oder klein?", "Ich komme ___ früh vorbei. (= am nächsten Tag)", "morgen", "Morgen", 2],
    ["Gross oder klein?", "Ich habe ___ Training.", "montags", "Montags", 2],
    ["Gross oder klein?", "Am ___ gehen wir ins Kino.", "Freitagabend", "freitagabend", "Freitag Abend", 3],
    ["Gross oder klein?", "Heute ___ schauen wir einen Film.", "Abend", "abend", 3],
    ["Gross oder klein?", "Er arbeitet nur ___.", "nachmittags", "Nachmittags", 2],
    // Anrede und Zahlen
    ["Gross oder klein?", "Sehr geehrte Frau Keller, vielen Dank für ___ Antwort.", "Ihre", "ihre", 2],
    ["Gross oder klein?", "Lisa und Tim haben ___ Hausaufgaben vergessen.", "ihre", "Ihre", 2],
    ["Gross oder klein?", "Können ___ mir bitte helfen, Herr Meier?", "Sie", "sie", 1],
    ["Gross oder klein?", "Sie hat in der Prüfung eine ___ geschrieben.", "Fünf", "fünf", 3],
    ["Gross oder klein?", "Wir waren zu ___ im Kino.", "dritt", "Dritt", 3],
    // Zusammen oder getrennt
    ["Zusammen oder getrennt?", "Wir wollen heute ___.", "Rad fahren", "radfahren", "Radfahren", 2],
    ["Zusammen oder getrennt?", "Sie kann sehr gut ___.", "Auto fahren", "autofahren", 2],
    ["Zusammen oder getrennt?", "Ich muss noch ___.", "einkaufen", "ein kaufen", 1],
    ["Zusammen oder getrennt?", "Wir sollten uns ___ treffen.", "irgendwann", "irgend wann", 2],
    ["Zusammen oder getrennt?", "Das ___ ist gesund.", "Spazierengehen", "spazieren gehen", "Spazieren gehen", 3],
    ["Zusammen oder getrennt?", "___ hat er recht.", "Zum Teil", "Zumteil", 3],
    ["Zusammen oder getrennt?", "Er ist ___ zu spät gekommen.", "wieder einmal", "wiedereinmal", 2],
    // Wörter mit ss (Schweiz)
    ["Welches Wort ist in der Schweiz richtig geschrieben?", "", "Strasse", "Straße", "Strase", 1],
    ["Welches Wort ist in der Schweiz richtig geschrieben?", "", "gross", "groß", "gros", 1],
    ["Welches Wort ist in der Schweiz richtig geschrieben?", "", "heissen", "heißen", "heisen", 1],
    ["Welches Wort ist in der Schweiz richtig geschrieben?", "", "draussen", "draußen", "drausen", 1],
    // Fremdwörter / Lehnwörter
    ["Welches Wort ist richtig geschrieben?", "", "Computer", "Kompjuter", "Computter", 1],
    ["Welches Wort ist richtig geschrieben?", "", "Handy", "Händy", "Hendi", 1],
    ["Welches Wort ist richtig geschrieben?", "", "Restaurant", "Restorant", "Restaurang", 2],
    ["Welches Wort ist richtig geschrieben?", "", "Chauffeur", "Schaufeur", "Chaufeur", 3],
    ["Welches Wort ist richtig geschrieben?", "", "Trainer", "Treiner", "Trener", 2],
    ["Welches Wort ist richtig geschrieben?", "", "Clown", "Klaun", "Claun", 2],
    ["Welches Wort ist richtig geschrieben?", "", "Bibliothek", "Biblothek", "Bibliotek", 3],
    ["Welches Wort ist richtig geschrieben?", "", "Atmosphäre", "Atmosfäre", "Athmosphäre", 3],
    // Satzzeichen
    ["Welcher Satz ist richtig?", "", "Er fragte: «Kommst du mit?»", "Er fragte «Kommst du mit?»", "Er fragte: «kommst du mit?»", 2],
    ["Welcher Satz ist richtig?", "", "«Ich bin müde», sagte Lea.", "«Ich bin müde» sagte Lea.", "«Ich bin müde.», sagte Lea.", 3],
    ["Welches Satzzeichen fehlt am Ende?", "Wie spät ist es ___", "?", ".", "!", 1],
    ["Welches Satzzeichen fehlt am Ende?", "Pass auf ___", "!", "?", ",", 1],
    ["Welches Satzzeichen fehlt am Ende?", "Ich weiss nicht, wann der Zug fährt ___", ".", "?", "!", 3]
  ];
  function rsExtra() {
    return RS.map(x => { const st = x[x.length - 1], o = x.slice(2, -1);
      return { a: x[1] ? x[0] : "Rechtschreibung", q: x[1] || x[0], o, k: 0, bild: null, st, u: "rs|" + x[0], b: "rs|" + x[0] + "|" + st }; });
  }
  function pool(themaKey) {
    const t = themaVon(themaKey), out = [];
    UNITS.filter(u => u.typ === "sprache" && t.r.includes(u.r) && (!t.u || u.id.startsWith(t.u))).forEach(u => [1, 2, 3].forEach(st => {
      const L = st === 1 ? u : (window.STUFEN && window.STUFEN[u.id] || {})[st];
      if (!L || !L.aufg) return;
      L.aufg.forEach((b, bi) => b.i.forEach(it => { const f = frageAus(b, it); if (f && f.k >= 0 && (f.q || f.bild || f.a)) { f.st = st; f.u = u.id; f.b = u.id + "|" + (b.a || b.t + bi); out.push(f); } }));
    }));
    if (t.r.includes("rrecht")) out.push(...rsExtra());
    // doppelte Fragen (gleicher Satz, gleiche Lösung) nur einmal
    const seen = new Set();
    return out.filter(f => { f.id = (f.a || "") + "|" + (f.q || f.bild || "") + "|" + f.o[f.k]; if (seen.has(f.id)) return false; seen.add(f.id); return true; });
  }
  // stufe: 0 = gemischt, 1–3 = Niveau; reicht ein Niveau nicht, wird mit dem nächstliegenden aufgefüllt
  // Abwechslung: möglichst jede Frage aus einer anderen Übung und einem anderen Aufgabentyp, kürzlich gespielte Fragen zuletzt
  const ZKEY = "ue-duell-gespielt";
  const gespielt = () => { try { return JSON.parse(localStorage.getItem(ZKEY) || "[]"); } catch (e) { return []; } };
  function merke(fragen) { try { const alt = gespielt().filter(id => !fragen.some(f => f.id === id)); localStorage.setItem(ZKEY, JSON.stringify(fragen.map(f => f.id).concat(alt).slice(0, 400))); } catch (e) {} }
  function ziehe(themaKey, n, stufe) {
    const zuletzt = new Map(gespielt().map((id, i) => [id, i]));
    const bewertet = pool(themaKey).map(f => ({ f, w: Math.random() + (zuletzt.has(f.id) ? 20 - Math.min(19, zuletzt.get(f.id) / 20) : 0) + (stufe ? 6 * Math.abs(f.st - stufe) : 0) }))
      .sort((a, b) => a.w - b.w).map(x => x.f);
    const proBlock = {}, proUnit = {}, proTyp = {}, wahl = [];
    const typ = f => f.a || "";
    for (const grenze of [[1, 1, 1], [1, 2, 2], [2, 3, 3], [99, 99, 99]]) {
      for (const f of bewertet) {
        if (wahl.length >= n) break;
        if (wahl.includes(f)) continue;
        if ((proBlock[f.b] || 0) >= grenze[0] || (proUnit[f.u] || 0) >= grenze[1] || (proTyp[typ(f)] || 0) >= grenze[2]) continue;
        wahl.push(f); proBlock[f.b] = (proBlock[f.b] || 0) + 1; proUnit[f.u] = (proUnit[f.u] || 0) + 1; proTyp[typ(f)] = (proTyp[typ(f)] || 0) + 1;
      }
      if (wahl.length >= n) break;
    }
    return mische(wahl).map(f => {
      const idx = mische(f.o.map((_, i) => i));
      return { a: f.a, q: f.q, o: idx.map(i => f.o[i]), k: idx.indexOf(f.k), bild: f.bild, st: f.st, id: f.id, x: f.x || "" };
    });
  }
  D.pool = pool; D.ziehe = ziehe; D.merke = merke; D.THEMEN = THEMEN;

  // ------------------------------------------------------------ Verbindung zur Klasse (Schüler/innen)
  function kanalName(gid) { return "ue-klasse-" + (gid || "ohne"); }
  function verbinden() {
    if (typeof sb === "undefined" || !sb || !S.email) return;
    if (S.isTeacher ? !S.dGruppe : !S.member) return;
    const key = kanalName(S.isTeacher ? (S.dGruppe === "ohne" ? null : S.dGruppe) : S.member.gruppe_id);
    if (D.kanal && D.kanalKey === key) return;
    if (D.kanal) { try { sb.removeChannel(D.kanal); } catch (e) {} D.online = {}; }
    D.ich = { email: S.email, name: S.isTeacher ? "Lehrperson" : S.member.name || S.email.split("@")[0] };
    const ch = sb.channel(key, { config: { presence: { key: S.email }, broadcast: { self: false } } });
    ch.on("presence", { event: "sync" }, () => { D.online = ch.presenceState(); if (istLobby()) zeichneLobby(); if (D.spiel) presenzPruefen(); zeichneOnline(); offeneMelden(); })
      .on("broadcast", { event: "d" }, ({ payload }) => aufDuell(payload))
      .subscribe(st => { if (st === "SUBSCRIBED") status(); });
    D.kanal = ch; D.kanalKey = key;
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

  // ------------------------------------------------------------ KLASSENDUELL als Session (1 bis 22 Personen)
  const MAX = 22;
  const ANZAHLEN = [5, 10, 15, 20];
  const NIVEAUS = [[0, "Gemischt"], [1, "★ einfach"], [2, "★★ mittel"], [3, "★★★ anspruchsvoll"]];
  const niveauName = st => (NIVEAUS.find(x => x[0] === +st) || NIVEAUS[0])[1];
  const info = x => `${esc(themaVon(x.thema).name)} · ${x.anzahl || ANZAHL} Fragen · ${niveauName(x.stufe)}`;
  const istLobby = () => location.hash === "#duell" && !D.spiel;
  D.meine = null;   // Session, die ich eröffnet habe: { id, thema }
  D.dabei = null;   // Session, der ich beigetreten bin: { id, host, hostName, thema }
  function personen() {
    return Object.entries(D.online).map(([email, arr]) => ({ email, ...(arr[arr.length - 1] || {}) }));
  }
  function sessions() {
    const ps = personen();
    const me = D.ich && D.ich.email;
    return ps.filter(p => p.status === "host" && p.session).map(h => ({
      id: h.session, host: h.email, hostName: h.name, thema: h.thema, anzahl: h.anzahl, stufe: h.stufe, privat: !!h.privat, eingeladen: h.eingeladen || [],
      leute: [h, ...ps.filter(p => p.status === "dabei" && p.session === h.session)]
    })).filter(x => !x.privat || x.host === me || x.eingeladen.includes(me) || (D.dabei && D.dabei.id === x.id));
  }
  function status() {
    if (!D.kanal || !D.ich) return;
    const st = D.spiel ? { status: "spielt" } : D.meine ? { status: "host", session: D.meine.id, thema: D.meine.thema, anzahl: D.meine.anzahl, stufe: D.meine.stufe, privat: !!D.meine.privat, eingeladen: D.meine.eingeladen || [] } : D.dabei ? { status: "dabei", session: D.dabei.id } : { status: "frei" };
    D.kanal.track({ name: D.ich.name, seit: Date.now(), ...st }).catch(() => {});
  }
  function aufDuell(p) {
    if (!p || !D.ich) return;
    const me = D.ich.email;
    if (p.typ === "offen" && p.host !== me) {
      if (D.spiel || D.meine || D.dabei) return;
      if (document.getElementById("dt-offen-" + p.id) || (D.gezeigt = D.gezeigt || new Set()).has(p.id)) return;
      D.gezeigt.add(p.id); (D.gemeldet = D.gemeldet || new Set()).add(p.id);
      const el = toast(`<strong>⚔️ ${esc(p.hostName)}</strong> hat ein Klassenduell eröffnet.<br><span class="hint">${info(p)}</span>
        <div class="row"><button class="btn" data-ja>Beitreten</button><button class="btn ghost" data-nein>Nein danke</button></div>`, "offen-" + p.id);
      el.querySelector("[data-ja]").onclick = () => { weg("offen-" + p.id); beitreten({ id: p.id, host: p.host, hostName: p.hostName, thema: p.thema, anzahl: p.anzahl, stufe: p.stufe }); };
      el.querySelector("[data-nein]").onclick = () => weg("offen-" + p.id);
      setTimeout(() => weg("offen-" + p.id), 60000);
      return;
    }
    if (p.typ === "einladung" && p.an === me) {
      (D.gemeldet = D.gemeldet || new Set()).add(p.id); (D.gezeigt = D.gezeigt || new Set()).add(p.id);
      if (D.spiel && D.spiel.gespeichert) D.spiel = null;
      if (D.spiel || D.meine || D.dabei) { senden("d", { typ: "absage", id: p.id, von: me, vonName: D.ich.name, an: p.host, grund: "ist gerade in einem anderen Duell" }); return; }
      const el = toast(`<strong>⚔️ ${esc(p.hostName)}</strong> lädt dich zu einem Duell ein.<br><span class="hint">${info(p)}</span>
        <div class="row"><button class="btn" data-ja>Annehmen</button><button class="btn ghost" data-nein>Ablehnen</button></div>`, "offen-" + p.id);
      el.querySelector("[data-ja]").onclick = () => { weg("offen-" + p.id); beitreten({ id: p.id, host: p.host, hostName: p.hostName, thema: p.thema, anzahl: p.anzahl, stufe: p.stufe }); };
      el.querySelector("[data-nein]").onclick = () => { weg("offen-" + p.id); senden("d", { typ: "absage", id: p.id, von: me, vonName: D.ich.name, an: p.host }); };
      setTimeout(() => weg("offen-" + p.id), 90000);
      return;
    }
    if (p.typ === "absage" && p.an === me && D.meine && D.meine.id === p.id) {
      D.meine.eingeladen = (D.meine.eingeladen || []).filter(e => e !== p.von); status();
      meldung(`${esc(p.vonName || "Jemand")} hat die Einladung abgelehnt${p.grund ? " (" + esc(p.grund) + ")" : ""}.`);
      if (istLobby()) zeichneLobby(); zeichneOnline();
      return;
    }
    if (p.typ === "zu") { weg("offen-" + p.id); if (D.dabei && D.dabei.id === p.id) { D.dabei = null; status(); meldung("Die Session wurde geschlossen."); if (location.hash === "#duell") zeichne(); } return; }
    if (p.typ === "start") {
      weg("offen-" + p.id);
      if (D.dabei && D.dabei.id === p.id && p.teilnehmer.some(t => t.email === me)) { D.dabei = null; starte(p.id, p.teilnehmer, p.thema, p.fragen, p.ende, p.stufe || 0); }
      return;
    }
    const s = D.spiel;
    if (!s || p.id !== s.id || p.von === me || !s.mit[p.von]) return;
    const m = s.mit[p.von];
    if (p.typ === "stand") { m.nr = p.nr; m.richtig = p.richtig; m.zeit = p.zeit || 0; m.antworten = p.antworten || []; m.fertig = p.fertig; zeichneStand(); if (s.fertig) ende(); }
    if (p.typ === "abbruch") { m.weg = true; m.fertig = true; zeichneStand(); if (s.fertig) ende(); }
  }
  // Wer neu online kommt, bekommt offene Sessions einmal als Einladung angezeigt
  D.gemeldet = D.gemeldet || new Set();
  function offeneMelden() {
    if (!D.ich || D.spiel || D.meine || D.dabei) return;
    sessions().forEach(x => {
      if (x.host === D.ich.email || D.gemeldet.has(x.id) || x.leute.length >= MAX) return;
      D.gemeldet.add(x.id);
      aufDuell({ typ: "offen", id: x.id, host: x.host, hostName: x.hostName, thema: x.thema, anzahl: x.anzahl, stufe: x.stufe });
    });
  }
  function eroeffnen() {
    const wert = (id, def) => { const el = document.getElementById(id); return el ? el.value : def; };
    const thema = wert("dthema", "mix"), anzahl = +wert("danzahl", ANZAHL), stufe = +wert("dstufe", 0);
    S.dThema = thema; S.dAnzahl = anzahl; S.dStufe = stufe;
    D.meine = { id: Math.random().toString(36).slice(2, 10), thema, anzahl, stufe };
    status();
    senden("d", { typ: "offen", id: D.meine.id, host: D.ich.email, hostName: D.ich.name, thema, anzahl, stufe });
    zeichne();
  }
  function einladen(email, name) {
    if (!D.ich || D.spiel || D.dabei) return;
    if (!D.meine) {
      const wert = (id, def) => { const el = document.getElementById(id); return el ? el.value : def; };
      const thema = wert("dthema", S.dThema || "mix"), anzahl = +wert("danzahl", S.dAnzahl || ANZAHL), stufe = +wert("dstufe", S.dStufe || 0);
      S.dThema = thema; S.dAnzahl = anzahl; S.dStufe = stufe;
      D.meine = { id: Math.random().toString(36).slice(2, 10), thema, anzahl, stufe, privat: true, eingeladen: [] };
    }
    const m = D.meine; m.eingeladen = m.eingeladen || [];
    if (!m.eingeladen.includes(email)) m.eingeladen.push(email);
    status();
    senden("d", { typ: "einladung", id: m.id, an: email, host: D.ich.email, hostName: D.ich.name, thema: m.thema, anzahl: m.anzahl, stufe: m.stufe });
    meldung(`Einladung an ${esc(name)} geschickt.`);
    if (location.hash === "#duell" && !D.spiel) zeichne(); else zeichneOnline();
  }
  function revanche(r) {
    D.spiel = null; D.meine = null;
    S.dThema = r.thema; S.dAnzahl = r.anzahl; S.dStufe = r.stufe;
    const da = r.leute.filter(m => D.online[m.email]);
    if (!da.length) { status(); zeichne(); meldung("Die anderen sind nicht mehr online."); return; }
    da.forEach(m => einladen(m.email, m.name));
  }
  function schliessen() { if (!D.meine) return; senden("d", { typ: "zu", id: D.meine.id }); D.meine = null; status(); zeichne(); }
  function beitreten(se) {
    if (D.spiel || D.meine) return;
    D.dabei = se; status();
    if (location.hash !== "#duell") location.hash = "duell"; else zeichne();
  }
  function verlassen() { D.dabei = null; status(); zeichne(); }
  function starten() {
    const m = D.meine; if (!m) return;
    const se = sessions().find(x => x.id === m.id);
    const teilnehmer = (se ? se.leute : [{ email: D.ich.email, name: D.ich.name }]).slice(0, MAX).map(p => ({ email: p.email, name: p.name || p.email }));
    if (!teilnehmer.some(t => t.email === D.ich.email)) teilnehmer.unshift({ email: D.ich.email, name: D.ich.name });
    const fragen = ziehe(m.thema, m.anzahl || ANZAHL, m.stufe || 0);
    if (fragen.length < 5) return meldung("Zu diesem Thema gibt es zu wenig Fragen.");
    const ende = Date.now() + 4000 + fragen.length * (themaVon(m.thema).sek + 2) * 1000 + 8000;
    senden("d", { typ: "start", id: m.id, teilnehmer, thema: m.thema, stufe: m.stufe || 0, fragen, ende });
    D.meine = null;
    starte(m.id, teilnehmer, m.thema, fragen, ende, m.stufe || 0);
  }
  function starte(id, teilnehmer, thema, fragen, schluss, stufe) {
    merke(fragen);
    const mit = {};
    teilnehmer.filter(t => t.email !== D.ich.email).forEach(t => mit[t.email] = { email: t.email, name: t.name, nr: 0, richtig: 0, zeit: 0, antworten: [], fertig: false });
    D.spiel = { id, mit, thema, stufe: stufe || 0, fragen, nr: 0, richtig: 0, zeit: 0, antworten: [], fertig: false, schluss: schluss || Date.now() + 10 * 60000 };
    status();
    if (location.hash !== "#duell") location.hash = "duell"; else zeichne();
    let n = 3; const cd = () => { const el = document.getElementById("dmain"); if (el) el.innerHTML = `<div class="dcount">${n}</div><p class="hint" style="text-align:center">${Object.keys(mit).length ? `${Object.keys(mit).length + 1} Personen spielen mit.` : "Einzelrunde zum Üben."} Gleich geht es los …</p>`; if (n-- > 0) setTimeout(cd, 900); else frage(); };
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
      const ok = i === f.k, ms = Math.min(sek * 1000, Date.now() - t0);
      s.zeit += ms; if (ok) s.richtig++; s.antworten.push({ ok, ms, w: i }); s.nr++;
      el.querySelectorAll(".dopt").forEach((b, j) => { b.disabled = true; if (j === f.k) b.classList.add("ok"); else if (j === i) b.classList.add("no"); });
      const fb = document.createElement("p"); fb.className = "dfb " + (ok ? "ok" : "no"); fb.textContent = (ok ? "Richtig!" : i < 0 ? "Zeit abgelaufen." : "Leider falsch.") + ` (${zs(ms)})` + (f.x ? " " + f.x : ""); el.appendChild(fb);
      zeichneStand();
      senden("d", { typ: "stand", id: s.id, von: D.ich.email, nr: s.nr, richtig: s.richtig, zeit: s.zeit, antworten: s.antworten, fertig: s.nr >= s.fragen.length });
      setTimeout(frage, ok ? 900 : 1700);
    };
    el.querySelectorAll(".dopt").forEach(b => b.onclick = () => wahl(+b.dataset.i));
    const tick = setInterval(() => { const r = 1 - (Date.now() - t0) / (sek * 1000); const bar = document.getElementById("dbar"); if (bar) bar.style.width = Math.max(0, r * 100) + "%"; if (r <= 0) wahl(-1); if (!document.getElementById("dmain")) clearInterval(tick); }, 100);
  }
  function frageHtml(f, nr, n) {
    return `<div class="dq"><span class="eyebrow">Frage ${nr} von ${n}</span>
      ${f.a && (f.q || f.bild) ? `<p class="hint">${esc(f.a)}</p>` : ""}
      ${f.bild ? `<img class="spbild" src="${esc(f.bild)}" alt="Bild zur Frage">` : ""}
      ${f.q ? `<h2>${esc(f.q)}</h2>` : !f.bild && f.a ? `<h2>${esc(f.a)}</h2>` : ""}
      <div class="dopts">${f.o.map((o, i) => `<button class="dopt" data-i="${i}"><span class="dlet">${"ABCD"[i] || i + 1}</span>${esc(o)}</button>`).join("")}</div></div>`;
  }
  const zs = ms => (ms / 1000).toFixed(1).replace(".", ",") + " s";
  const zs2 = (a, b) => { let d = 1; while (d < 3 && (a / 1000).toFixed(d) === (b / 1000).toFixed(d)) d++; const f = ms => (ms / 1000).toFixed(d).replace(".", ",") + " s"; return `${f(a)} zu ${f(b)}`; };
  const sortiere = arr => arr.slice().sort((a, b) => (!!a.weg - !!b.weg) || (b.richtig - a.richtig) || (a.zeit - b.zeit));
  function alleSpieler(s) { return [{ email: D.ich.email, name: "Du", richtig: s.richtig, zeit: s.zeit, antworten: s.antworten, nr: s.nr, fertig: s.fertig, ich: true }, ...Object.values(s.mit)]; }
  function zeichneStand() {
    const s = D.spiel, el = document.getElementById("dstand"); if (!s || !el) return;
    const n = s.fragen.length, rang = sortiere(alleSpieler(s)), platz = rang.findIndex(x => x.ich);
    const zeige = rang.length <= 6 ? rang : rang.filter((x, i) => i < 5 || x.ich);
    el.innerHTML = `<div class="dlive"><div class="dlivekopf"><strong>Live-Rangliste</strong><span class="hint">${rang.length} ${rang.length === 1 ? "Person" : "Personen"} · Frage ${Math.min(s.nr + 1, n)} von ${n}</span></div>
      ${zeige.map(x => { const i = rang.indexOf(x); return `<div class="dlrow ${x.ich ? "ich" : ""}"><span class="dlp">${i + 1}.</span><span class="dln">${esc(x.name)}${x.weg ? " (weg)" : x.fertig ? " ✓" : ""}</span>
        <span class="dlbar"><span style="width:${Math.round(100 * x.nr / n)}%"></span></span><span class="dlr">${x.richtig} richtig · ${zs(x.zeit)}</span></div>`; }).join("")}
      ${rang.length > 6 && platz >= 5 ? "" : ""}</div>`;
  }
  async function ende(erzwingen) {
    const s = D.spiel; if (!s) return;
    const el = document.getElementById("dmain"); if (!el) return;
    const n = s.fragen.length, offen = Object.values(s.mit).filter(m => !m.fertig);
    if (offen.length && !erzwingen) { el.innerHTML = `<div class="dq"><h2>Geschafft!</h2><p class="lead">Du hast ${s.richtig} von ${n} Fragen richtig, Zeit: ${zs(s.zeit)}.</p><p class="hint">Warte auf ${offen.length <= 4 ? esc(offen.map(m => m.name).join(", ")) : offen.length + " Personen"} …</p></div>`; return; }
    if (s.gespeichert) return; s.gespeichert = true;
    const alle = alleSpieler(s), rang = sortiere(alle), platz = rang.findIndex(x => x.ich) + 1;
    const gleich = (a, b) => a && b && !a.weg && !b.weg && a.richtig === b.richtig && a.zeit === b.zeit;
    const solo = alle.length === 1;
    const erg = solo ? "einzel" : platz === 1 ? (gleich(rang[0], rang[1]) ? "unentschieden" : "sieg") : "niederlage";
    const [p1, p2] = rang;
    const grund = solo ? "" : p2.weg ? "Alle anderen haben das Duell verlassen."
      : p1.richtig !== p2.richtig ? `Entscheidend waren die richtigen Antworten: ${p1.richtig} zu ${p2.richtig}.`
      : p1.zeit !== p2.zeit ? `Gleich viele richtige Antworten (${p1.richtig}). Entschieden hat die Zeit: ${zs2(p1.zeit, p2.zeit)}.` : "Gleich viele richtige Antworten und genau gleich schnell.";
    const titel = solo ? "Einzelrunde beendet" : erg === "unentschieden" ? "Unentschieden um den ersten Platz!" : rang[0].ich ? "Du hast gewonnen!" : `${esc(rang[0].name)} hat gewonnen.`;
    const zelle = a => !a ? `<td class="hint">–</td>` : `<td class="${a.ok ? "dok" : "dno"}">${a.ok ? "✓" : "✗"} ${zs(a.ms)}</td>`;
    const breit = alle.length <= 4;
    const quote = i => { const da = alle.filter(x => x.antworten[i]); return da.length ? Math.round(100 * da.filter(x => x.antworten[i].ok).length / da.length) + " %" : "–"; };
    const zeilen = s.fragen.map((f, i) => `<tr><td>${i + 1}</td><td class="dfr">${esc(f.q || f.a || "Bildfrage")}<br><span class="hint">${f.x ? `Falsch war «${esc(f.o[f.k])}» · ${esc(f.x)}` : `Lösung: ${esc(f.o[f.k])}`}</span></td>${breit ? alle.map(x => zelle(x.antworten[i])).join("") : zelle(s.antworten[i]) + `<td>${quote(i)}</td>`}</tr>`).join("");
    el.innerHTML = `<div class="dq dres ${erg}"><div class="dbig">${solo ? "🎯" : ["🥇", "🥈", "🥉"][platz - 1] || "🎖️"}</div>
      <h2>${titel}</h2>
      ${alle.length > 2 ? `<p class="lead">Du bist auf Platz <strong>${platz}</strong> von ${alle.length}.</p>` : ""}${grund ? `<p>${grund}</p>` : ""}
      <table class="vtab"><tr><th>Platz</th><th></th><th>Richtig</th><th>Zeit total</th><th>Ø pro Frage</th></tr>
        ${rang.map((x, i) => `<tr${x.ich ? ' class="me"' : ""}><td>${i + 1}.</td><td>${x.ich ? "<strong>Du</strong>" : esc(x.name)}${x.weg ? " (weg)" : !x.fertig ? " (nicht fertig)" : ""}</td><td>${x.richtig} / ${n}</td><td>${zs(x.zeit)}</td><td>${zs(x.zeit / Math.max(1, x.nr))}</td></tr>`).join("")}</table>
      <p class="hint" id="dsave">Ergebnis wird gespeichert …</p>
      <div class="row">${!solo && alle.some(x => !x.ich && !x.weg) ? `<button class="btn" id="drevanche">🔁 Revanche: nochmals mit ${alle.length === 2 ? esc(rang.find(x => !x.ich).name) : "denselben"}</button>` : ""}<button class="btn ghost" id="dnochmal">Zurück zur Übersicht</button></div></div>
      <section class="block"><h3>Auswertung Frage für Frage</h3><div class="hwrap"><table class="vtab dausw"><thead><tr><th>Nr.</th><th>Frage</th>${breit ? alle.map(x => `<th>${x.ich ? "Du" : esc(x.name)}</th>`).join("") : "<th>Du</th><th>Klasse richtig</th>"}</tr></thead><tbody>${zeilen}</tbody></table></div></section>`;
    document.getElementById("dnochmal").onclick = () => { D.spiel = null; status(); zeichne(); };
    const rv = { thema: s.thema, anzahl: s.fragen.length, stufe: s.stufe || 0, leute: Object.values(s.mit).filter(m => !m.weg).map(m => ({ email: m.email, name: m.name })) };
    const rb = document.getElementById("drevanche"); if (rb) rb.onclick = () => revanche(rv);
    const andere = Object.values(s.mit);
    if (S.isTeacher) { const sv = document.getElementById("dsave"); if (sv) sv.textContent = "Testrunde der Lehrperson, wird nicht gespeichert."; D.spiel = null; status(); return; }
    const { error } = await sb.from("ergebnisse").insert({ email: S.email, unit_id: "duell", punkte: s.richtig, total: n,
      antworten: { typ: "duell", thema: s.thema, themaName: themaVon(s.thema).name, stufe: s.stufe || 0, gegnerName: andere.length <= 4 ? andere.map(m => m.name).join(", ") : andere.length + " Personen", zeit: s.zeit, platz, spieler: alle.length, ergebnis: erg } });
    (S.myResults = S.myResults || []).unshift({ unit_id: "duell", punkte: s.richtig, total: n, created_at: new Date().toISOString() });
    const sv = document.getElementById("dsave"); if (sv) sv.textContent = error ? "Das Ergebnis konnte nicht gespeichert werden." : "Ergebnis gespeichert. Deine Lehrperson sieht es im Verlauf.";
    D.spiel = null; status();
  }
  function meldung(t) { const el = document.getElementById("dmeld"); if (el) { el.innerHTML = t; el.hidden = false; } else toast(t, "dmeldt"); }

  // Übersicht
  function zeichneLobby() {
    const box = document.getElementById("dlobby"); if (!box) return;
    const ses = sessions(), andere = personen().filter(p => p.email !== S.email);
    const frei = andere.filter(p => p.status === "frei" || !p.status).length;
    const meine = D.meine && ses.find(x => x.id === D.meine.id), dabei = D.dabei && ses.find(x => x.id === D.dabei.id);
    if (D.dabei && !dabei && Date.now() - (D.dabeiSeit || 0) > 6000) { D.dabei = null; status(); }
    const liste = l => `<div class="kleute">${l.map(p => `<span class="chip">${esc(p.name || p.email)}${p.status === "host" ? " (eröffnet)" : ""}</span>`).join("")}</div>`;
    let html;
    if (D.meine) {
      const leute = meine ? meine.leute : [{ name: D.ich.name, status: "host" }];
      const wartet = (D.meine.eingeladen || []).filter(e => !leute.some(l => l.email === e)).map(e => { const p = personen().find(x => x.email === e); return p ? p.name || e : e; });
      html = `<section class="block"><h2>${D.meine.privat ? "Dein Duell" : "Deine Session ist offen"}</h2><p class="lead">${info(D.meine)}</p>
        ${D.meine.privat ? `<p class="hint">Nur eingeladene Personen sehen dieses Duell. Weitere Personen kannst du rechts in der Liste einladen.${wartet.length ? ` Eingeladen, noch nicht beigetreten: ${esc(wartet.join(", "))}.` : ""}</p>` : ""}
        <p class="hint">${D.meine.privat ? "" : S.isTeacher ? `Alle SuS der Klasse, die online sind, erhalten eine Einladung, auch wer erst später die Seite öffnet (bis ${MAX} Personen). Starten Sie, wenn alle da sind.` : `Alle aus deiner Klasse sehen die Session und können beitreten (bis ${MAX} Personen). Starte, wenn alle da sind.`}</p>
        ${liste(leute)}<p><strong>${leute.length}</strong> ${leute.length === 1 ? "Person" : "Personen"} dabei${leute.length >= MAX ? " (voll)" : ""}</p>
        <div class="row"><button class="btn" id="dstart">${leute.length === 1 ? "Allein starten (Übungsrunde)" : `Starten mit ${Math.min(leute.length, MAX)} Personen`}</button><button class="btn ghost" id="dzu">Session schliessen</button></div></section>`;
    } else if (D.dabei) {
      const leute = dabei ? dabei.leute : [];
      html = `<section class="block"><h2>Du bist dabei ✅</h2><p class="lead">Session von ${esc(D.dabei.hostName)}</p><p>${info(D.dabei)}</p>
        ${liste(leute)}<p class="hint">${leute.length} ${leute.length === 1 ? "Person" : "Personen"} dabei. Warte, bis ${esc(D.dabei.hostName)} startet …</p>
        <div class="row"><button class="btn ghost" id="draus">Session verlassen</button></div></section>`;
    } else {
      html = `<section class="block"><h3>Offene Sessions</h3>
          ${ses.length ? ses.map(x => `<div class="dperson"><span><strong>${esc(x.hostName)}</strong><br>${info(x)}<br><span class="hint">${x.leute.length} ${x.leute.length === 1 ? "Person" : "Personen"} dabei</span></span>
            <button class="btn" data-bei="${esc(x.id)}" ${x.leute.length >= MAX ? "disabled" : ""}>${x.leute.length >= MAX ? "Voll" : "Beitreten"}</button></div>`).join("")
            : `<p class="note">Im Moment ist keine Session offen. Eröffne selbst eine!</p>`}</section>
        <section class="block"><h3>Neue Session eröffnen</h3>
          <div class="toolbar dset"><label>Thema <select id="dthema">${THEMEN.map(t => `<option value="${t.key}" ${S.dThema === t.key ? "selected" : ""}>${esc(t.name)}</option>`).join("")}</select></label>
            <label>Anzahl Fragen <select id="danzahl">${ANZAHLEN.map(n => `<option value="${n}" ${(S.dAnzahl || ANZAHL) === n ? "selected" : ""}>${n}</option>`).join("")}</select></label>
            <label>Niveau <select id="dstufe">${NIVEAUS.map(([k, t]) => `<option value="${k}" ${(S.dStufe || 0) === k ? "selected" : ""}>${t}</option>`).join("")}</select></label></div>
          <p class="hint">${frei ? `${frei} ${frei === 1 ? "Person aus deiner Klasse ist" : "Personen aus deiner Klasse sind"} gerade online und ${frei === 1 ? "bekommt" : "bekommen"} eine Einladung.` : "Gerade ist sonst niemand online. Du kannst trotzdem eröffnen oder allein üben."}</p>
          <div class="row"><button class="btn" id="dauf">Session eröffnen</button></div></section>`;
    }
    box.innerHTML = !D.kanal ? `<p class="hint">Verbindung wird aufgebaut …</p>` : html;
    const on = (id, fn) => { const b = document.getElementById(id); if (b) b.onclick = fn; };
    on("dauf", eroeffnen); on("dstart", starten); on("dzu", schliessen); on("draus", verlassen);
    [["dthema", v => S.dThema = v], ["danzahl", v => S.dAnzahl = +v], ["dstufe", v => S.dStufe = +v]].forEach(([id, fn]) => { const el = document.getElementById(id); if (el) el.onchange = () => fn(el.value); });
    box.querySelectorAll("[data-bei]").forEach(b => b.onclick = () => { const x = ses.find(y => y.id === b.dataset.bei); if (x) { D.dabeiSeit = Date.now(); beitreten({ id: x.id, host: x.host, hostName: x.hostName, thema: x.thema }); } });
  }
  function zeichneOnline() {
    const el = document.getElementById("donline"); if (!el) return;
    const ses = sessions(), host = Object.fromEntries(ses.map(x => [x.id, x.hostName]));
    const ps = personen().sort((a, b) => (a.email === S.email ? -1 : b.email === S.email ? 1 : String(a.name).localeCompare(String(b.name), "de")));
    const st = p => p.status === "spielt" ? ["spielt", "spielt gerade"] : p.status === "host" ? ["offen", "hat eine Session eröffnet"] : p.status === "dabei" ? ["offen", `in der Session von ${host[p.session] || "…"}`] : ["frei", "frei"];
    el.innerHTML = `<h3>Wer ist online? <span class="dzahl">${ps.length}</span></h3>
      ${!D.kanal ? `<p class="hint">Verbindung wird aufgebaut …</p>` : ps.length ? `<ul>${ps.map(p => { const [k, t] = st(p);
        const kann = p.email !== S.email && !D.spiel && !D.dabei && (p.status === "frei" || !p.status);
        const drin = D.meine && p.status === "dabei" && p.session === D.meine.id;
        const schon = !drin && D.meine && (D.meine.eingeladen || []).includes(p.email);
        const knopf = p.email === S.email || drin ? "" : schon ? `<button class="btn ghost dinv" disabled>eingeladen ✓</button>` : kann ? `<button class="btn ghost dinv" data-inv="${esc(p.email)}" data-name="${esc(p.name || p.email)}">Einladen</button>` : "";
        return `<li><span class="dot ${k}"></span><span class="dwer"><strong>${esc(p.name || p.email)}${p.email === S.email ? " (du)" : ""}</strong><br><span class="hint">${esc(t)}</span></span>${knopf}</li>`; }).join("")}</ul>` : `<p class="hint">Niemand online.</p>`}`;
    el.querySelectorAll("[data-inv]").forEach(b => b.onclick = () => einladen(b.dataset.inv, b.dataset.name));
  }
  setInterval(zeichneOnline, 5000);
  function zeichne() {
    document.title = "Klassenduell · Unterricht Egg";
    const s = D.spiel;
    const meine = (S.myResults || []).filter(e => e.unit_id === "duell");
    app.innerHTML = topbar() + `<a class="back" href="#">← Fächer</a>
      <header class="top dkopf"><span class="eyebrow">Spiel · Echtzeit</span><h1>⚔️ Klassenduell</h1>
        <p class="lead">Eröffne eine Session oder tritt einer offenen Session bei. 1 bis ${MAX} Personen beantworten gleichzeitig dieselben Fragen. Gewonnen hat, wer mehr richtig hat. Bei Gleichstand gewinnt, wer schneller war.</p></header>
      ${S.isTeacher ? `<div class="toolbar dset"><label>Klasse <select id="dgruppe"><option value="">– Klasse wählen –</option>${(S.gruppen || []).map(g => `<option value="${esc(g.id)}" ${S.dGruppe === g.id ? "selected" : ""}>${esc(g.name)}</option>`).join("")}<option value="ohne" ${S.dGruppe === "ohne" ? "selected" : ""}>SuS ohne Gruppe</option></select></label></div>
        <p class="hint">Als Lehrperson sehen Sie die offenen Sessions der gewählten Klasse und können selbst mitspielen oder eine Session eröffnen (Ihre Ergebnisse werden nicht gespeichert). In der Klasse erscheinen Sie als «Lehrperson».</p>` : ""}
      <p class="note" id="dmeld" hidden></p>
      ${S.isTeacher && !S.dGruppe ? "" : `<div class="dgrid"><div class="dhaupt">${s ? `<div id="dstand"></div><div id="dmain"></div>` : `<div id="dlobby"></div>${meine.length ? `<p class="hint">Du hast schon ${meine.length} ${meine.length === 1 ? "Klassenduell" : "Klassenduelle"} gespielt.</p>` : ""}`}</div><aside id="donline" class="donline"></aside></div>`}`;
    bindTop();
    const gs = document.getElementById("dgruppe");
    if (gs) gs.onchange = () => { if (D.spiel || D.meine || D.dabei) return; S.dGruppe = gs.value || null; if (D.kanal) { try { sb.removeChannel(D.kanal); } catch (e) {} D.kanal = null; D.kanalKey = null; D.online = {}; } verbinden(); zeichne(); };
    if (S.isTeacher && !S.dGruppe) return;
    if (s) zeichneStand(); else zeichneLobby();
    zeichneOnline();
  }
  window.renderDuell = function () {
    if (S.isTeacher && !(S.gruppen || []).length && typeof loadTeacherData === "function" && !D.ladeKlassen) {
      D.ladeKlassen = true;
      loadTeacherData().then(() => { D.ladeKlassen = false; if (location.hash === "#duell") window.renderDuell(); }).catch(() => { D.ladeKlassen = false; });
    }
    if (S.isTeacher && !S.dGruppe && (S.gruppen || []).length === 1) S.dGruppe = S.gruppen[0].id;
    verbinden(); zeichne();
  };
  window.addEventListener("beforeunload", () => { if (D.spiel && !D.spiel.fertig) senden("d", { typ: "abbruch", id: D.spiel.id, von: D.ich.email }); });
  window.addEventListener("hashchange", () => { if (D.spiel && !D.spiel.fertig && location.hash !== "#duell") { senden("d", { typ: "abbruch", id: D.spiel.id, von: D.ich.email }); D.spiel = null; status(); } });
  function presenzPruefen() { const s = D.spiel; if (!s) return; Object.values(s.mit).forEach(m => { if (!m.fertig && !D.online[m.email]) { m.weg = true; m.fertig = true; } }); zeichneStand(); if (s.fertig) ende(); }
  setInterval(() => { const s = D.spiel; if (s && s.fertig && !s.gespeichert && document.getElementById("dmain")) ende(Date.now() > s.schluss); }, 2000);

  // ------------------------------------------------------------ Stil
  const css = document.createElement("style");
  css.textContent = `
  #duelltoasts { position: fixed; right: 16px; bottom: 16px; z-index: 50; display: grid; gap: 10px; max-width: min(360px, calc(100vw - 32px)); }
  .dtoast { background: var(--card, #fff); border: 2px solid var(--accent); border-radius: 14px; padding: 14px 16px; box-shadow: 0 10px 30px rgba(0,0,0,.18); }
  .dtoast .row, .dq .row, .block .row { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 10px; }
  .dscore { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 14px; }
  .dscore.n3, .dscore.n4 { grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); }
  .dwahl { cursor: pointer; } .dwahl input { width: 20px; height: 20px; margin-right: 10px; vertical-align: middle; } .dwahl.an { background: color-mix(in srgb, var(--accent) 10%, transparent); border-radius: 10px; padding-left: 8px; }
  .dres tr.me td { font-weight: 700; }
  .dgrid { display: grid; grid-template-columns: minmax(0, 1fr) 250px; gap: 18px; align-items: start; }
  .dhaupt { min-width: 0; }
  .donline { position: sticky; top: 12px; background: var(--card, #fff); border: 1px solid var(--line); border-radius: 14px; padding: 12px 14px; max-height: calc(100vh - 24px); overflow: auto; }
  .donline h3 { margin: 0 0 8px; font-size: 1rem; display: flex; align-items: center; gap: 8px; }
  .donline .dzahl { background: var(--accent); color: #fff; border-radius: 999px; padding: 1px 9px; font-size: .85rem; }
  .donline ul { list-style: none; margin: 0; padding: 0; }
  .donline .dwer { flex: 1; min-width: 0; } .donline .dinv { padding: 4px 10px; font-size: .82rem; align-self: center; white-space: nowrap; }
  .donline li { display: flex; gap: 10px; align-items: flex-start; padding: 6px 0; border-top: 1px solid var(--line); font-size: .92rem; }
  .donline li:first-child { border-top: 0; }
  .donline .dot { width: 10px; height: 10px; border-radius: 50%; margin-top: 6px; flex: none; background: #1f9d55; }
  .donline .dot.offen { background: #e8890c; } .donline .dot.spielt { background: #d64545; }
  @media (max-width: 860px) { .dgrid { grid-template-columns: 1fr; } .donline { position: static; max-height: none; } }
  .dset { display: flex; flex-wrap: wrap; gap: 10px 18px; align-items: end; } .dset label { display: flex; flex-direction: column; gap: 4px; font-weight: 600; font-size: .9rem; }
  .dlive { background: var(--card, #fff); border: 1px solid var(--line); border-radius: 14px; padding: 12px 14px; margin-bottom: 14px; }
  .dlivekopf { display: flex; justify-content: space-between; gap: 8px; margin-bottom: 8px; flex-wrap: wrap; }
  .dlrow { display: grid; grid-template-columns: 28px minmax(80px, 1fr) minmax(60px, 2fr) auto; gap: 8px; align-items: center; padding: 4px 6px; border-radius: 8px; font-size: .92rem; }
  .dlrow.ich { background: color-mix(in srgb, var(--accent) 14%, transparent); font-weight: 700; }
  .dlp { font-weight: 700; } .dln { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; } .dlr { white-space: nowrap; font-variant-numeric: tabular-nums; }
  .dlbar { height: 8px; border-radius: 5px; background: color-mix(in srgb, var(--line) 50%, transparent); overflow: hidden; } .dlbar span { display: block; height: 100%; background: var(--accent); transition: width .4s; }
  .dlrow.ich .dlbar span { background: #1f9d55; }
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
  /* gut lesbar: im Duell keine grauen Texte, auch nicht bei gesperrten Antwortknöpfen */
  .dopt, .dopt:disabled { color: var(--ink); -webkit-text-fill-color: var(--ink); opacity: 1; }
  .dq, .dq h2, .dq .hint, .dq .eyebrow, .dtoast, .dtoast .hint, .donline, .donline .hint, .dlive, .dlive .hint, .dlr, .dres, .dres .hint, #dlobby .hint, #dlobby .chip, .dset label, .dausw, .dausw .hint { color: var(--ink); }
  .dq .hint, .dtoast .hint, .donline .hint, #dlobby .hint, .dausw .hint { font-weight: 500; }
  .dq h2 { font-size: 1.35rem; }
  .dkopf .lead, .dkopf .eyebrow, #dmeld { color: var(--ink); }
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
