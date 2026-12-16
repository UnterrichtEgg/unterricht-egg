/* Sprache im Fokus · Deutsch: Rechtschreibung und Grammatik (3 Niveaus) */
(function () {
  const units = [];
  const prep = aufg => aufg.map(b => ({ t: b.t, a: b.a, o: b.o, i: b.i.map(x => {
    if (b.t === "wahl") return { s: x[0], o: x[1], k: x[2], x: x[3], bild: x[4] };
    if (b.t === "luecke") return { s: x[0], k: [].concat(x[1]), x: x[2], bild: x[3] };
    if (b.t === "fehler") { const t = x[0].split(/\s+/); return { s: x[0].replace(/\*/g, ""), f: t.findIndex(w => w.includes("*")), r: x[1], x: x[2] }; }
    if (b.t === "zuordnen") return { s: x[0], k: x[1], x: x[2] };
    if (b.t === "umformen") return { s: x[0], h: x[1], k: [].concat(x[2]), x: x[3] };
    if (b.t === "paare") return { s: x[0], k: x[1], x: x[2] };
    if (b.t === "offen") return { s: x[0], h: x[1], x: x[2], l: x[3], bild: x[4] };
    if (b.t === "mehrfach") return { s: x[0], o: x[1], k: x[2], x: x[3] };
    if (b.t === "reihe") { const n = x[1].length; return { s: x[0], o: x[1], x: x[2], m: x[1].map((_, j) => (j + Math.ceil(n / 2)) % n) }; }
    if (b.t === "markieren") { const seg = []; let last = 0, m; const re = /\[([+-])([^\]]+)\]/g;
      while ((m = re.exec(x[1]))) { if (m.index > last) seg.push({ t: x[1].slice(last, m.index), m: null }); seg.push({ t: m[2], m: m[1] === "+" }); last = re.lastIndex; }
      if (last < x[1].length) seg.push({ t: x[1].slice(last), m: null });
      return { titel: x[0], seg, k: seg.map((g, j) => g.m ? j : -1).filter(j => j >= 0), x: x[2] }; }
    if (b.t === "tabelle") return { s: x[0], k: x[1].map(f => [].concat(f)), p: b.p || ["ich", "du", "er/sie/es", "wir", "ihr", "sie/Sie"], h: x[2] || "", g: x[3] || [], x: x[4] };
    if (b.t === "komma") { const t = x[0].split(/\s+/), k = []; t.forEach((w, j) => { if (/,$/.test(w)) k.push(j); }); return { s: t.map(w => w.replace(/,$/, "")).join(" "), k, x: x[1] }; }
  }) }));
  function U(id, r, titel, kurz, L) {
    const lv = n => { const aufg = prep(L[n].aufg); return { regel: L[n].regel, bsp: L[n].bsp || [], aufg, mc: [], rf: [], offen: [], dauer: aufg.reduce((s, b) => s + b.i.length, 0) + " Aufgaben" }; };
    units.push(Object.assign({ id, r, typ: "sprache", titel, kurz, kanal: r === "rrecht" ? "Rechtschreibung" : r === "rwort" ? "Wortschatz" : r === "polit" ? "Politische Bildung" : "Grammatik" }, lv(1)));
    window.STUFEN = window.STUFEN || {};
    window.STUFEN[id] = { 2: lv(2), 3: lv(3) };
  }
  const GK = ["Gross", "klein"];

  // ======================================================= RECHTSCHREIBUNG
  U("sp-gross", "rrecht", "Gross- und Kleinschreibung", "Nomen, Satzanfänge und Namen schreibt man gross. Aber wann wird aus einem Verb oder Adjektiv ein Nomen?", {
    1: {
      regel: "Nomen schreibt man gross. Nomen sind Lebewesen, Dinge, Gefühle und Ideen: der Hund, die Schule, das Glück. Vor einem Nomen kann ein Artikel stehen (der, die, das, ein, eine).\n\nGross schreibt man auch das erste Wort im Satz und Namen. Verben, Adjektive und die meisten anderen Wörter schreibt man klein.",
      bsp: [["Nomen", "der Ball, die Freude, das Training"], ["Satzanfang", "Heute regnet es."], ["Namen", "Wetzikon, Zürich, Lionel Messi"], ["klein", "laufen, schnell, heute, mit"]],
      aufg: [
        { t: "wahl", a: "Gross oder klein? Wähle die richtige Schreibung.", i: [
          ["Am Mittwoch haben wir {}.", ["Training", "training"], 0],
          ["Wir {} jeden Tag.", ["Trainieren", "trainieren"], 1],
          ["Das Wetter ist heute {}.", ["Schön", "schön"], 1],
          ["Ich habe keine {} vor der Prüfung.", ["Angst", "angst"], 0],
          ["Meine Schwester wohnt in {}.", ["Zürich", "zürich"], 0],
          ["{} gehen wir ins Kino.", ["Morgen", "morgen"], 0, "Am Satzanfang schreibt man gross."],
          ["Wir gehen {} ins Kino.", ["Morgen", "morgen"], 1, "«morgen» als Zeitangabe schreibt man klein."],
          ["Mein Bruder ist sehr {}.", ["Gross", "gross"], 1]
        ] },
        { t: "fehler", i: [
          ["Der *hund* bellt laut.", "Hund"],
          ["Ich *Lese* gern Comics.", "lese"],
          ["Die *schule* beginnt um acht Uhr.", "Schule"],
          ["Am Wochenende besuchen wir meine *oma*.", "Oma"],
          ["Sie hat eine neue *jacke* gekauft.", "Jacke"]
        ] }
      ]
    },
    2: {
      regel: "Auch Verben und Adjektive können zu Nomen werden. Dann schreibt man sie gross. Achte auf Signalwörter davor: einen Artikel (das, beim = bei dem, zum = zu dem) oder Wörter wie etwas, nichts, viel, wenig, alles.\n\nTageszeiten nach heute, gestern, morgen schreibt man gross: heute Abend. Wörter mit -s wie morgens, abends, montags schreibt man klein.",
      bsp: [["Verb → Nomen", "lesen → beim Lesen, das Schwimmen"], ["Adjektiv → Nomen", "neu → etwas Neues, nichts Gutes"], ["Tageszeit", "heute Abend, am Morgen – aber: abends, montags"]],
      aufg: [
        { t: "wahl", a: "Gross oder klein? Wähle die richtige Schreibung.", i: [
          ["Beim {} vergesse ich die Zeit.", ["Lesen", "lesen"], 0],
          ["Ich möchte heute Abend {}.", ["Lesen", "lesen"], 1],
          ["Hast du etwas {} erlebt?", ["Spannendes", "spannendes"], 0],
          ["Das Buch ist sehr {}.", ["Spannend", "spannend"], 1],
          ["Wir treffen uns heute {}.", ["Abend", "abend"], 0, "Nach heute, gestern, morgen schreibt man die Tageszeit gross."],
          ["Ich trainiere immer {}.", ["Abends", "abends"], 1, "Wörter mit -s wie abends oder morgens schreibt man klein."],
          ["Zum {} braucht man gute Schuhe.", ["Wandern", "wandern"], 0],
          ["Ich wünsche dir alles {}.", ["Gute", "gute"], 0]
        ] },
        { t: "fehler", i: [
          ["Das *lernen* für die Prüfung hat sich gelohnt.", "Lernen"],
          ["Er hat nichts *neues* erzählt.", "Neues"],
          ["Wir haben uns am *morgen* getroffen.", "Morgen"],
          ["Ich gehe *Montags* ins Training.", "montags"],
          ["Beim *essen* sprechen wir über den Tag.", "Essen"]
        ] },
        { t: "luecke", a: "Schreibe das Wort in der Klammer richtig: gross oder klein?", i: [
          ["Das {} macht mir Spass. (schwimmen)", "Schwimmen"],
          ["Wir {} am Samstag im See. (schwimmen)", "schwimmen"],
          ["Viel {} bei der Prüfung! (glück)", "Glück"],
          ["Ich habe etwas {} gekauft. (schön)", "Schönes", "etwas + Adjektiv als Nomen: etwas Schönes"]
        ] }
      ]
    },
    3: {
      regel: "Schwierige Fälle:\n\n1. Nominalisierungen erkennst du auch, wenn ein Adjektiv dazwischensteht: beim lauten Singen. 2. Die Höflichkeitsform schreibt man gross: Sie, Ihnen, Ihr. 3. Feste Wendungen schreibt man gross: im Allgemeinen, im Voraus, als Erstes. 4. «am» + Superlativ schreibt man klein: am schnellsten, am besten. 5. Ableitungen von Ortsnamen auf -er schreibt man gross (die Zürcher Altstadt), Adjektive auf -isch klein (schweizerisch).",
      bsp: [["Höflichkeitsform", "Können Sie mir helfen? Ich danke Ihnen."], ["feste Wendung", "im Allgemeinen, im Voraus"], ["Superlativ", "am schnellsten – aber: das Schönste"], ["Ortsnamen", "Zürcher Altstadt – schweizerischer Brauch"]],
      aufg: [
        { t: "wahl", a: "Gross oder klein? Wähle die richtige Schreibung.", i: [
          ["Frau Keller, können {} mir bitte helfen?", ["Sie", "sie"], 0, "Höflichkeitsform: gross."],
          ["Ich danke {} für Ihre Antwort.", ["Ihnen", "ihnen"], 0],
          ["Wer läuft am {}?", ["Schnellsten", "schnellsten"], 1, "«am» + Superlativ: klein."],
          ["Das ist das {}, was ich je gehört habe.", ["Schönste", "schönste"], 0, "«das Schönste» ist ein Nomen."],
          ["Wir besuchten die {} Altstadt.", ["Zürcher", "zürcher"], 0, "Ableitungen von Ortsnamen auf -er: gross."],
          ["Das ist ein {} Brauch.", ["Schweizerischer", "schweizerischer"], 1, "Adjektive auf -isch: klein."],
          ["Bitte bezahlen Sie im {}.", ["Voraus", "voraus"], 0],
          ["Beim lauten {} störst du die anderen.", ["Telefonieren", "telefonieren"], 0]
        ] },
        { t: "fehler", i: [
          ["Wir haben im *allgemeinen* wenig Zeit.", "Allgemeinen"],
          ["Er kam als *letzter* ins Ziel.", "Letzter"],
          ["Am *Besten* fragst du die Lehrerin.", "besten"],
          ["Das *blau* des Meeres ist wunderschön.", "Blau"],
          ["Sehr geehrte Frau Meier, ich danke *ihnen* für den Brief.", "Ihnen"]
        ] },
        { t: "luecke", a: "Bilde aus dem Wort in der Klammer ein Nomen und setze es ein.", i: [
          ["Wir spielen Fussball. Das {} macht uns Spass. (spielen)", "Spielen"],
          ["Sie hilft gern. Ihre {} ist bekannt. (hilfsbereit)", "Hilfsbereitschaft"],
          ["Er ist krank. Wegen seiner {} fehlt er. (krank)", "Krankheit"],
          ["Wir sind frei. Die {} ist uns wichtig. (frei)", "Freiheit"],
          ["Ich bin müde. Die {} kommt vom Training. (müde)", "Müdigkeit"]
        ] }
      ]
    }
  });

  const DD = ["das", "dass"];
  U("sp-dass", "rrecht", "das oder dass?", "«das» oder «dass»? Mit der Ersatzprobe findest du es heraus.", {
    1: {
      regel: "«das» ist ein Artikel (das Auto) oder ein Pronomen (Das stimmt. / Das Velo, das dort steht). Du kannst es durch «dieses», «jenes» oder «welches» ersetzen.\n\n«dass» ist eine Konjunktion. Sie leitet einen Nebensatz ein, oft nach Verben wie sagen, wissen, glauben, hoffen: Ich hoffe, dass du kommst. Hier kannst du nicht «welches» einsetzen.",
      bsp: [["das = Artikel", "das Velo, das Handy"], ["das = welches", "Das Velo, das (welches) dort steht"], ["dass = Konjunktion", "Ich weiss, dass du recht hast."]],
      aufg: [
        { t: "wahl", a: "«das» oder «dass»?", i: [
          ["{} Handy liegt auf dem Tisch.", DD, 0],
          ["Ich hoffe, {} du bald gesund wirst.", DD, 1],
          ["{} ist mein Lieblingslied.", ["Das", "Dass"], 0],
          ["Er sagt, {} er keine Zeit hat.", DD, 1],
          ["Kennst du {} Mädchen dort?", DD, 0],
          ["Wir wissen, {} die Prüfung schwer ist.", DD, 1],
          ["Das Velo, {} vor der Tür steht, gehört mir.", DD, 0, "Ersatzprobe: Das Velo, welches vor der Tür steht."],
          ["Es ist wichtig, {} du pünktlich bist.", DD, 1],
          ["{} Training beginnt um 18 Uhr.", ["Das", "Dass"], 0],
          ["Ich glaube, {} es morgen regnet.", DD, 1]
        ] }
      ]
    },
    2: {
      regel: "Ersatzprobe: Kannst du «dieses» oder «welches» einsetzen? Dann schreibst du «das». Geht das nicht, schreibst du «dass».\n\nAchtung: Nicht nach jedem Komma steht «dass». Auch Relativsätze beginnen nach einem Komma mit «das»: Das Buch, das ich lese, ist spannend. Ein Satz kann auch mit «Dass» beginnen: Dass du kommst, freut mich.",
      bsp: [["das (welches)", "Das Haus, das wir gekauft haben, ist alt."], ["dass", "Sie hat erzählt, dass sie umzieht."], ["Dass am Anfang", "Dass du kommst, freut mich."]],
      aufg: [
        { t: "wahl", a: "«das» oder «dass»?", i: [
          ["Das Buch, {} ich lese, ist spannend.", DD, 0],
          ["Ich glaube nicht, {} das stimmt.", DD, 1],
          ["Sie hat mir erzählt, {} sie umzieht.", DD, 1],
          ["Das Haus, {} wir gekauft haben, ist alt.", DD, 0],
          ["{} du kommst, freut mich sehr.", ["Das", "Dass"], 1, "«Dass du kommst» ist ein Nebensatz am Satzanfang."],
          ["Hast du {} gehört?", DD, 0, "Ersatzprobe: Hast du dieses gehört?"],
          ["Es ist schade, {} es regnet.", DD, 1],
          ["Das Spiel, {} gestern stattfand, war spannend.", DD, 0]
        ] },
        { t: "fehler", i: [
          ["Ich hoffe, *das* du kommst.", "dass"],
          ["Das Auto, *dass* dort parkiert ist, ist neu.", "das"],
          ["Er weiss, *das* er gewinnen kann.", "dass"],
          ["*Dass* Wetter ist heute schön.", "Das"],
          ["Ich finde es gut, *das* du hilfst.", "dass"]
        ] }
      ]
    },
    3: {
      regel: "Feste Verbindungen mit «dass»: sodass (oder: so dass), ohne dass, anstatt dass. In einem Satz können «dass» und «das» direkt hintereinander vorkommen: Ich glaube, dass das stimmt.\n\nAchtung: Nach «Ich hoffe,» kann auch ein Hauptsatz folgen: Ich hoffe, das Wetter wird besser. Hier ist «das» ein Artikel.",
      bsp: [["sodass", "Es regnete, sodass das Spiel ausfiel."], ["ohne dass", "Sie ging, ohne dass jemand es merkte."], ["dass das", "Ich glaube, dass das stimmt."]],
      aufg: [
        { t: "luecke", a: "Schreibe «das», «dass» oder «sodass» in die Lücke. Achte auf Gross- und Kleinschreibung.", i: [
          ["Ich glaube, {} das stimmt.", "dass"],
          ["Er ging, ohne {} er sich verabschiedete.", "dass"],
          ["Es regnete stark, {} das Spiel abgesagt wurde.", ["sodass", "so dass"], "sodass = mit der Folge, dass"],
          ["{} du das geschafft hast, ist super.", "Dass"],
          ["Das Problem, {} wir lösen müssen, ist gross.", "das"],
          ["Anstatt {} er lernte, spielte er Games.", "dass"],
          ["Ich hoffe, {} Wetter wird morgen besser.", "das", "Hier ist «das» ein Artikel: das Wetter."],
          ["Weisst du, {} das Training ausfällt?", "dass"]
        ] },
        { t: "fehler", i: [
          ["Sie meinte, *das* das Konzert ausverkauft sei.", "dass"],
          ["Das Lied, *dass* im Radio lief, gefällt mir.", "das"],
          ["Ohne *das* jemand es merkte, ging sie.", "dass"],
          ["Ich weiss, dass *dass* nicht einfach ist.", "das"]
        ] },
        { t: "umformen", a: "Verbinde die zwei Sätze mit «dass».", i: [
          ["Ich hoffe es. Du kommst morgen.", "Beginne mit: Ich hoffe, dass …", "Ich hoffe, dass du morgen kommst."],
          ["Er sagt es. Er hat keine Zeit.", "Beginne mit: Er sagt, dass …", "Er sagt, dass er keine Zeit hat."],
          ["Wir wissen es. Die Prüfung ist schwer.", "Beginne mit: Wir wissen, dass …", "Wir wissen, dass die Prüfung schwer ist."]
        ] }
      ]
    }
  });

  U("sp-sss", "rrecht", "s oder ss? ck und tz", "Kurzer oder langer Vokal? Daran erkennst du, ob ein Doppelkonsonant folgt. In der Schweiz schreibt man kein ß.", {
    1: {
      regel: "Nach einem kurzen Vokal (a, e, i, o, u) folgt oft ein doppelter Konsonant: Ball, Bett, Mutter. Statt kk schreibt man ck (Glück), statt zz schreibt man tz (Katze).\n\nIn der Schweiz schreibt man nie ß, sondern immer ss: Strasse, gross, Fussball.",
      bsp: [["kurzer Vokal", "Ball, Bett, nass"], ["ck statt kk", "Glück, packen, Rücken"], ["tz statt zz", "Katze, sitzen, Platz"], ["Schweiz: ss statt ß", "Strasse, gross, Fuss"]],
      aufg: [
        { t: "wahl", a: "Welche Schreibung ist richtig?", i: [
          ["Die {} schläft auf dem Sofa.", ["Katze", "Kaze"], 0],
          ["Ich wünsche dir viel {}.", ["Glük", "Glück"], 1],
          ["Wir spielen auf dem {}.", ["Plaz", "Platz"], 1],
          ["Die {} ist nass.", ["Strasse", "Strase"], 0],
          ["Mein Bruder ist sehr {}.", ["gros", "gross"], 1],
          ["Ich {} meinen Koffer.", ["packe", "pake"], 0],
          ["Am Abend gehe ich ins {}.", ["Bet", "Bett"], 1],
          ["Wir {} im Kreis.", ["sitzen", "sizen"], 0],
          ["Das Wasser ist {}.", ["nas", "nass"], 1]
        ] },
        { t: "fehler", i: [
          ["Der *Bal* rollt ins Tor.", "Ball"],
          ["Mein *Rüken* tut weh.", "Rücken"],
          ["Wir treffen uns an der *Strase*.", "Strasse"],
          ["Er hat eine kleine *Kaze*.", "Katze"],
          ["Ich trinke einen *Kafee*.", "Kaffee"]
        ] }
      ]
    },
    2: {
      regel: "s oder ss? Nach einem kurzen Vokal schreibt man meistens ss: Wasser, Klasse, essen, muss. Nach einem langen Vokal schreibt man meistens s: Hase, Rose, lesen, Reise. Wo man in Deutschland ß schreibt, schreibt man in der Schweiz ss: Füsse, Grüsse.\n\nNach l, n, r und nach einem langen Vokal steht kein ck und kein tz: Bank, Wolke, Herz, Schal.",
      bsp: [["ss nach kurzem Vokal", "Wasser, Klasse, muss"], ["s nach langem Vokal", "Hase, Rose, lesen"], ["kein ck, kein tz", "Bank, Wolke, Herz, Holz"]],
      aufg: [
        { t: "luecke", a: "Setze «s» oder «ss» ein.", i: [
          ["Das Wa{}er ist kalt.", "ss"],
          ["Ich le{}e gern Comics.", "s"],
          ["In unserer Kla{}e sind 20 Kinder.", "ss"],
          ["Die Ro{}e duftet.", "s"],
          ["Ich mu{} jetzt gehen.", "ss"],
          ["Wir machen eine Rei{}e nach Italien.", "s"],
          ["Meine Fü{}e tun weh.", "ss", "In der Schweiz: Füsse (in Deutschland: Füße)."],
          ["Das Ergebni{} ist gut.", "s"],
          ["Die Ergebni{}e sind gut.", "ss", "Ergebnis → Ergebnisse"],
          ["Viele Grü{}e aus Wetzikon!", "ss"]
        ] },
        { t: "wahl", a: "Welche Schreibung ist richtig?", i: [
          ["Ich sitze auf der {}.", ["Bank", "Banck"], 0],
          ["Am Himmel ist eine {}.", ["Wolke", "Wolcke"], 0],
          ["Mein {} klopft schnell.", ["Herz", "Hertz"], 0],
          ["Er {} mich an.", ["blickt", "blikt"], 0],
          ["Das ist ein grosser {}.", ["Schatz", "Schaz"], 0],
          ["Die {} liegt auf dem Bett.", ["Decke", "Deke"], 0],
          ["Der Tisch ist aus {}.", ["Holz", "Holtz"], 0]
        ] }
      ]
    },
    3: {
      regel: "Schwierige Fälle:\n\n1. Wörter auf -nis: Ergebnis, Zeugnis – in der Mehrzahl ss: Ergebnisse, Zeugnisse. 2. Bus – Busse. 3. Fremdwörter: Adresse, Interesse, Prozess, aber: Paket, Fabrik, Musik (ohne ck). 4. Verbformen: fassen – er fasst, giessen – er giesst, verletzen – verletzt.",
      bsp: [["-nis", "das Zeugnis – die Zeugnisse"], ["Fremdwörter mit ss", "Adresse, Interesse, Prozess"], ["Fremdwörter mit k", "Paket, Fabrik, Musik"]],
      aufg: [
        { t: "fehler", i: [
          ["Bitte schreib mir deine *Adrese*.", "Adresse"],
          ["Wir warten auf den *Buss*.", "Bus"],
          ["Ich habe ein gutes *Zeugniss*.", "Zeugnis"],
          ["Das *Packet* kam gestern an.", "Paket"],
          ["Sie hört gern *Musick*.", "Musik"],
          ["Er hat grosses *Intresse* an Autos.", "Interesse"],
          ["Wir besichtigen eine *Fabrick*.", "Fabrik"]
        ] },
        { t: "luecke", a: "Setze ein: s, ss, k, ck, z oder tz.", i: [
          ["Der Proze{} dauert lange.", "ss"],
          ["Ich trinke Ka{}ao.", "k"],
          ["Wir be{}ahlen an der Kasse.", "z"],
          ["Der Bä{}er backt Brot.", "ck"],
          ["Die Ka{}e miaut.", "tz"],
          ["Er hat sich am Knie verle{}t.", "tz"],
          ["Die Kenntni{}e sind wichtig.", "ss"],
          ["In der Pau{}e essen wir etwas.", "s"],
          ["Ich gie{}e die Blumen.", "ss"],
          ["Er fa{}t den Ball.", "ss"]
        ] }
      ]
    }
  });

  U("sp-dehnung", "rrecht", "Lange Vokale: ie, h und Doppelvokal", "Viel, Uhr, Meer: Wie schreibt man lange Vokale? Und welche Wörter klingen gleich, werden aber anders geschrieben?", {
    1: {
      regel: "Ein langes i schreibt man meistens ie: Liebe, spielen, Brief, viel.\n\nNach anderen langen Vokalen steht oft ein Dehnungs-h vor l, m, n oder r: Zahl, Uhr, fahren, nehmen, Lehrer. Einige Wörter haben einen Doppelvokal: Meer, Boot, Haar, Tee.",
      bsp: [["ie", "spielen, Brief, viel"], ["Dehnungs-h", "Zahl, fahren, Uhr, Lehrer"], ["Doppelvokal", "Meer, Boot, Haar, Tee"]],
      aufg: [
        { t: "wahl", a: "Welche Schreibung ist richtig?", i: [
          ["Wir {} Fussball.", ["spielen", "spilen"], 0],
          ["Ich schreibe einen {}.", ["Brif", "Brief"], 1],
          ["Wie viel {} ist es?", ["Ur", "Uhr"], 1],
          ["Wir fahren ans {}.", ["Meer", "Mer"], 0],
          ["Mein {} ist sehr nett.", ["Lerer", "Lehrer"], 1],
          ["Sie hat lange {}.", ["Haare", "Hare"], 0],
          ["Kannst du die {} lesen?", ["Zahl", "Zal"], 0],
          ["Ich {} mit dem Zug.", ["fare", "fahre"], 1],
          ["Ich trinke gern {}.", ["Tee", "Te"], 0]
        ] },
        { t: "fehler", i: [
          ["Ich habe einen *Feler* gemacht.", "Fehler"],
          ["Wir *spilen* draussen.", "spielen"],
          ["Das *Bot* fährt über den See.", "Boot"],
          ["Sie *wont* in Wetzikon.", "wohnt"],
          ["Wir haben *fil* gelernt.", "viel"]
        ] }
      ]
    },
    2: {
      regel: "Die meisten Wörter mit langem Vokal haben kein Dehnungszeichen: Name, Tag, holen, Krone.\n\nAusnahmen beim langen i: Fremdwörter schreibt man nur mit i (Kino, Maschine, Benzin, Tiger). Auch mir, dir, wir schreibt man ohne e. Die Pronomen ihm, ihn, ihr schreibt man mit ih.",
      bsp: [["ohne Dehnungszeichen", "Name, Tag, holen"], ["i in Fremdwörtern", "Kino, Maschine, Benzin"], ["ih", "ihm, ihn, ihr"]],
      aufg: [
        { t: "luecke", a: "Setze «i», «ie» oder «ih» ein.", i: [
          ["Wir gehen ins K{}no.", "i"],
          ["Ich gebe {}m das Buch.", "ih"],
          ["W{}r fahren nach Bern.", "i"],
          ["Der Br{}f ist angekommen.", "ie"],
          ["Hast du {}r geholfen?", "ih"],
          ["Das Benz{}n ist teuer.", "i"],
          ["Wir sp{}len Karten.", "ie"],
          ["Die Masch{}ne ist kaputt.", "i"],
          ["Ich habe {}n gestern gesehen.", "ih"],
          ["Der T{}ger lebt in Asien.", "i"]
        ] },
        { t: "wahl", a: "Mit oder ohne Dehnungs-h?", i: [
          ["Wie ist dein {}?", ["Name", "Nahme"], 0],
          ["Ich {} das Paket bei der Post ab.", ["hole", "hohle"], 0],
          ["Wir {} den Zug um acht.", ["nehmen", "nemen"], 0],
          ["Der König trägt eine {}.", ["Krone", "Krohne"], 0],
          ["Das Wasser ist {}.", ["kühl", "kül"], 0],
          ["Das Kind {} laut.", ["ruft", "ruhft"], 0]
        ] }
      ]
    },
    3: {
      regel: "Manche Wörter klingen gleich, haben aber eine andere Bedeutung und eine andere Schreibung: die Wahl (abstimmen) – der Wal (Tier); wahr (richtig) – war (sein); das Lied (Musik) – das Lid (Auge); malen (Bild) – mahlen (Mühle); der Stil (Art) – der Stiel (Apfel).\n\nBeim Umlaut fällt der Doppelvokal weg: der Saal – die Säle, das Boot – das Bötchen. Verben auf -ieren schreibt man mit ie: telefonieren, reparieren.",
      bsp: [["gleich klingend", "Wahl – Wal, wahr – war, Lied – Lid"], ["Umlaut", "Saal – Säle, Boot – Bötchen"], ["-ieren", "telefonieren, reparieren"]],
      aufg: [
        { t: "wahl", a: "Welches Wort passt?", i: [
          ["Im Herbst ist die {} des Parlaments.", ["Wahl", "Wal"], 0],
          ["Der {} ist das grösste Tier im Meer.", ["Wahl", "Wal"], 1],
          ["Das ist {}: Ich habe es selbst gesehen.", ["war", "wahr"], 1],
          ["Gestern {} ich krank.", ["war", "wahr"], 0],
          ["Sie sang ein schönes {}.", ["Lid", "Lied"], 1],
          ["Das Auge hat ein oberes und ein unteres {}.", ["Lid", "Lied"], 0],
          ["Der Müller {} das Korn.", ["malt", "mahlt"], 1],
          ["Im Zeichnen {} wir ein Bild.", ["malen", "mahlen"], 0],
          ["Der Apfel hängt am {}.", ["Stil", "Stiel"], 1],
          ["Sie hat einen modernen {}.", ["Stil", "Stiel"], 0]
        ] },
        { t: "fehler", i: [
          ["Wir *telefonihren* jeden Abend.", "telefonieren"],
          ["Die *Maschiene* macht Lärm.", "Maschine"],
          ["Er macht eine traurige *Mine*.", "Miene"],
          ["Das ist *warscheinlich* richtig.", "wahrscheinlich"],
          ["Das Konzert findet im grossen *Sahl* statt.", "Saal"],
          ["Die Schule hat zwei grosse *Saale*.", "Säle"]
        ] }
      ]
    }
  });

  U("sp-komma", "rrecht", "Kommas richtig setzen", "Aufzählungen, Nebensätze, Relativsätze: Wo braucht es ein Komma?", {
    1: {
      regel: "Bei Aufzählungen trennt ein Komma die Wörter. Vor «und» und «oder» steht in der Aufzählung kein Komma: Ich kaufe Brot, Käse und Milch.\n\nVor «aber» und «sondern» steht ein Komma: Ich bin müde, aber glücklich.",
      bsp: [["Aufzählung", "Brot, Käse und Milch"], ["kein Komma vor und/oder", "Tee oder Kaffee"], ["Komma vor aber/sondern", "klein, aber schnell"]],
      aufg: [
        { t: "komma", i: [
          ["Ich kaufe Brot, Käse, Milch und Eier."],
          ["Wir spielen Fussball, Basketball oder Volleyball."],
          ["Er ist klein, aber sehr schnell."],
          ["Das ist nicht mein Velo, sondern deins."],
          ["Am Montag, Dienstag und Freitag habe ich Training."],
          ["Sie spricht Deutsch, Albanisch, Englisch und ein wenig Französisch."],
          ["Der Film war lang, aber spannend."]
        ] },
        { t: "wahl", a: "Braucht es an der markierten Stelle ein Komma?", i: [
          ["Ich mag Pizza{} und Pasta.", ["Komma", "kein Komma"], 1],
          ["Ich bin müde{} aber zufrieden.", ["Komma", "kein Komma"], 0],
          ["Wir gehen nicht ins Kino{} sondern ins Schwimmbad.", ["Komma", "kein Komma"], 0],
          ["Möchtest du Tee{} oder Kaffee?", ["Komma", "kein Komma"], 1],
          ["Er kauft Äpfel{} Birnen und Bananen.", ["Komma", "kein Komma"], 0]
        ] }
      ]
    },
    2: {
      regel: "Hauptsatz und Nebensatz trennt man mit einem Komma. Ein Nebensatz beginnt oft mit weil, dass, wenn, obwohl, als, damit, ob, wann – und das Verb steht am Ende.\n\nDer Nebensatz kann vor oder nach dem Hauptsatz stehen: Ich bleibe zu Hause, weil ich krank bin. / Weil ich krank bin, bleibe ich zu Hause.",
      bsp: [["Nebensatz hinten", "Ich bleibe zu Hause, weil ich krank bin."], ["Nebensatz vorne", "Wenn es regnet, spielen wir drinnen."], ["Signalwörter", "weil, dass, wenn, obwohl, als, damit, ob"]],
      aufg: [
        { t: "komma", i: [
          ["Ich bleibe zu Hause, weil ich krank bin."],
          ["Wenn es regnet, spielen wir drinnen."],
          ["Sie hofft, dass sie die Lehrstelle bekommt."],
          ["Obwohl er müde war, ging er ins Training."],
          ["Als ich nach Hause kam, war niemand da."],
          ["Ich weiss nicht, ob er kommt."],
          ["Wir lernen viel, damit wir die Prüfung bestehen."],
          ["Weil das Wetter schön ist, gehen wir an den See."]
        ] },
        { t: "zuordnen", a: "Hauptsatz oder Nebensatz?", o: ["Hauptsatz", "Nebensatz"], i: [
          ["weil ich krank bin", 1],
          ["Ich bleibe zu Hause", 0],
          ["dass er morgen kommt", 1],
          ["wenn die Sonne scheint", 1],
          ["Wir gehen an den See", 0],
          ["obwohl es kalt ist", 1]
        ] }
      ]
    },
    3: {
      regel: "1. Relativsätze (mit der, die, das, welcher …) trennt man mit Kommas ab, auch in der Mitte des Satzes: Der Junge, der dort steht, ist mein Bruder.\n\n2. Gruppen mit «um … zu», «ohne … zu», «statt … zu» trennt man mit Komma ab: Er spart, um ein Töffli zu kaufen.\n\n3. Anreden und Ausrufe trennt man ab: Lara, kommst du? Ja, ich komme.",
      bsp: [["Relativsatz", "Der Junge, der dort steht, ist mein Bruder."], ["um … zu", "Er spart, um ein Töffli zu kaufen."], ["Anrede", "Lara, kommst du?"]],
      aufg: [
        { t: "komma", i: [
          ["Der Junge, der dort steht, ist mein Bruder."],
          ["Das Handy, das ich gekauft habe, ist kaputt."],
          ["Er spart Geld, um ein Töffli zu kaufen."],
          ["Sie ging, ohne sich zu verabschieden."],
          ["Lara, kommst du heute ins Training?"],
          ["Ja, ich habe die Aufgabe gemacht."],
          ["Die Stadt, in der ich wohne, liegt am See."],
          ["Mein Onkel, der in Basel wohnt, besucht uns morgen."],
          ["Wenn du Zeit hast, ruf mich an, damit wir alles besprechen können."]
        ] },
        { t: "zuordnen", a: "Sind die Kommas richtig gesetzt?", o: ["richtig", "falsch"], i: [
          ["Ich hoffe, dass du kommst.", 0],
          ["Ich gehe, nach Hause weil ich müde bin.", 1, "Richtig: Ich gehe nach Hause, weil ich müde bin."],
          ["Er rennt, um den Bus zu erwischen.", 0],
          ["Das Buch das ich lese, ist spannend.", 1, "Richtig: Das Buch, das ich lese, ist spannend."],
          ["Wir essen, und trinken.", 1, "Vor «und» steht hier kein Komma."],
          ["Obwohl es regnet, gehen wir spazieren.", 0]
        ] }
      ]
    }
  });

  U("sp-verwechsel", "rrecht", "Verwechslungswörter", "seit oder seid? wieder oder wider? Gleich klingende Wörter richtig schreiben.", {
    1: {
      regel: "Manche Wörter klingen gleich, werden aber anders geschrieben:\n\n«seit» sagt etwas über die Zeit (seit Montag). «seid» ist eine Form von «sein» (ihr seid). «war» ist eine Form von «sein» (ich war), «wahr» bedeutet richtig. «viel» bedeutet eine grosse Menge, «fiel» kommt von «fallen». «wieder» bedeutet nochmals.",
      bsp: [["seit – seid", "seit einer Stunde – ihr seid nett"], ["war – wahr", "ich war krank – das ist wahr"], ["viel – fiel", "viel Hunger – der Apfel fiel"]],
      aufg: [
        { t: "wahl", a: "Welches Wort passt?", i: [
          ["Ich warte {} einer Stunde.", ["seit", "seid"], 0],
          ["Ihr {} sehr nett.", ["seit", "seid"], 1],
          ["{} wann wohnst du hier?", ["Seit", "Seid"], 0],
          ["{} pünktlich!", ["Seit", "Seid"], 1],
          ["Gestern {} ich im Kino.", ["war", "wahr"], 0],
          ["Ist das {}?", ["war", "wahr"], 1],
          ["Ich komme morgen {}.", ["wieder", "wider"], 0],
          ["Der Apfel {} vom Baum.", ["viel", "fiel"], 1],
          ["Ich habe {} Hunger.", ["viel", "fiel"], 0],
          ["Das ist nicht {}!", ["war", "wahr"], 1]
        ] }
      ]
    },
    2: {
      regel: "Weitere Wortpaare:\n\n«tot» ist ein Adjektiv (der Vogel ist tot), «der Tod» ist ein Nomen. «ent-» ist eine Vorsilbe (entdecken, entscheiden). «end-» kommt von «Ende» (endlich, endgültig). «die Stadt» ist ein Ort, «statt» bedeutet anstelle. «fast» bedeutet beinahe, «fasst» kommt von «fassen». «wider» bedeutet gegen (widersprechen).",
      bsp: [["tot – Tod", "tot sein – der Tod"], ["ent- – end-", "entdecken – endlich"], ["Stadt – statt", "in der Stadt – statt zu lernen"], ["fast – fasst", "fast fertig – er fasst den Ball"]],
      aufg: [
        { t: "wahl", a: "Welches Wort oder welche Silbe passt?", i: [
          ["Der Vogel ist {}.", ["tot", "tod"], 0],
          ["Der {} des Königs kam plötzlich.", ["Tot", "Tod"], 1],
          ["Kolumbus {}deckte Amerika.", ["ent", "end"], 0],
          ["Die Ferien sind {}lich da!", ["ent", "end"], 1],
          ["Wir wohnen in einer grossen {}.", ["Stadt", "Statt"], 0],
          ["{} zu lernen, schaut er fern.", ["Stadt", "Statt"], 1],
          ["Er {} den Ball mit beiden Händen.", ["fast", "fasst"], 1],
          ["Ich bin {} fertig.", ["fast", "fasst"], 0],
          ["Das {}spricht der Regel.", ["wider", "wieder"], 0]
        ] },
        { t: "fehler", i: [
          ["Ihr *seit* heute sehr leise.", "seid"],
          ["Der Hund ist *tod*.", "tot"],
          ["Wir haben uns *wider* getroffen.", "wieder"],
          ["Der Baum *viel* im Sturm um.", "fiel"],
          ["Das Spiel ist *entlich* vorbei.", "endlich"]
        ] }
      ]
    },
    3: {
      regel: "Noch mehr Wortpaare: der Rat (Tipp) – das Rad (Velo); die Seite (Buch) – die Saite (Gitarre); lehren (unterrichten) – leeren (leer machen); der Wirt (Restaurant) – wird (werden).\n\n«tod-» als Verstärkung schreibt man mit d: todmüde, todernst. «wider» (gegen) steckt in Widerstand und widerlich.",
      bsp: [["Rat – Rad", "ein guter Rat – das Rad"], ["Seite – Saite", "Seite 20 – die Gitarrensaite"], ["lehren – leeren", "Mathe lehren – den Eimer leeren"], ["tod- als Verstärkung", "todmüde, todernst"]],
      aufg: [
        { t: "wahl", a: "Welches Wort passt?", i: [
          ["Ich habe einen guten {} bekommen.", ["Rat", "Rad"], 0],
          ["Mein Velo hat am hinteren {} einen Platten.", ["Rat", "Rad"], 1],
          ["Schlagt das Buch auf {} 20 auf.", ["Seite", "Saite"], 0],
          ["Die Gitarre hat sechs {}.", ["Seiten", "Saiten"], 1],
          ["Der Lehrer {} uns Mathematik.", ["lehrt", "leert"], 0],
          ["Sie {} den Abfalleimer.", ["lehrt", "leert"], 1],
          ["Der {} bringt das Essen.", ["Wirt", "wird"], 0],
          ["Es {} morgen kalt.", ["Wirt", "wird"], 1]
        ] },
        { t: "fehler", i: [
          ["*Seit* leise, das Baby schläft!", "Seid"],
          ["Das Essen ist *wiederlich*!", "widerlich"],
          ["Wir *endecken* eine Höhle.", "entdecken"],
          ["Nach dem Training bin ich *totmüde*.", "todmüde"],
          ["Wir haben keinen *Wiederstand* gespürt.", "Widerstand"]
        ] }
      ]
    }
  });

  // ======================================================= GRAMMATIK
  const WA1 = ["Nomen", "Verb", "Adjektiv"], WA2 = ["Nomen", "Verb", "Adjektiv", "Pronomen", "Präposition"], WA3 = ["Nomen", "Verb", "Adjektiv", "Pronomen", "Präposition", "Konjunktion", "Adverb"];
  U("sp-wortarten", "rgramm", "Wortarten", "Nomen, Verb, Adjektiv und mehr: Welche Aufgabe hat ein Wort im Satz?", {
    1: {
      regel: "Nomen bezeichnen Lebewesen, Dinge, Gefühle und Ideen. Man schreibt sie gross, sie haben einen Artikel: der Hund, die Freude.\n\nVerben sagen, was jemand tut oder was geschieht: laufen, schlafen, regnen. Adjektive sagen, wie etwas ist: gross, schnell, rot.",
      bsp: [["Nomen", "der Hund, die Lehrerin, das Glück"], ["Verb", "spielen, lesen, bellt"], ["Adjektiv", "rot, heiss, schwierig"]],
      aufg: [
        { t: "zuordnen", a: "Welche Wortart ist das markierte Wort?", o: WA1, i: [
          ["Der *Hund* bellt.", 0],
          ["Der Hund *bellt*.", 1],
          ["Das Auto ist *rot*.", 2],
          ["Wir *spielen* Fussball.", 1],
          ["Die *Freude* ist gross.", 0],
          ["Der Kaffee ist *heiss*.", 2],
          ["Ich *lese* ein Buch.", 1],
          ["Sie hat ein *schnelles* Velo.", 2],
          ["Die *Lehrerin* erklärt die Aufgabe.", 0],
          ["Er *schläft* lange.", 1],
          ["Das ist eine *schwierige* Frage.", 2],
          ["Wir haben viel *Glück*.", 0]
        ] }
      ]
    },
    2: {
      regel: "Zu Nomen, Verb und Adjektiv kommen zwei weitere Wortarten:\n\nPronomen stehen für ein Nomen oder begleiten es: ich, du, sie, mir, dir, unser, mein. Präpositionen zeigen Beziehungen, zum Beispiel Ort oder Zeit: auf, mit, ohne, nach, in.\n\nAchtung: Ein Verb kann zum Nomen werden (das Lesen).",
      bsp: [["Pronomen", "ich, sie, dir, unser"], ["Präposition", "auf, mit, ohne, nach"], ["Verb als Nomen", "das Lesen, beim Schwimmen"]],
      aufg: [
        { t: "zuordnen", a: "Welche Wortart ist das markierte Wort?", o: WA2, i: [
          ["*Sie* kommt morgen.", 3],
          ["Das Buch liegt *auf* dem Tisch.", 4],
          ["Wir fahren *mit* dem Zug.", 4],
          ["*Ich* habe Hunger.", 3],
          ["Das *Lesen* macht Spass.", 0, "Hier ist «Lesen» ein Nomen (das Lesen)."],
          ["Das Wetter wird *besser*.", 2],
          ["Ich gebe *dir* das Heft.", 3],
          ["Nach der Schule *treffen* wir uns.", 1],
          ["Er geht *ohne* Jacke.", 4],
          ["Die *Zukunft* ist offen.", 0],
          ["*Unser* Lehrer ist krank.", 3],
          ["Das Training war *anstrengend*.", 2]
        ] }
      ]
    },
    3: {
      regel: "Zwei weitere Wortarten:\n\nKonjunktionen verbinden Wörter oder Sätze: und, aber, oder, weil, dass, obwohl, während. Adverbien geben an, wann, wo, wie oder warum etwas geschieht, und verändern sich nie: heute, morgen, dort, gern, sehr.\n\nAchtung: Ein Wort kann je nach Satz eine andere Wortart sein. «während der Pause» = Präposition, «während ich lerne» = Konjunktion. In «Er läuft schnell» bleibt «schnell» ein Adjektiv, weil man es verändern kann (ein schneller Läufer).",
      bsp: [["Konjunktion", "und, aber, weil, dass, obwohl"], ["Adverb", "heute, dort, gern, sehr"], ["gleiches Wort", "während der Pause (Präposition) – während ich lerne (Konjunktion)"]],
      aufg: [
        { t: "zuordnen", a: "Welche Wortart ist das markierte Wort?", o: WA3, i: [
          ["Ich komme *morgen*.", 6],
          ["Er kommt nicht, *weil* er krank ist.", 5],
          ["Wir spielen *dort* Fussball.", 6],
          ["Sie ist müde, *aber* glücklich.", 5],
          ["Das *Schöne* an den Ferien ist die Freiheit.", 0],
          ["Er läuft *schnell*.", 2, "«schnell» kann man verändern (ein schneller Läufer). Darum ist es ein Adjektiv."],
          ["Ich spiele *gern* Gitarre.", 6],
          ["*Während* der Pause essen wir.", 4],
          ["*Während* ich lerne, hört er Musik.", 5],
          ["*Deine* Idee ist gut.", 3],
          ["Sie hat *sehr* gut gespielt.", 6],
          ["Wir *haben* gestern gewonnen.", 1, "«haben» ist hier ein Hilfsverb."],
          ["Ich weiss, *dass* du recht hast.", 5],
          ["Er wartet *seit* einer Stunde.", 4]
        ] }
      ]
    }
  });

  const F4 = ["Nominativ", "Genitiv", "Dativ", "Akkusativ"];
  U("sp-faelle", "rgramm", "Die vier Fälle", "Nominativ, Genitiv, Dativ, Akkusativ: Mit der richtigen Frage findest du den Fall.", {
    1: {
      regel: "Im Deutschen gibt es vier Fälle. Du findest sie mit Fragen:\n\nNominativ: Wer oder was? – Genitiv: Wessen? – Dativ: Wem? – Akkusativ: Wen oder was?\n\nDer Artikel zeigt den Fall: der Hund (Nominativ), des Hundes (Genitiv), dem Hund (Dativ), den Hund (Akkusativ).",
      bsp: [["Nominativ", "Der Hund bellt. (Wer bellt?)"], ["Genitiv", "der Ball des Hundes (Wessen Ball?)"], ["Dativ", "Ich gebe dem Hund Wasser. (Wem?)"], ["Akkusativ", "Ich sehe den Hund. (Wen?)"]],
      aufg: [
        { t: "zuordnen", a: "In welchem Fall steht der markierte Teil?", o: F4, i: [
          ["*Der Lehrer* erklärt die Aufgabe.", 0],
          ["Ich sehe *den Hund*.", 3],
          ["Ich gebe *dem Kind* einen Apfel.", 2],
          ["Das ist das Velo *des Nachbarn*.", 1],
          ["*Meine Schwester* singt gern.", 0],
          ["Wir besuchen *die Grossmutter*.", 3],
          ["Er hilft *seinem Freund*.", 2],
          ["Das Auto *meines Vaters* ist neu.", 1]
        ] },
        { t: "wahl", a: "Wähle den richtigen Artikel.", i: [
          ["{} Ball ist rund.", ["Der", "Den", "Dem"], 0],
          ["Ich sehe {} Mann.", ["der", "den", "dem"], 1],
          ["Ich danke {} Lehrerin.", ["die", "der", "den"], 1],
          ["Wir rufen {} Arzt.", ["der", "den", "dem"], 1],
          ["Gib {} Hund Wasser!", ["der", "den", "dem"], 2],
          ["Ich kenne {} Frau.", ["die", "der", "dem"], 0]
        ] }
      ]
    },
    2: {
      regel: "Auch ein, mein, sein, unser … verändern sich je nach Fall: ein Laptop – einen Laptop – einem Laptop.\n\nManche Verben verlangen immer den Dativ: helfen, danken, gratulieren, gehören, folgen. Im Plural heisst der Artikel im Dativ «den»: Wir danken den Eltern.",
      bsp: [["Akkusativ", "Ich habe einen neuen Laptop."], ["Dativ", "Ich gratuliere meinem Bruder."], ["Dativ Plural", "Er gibt den Kindern Schokolade."]],
      aufg: [
        { t: "luecke", a: "Setze das Wort in der Klammer in der richtigen Form ein.", i: [
          ["Ich habe {} neuen Laptop. (ein)", "einen"],
          ["Wir helfen {} alten Frau. (die)", "der"],
          ["Er schreibt {} Freund eine Nachricht. (sein)", "seinem"],
          ["{} Katze schläft. (unser)", "Unsere"],
          ["Ich gratuliere {} Bruder. (mein)", "meinem"],
          ["Sie sucht {} Schlüssel. (ihr)", "ihren"],
          ["Wir danken {} Eltern. (die)", "den"],
          ["Das ist das Haus {} Lehrers. (unser)", "unseres", "Genitiv: Wessen Haus? – unseres Lehrers"]
        ] },
        { t: "zuordnen", a: "In welchem Fall steht der markierte Teil?", o: F4, i: [
          ["Ich frage *die Lehrerin*.", 3, "fragen + Akkusativ: Wen frage ich?"],
          ["Das gehört *mir*.", 2],
          ["Wir warten auf *den Bus*.", 3],
          ["Trotz *des Regens* spielen wir.", 1],
          ["*Ihr* seid spät.", 0],
          ["Er folgt *dem Weg*.", 2]
        ] }
      ]
    },
    3: {
      regel: "Auch Adjektive verändern sich nach dem Fall: der neue Trainer – den neuen Trainer – dem neuen Trainer – des neuen Trainers.\n\nOhne Artikel zeigt das Adjektiv den Fall: kaltes Wasser, mit grosser Freude.",
      bsp: [["mit Artikel", "einen neuen Rucksack, der roten Jacke"], ["ohne Artikel", "kaltes Wasser, mit grosser Freude"], ["Genitiv", "das Ende des langen Tages"]],
      aufg: [
        { t: "luecke", a: "Ergänze die richtige Endung des Adjektivs.", i: [
          ["Ich kaufe einen neu{} Rucksack.", "en"],
          ["Wir wohnen in einem klein{} Dorf.", "en"],
          ["Das ist der Hund des alt{} Mannes.", "en"],
          ["Sie trägt eine rot{} Jacke.", "e"],
          ["Er hilft der neu{} Schülerin.", "en"],
          ["Mit gross{} Freude öffnete sie das Geschenk.", "er"],
          ["Ich trinke kalt{} Wasser.", "es"],
          ["Wir haben ein spannend{} Spiel gesehen.", "es"],
          ["Sie spricht mit ihrem best{} Freund.", "en"]
        ] },
        { t: "fehler", i: [
          ["Ich helfe *meinen* Bruder.", "meinem"],
          ["Wir gratulieren *den* Trainer.", "dem"],
          ["Das gehört *meinen* Schwester.", "meiner"],
          ["Er fragt *seinem* Vater.", "seinen"],
          ["Ich danke *dich* für die Hilfe.", "dir"],
          ["Sie besucht *ihrem* Onkel.", "ihren"]
        ] }
      ]
    }
  });

  U("sp-praep", "rgramm", "Präpositionen: Dativ oder Akkusativ?", "Mit dem Velo, für die Mutter, auf den Tisch oder auf dem Tisch? Präpositionen bestimmen den Fall.", {
    1: {
      regel: "Nach diesen Präpositionen steht immer der Dativ: aus, bei, mit, nach, seit, von, zu.\n\nNach diesen Präpositionen steht immer der Akkusativ: durch, für, gegen, ohne, um.\n\nKurzformen: zum = zu dem, zur = zu der, beim = bei dem, vom = von dem.",
      bsp: [["mit Dativ", "mit dem Velo, bei meiner Tante"], ["mit Akkusativ", "für die Mutter, durch den Park"], ["Kurzformen", "zum Arzt, zur Schule, beim Bäcker"]],
      aufg: [
        { t: "wahl", a: "Wähle die richtige Form.", i: [
          ["Ich fahre mit {} Velo.", ["das", "dem", "den"], 1],
          ["Das Geschenk ist für {} Mutter.", ["die", "der", "dem"], 0],
          ["Wir gehen durch {} Park.", ["der", "den", "dem"], 1],
          ["Sie kommt aus {} Schweiz.", ["die", "der", "dem"], 1],
          ["Er spielt gegen {} Bruder.", ["sein", "seinen", "seinem"], 1],
          ["Ich wohne bei {} Tante.", ["meine", "meiner", "meinen"], 1],
          ["Ohne {} Jacke ist es kalt.", ["eine", "einer", "einem"], 0],
          ["Nach {} Schule gehe ich nach Hause.", ["die", "der", "den"], 1],
          ["Wir gehen {} Arzt.", ["zum", "zur"], 0],
          ["Sie geht {} Schule.", ["zum", "zur"], 1]
        ] }
      ]
    },
    2: {
      regel: "Wechselpräpositionen: in, an, auf, über, unter, vor, hinter, neben, zwischen.\n\nFrage «Wo?» (Ort, keine Bewegung zu einem Ziel) → Dativ: Das Buch liegt auf dem Tisch.\nFrage «Wohin?» (Bewegung zu einem Ziel) → Akkusativ: Ich lege das Buch auf den Tisch.",
      bsp: [["Wo? → Dativ", "Wir sind im (in dem) Kino."], ["Wohin? → Akkusativ", "Wir gehen ins (in das) Kino."], ["Wechselpräpositionen", "in, an, auf, über, unter, vor, hinter, neben, zwischen"]],
      aufg: [
        { t: "wahl", a: "Wo? oder Wohin? Wähle die richtige Form.", i: [
          ["Ich lege das Buch auf {} Tisch.", ["den", "dem"], 0],
          ["Das Buch liegt auf {} Tisch.", ["den", "dem"], 1],
          ["Er hängt das Bild an {} Wand.", ["die", "der"], 0],
          ["Das Bild hängt an {} Wand.", ["die", "der"], 1],
          ["Die Katze springt unter {} Bett.", ["das", "dem"], 0],
          ["Die Katze schläft unter {} Bett.", ["das", "dem"], 1],
          ["Setz dich neben {} Freundin!", ["deine", "deiner"], 0],
          ["Ich sitze neben {} Freundin.", ["deine", "deiner"], 1]
        ] },
        { t: "zuordnen", a: "Wo? oder Wohin?", o: ["Wo? (Dativ)", "Wohin? (Akkusativ)"], i: [
          ["Ich gehe *in die Stadt*.", 1],
          ["Ich wohne *in der Stadt*.", 0],
          ["Wir legen die Jacken *auf das Sofa*.", 1],
          ["Die Jacken liegen *auf dem Sofa*.", 0],
          ["Er fährt *an den See*.", 1],
          ["Wir grillieren *am See*.", 0]
        ] }
      ]
    },
    3: {
      regel: "Nach wegen, trotz, während, statt und innerhalb steht der Genitiv: wegen des Staus, während der Pause.\n\nViele Verben haben eine feste Präposition: warten auf, sich freuen auf (Zukunft) / über (Gegenwart), Angst haben vor, sich interessieren für, teilnehmen an, träumen von, sich bewerben um, sich ärgern über.",
      bsp: [["Genitiv", "wegen des Staus, trotz ihrer Verletzung"], ["feste Präposition", "warten auf, Angst haben vor"], ["freuen auf / über", "Ich freue mich auf die Ferien. / über das Geschenk."]],
      aufg: [
        { t: "luecke", a: "Ergänze die passende Präposition.", i: [
          ["Ich warte {} den Bus.", "auf"],
          ["Sie interessiert sich {} Autos.", "für"],
          ["Er hat Angst {} Hunden.", "vor"],
          ["Wir freuen uns {} die Ferien.", "auf"],
          ["Ich nehme {} einem Wettbewerb teil.", "an"],
          ["Er träumt {} einem eigenen Auto.", "von"],
          ["Sie bewirbt sich {} eine Lehrstelle.", ["um", "für"]],
          ["Ich ärgere mich {} den Fehler.", "über"]
        ] },
        { t: "wahl", a: "Wähle die richtige Form (Genitiv).", i: [
          ["Wegen {} Staus kamen wir zu spät.", ["des", "dem", "den"], 0],
          ["Während {} Pause essen wir etwas.", ["die", "der", "den"], 1],
          ["Trotz {} Verletzung spielte sie weiter.", ["ihre", "ihrer", "ihrem"], 1],
          ["Statt {} Kuchens nehme ich Obst.", ["des", "dem", "den"], 0],
          ["Innerhalb {} Woche muss die Arbeit fertig sein.", ["eine", "einer", "einem"], 1]
        ] }
      ]
    }
  });

  const Z4 = ["Präsens", "Präteritum", "Perfekt", "Futur"], Z5 = ["Präsens", "Präteritum", "Perfekt", "Plusquamperfekt", "Futur"];
  U("sp-zeiten", "rgramm", "Zeitformen", "Präsens, Präteritum, Perfekt, Plusquamperfekt und Futur: Wann passiert etwas?", {
    1: {
      regel: "Präsens: Was jetzt passiert (ich spiele). Präteritum: Was früher passiert ist, oft in Geschichten (ich spielte, ich ging). Perfekt: Was früher passiert ist, oft beim Erzählen (ich habe gespielt, ich bin gegangen). Futur: Was später passiert (ich werde spielen).",
      bsp: [["Präsens", "ich spiele"], ["Präteritum", "ich spielte, ich ging"], ["Perfekt", "ich habe gespielt, ich bin gegangen"], ["Futur", "ich werde spielen"]],
      aufg: [
        { t: "zuordnen", a: "In welcher Zeitform steht das Verb?", o: Z4, i: [
          ["Ich *spiele* Fussball.", 0],
          ["Ich *spielte* Fussball.", 1],
          ["Ich *habe* Fussball *gespielt*.", 2],
          ["Ich *werde* Fussball *spielen*.", 3],
          ["Wir *gingen* nach Hause.", 1],
          ["Sie *ist* nach Bern *gefahren*.", 2],
          ["Er *liest* ein Buch.", 0],
          ["Ihr *werdet* es *sehen*.", 3]
        ] },
        { t: "luecke", a: "Setze das Verb im Präteritum ein.", i: [
          ["Gestern {} ich ins Kino. (gehen)", "ging"],
          ["Wir {} Pizza. (essen)", "assen"],
          ["Er {} einen Brief. (schreiben)", "schrieb"],
          ["Sie {} laut. (lachen)", "lachte"],
          ["Ich {} müde. (sein)", "war"],
          ["Wir {} keine Zeit. (haben)", "hatten"]
        ] }
      ]
    },
    2: {
      regel: "Perfekt mit «sein» oder «haben»? Mit «sein» bei Verben der Bewegung oder Veränderung (gehen, fahren, kommen, einschlafen, schmelzen), sonst mit «haben».\n\nPlusquamperfekt: Was vor einem anderen Ereignis in der Vergangenheit passiert war: Nachdem ich gegessen hatte, ging ich.",
      bsp: [["Perfekt mit sein", "Ich bin gefahren. Das Baby ist eingeschlafen."], ["Perfekt mit haben", "Wir haben geschlafen."], ["Plusquamperfekt", "Wir hatten schon bezahlt."]],
      aufg: [
        { t: "wahl", a: "«haben» oder «sein»?", i: [
          ["Ich {} nach Zürich gefahren.", ["habe", "bin"], 1],
          ["Wir {} lange geschlafen.", ["haben", "sind"], 0],
          ["Sie {} spät nach Hause gekommen.", ["hat", "ist"], 1],
          ["Er {} das Spiel gewonnen.", ["hat", "ist"], 0],
          ["Das Baby {} eingeschlafen.", ["hat", "ist"], 1],
          ["Ihr {} viel gelernt.", ["habt", "seid"], 0],
          ["Der Schnee {} geschmolzen.", ["hat", "ist"], 1]
        ] },
        { t: "luecke", a: "Setze das Partizip ein.", i: [
          ["Ich habe das Buch {}. (lesen)", "gelesen"],
          ["Wir sind ins Schwimmbad {}. (gehen)", "gegangen"],
          ["Hast du die Aufgabe {}? (verstehen)", "verstanden"],
          ["Sie hat mir {}. (helfen)", "geholfen"],
          ["Er ist zu spät {}. (aufstehen)", "aufgestanden"],
          ["Das Spiel hat um acht Uhr {}. (beginnen)", "begonnen"]
        ] },
        { t: "zuordnen", a: "In welcher Zeitform steht das Verb?", o: Z5, i: [
          ["Nachdem er *gegessen hatte*, ging er.", 3],
          ["Ich *bin* krank *gewesen*.", 2],
          ["Morgen *wird* es *schneien*.", 4],
          ["Sie *verlor* ihr Handy.", 1],
          ["Wir *hatten* schon *bezahlt*.", 3]
        ] }
      ]
    },
    3: {
      regel: "Viele häufige Verben sind unregelmässig: gehen – ging – gegangen, bringen – brachte – gebracht, denken – dachte – gedacht, werfen – warf – geworfen, wissen – wusste – gewusst.\n\nBeim Plusquamperfekt brauchst du «hatte» oder «war» und das Partizip: Ich hatte meinen Schlüssel vergessen.",
      bsp: [["unregelmässig", "bringen – brachte – gebracht"], ["Perfekt", "Der Zug ist angekommen."], ["Plusquamperfekt", "Ich hatte den Schlüssel vergessen."]],
      aufg: [
        { t: "umformen", a: "Schreibe den Satz in der angegebenen Zeitform.", i: [
          ["Ich gehe ins Training.", "Perfekt", "Ich bin ins Training gegangen."],
          ["Wir essen im Restaurant.", "Präteritum", "Wir assen im Restaurant."],
          ["Sie schreibt die Prüfung.", "Futur", "Sie wird die Prüfung schreiben."],
          ["Er bringt das Paket.", "Perfekt", "Er hat das Paket gebracht."],
          ["Ich vergesse meinen Schlüssel.", "Plusquamperfekt", "Ich hatte meinen Schlüssel vergessen."],
          ["Die Kinder rennen über die Wiese.", "Präteritum", "Die Kinder rannten über die Wiese."],
          ["Der Zug kommt pünktlich an.", "Perfekt", "Der Zug ist pünktlich angekommen."]
        ] },
        { t: "fehler", i: [
          ["Gestern *gehte* ich ins Kino.", "ging"],
          ["Er hat den Ball weit *geworft*.", "geworfen"],
          ["Wir *haben* nach Hause gerannt.", "sind"],
          ["Sie *bringte* einen Kuchen mit.", "brachte"],
          ["Ich habe es nicht *gewisst*.", "gewusst"],
          ["Er *ist* sein Velo repariert.", "hat"]
        ] }
      ]
    }
  });

  U("sp-satzglieder", "rgramm", "Satzglieder", "Subjekt, Prädikat, Objekte und Adverbiale: Mit der Umstellprobe findest du die Teile eines Satzes.", {
    1: {
      regel: "Umstellprobe: Wörter, die beim Umstellen zusammenbleiben, bilden ein Satzglied. Die Mannschaft | lobt | der Trainer. → Der Trainer | lobt | die Mannschaft.\n\nDas Prädikat ist das Verb. Es steht im Aussagesatz an zweiter Stelle. Das Subjekt findest du mit der Frage «Wer oder was?». Das Objekt ergänzt das Verb: Wen oder was lobt der Trainer? – die Mannschaft.",
      bsp: [["Subjekt", "Der Trainer lobt die Mannschaft. (Wer lobt?)"], ["Prädikat", "Der Trainer lobt die Mannschaft."], ["Objekt", "Der Trainer lobt die Mannschaft. (Wen lobt er?)"]],
      aufg: [
        { t: "zuordnen", a: "Welches Satzglied ist markiert?", o: ["Subjekt", "Prädikat", "Objekt"], i: [
          ["*Der Trainer* lobt die Mannschaft.", 0],
          ["Der Trainer *lobt* die Mannschaft.", 1],
          ["Der Trainer lobt *die Mannschaft*.", 2],
          ["*Meine Freundin* kauft ein neues Handy.", 0],
          ["Meine Freundin kauft *ein neues Handy*.", 2],
          ["Am Abend *schauen* wir einen Film.", 1],
          ["Am Abend schauen *wir* einen Film.", 0],
          ["Am Abend schauen wir *einen Film*.", 2]
        ] },
        { t: "wahl", a: "Was ist das Subjekt im Satz?", i: [
          ["Heute kommt mein Onkel zu Besuch.", ["Heute", "mein Onkel", "zu Besuch"], 1],
          ["Den Ball wirft der Torhüter weit.", ["Den Ball", "der Torhüter", "weit"], 1],
          ["Im Sommer fahren wir ans Meer.", ["Im Sommer", "wir", "ans Meer"], 1],
          ["Das neue Velo gefällt mir.", ["Das neue Velo", "gefällt", "mir"], 0]
        ] }
      ]
    },
    2: {
      regel: "Es gibt verschiedene Objekte: Akkusativobjekt (Wen oder was?) und Dativobjekt (Wem?). Ich schenke meiner Mutter (Wem?) Blumen (Was?).\n\nAdverbiale (Umstandsbestimmungen) sagen, wann, wo, wie oder warum etwas geschieht: am Sonntag, vor dem Bahnhof, vorsichtig, wegen der Prüfung.",
      bsp: [["Dativobjekt", "Ich schenke meiner Mutter Blumen. (Wem?)"], ["Akkusativobjekt", "Ich schenke meiner Mutter Blumen. (Was?)"], ["Adverbiale", "Am Sonntag besuchen wir das Museum. (Wann?)"]],
      aufg: [
        { t: "zuordnen", a: "Welches Satzglied ist markiert?", o: ["Subjekt", "Prädikat", "Akkusativobjekt", "Dativobjekt", "Adverbiale"], i: [
          ["Ich schenke *meiner Mutter* Blumen.", 3],
          ["Ich schenke meiner Mutter *Blumen*.", 2],
          ["*Am Sonntag* besuchen wir das Museum.", 4],
          ["Der Hund *gehorcht* dem Besitzer.", 1],
          ["Der Hund gehorcht *dem Besitzer*.", 3],
          ["Sie wartet *vor dem Bahnhof*.", 4],
          ["*Mein bester Freund* hat Geburtstag.", 0],
          ["Wir lernen *wegen der Prüfung* viel.", 4],
          ["Der Lehrer erklärt *den Schülern* die Regel.", 3],
          ["Der Lehrer erklärt den Schülern *die Regel*.", 2],
          ["Er fährt *vorsichtig*.", 4],
          ["*Die Ferien* beginnen bald.", 0]
        ] }
      ]
    },
    3: {
      regel: "Adverbiale kann man genauer bestimmen:\n\nZeit (Wann? Wie lange? Seit wann?) – Ort (Wo? Wohin? Woher?) – Art und Weise (Wie?) – Grund (Warum?).\n\nIm Aussagesatz steht das Prädikat an zweiter Stelle. An die erste Stelle kann man ein anderes Satzglied stellen: Am Samstag spielen wir Fussball.",
      bsp: [["Zeit", "um sieben Uhr, seit Montag"], ["Ort", "in Wetzikon, ans Meer"], ["Art und Weise", "sehr leise, ohne Hilfe"], ["Grund", "wegen des Nebels, aus Angst"]],
      aufg: [
        { t: "zuordnen", a: "Welche Art von Adverbiale ist markiert?", o: ["Zeit (wann?)", "Ort (wo? wohin?)", "Art und Weise (wie?)", "Grund (warum?)"], i: [
          ["Wir treffen uns *um sieben Uhr*.", 0],
          ["Sie wohnt *in Wetzikon*.", 1],
          ["Er spricht *sehr leise*.", 2],
          ["*Wegen des Nebels* landete das Flugzeug später.", 3],
          ["*Nach der Schule* gehe ich ins Training.", 0],
          ["Wir fahren *ans Meer*.", 1],
          ["Sie löste die Aufgabe *ohne Hilfe*.", 2],
          ["*Aus Angst* sagte er nichts.", 3],
          ["Der Laden ist *seit Montag* geschlossen.", 0]
        ] },
        { t: "umformen", a: "Stelle den Satz um. Beginne mit dem angegebenen Satzglied.", i: [
          ["Wir spielen am Samstag Fussball.", "Beginne mit «Am Samstag».", "Am Samstag spielen wir Fussball."],
          ["Ich habe gestern meinen Freund getroffen.", "Beginne mit «Gestern».", "Gestern habe ich meinen Freund getroffen."],
          ["Der Zug fährt wegen eines Unfalls nicht.", "Beginne mit «Wegen eines Unfalls».", "Wegen eines Unfalls fährt der Zug nicht."],
          ["Meine Schwester schenkt mir ein Buch.", "Beginne mit «Ein Buch».", ["Ein Buch schenkt mir meine Schwester.", "Ein Buch schenkt meine Schwester mir."]]
        ] }
      ]
    }
  });

  U("sp-passiv", "rgramm", "Aktiv und Passiv", "Wer handelt – oder was geschieht? Aktiv- und Passivsätze erkennen und bilden.", {
    1: {
      regel: "Im Aktiv steht im Vordergrund, wer etwas tut: Der Koch kocht die Suppe.\n\nIm Passiv steht im Vordergrund, was geschieht: Die Suppe wird gekocht. Das Passiv bildet man mit «werden» und dem Partizip: wird gekocht, werden repariert.",
      bsp: [["Aktiv", "Der Mechaniker repariert das Auto."], ["Passiv (Einzahl)", "Das Auto wird repariert."], ["Passiv (Mehrzahl)", "Die Autos werden repariert."]],
      aufg: [
        { t: "zuordnen", a: "Aktiv oder Passiv?", o: ["Aktiv", "Passiv"], i: [
          ["Der Mechaniker repariert das Auto.", 0],
          ["Das Auto wird repariert.", 1],
          ["Die Briefe werden verschickt.", 1],
          ["Der Pöstler bringt die Briefe.", 0],
          ["Das Fenster wird geöffnet.", 1],
          ["Wir öffnen das Fenster.", 0],
          ["In der Schweiz wird viel Käse gegessen.", 1],
          ["Meine Mutter backt einen Kuchen.", 0]
        ] },
        { t: "wahl", a: "«wird» oder «werden»?", i: [
          ["Das Haus {} gebaut.", ["wird", "werden"], 0],
          ["Die Häuser {} gebaut.", ["wird", "werden"], 1],
          ["Der Rasen {} gemäht.", ["wird", "werden"], 0],
          ["Die Prüfungen {} korrigiert.", ["wird", "werden"], 1],
          ["Das Essen {} serviert.", ["wird", "werden"], 0]
        ] }
      ]
    },
    2: {
      regel: "So wird aus einem Aktivsatz ein Passivsatz: Das Akkusativobjekt wird zum Subjekt. Wer handelt, kann man mit «von» nennen.\n\nAktiv: Der Koch kocht die Suppe. → Passiv: Die Suppe wird vom Koch gekocht.",
      bsp: [["Aktiv", "Die Lehrerin korrigiert die Prüfung."], ["Passiv", "Die Prüfung wird von der Lehrerin korrigiert."], ["vom = von dem", "Die Suppe wird vom Koch gekocht."]],
      aufg: [
        { t: "umformen", a: "Schreibe den Satz im Passiv. Nenne mit «von», wer handelt.", i: [
          ["Der Koch kocht die Suppe.", "Passiv", ["Die Suppe wird vom Koch gekocht.", "Die Suppe wird von dem Koch gekocht."]],
          ["Die Lehrerin korrigiert die Prüfung.", "Passiv", "Die Prüfung wird von der Lehrerin korrigiert."],
          ["Der Hund frisst das Futter.", "Passiv", ["Das Futter wird vom Hund gefressen.", "Das Futter wird von dem Hund gefressen."]],
          ["Der Trainer lobt die Spielerin.", "Passiv", ["Die Spielerin wird vom Trainer gelobt.", "Die Spielerin wird von dem Trainer gelobt."]],
          ["Viele Menschen besuchen das Museum.", "Passiv", "Das Museum wird von vielen Menschen besucht."]
        ] },
        { t: "luecke", a: "Setze das Partizip ein.", i: [
          ["Der Brief wird {}. (schreiben)", "geschrieben"],
          ["Die Tür wird {}. (schliessen)", "geschlossen"],
          ["Das Lied wird {}. (singen)", "gesungen"],
          ["Die Pizza wird {}. (bestellen)", "bestellt"],
          ["Der Dieb wird {}. (fangen)", "gefangen"]
        ] }
      ]
    },
    3: {
      regel: "Das Passiv gibt es in verschiedenen Zeitformen: Präsens: Die Brücke wird gebaut. Präteritum: Die Brücke wurde gebaut. Perfekt: Die Brücke ist gebaut worden.\n\nMit Modalverb: Die Brücke muss gebaut werden. Ein Satz mit «man» wird im Passiv ohne «von» gebildet: Man baute die Brücke 1950. → Die Brücke wurde 1950 gebaut.",
      bsp: [["Präteritum", "Die Brücke wurde gebaut."], ["Perfekt", "Die Brücke ist gebaut worden."], ["mit Modalverb", "Die Brücke muss gebaut werden."]],
      aufg: [
        { t: "umformen", a: "Schreibe den Satz im Passiv in der angegebenen Form.", i: [
          ["Man baute die Brücke 1950.", "Passiv Präteritum", "Die Brücke wurde 1950 gebaut."],
          ["Die Polizei hat den Dieb gefasst.", "Passiv Perfekt", "Der Dieb ist von der Polizei gefasst worden."],
          ["Man muss die Hausaufgaben machen.", "Passiv mit «müssen»", "Die Hausaufgaben müssen gemacht werden."],
          ["Der Arzt hat die Patientin untersucht.", "Passiv Perfekt", ["Die Patientin ist vom Arzt untersucht worden.", "Die Patientin ist von dem Arzt untersucht worden."]],
          ["Man kann das Problem lösen.", "Passiv mit «können»", "Das Problem kann gelöst werden."],
          ["Die Firma stellte zwei Lernende ein.", "Passiv Präteritum", "Zwei Lernende wurden von der Firma eingestellt."]
        ] },
        { t: "zuordnen", a: "In welcher Zeitform steht der Passivsatz?", o: ["Präsens", "Präteritum", "Perfekt"], i: [
          ["Das Spiel wird abgesagt.", 0],
          ["Das Spiel wurde abgesagt.", 1],
          ["Das Spiel ist abgesagt worden.", 2],
          ["Die Fenster wurden geputzt.", 1],
          ["Der Rasen ist gemäht worden.", 2],
          ["Die Briefe werden sortiert.", 0]
        ] }
      ]
    }
  });

  // ======================================================= PRÄTERITUM
  const PP = ["Präsens", "Präteritum"], RU = ["regelmässig", "unregelmässig"];

  U("sp-praet1", "rgramm", "Präteritum 1: regelmässige Verben", "ich spielte, wir lachten, er wartete: So bildest du das Präteritum der regelmässigen Verben.", {
    1: {
      regel: "Das Präteritum braucht man vor allem beim Erzählen und Schreiben von Geschichten und Berichten.\n\nRegelmässige Verben: Stamm + -te. spielen → spiel → ich spielte.\n\nDer Wortstamm bleibt gleich, es kommt nur «-te» dazu.",
      bsp: [["spielen", "ich spielte"], ["lachen", "sie lachte"], ["kaufen", "er kaufte"], ["machen", "wir machten"]],
      aufg: [
        { t: "zuordnen", a: "Steht das Verb im Präsens oder im Präteritum?", o: PP, i: [
          ["Ich *spiele* Gitarre.", 0],
          ["Ich *spielte* Gitarre.", 1],
          ["Sie *lachte* laut.", 1],
          ["Er *kauft* ein Brot.", 0],
          ["Wir *machten* Hausaufgaben.", 1],
          ["Ihr *wohnt* in Wetzikon.", 0],
          ["Der Hund *bellte* die ganze Nacht.", 1],
          ["Du *hörst* Musik.", 0]
        ] },
        { t: "wahl", a: "Welche Form ist das Präteritum?", i: [
          ["Gestern {} ich lange.", ["spielte", "spiele"], 0],
          ["Letzte Woche {} wir einen Kuchen.", ["machen", "machten"], 1],
          ["Früher {} er in Uster.", ["wohnte", "wohnt"], 0],
          ["Am Montag {} sie Schuhe.", ["kauft", "kaufte"], 1],
          ["Im Sommer {} ich viel.", ["reiste", "reise"], 0],
          ["Gestern Abend {} wir einen Film.", ["schauen", "schauten"], 1],
          ["Vor einem Jahr {} er noch klein.", ["lebte", "lebt"], 0],
          ["Am Wochenende {} sie ihr Zimmer auf.", ["räumt", "räumte"], 1]
        ] },
        { t: "luecke", a: "Setze das Verb im Präteritum ein (ich / er / sie).", i: [
          ["Gestern {} ich mit Lea. (telefonieren)", "telefonierte"],
          ["Der Lehrer {} eine Frage. (stellen)", "stellte"],
          ["Ich {} mein Velo. (putzen)", "putzte"],
          ["Sie {} ein Bild. (malen)", "malte"],
          ["Er {} die Tür zu. (machen)", "machte"],
          ["Das Telefon {}. (klingeln)", "klingelte"],
          ["Ich {} den Tisch. (decken)", "deckte"],
          ["Mia {} laut. (lachen)", "lachte"]
        ] }
      ]
    },
    2: {
      regel: "Endungen im Präteritum: ich spielte, du spieltest, er/sie/es spielte, wir spielten, ihr spieltet, sie spielten.\n\nEndet der Stamm auf -t oder -d (oder ist er sonst schwer auszusprechen), kommt ein «e» dazu: warten → ich wartete, reden → er redete, öffnen → sie öffnete, rechnen → wir rechneten.",
      bsp: [["du", "du spieltest"], ["ihr", "ihr spieltet"], ["-t / -d", "ich wartete, er redete"], ["-n nach Konsonant", "sie öffnete, wir rechneten"]],
      aufg: [
        { t: "luecke", a: "Setze die passende Präteritumform ein.", i: [
          ["Du {} gestern sehr lange. (lernen)", "lerntest"],
          ["Ihr {} im Garten. (arbeiten)", "arbeitetet"],
          ["Wir {} auf den Bus. (warten)", "warteten"],
          ["Sie {} die Tür. (öffnen)", "öffnete"],
          ["Er {} mit seinem Chef. (reden)", "redete"],
          ["Du {} die Aufgabe richtig. (rechnen)", "rechnetest"],
          ["Die Kinder {} im Schnee. (spielen)", "spielten"],
          ["Ihr {} viel. (lachen)", "lachtet"]
        ] },
        { t: "wahl", a: "-te oder -ete? Wähle die richtige Form.", i: [
          ["Ich {} eine halbe Stunde.", ["warte", "wartete"], 1],
          ["Er {} ein Zimmer im Hotel.", ["buchte", "buchete"], 0],
          ["Sie {} den Hund an der Leine.", ["führte", "führete"], 0],
          ["Wir {} lange mit dem Lehrer.", ["redeten", "redten"], 0],
          ["Der Zug {} pünktlich.", ["startete", "startte"], 0],
          ["Ich {} das Geld.", ["zählete", "zählte"], 1]
        ] },
        { t: "fehler", a: "In jedem Satz ist eine Präteritumform falsch. Tippe sie an.", i: [
          ["Gestern *wartte* ich lange auf dich.", "wartete"],
          ["Du *spielte* sehr gut im Match.", "spieltest"],
          ["Wir *lachte* über den Witz.", "lachten"],
          ["Ihr *arbeitetet* gestern, aber er *arbeitet* nicht mit.", "arbeitete"],
          ["Er *öffnte* das Fenster.", "öffnete"],
          ["Die Schüler *lernt* für die Prüfung.", "lernten"]
        ] }
      ]
    },
    3: {
      regel: "Trennbare Verben: Die Vorsilbe steht am Satzende. aufräumen → Ich räumte mein Zimmer auf. einkaufen → Wir kauften im Coop ein.\n\nVerben auf -ieren sind regelmässig: telefonieren → telefonierte, reparieren → reparierte.\n\nTipp: Beim Umschreiben einer Geschichte ins Präteritum musst du jedes Verb prüfen.",
      bsp: [["aufräumen", "Ich räumte auf."], ["einkaufen", "Wir kauften ein."], ["reparieren", "Er reparierte das Velo."]],
      aufg: [
        { t: "umformen", a: "Schreibe den Satz im Präteritum.", i: [
          ["Ich räume mein Zimmer auf.", "Präteritum", "Ich räumte mein Zimmer auf."],
          ["Wir kaufen im Coop ein.", "Präteritum", "Wir kauften im Coop ein."],
          ["Er repariert sein Velo.", "Präteritum", "Er reparierte sein Velo."],
          ["Du machst das Licht aus.", "Präteritum", "Du machtest das Licht aus."],
          ["Ihr wartet am Bahnhof.", "Präteritum", "Ihr wartetet am Bahnhof."],
          ["Die Lernenden stellen sich vor.", "Präteritum", "Die Lernenden stellten sich vor."]
        ] },
        { t: "markieren", a: "Tippe alle Verben im Präteritum an.", i: [
          ["Ein Morgen im Lager", "Um 6.45 Uhr [+erreichte] Luca das Lager. Er [+holte] seine Arbeitskleider und [+zog] sich um. Dann [+prüfte] er die Lieferscheine. Heute [-ist] er müde, aber gestern [+arbeitete] er sehr konzentriert."],
          ["Der Ausflug", "Die Klasse [+wanderte] auf den Bachtel. Oben [+machten] alle eine Pause. Wir [-wandern] gern, [+sagte] Nora. Dann [+regnete] es plötzlich."]
        ] },
        { t: "mehrfach", a: "Welche Formen sind richtig gebildet? (mehrere Antworten)", i: [
          ["warten, Präteritum", ["ich wartete", "ich wartte", "wir warteten", "du wartetest"], [0, 2, 3]],
          ["einkaufen, Präteritum", ["ich kaufte ein", "ich einkaufte", "wir kauften ein", "er kaufte ein"], [0, 2, 3]],
          ["öffnen, Präteritum", ["sie öffnete", "sie öffnte", "ihr öffnetet", "wir öffneten"], [0, 2, 3]],
          ["telefonieren, Präteritum", ["ich telefonierte", "du telefoniertest", "er telefonierete", "sie telefonierten"], [0, 1, 3]]
        ] }
      ]
    }
  });

  U("sp-praet2", "rgramm", "Präteritum 2: unregelmässige Verben", "ging, kam, sah, schrieb: Bei den unregelmässigen Verben ändert sich der Stammvokal. Diese Formen musst du lernen.", {
    1: {
      regel: "Bei den unregelmässigen (starken) Verben ändert sich im Präteritum der Wortstamm, oft der Vokal: gehen → ging, kommen → kam, sehen → sah, schreiben → schrieb.\n\nBei «ich» und «er/sie/es» gibt es keine Endung: ich ging, er ging.\n\nIn der Schweiz schreibt man ss statt ß: essen → ass, sitzen → sass.",
      bsp: [["gehen", "ich ging"], ["kommen", "er kam"], ["sehen", "sie sah"], ["essen", "ich ass"]],
      aufg: [
        { t: "paare", a: "Wähle zu jedem Verb die Präteritumform (ich / er).", o: ["fand", "las", "ging", "trank", "kam", "schrieb", "sah", "fuhr"], i: [
          ["gehen", 2], ["kommen", 4], ["sehen", 6], ["fahren", 7], ["schreiben", 5], ["lesen", 1], ["trinken", 3], ["finden", 0]
        ] },
        { t: "luecke", a: "Setze das Verb im Präteritum ein (ich / er / sie).", i: [
          ["Gestern {} ich früh ins Bett. (gehen)", "ging"],
          ["Er {} eine Nachricht. (schreiben)", "schrieb"],
          ["Sie {} mit dem Zug nach Zürich. (fahren)", "fuhr"],
          ["Ich {} einen Apfel. (essen)", "ass"],
          ["Lara {} ein spannendes Buch. (lesen)", "las"],
          ["Der Bus {} zu spät. (kommen)", "kam"],
          ["Ich {} einen Film. (sehen)", "sah"],
          ["Er {} ein Glas Wasser. (trinken)", "trank"]
        ] },
        { t: "wahl", a: "Welche Präteritumform ist richtig?", i: [
          ["Gestern {} ich nach Hause.", ["gehte", "ging"], 1],
          ["Sie {} mir ein Geschenk.", ["gab", "gebte"], 0],
          ["Er {} den Ball.", ["nahm", "nehmte"], 0],
          ["Ich {} lange.", ["schlafte", "schlief"], 1],
          ["Der Hund {} schnell.", ["lief", "laufte"], 0],
          ["Wir {} im Garten. (sitzen)", ["sitzten", "sassen"], 1]
        ] }
      ]
    },
    2: {
      regel: "Endungen bei unregelmässigen Verben: ich ging, du gingst, er/sie/es ging, wir gingen, ihr gingt, sie gingen.\n\nRegelmässig oder unregelmässig? Ändert sich der Stamm (singen → sang), ist das Verb unregelmässig. Bleibt er gleich und kommt -te dazu (spielen → spielte), ist es regelmässig.",
      bsp: [["du", "du gingst, du kamst"], ["wir", "wir gingen, wir kamen"], ["ihr", "ihr gingt, ihr kamt"], ["unregelmässig", "singen → sang"]],
      aufg: [
        { t: "luecke", a: "Setze die passende Präteritumform ein.", i: [
          ["Du {} gestern sehr schnell. (laufen)", "liefst"],
          ["Wir {} um 7 Uhr. (kommen)", "kamen"],
          ["Ihr {} viel Pizza. (essen)", "asst"],
          ["Die Gäste {} lange. (bleiben)", "blieben"],
          ["Du {} mir sehr. (helfen)", "halfst"],
          ["Wir {} unsere Freunde im Park. (treffen)", "trafen"],
          ["Ihr {} ein Lied. (singen)", "sangt"],
          ["Die Kinder {} laut. (rufen)", "riefen"]
        ] },
        { t: "zuordnen", a: "Ist das Verb regelmässig oder unregelmässig?", o: RU, i: [
          ["*spielte* (spielen)", 0],
          ["*sang* (singen)", 1],
          ["*kaufte* (kaufen)", 0],
          ["*fiel* (fallen)", 1],
          ["*wartete* (warten)", 0],
          ["*begann* (beginnen)", 1],
          ["*lernte* (lernen)", 0],
          ["*lag* (liegen)", 1]
        ] },
        { t: "fehler", a: "In jedem Satz ist eine Präteritumform falsch. Tippe sie an.", i: [
          ["Gestern *gehte* ich ins Training.", "ging"],
          ["Er *schreibte* einen langen Brief.", "schrieb"],
          ["Wir *fahrten* mit dem Velo zur Schule.", "fuhren"],
          ["Du *kamt* zu spät.", "kamst"],
          ["Sie *findete* ihren Schlüssel nicht.", "fand"],
          ["Ich *trinkte* einen Tee.", "trank"]
        ] }
      ]
    },
    3: {
      regel: "Weitere wichtige unregelmässige Verben: fallen → fiel, beginnen → begann, liegen → lag, stehen → stand, tun → tat, ziehen → zog, fliegen → flog, verlieren → verlor, vergessen → vergass, werden → wurde, schliessen → schloss, sprechen → sprach.\n\nTrennbare unregelmässige Verben: anfangen → Das Spiel fing an. aufstehen → Ich stand früh auf.",
      bsp: [["aufstehen", "Ich stand um 6 Uhr auf."], ["anfangen", "Die Schule fing an."], ["vergessen", "Er vergass sein Heft."]],
      aufg: [
        { t: "umformen", a: "Schreibe den Satz im Präteritum.", i: [
          ["Ich stehe um 6 Uhr auf.", "Präteritum", "Ich stand um 6 Uhr auf."],
          ["Das Spiel fängt um 15 Uhr an.", "Präteritum", "Das Spiel fing um 15 Uhr an."],
          ["Er vergisst sein Turnzeug.", "Präteritum", "Er vergass sein Turnzeug."],
          ["Wir fliegen nach Spanien.", "Präteritum", "Wir flogen nach Spanien."],
          ["Sie spricht mit der Lehrerin.", "Präteritum", "Sie sprach mit der Lehrerin."],
          ["Die Kinder ziehen ihre Jacken an.", "Präteritum", "Die Kinder zogen ihre Jacken an."]
        ] },
        { t: "markieren", a: "Tippe alle unregelmässigen Verben im Präteritum an.", i: [
          ["Ein schlechter Tag", "Am Morgen [+verlor] Jan seinen Schlüssel. Er [-suchte] überall. Dann [+fand] er ihn unter dem Bett. Er [+lief] zum Bahnhof, aber der Zug [+fuhr] gerade ab. Er [-wartete] zehn Minuten."],
          ["Im Schwimmbad", "Wir [+gingen] ins Schwimmbad. Mira [+sprang] vom Dreimeterbrett. Ich [-kaufte] ein Glace. Später [+lagen] wir in der Sonne und [+tranken] Eistee."]
        ] },
        { t: "luecke", a: "Setze die richtige Präteritumform ein.", i: [
          ["Das Glas {} auf den Boden. (fallen)", "fiel"],
          ["Der Film {} um 20 Uhr. (beginnen)", "begann"],
          ["Ich {} neben der Tür. (stehen)", "stand"],
          ["Es {} langsam dunkel. (werden)", "wurde"],
          ["Du {} das Fenster. (schliessen)", "schlossest", "schlosst"],
          ["Ihr {} nichts. (tun)", "tatet"]
        ].map(x => x.length > 3 ? [x[0], [x[1], x[2]]] : x) }
      ]
    }
  });

  U("sp-praet3", "rgramm", "Präteritum 3: sein, haben, Modalverben, Mischverben", "war, hatte, konnte, musste, dachte, brachte: Die wichtigsten Präteritumformen auch für das Sprechen.", {
    1: {
      regel: "Diese Formen braucht man auch beim Sprechen sehr oft:\nsein → ich war, du warst, er war, wir waren, ihr wart, sie waren.\nhaben → ich hatte, du hattest, er hatte, wir hatten, ihr hattet, sie hatten.\n\nModalverben verlieren im Präteritum den Umlaut: können → konnte, müssen → musste, dürfen → durfte, mögen → mochte. Dazu: wollen → wollte, sollen → sollte.",
      bsp: [["sein", "ich war, wir waren"], ["haben", "ich hatte, wir hatten"], ["können", "ich konnte"], ["müssen", "er musste"]],
      aufg: [
        { t: "wahl", a: "«war» oder «hatte»? Wähle die passende Form.", i: [
          ["Gestern {} ich krank.", ["war", "hatte"], 0],
          ["Wir {} keine Zeit.", ["waren", "hatten"], 1],
          ["Das Wetter {} schön.", ["war", "hatte"], 0],
          ["Du {} Glück.", ["warst", "hattest"], 1],
          ["Ihr {} sehr müde.", ["wart", "hattet"], 0],
          ["Sie {} Hunger.", ["waren", "hatten"], 1],
          ["Ich {} am Montag im Lager.", ["war", "hatte"], 0],
          ["Er {} einen Termin beim Arzt.", ["war", "hatte"], 1]
        ] },
        { t: "luecke", a: "Setze das Modalverb im Präteritum ein.", i: [
          ["Ich {} nicht kommen. (können)", "konnte"],
          ["Er {} früh aufstehen. (müssen)", "musste"],
          ["Wir {} länger bleiben. (dürfen)", "durften"],
          ["Sie {} ein Eis. (wollen)", "wollte"],
          ["Du {} das Zimmer aufräumen. (sollen)", "solltest"],
          ["Ich {} Spinat nicht. (mögen)", "mochte"],
          ["Ihr {} sehr gut singen. (können)", "konntet"],
          ["Die Lernenden {} Sicherheitsschuhe tragen. (müssen)", "mussten"]
        ] }
      ]
    },
    2: {
      regel: "Mischverben ändern den Stamm wie unregelmässige Verben, bekommen aber die Endung -te wie regelmässige Verben:\ndenken → dachte, bringen → brachte, wissen → wusste, kennen → kannte, rennen → rannte, nennen → nannte, senden → sandte (oder sendete).",
      bsp: [["denken", "ich dachte"], ["bringen", "er brachte"], ["wissen", "sie wusste"], ["kennen", "wir kannten"]],
      aufg: [
        { t: "luecke", a: "Setze das Mischverb im Präteritum ein.", i: [
          ["Ich {} an dich. (denken)", "dachte"],
          ["Er {} mir das Buch. (bringen)", "brachte"],
          ["Sie {} die Antwort nicht. (wissen)", "wusste"],
          ["Wir {} den Weg nicht. (kennen)", "kannten"],
          ["Du {} zum Bus. (rennen)", "ranntest"],
          ["Man {} ihn «Ben». (nennen)", "nannte"],
          ["Ihr {} alle Antworten. (wissen)", "wusstet"],
          ["Die Lernenden {} die Pakete ins Lager. (bringen)", "brachten"]
        ] },
        { t: "fehler", a: "In jedem Satz ist eine Form falsch. Tippe sie an.", i: [
          ["Ich *denkte* lange nach.", "dachte"],
          ["Er *bringte* Brötchen mit.", "brachte"],
          ["Wir *wissten* die Lösung.", "wussten"],
          ["Sie *könnte* gestern nicht kommen.", "konnte"],
          ["Du *müsstest* gestern lange warten.", "musstest"],
          ["Ihr *ward* sehr mutig.", "wart"]
        ] },
        { t: "paare", a: "Wähle zu jedem Verb die Präteritumform.", o: ["brachte", "konnte", "war", "wusste", "hatte", "dachte"], i: [
          ["sein", 2], ["haben", 4], ["denken", 5], ["bringen", 0], ["wissen", 3], ["können", 1]
        ] }
      ]
    },
    3: {
      regel: "Achtung Verwechslung: «konnte» (Präteritum, Vergangenheit) und «könnte» (Konjunktiv, Möglichkeit) sind verschieden. Gestern konnte ich nicht kommen. – Ich könnte morgen kommen.\nGenauso: musste / müsste, durfte / dürfte.\n\nIn einem Bericht stehen alle Verben, die Vergangenes erzählen, im Präteritum.",
      bsp: [["konnte", "Gestern konnte ich nicht."], ["könnte", "Morgen könnte ich vielleicht."], ["musste", "Er musste warten."]],
      aufg: [
        { t: "umformen", a: "Schreibe den Satz im Präteritum.", i: [
          ["Ich bin im Lager und habe viel Arbeit.", "Präteritum", "Ich war im Lager und hatte viel Arbeit."],
          ["Wir müssen die Pakete zählen.", "Präteritum", "Wir mussten die Pakete zählen."],
          ["Er weiss die Antwort.", "Präteritum", "Er wusste die Antwort."],
          ["Sie kann den Stapler nicht fahren.", "Präteritum", "Sie konnte den Stapler nicht fahren."],
          ["Du bringst die Lieferung zur Rampe.", "Präteritum", "Du brachtest die Lieferung zur Rampe."],
          ["Ihr dürft früher gehen.", "Präteritum", "Ihr durftet früher gehen."]
        ] },
        { t: "wahl", a: "Präteritum oder Möglichkeit? Wähle die passende Form.", i: [
          ["Gestern {} ich leider nicht kommen.", ["konnte", "könnte"], 0],
          ["Morgen {} ich vielleicht helfen.", ["konnte", "könnte"], 1],
          ["Letzte Woche {} er jeden Tag früh aufstehen.", ["musste", "müsste"], 0],
          ["Eigentlich {} ich mehr lernen.", ["musste", "müsste"], 1],
          ["Als Kind {} ich lange aufbleiben.", ["durfte", "dürfte"], 0],
          ["Das {} schwierig werden.", ["durfte", "dürfte"], 1]
        ] },
        { t: "mehrfach", a: "Welche Formen sind richtig? (mehrere Antworten)", i: [
          ["sein, Präteritum", ["ich war", "wir waren", "ihr ward", "du warst"], [0, 1, 3]],
          ["denken, Präteritum", ["ich dachte", "ich denkte", "wir dachten", "sie dachten"], [0, 2, 3]],
          ["können, Präteritum", ["ich konnte", "du konntest", "er könnte", "wir konnten"], [0, 1, 3]],
          ["wissen, Präteritum", ["er wusste", "er wisste", "ihr wusstet", "sie wussten"], [0, 2, 3]]
        ] },
        { t: "markieren", a: "Tippe alle Verben im Präteritum an.", i: [
          ["Mein erster Schnuppertag", "Ich [+war] sehr nervös. Ich [+wusste] nicht, was mich erwartet. Mein Betreuer [+hatte] viel Geduld. Ich [+durfte] Pakete scannen und [+brachte] sie ins Regal. Ich [-würde] gern wieder kommen."]
        ] }
      ]
    }
  });

  // ------------------------------------------------------- PRÄTERITUM 4–6: mehr unregelmässige Verben
  const VG1 = ["ei → ie (bleiben → blieb)", "ei → i (reiten → ritt)", "ie → o (fliegen → flog)"];
  const VG2 = ["i → a (singen → sang)", "e → a (sprechen → sprach)", "a → u (fahren → fuhr)", "→ ie / i (fallen → fiel)"];
  U("sp-praet4", "rgramm", "Präteritum 4: Verbgruppen", "bleiben → blieb, fliegen → flog, singen → sang: Viele unregelmässige Verben ändern den Vokal nach dem gleichen Muster. Wer die Gruppen kennt, lernt schneller.", {
    1: {
      regel: "Viele unregelmässige Verben bilden Gruppen mit dem gleichen Muster.\n\nGruppe ei → ie: bleiben → blieb, schreiben → schrieb, steigen → stieg, schweigen → schwieg, scheinen → schien, leihen → lieh.\n\nGruppe ei → i: reiten → ritt, beissen → biss, greifen → griff, schneiden → schnitt, streiten → stritt, pfeifen → pfiff.\n\nGruppe ie → o: fliegen → flog, ziehen → zog, frieren → fror, verlieren → verlor, schieben → schob, bieten → bot, riechen → roch, schliessen → schloss.",
      bsp: [["ei → ie", "schreiben → schrieb"], ["ei → i", "schneiden → schnitt"], ["ie → o", "fliegen → flog"]],
      aufg: [
        { t: "paare", a: "Wähle zu jedem Verb die Präteritumform (ich / er).", o: ["blieb", "stieg", "schien", "ritt", "biss", "flog", "zog", "verlor"], i: [
          ["bleiben", 0], ["steigen", 1], ["scheinen", 2], ["reiten", 3], ["beissen", 4], ["fliegen", 5], ["ziehen", 6], ["verlieren", 7]
        ] },
        { t: "zuordnen", a: "Zu welcher Gruppe gehört das Verb?", o: VG1, i: [
          ["*schreiben* → schrieb", 0], ["*greifen* → griff", 1], ["*frieren* → fror", 2], ["*schweigen* → schwieg", 0],
          ["*schneiden* → schnitt", 1], ["*schieben* → schob", 2], ["*leihen* → lieh", 0], ["*pfeifen* → pfiff", 1]
        ] },
        { t: "wahl", a: "Welche Präteritumform ist richtig?", i: [
          ["Die Sonne {} den ganzen Tag. (scheinen)", ["scheinte", "schien", "schon"], 1],
          ["Der Vogel {} über das Dach. (fliegen)", ["fliegte", "flug", "flog"], 2],
          ["Ich {} auf den Turm. (steigen)", ["stieg", "steigte", "stog"], 0],
          ["Der Hund {} mich ins Bein. (beissen)", ["beisste", "biss", "bass"], 1],
          ["Sie {} die Tür hinter sich. (schliessen)", ["schloss", "schliesste", "schliss"], 0],
          ["Er {} das Brot in Scheiben. (schneiden)", ["schneidete", "schnied", "schnitt"], 2],
          ["Ich {} meine Mütze im Bus. (verlieren)", ["verlierte", "verlor", "verlar"], 1],
          ["Wir {} lange im Schnee. (frieren)", ["froren", "frierten", "frieren"], 0]
        ] },
        { t: "luecke", a: "Setze das Verb im Präteritum ein (ich / er / sie).", i: [
          ["Leon {} eine Nachricht an seine Mutter. (schreiben)", "schrieb"],
          ["Ich {} am Wochenende zu Hause. (bleiben)", "blieb"],
          ["Die Lehrerin {} laut. (pfeifen)", "pfiff"],
          ["Mein Bruder {} mir sein Velo. (leihen)", "lieh"],
          ["Die Suppe {} sehr gut. (riechen)", "roch"],
          ["Er {} den Wagen in die Garage. (schieben)", "schob"],
          ["Die Firma {} mir eine Lehrstelle an. (bieten)", "bot"],
          ["Sie {} nach dem Seil. (greifen)", "griff"]
        ] }
      ]
    },
    2: {
      regel: "Zwei weitere grosse Gruppen:\n\nGruppe i → a: singen → sang, trinken → trank, finden → fand, springen → sprang, beginnen → begann, schwimmen → schwamm, gewinnen → gewann, sinken → sank, klingen → klang, stinken → stank, sitzen → sass, bitten → bat.\n\nGruppe e → a: sprechen → sprach, helfen → half, nehmen → nahm, treffen → traf, werfen → warf, geben → gab, lesen → las, sehen → sah, essen → ass, vergessen → vergass, stehlen → stahl, brechen → brach.\n\nAchtung: schwimmen → schwamm (nicht «schwomm»).",
      bsp: [["i → a", "gewinnen → gewann"], ["e → a", "werfen → warf"], ["Schweiz", "essen → ass, sitzen → sass"]],
      aufg: [
        { t: "paare", a: "Wähle zu jedem Verb die Präteritumform (ich / er).", o: ["sprang", "schwamm", "gewann", "sank", "warf", "half", "stahl", "brach"], i: [
          ["springen", 0], ["schwimmen", 1], ["gewinnen", 2], ["sinken", 3], ["werfen", 4], ["helfen", 5], ["stehlen", 6], ["brechen", 7]
        ] },
        { t: "zuordnen", a: "Zu welcher Gruppe gehört das Verb?", o: VG2.slice(0, 2), i: [
          ["*trinken* → trank", 0], ["*treffen* → traf", 1], ["*klingen* → klang", 0], ["*nehmen* → nahm", 1],
          ["*beginnen* → begann", 0], ["*geben* → gab", 1], ["*finden* → fand", 0], ["*vergessen* → vergass", 1]
        ] },
        { t: "wahl", a: "Welche Präteritumform ist richtig?", i: [
          ["Mia {} 50 Meter in zwei Minuten. (schwimmen)", ["schwomm", "schwamm", "schwimmte"], 1],
          ["Unsere Mannschaft {} das Spiel. (gewinnen)", ["gewann", "gewinnte", "gewonn"], 0],
          ["Der Abfall {} fürchterlich. (stinken)", ["stinkte", "stunk", "stank"], 2],
          ["Er {} den Ball über den Zaun. (werfen)", ["warf", "werfte", "wurf"], 0],
          ["Jemand {} mein Handy. (stehlen)", ["stehlte", "stahl", "stohl"], 1],
          ["Ich {} meinen Freund um Hilfe. (bitten)", ["bittete", "bot", "bat"], 2],
          ["Das Schiff {} langsam. (sinken)", ["sank", "sinkte", "sunk"], 0],
          ["Der Ast {} unter dem Schnee. (brechen)", ["brechte", "brach", "brich"], 1]
        ] },
        { t: "luecke", a: "Setze die richtige Präteritumform ein.", i: [
          ["Wir {} im Chor. (singen)", "sangen"],
          ["Die Kinder {} ins Wasser. (springen)", "sprangen"],
          ["Ich {} meinen Schlüssel unter dem Sofa. (finden)", "fand"],
          ["Der Unterricht {} um 7.30 Uhr. (beginnen)", "begann"],
          ["Meine Eltern {} mit der Lehrerin. (sprechen)", "sprachen"],
          ["Sie {} mir beim Umzug. (helfen)", "half"],
          ["Er {} seine Hausaufgaben. (vergessen)", "vergass"],
          ["Wir {} uns vor dem Kino. (treffen)", "trafen"]
        ] },
        { t: "fehler", a: "In jedem Satz ist eine Präteritumform falsch. Tippe sie an.", i: [
          ["Lina *schwomm* bis zur Insel.", "schwamm"],
          ["Er *nehmte* den letzten Bus.", "nahm"],
          ["Wir *trinkten* kalten Tee.", "tranken"],
          ["Der Dieb *stehlte* ein Velo.", "stahl"],
          ["Ich *sitzte* ganz hinten im Bus.", "sass"],
          ["Sie *gebte* mir ihre Nummer.", "gab"]
        ] }
      ]
    },
    3: {
      regel: "Gruppe a → u: fahren → fuhr, tragen → trug, schlagen → schlug, waschen → wusch, wachsen → wuchs, laden → lud.\n\nGruppe → ie / i: fallen → fiel, halten → hielt, lassen → liess, schlafen → schlief, raten → riet, laufen → lief, rufen → rief, heissen → hiess, stossen → stiess, fangen → fing, hängen → hing.\n\nNicht jedes Verb passt in eine Gruppe. Einige musst du einzeln lernen: gehen → ging, stehen → stand, tun → tat, sein → war, werden → wurde, kommen → kam.",
      bsp: [["a → u", "tragen → trug"], ["→ ie", "halten → hielt"], ["einzeln", "gehen → ging, tun → tat"]],
      aufg: [
        { t: "zuordnen", a: "Zu welcher Gruppe gehört das Verb?", o: VG2, i: [
          ["*waschen* → wusch", 2], ["*halten* → hielt", 3], ["*werfen* → warf", 1], ["*sinken* → sank", 0],
          ["*wachsen* → wuchs", 2], ["*rufen* → rief", 3], ["*laden* → lud", 2], ["*lassen* → liess", 3],
          ["*stehlen* → stahl", 1], ["*stinken* → stank", 0]
        ] },
        { t: "wahl", a: "Welche Präteritumform ist richtig?", i: [
          ["Der Baum {} sehr schnell. (wachsen)", ["wachste", "wuchs", "wichs"], 1],
          ["Er {} die schwere Kiste in den Keller. (tragen)", ["trug", "tragte", "trag"], 0],
          ["Ich {} mir die Hände. (waschen)", ["waschte", "wisch", "wusch"], 2],
          ["Wie {} deine erste Lehrerin? (heissen)", ["hiess", "heisste", "huss"], 0],
          ["Sie {} das Fenster offen. (lassen)", ["lasste", "liess", "lass"], 1],
          ["Der Torhüter {} jeden Ball. (fangen)", ["fangte", "fung", "fing"], 2],
          ["Das Bild {} schief an der Wand. (hängen)", ["hing", "hang", "hängte"], 0],
          ["Mein Herz {} schnell. (schlagen)", ["schlagte", "schlug", "schlog"], 1]
        ] },
        { t: "luecke", a: "Setze die richtige Präteritumform ein.", i: [
          ["Wir {} alle Kisten in den Lastwagen. (laden)", "luden"],
          ["Das Kind {} vom Stuhl. (fallen)", "fiel"],
          ["Der Bus {} direkt vor der Schule. (halten)", "hielt"],
          ["Ich {} bis 10 Uhr. (schlafen)", "schlief"],
          ["Die Zuschauer {} laut «Tor!». (rufen)", "riefen"],
          ["Er {} mit dem Kopf an die Tür. (stossen)", "stiess"],
          ["Sie {} die richtige Antwort. (raten)", "riet"],
          ["Ihr {} viel zu schnell. (fahren)", "fuhrt"]
        ] },
        { t: "umformen", a: "Schreibe den Satz im Präteritum.", i: [
          ["Der Mechaniker wäscht das Auto.", "Präteritum", "Der Mechaniker wusch das Auto."],
          ["Ich trage einen neuen Pullover.", "Präteritum", "Ich trug einen neuen Pullover."],
          ["Die Kinder laufen in den Wald.", "Präteritum", "Die Kinder liefen in den Wald."],
          ["Er lässt seinen Hund frei.", "Präteritum", "Er liess seinen Hund frei."],
          ["Wir halten an der Ampel.", "Präteritum", "Wir hielten an der Ampel."],
          ["Sie fängt den Ball.", "Präteritum", "Sie fing den Ball."]
        ] },
        { t: "mehrfach", a: "Welche Formen sind richtig? (mehrere Antworten)", i: [
          ["Präteritum von «fahren»", ["ich fuhr", "wir fuhren", "er fahrte", "ihr fuhrt"], [0, 1, 3]],
          ["Präteritum von «halten»", ["sie hielt", "wir hielten", "er haltete", "ich hielt"], [0, 1, 3]],
          ["Präteritum von «schwimmen»", ["ich schwamm", "er schwomm", "wir schwammen", "sie schwammen"], [0, 2, 3]],
          ["Präteritum von «tragen»", ["er tragte", "ich trug", "wir trugen", "sie trug"], [1, 2, 3]]
        ] }
      ]
    }
  });

  U("sp-praet5", "rgramm", "Präteritum 5: du, wir, ihr", "du gingst, wir gingen, ihr gingt: Auch bei den unregelmässigen Verben brauchen du, wir, ihr und sie (Plural) eine Endung.", {
    1: {
      regel: "Bei «ich» und «er/sie/es» hat das unregelmässige Präteritum keine Endung: ich kam, er kam.\n\nBei «wir» und «sie» (Plural) kommt -en dazu: wir kamen, sie kamen.\n\nBeispiel gehen: ich ging, er ging, wir gingen, sie gingen.",
      bsp: [["ich / er", "ich fand, er fand"], ["wir / sie", "wir fanden, sie fanden"]],
      aufg: [
        { t: "wahl", a: "Welche Form passt?", i: [
          ["Wir {} gestern ins Kino. (gehen)", ["ging", "gingen", "gingt"], 1],
          ["Meine Freunde {} zu spät. (kommen)", ["kamen", "kam", "kamt"], 0],
          ["Ich {} das Buch in zwei Tagen. (lesen)", ["lasen", "las", "laste"], 1],
          ["Die Schüler {} einen Aufsatz. (schreiben)", ["schrieb", "schrieben", "schreibten"], 1],
          ["Er {} um 6 Uhr auf. (stehen)", ["standen", "stand", "stehte"], 1],
          ["Wir {} Pizza. (essen)", ["assen", "ass", "essten"], 0],
          ["Sie (Plural) {} ein Tor. (schiessen)", ["schoss", "schossen", "schiessten"], 1],
          ["Ich {} meinen Grosseltern. (helfen)", ["half", "halfen", "helfte"], 0]
        ] },
        { t: "luecke", a: "Setze die Form mit «wir» oder «sie» (Plural) ein.", i: [
          ["Wir {} mit dem Zug nach Bern. (fahren)", "fuhren"],
          ["Die Kinder {} im Garten. (spielen – Achtung, regelmässig!)", "spielten"],
          ["Wir {} sehr gut. (schlafen)", "schliefen"],
          ["Die Gäste {} Kaffee. (trinken)", "tranken"],
          ["Wir {} lange vor der Tür. (stehen)", "standen"],
          ["Meine Eltern {} mir ein Velo. (geben)", "gaben"],
          ["Wir {} den Weg nicht. (finden)", "fanden"],
          ["Die Vögel {} nach Süden. (fliegen)", "flogen"]
        ] },
        { t: "paare", a: "Welche Form gehört zu «wir»?", o: ["wir sahen", "wir nahmen", "wir liefen", "wir riefen", "wir sangen", "wir blieben", "wir zogen", "wir trugen"], i: [
          ["sehen", 0], ["nehmen", 1], ["laufen", 2], ["rufen", 3], ["singen", 4], ["bleiben", 5], ["ziehen", 6], ["tragen", 7]
        ] },
        { t: "fehler", a: "In jedem Satz ist eine Form falsch. Tippe sie an.", i: [
          ["Wir *ging* zusammen nach Hause.", "gingen"],
          ["Die Spieler *kam* aus der Garderobe.", "kamen"],
          ["Meine Schwestern *sah* einen Film.", "sahen"],
          ["Wir *fand* den Ausgang nicht.", "fanden"],
          ["Die Lernenden *schrieb* einen Test.", "schrieben"],
          ["Wir *trank* viel Wasser.", "tranken"]
        ] }
      ]
    },
    2: {
      regel: "Bei «du» kommt -st dazu, bei «ihr» -t:\n\ngehen: du gingst, ihr gingt\nkommen: du kamst, ihr kamt\nfinden: du fandest, ihr fandet (nach d oder t ein e einschieben)\n\nÜberblick: ich ging, du gingst, er/sie/es ging, wir gingen, ihr gingt, sie gingen.",
      bsp: [["du", "du kamst, du fuhrst"], ["ihr", "ihr kamt, ihr fuhrt"], ["mit e", "du fandest, ihr standet"]],
      aufg: [
        { t: "wahl", a: "Welche Form passt?", i: [
          ["Du {} gestern nicht im Training. (sein)", ["warst", "wart", "waren"], 0],
          ["Ihr {} viel zu spät. (kommen)", ["kamst", "kamt", "kamen"], 1],
          ["{} du die Nachricht? (lesen)", ["Las", "Lasest", "Lasen"], 1],
          ["Ihr {} mit dem Bus. (fahren)", ["fuhrt", "fuhrst", "fuhren"], 0],
          ["Du {} das Spiel. (gewinnen)", ["gewannt", "gewannst", "gewann"], 1],
          ["Ihr {} laut. (singen)", ["sangt", "sangst", "singtet"], 0],
          ["Du {} lange am Telefon. (sprechen)", ["sprachst", "spracht", "sprechtest"], 0],
          ["Ihr {} eure Jacken. (vergessen)", ["vergasst", "vergasset", "vergesstet"], 0]
        ] },
        { t: "luecke", a: "Setze die Form mit «du» ein.", i: [
          ["Du {} sehr schnell. (laufen)", "liefst"],
          ["Du {} den ganzen Nachmittag. (schlafen)", "schliefst"],
          ["Du {} mir einen Brief. (schreiben)", "schriebst"],
          ["Du {} den Ball ins Tor. (werfen)", "warfst"],
          ["Du {} deinen Freund im Park. (sehen)", "sahst"],
          ["Du {} die schwere Tasche. (tragen)", "trugst"],
          ["Du {} uns zum Essen ein. (laden)", "ludst", "ludest"],
          ["Du {} deinen Schlüssel. (finden)", "fandest", "fandst"]
        ].map(x => x.length > 2 ? [x[0], x.slice(1)] : x) },
        { t: "luecke", a: "Setze die Form mit «ihr» ein.", i: [
          ["Ihr {} lange im Wasser. (bleiben)", "bliebt"],
          ["Ihr {} viel Saft. (trinken)", "trankt"],
          ["Ihr {} ins Kino. (gehen)", "gingt"],
          ["Ihr {} eurer Mutter. (helfen)", "halft"],
          ["Ihr {} Fussball. (spielen – regelmässig!)", "spieltet"],
          ["Ihr {} nach Italien. (fliegen)", "flogt"],
          ["Ihr {} zu früh. (kommen)", "kamt"],
          ["Ihr {} die Tür. (schliessen)", "schlosst"]
        ] },
        { t: "zuordnen", a: "Welche Person passt zur Form?", o: ["du", "ihr", "wir / sie (Plural)"], i: [
          ["*gingst*", 0], ["*fuhrt*", 1], ["*sahen*", 2], ["*nahmst*", 0],
          ["*sprangt*", 1], ["*riefen*", 2], ["*bliebst*", 0], ["*trugt*", 1]
        ] },
        { t: "fehler", a: "In jedem Satz ist eine Form falsch. Tippe sie an.", i: [
          ["Du *kamt* gestern sehr spät nach Hause.", "kamst"],
          ["Ihr *fuhrst* mit dem Velo zum See.", "fuhrt"],
          ["Du *gingtest* allein in die Stadt.", "gingst"],
          ["Ihr *nahmen* den falschen Weg.", "nahmt"],
          ["Du *sah* den Unfall genau.", "sahst"],
          ["Ihr *schriebtet* sehr schön.", "schriebt"]
        ] }
      ]
    },
    3: {
      regel: "Alle Personen bei schwierigen Verben:\n\nwerden: ich wurde, du wurdest, er wurde, wir wurden, ihr wurdet, sie wurden\ntun: ich tat, du tatest, er tat, wir taten, ihr tatet, sie taten\nstehen: ich stand, du standest, er stand, wir standen, ihr standet, sie standen\nbitten: ich bat, du batest, er bat, wir baten, ihr batet, sie baten\n\nNach d oder t steht bei du und ihr ein e: du fandest, ihr fandet, du batest, ihr batet.",
      bsp: [["werden", "du wurdest, ihr wurdet"], ["tun", "du tatest, ihr tatet"], ["bitten", "du batest, ihr batet"]],
      aufg: [
        { t: "luecke", a: "Setze die richtige Form ein.", i: [
          ["Du {} immer müder. (werden)", "wurdest"],
          ["Ihr {} mir sehr leid. (tun)", "tatet"],
          ["Wir {} den Lehrer um Hilfe. (bitten)", "baten"],
          ["Du {} ganz vorne in der Reihe. (stehen)", ["standest", "standst"]],
          ["Ihr {} euer Handy wieder. (finden)", "fandet"],
          ["Ihr {} krank. (werden)", "wurdet"],
          ["Du {} so, als ob nichts wäre. (tun)", ["tatest", "tatst"]],
          ["Ihr {} vor dem Eingang. (stehen)", "standet"]
        ] },
        { t: "umformen", a: "Schreibe den Satz im Präteritum.", i: [
          ["Du fährst mit dem Zug.", "Präteritum", "Du fuhrst mit dem Zug."],
          ["Ihr esst im Restaurant.", "Präteritum", "Ihr asst im Restaurant."],
          ["Wir lesen die Zeitung.", "Präteritum", "Wir lasen die Zeitung."],
          ["Du stehst früh auf.", "Präteritum", "Du standest früh auf."],
          ["Ihr kommt mit.", "Präteritum", "Ihr kamt mit."],
          ["Du nimmst den Bus.", "Präteritum", "Du nahmst den Bus."]
        ] },
        { t: "mehrfach", a: "Welche Formen sind richtig? (mehrere Antworten)", i: [
          ["Präteritum von «gehen»", ["du gingst", "ihr gingt", "du gingest", "wir gingen"], [0, 1, 3]],
          ["Präteritum von «finden»", ["du fandest", "ihr fandet", "du fundest", "sie fanden"], [0, 1, 3]],
          ["Präteritum von «werden»", ["du wurdest", "ihr wurdet", "du wurst", "wir wurden"], [0, 1, 3]],
          ["Präteritum von «kommen»", ["ihr kamt", "du kamst", "ihr kamet", "sie kamen"], [0, 1, 3]]
        ] },
        { t: "wahl", a: "Welche Form passt?", i: [
          ["Warum {} ihr mich nicht an? (anrufen)", ["rieft", "riefen", "ruftet"], 0],
          ["Wann {} ihr in Bern an? (ankommen)", ["kamt", "kamen", "kamst"], 0],
          ["Du {} das Licht aus. (ausmachen – regelmässig!)", ["machtest", "machst", "mochtest"], 0],
          ["Ihr {} den Film zusammen an. (ansehen)", ["saht", "sahet", "seht"], 0],
          ["Du {} deine Jacke an. (anziehen)", ["zogst", "ziehtest", "zogt"], 0],
          ["Ihr {} um 6 Uhr auf. (aufstehen)", ["standet", "standen", "stehtet"], 0]
        ] }
      ]
    }
  });

  U("sp-praet6", "rgramm", "Präteritum 6: Erzählen", "Geschichten, Berichte und Unfallprotokolle stehen meistens im Präteritum. Hier übst du die unregelmässigen Formen in ganzen Texten.", {
    1: {
      regel: "Wenn wir schriftlich erzählen oder berichten, verwenden wir meistens das Präteritum: Gestern ging ich ins Training. Dort traf ich Lara.\n\nAchte auf die unregelmässigen Verben. Lies die Sätze laut: Was klingt richtig?",
      bsp: [["Geschichte", "Es war einmal ein König. Er hatte drei Töchter."], ["Bericht", "Um 8 Uhr kam der Bus."]],
      aufg: [
        { t: "markieren", a: "Tippe alle unregelmässigen Verben im Präteritum an.", i: [
          ["Der erste Arbeitstag", "Am Montag [+begann] meine Schnupperlehre. Ich [+stand] um 5.30 Uhr auf und [+fuhr] mit dem Bus zur Firma. Der Chef [-begrüsste] mich freundlich. Dann [+zog] ich die Arbeitskleider an."],
          ["Das Fussballspiel", "Unser Team [+lief] auf den Platz. Nach zehn Minuten [+schoss] Elias ein Tor. Alle [-jubelten]. Am Ende [+gewannen] wir 3:1."],
          ["Im Zoo", "Wir [+sahen] einen Elefanten. Er [+trank] Wasser und [+warf] Sand auf seinen Rücken. Die Kinder [-lachten] laut."]
        ] },
        { t: "wahl", a: "Welche Form passt in die Geschichte?", i: [
          ["Es {} einmal ein armer Müller. (sein)", ["war", "wart", "ist"], 0],
          ["Eines Tages {} er in den Wald. (gehen)", ["gehte", "ging", "gang"], 1],
          ["Dort {} er einen kleinen Mann. (treffen)", ["traf", "treffte", "trof"], 0],
          ["Der Mann {} ihm einen goldenen Schlüssel. (geben)", ["gebte", "gab", "geb"], 1],
          ["Der Müller {} den Schlüssel in die Tasche. (stecken – regelmässig!)", ["stak", "steckte", "stuck"], 1],
          ["Dann {} er schnell nach Hause. (laufen)", ["laufte", "lief", "lauf"], 1],
          ["Zu Hause {} er eine Kiste. (finden)", ["fand", "findete", "fund"], 0],
          ["In der Kiste {} viel Gold. (liegen)", ["liegte", "lag", "log"], 1]
        ] },
        { t: "luecke", a: "Setze das Verb im Präteritum ein.", i: [
          ["Am Samstag {} wir an den See. (fahren)", "fuhren"],
          ["Das Wasser {} sehr kalt. (sein)", "war"],
          ["Trotzdem {} ich ins Wasser. (springen)", "sprang"],
          ["Mein Bruder {} lieber am Ufer. (bleiben)", "blieb"],
          ["Er {} ein Buch. (lesen)", "las"],
          ["Am Mittag {} wir Sandwiches. (essen)", "assen"],
          ["Plötzlich {} es zu regnen an. (fangen)", "fing"],
          ["Wir {} schnell nach Hause. (gehen)", "gingen"]
        ] }
      ]
    },
    2: {
      regel: "In einem Bericht stehen die Verben im Präteritum. Bei trennbaren Verben steht der zweite Teil am Satzende: Der Zug fuhr um 7 Uhr ab. Ich stand früh auf.\n\nMöglichst genau erzählen: Wer? Was? Wann? Wo? Wie?",
      bsp: [["abfahren", "Der Zug fuhr ab."], ["einsteigen", "Wir stiegen ein."], ["aussteigen", "Sie stieg aus."]],
      aufg: [
        { t: "luecke", a: "Ein Unfallbericht: Setze das Verb im Präteritum ein.", i: [
          ["Um 16.20 Uhr {} ein Velofahrer die Strasse. (überqueren – regelmässig!)", "überquerte"],
          ["Ein Auto {} zu schnell um die Kurve. (fahren)", "fuhr"],
          ["Der Velofahrer {} auf den Boden. (fallen)", "fiel"],
          ["Eine Frau {} die Polizei an. (anrufen)", "rief"],
          ["Der Krankenwagen {} nach fünf Minuten. (kommen)", "kam"],
          ["Die Sanitäter {} den Mann ins Spital. (bringen)", "brachten"],
          ["Er {} zum Glück nur leicht verletzt. (sein)", "war"],
          ["Die Polizei {} mit allen Zeugen. (sprechen)", "sprach"]
        ] },
        { t: "umformen", a: "Schreibe den Satz im Präteritum (trennbare Verben).", i: [
          ["Der Zug fährt um 7 Uhr ab.", "Präteritum", "Der Zug fuhr um 7 Uhr ab."],
          ["Wir steigen in Zürich aus.", "Präteritum", "Wir stiegen in Zürich aus."],
          ["Ich rufe meine Oma an.", "Präteritum", "Ich rief meine Oma an."],
          ["Das Konzert fängt spät an.", "Präteritum", "Das Konzert fing spät an."],
          ["Sie sieht sehr müde aus.", "Präteritum", "Sie sah sehr müde aus."],
          ["Er nimmt an einem Kurs teil.", "Präteritum", "Er nahm an einem Kurs teil."]
        ] },
        { t: "fehler", a: "In jedem Satz ist eine Präteritumform falsch. Tippe sie an.", i: [
          ["Nach der Schule *gehten* wir in die Stadt.", "gingen"],
          ["Dort *trefften* wir unsere Kollegen.", "trafen"],
          ["Leon *esste* einen Döner.", "ass"],
          ["Dann *fangte* es an zu regnen.", "fing"],
          ["Wir *laufen* schnell zum Bus.", "liefen"],
          ["Ich *komme* um 19 Uhr nach Hause.", "kam"]
        ] },
        { t: "reihe", a: "Bringe die Sätze in die richtige Reihenfolge.", i: [
          ["Mein Morgen", ["Mein Wecker klingelte.", "Ich stand sofort auf.", "Dann ass ich ein Brot.", "Danach ging ich zum Bus.", "Der Bus kam pünktlich."]],
          ["Das Tor", ["Nico bekam den Ball.", "Er lief allein auf das Tor zu.", "Er schoss mit voller Kraft.", "Der Ball flog ins Netz.", "Alle jubelten."]]
        ] }
      ]
    },
    3: {
      regel: "In Texten kommen viele verschiedene unregelmässige Verben vor. Beim Überarbeiten hilft: Jedes Verb einzeln anschauen und fragen: Steht es im Präteritum? Ist die Form richtig?\n\nAchtung, diese Formen werden oft verwechselt: er schlug (nicht schlagte), sie wusch (nicht waschte), er hing (nicht hängte, wenn etwas irgendwo hängt), sie schwamm (nicht schwomm), es roch (nicht riechte).",
      bsp: [["oft falsch", "schwomm → schwamm"], ["oft falsch", "riechte → roch"], ["oft falsch", "schlagte → schlug"]],
      aufg: [
        { t: "fehler", a: "Überarbeite den Text: In jedem Satz ist eine Form falsch. Tippe sie an.", i: [
          ["In der Küche *riechte* es nach Kuchen.", "roch"],
          ["Meine Schwester *waschte* das Geschirr.", "wusch"],
          ["Die Uhr *schlagte* zwölf Mal.", "schlug"],
          ["Ein Bild *hängte* schief an der Wand.", "hing"],
          ["Der Hund *bisste* in den Schuh.", "biss"],
          ["Das Kind *wachste* sehr schnell.", "wuchs"],
          ["Wir *frierten* an der Bushaltestelle.", "froren"],
          ["Der Lehrer *schweigte* einen Moment.", "schwieg"]
        ] },
        { t: "markieren", a: "Tippe alle Verben im Präteritum an, die unregelmässig sind.", i: [
          ["Die Wanderung", "Früh am Morgen [+brachen] wir auf. Der Weg [+stieg] steil an. Bald [+schien] die Sonne und wir [-schwitzten]. Oben [+genossen] wir die Aussicht und [+assen] unser Picknick. Auf dem Rückweg [+verloren] wir fast den Weg."],
          ["Die Prüfung", "Der Lehrer [+gab] jedem ein Blatt. Alle [+schwiegen]. Ich [+las] die erste Aufgabe und [-überlegte] lange. Dann [+schrieb] ich schnell. Nach einer Stunde [-läutete] die Glocke."]
        ] },
        { t: "umformen", a: "Schreibe den Satz im Präteritum.", i: [
          ["Der Wind bläst stark.", "Präteritum", "Der Wind blies stark."],
          ["Die Katze schleicht ums Haus.", "Präteritum", "Die Katze schlich ums Haus."],
          ["Er gräbt ein Loch.", "Präteritum", "Er grub ein Loch."],
          ["Sie giesst die Blumen.", "Präteritum", "Sie goss die Blumen."],
          ["Der Schnee schmilzt.", "Präteritum", "Der Schnee schmolz."],
          ["Wir geniessen die Ferien.", "Präteritum", "Wir genossen die Ferien."]
        ] },
        { t: "wahl", a: "Welche Form ist richtig?", i: [
          ["Der Wind {} mir ins Gesicht. (blasen)", ["blaste", "blies", "blus"], 1],
          ["Der Gärtner {} ein tiefes Loch. (graben)", ["grub", "grabte", "grieb"], 0],
          ["Die Butter {} in der Sonne. (schmelzen)", ["schmelzte", "schmalz", "schmolz"], 2],
          ["Der Dieb {} leise ins Haus. (schleichen)", ["schlich", "schleichte", "schlech"], 0],
          ["Sie {} ein schönes Kleid. (tragen)", ["tragte", "trug", "trieg"], 1],
          ["Wir {} die Ferien am Meer. (geniessen)", ["genossen", "geniessten", "genassen"], 0],
          ["Das Telefon {} lange. (klingeln – regelmässig!)", ["klang", "klingelte", "klung"], 1],
          ["Er {} den Rasen. (giessen)", ["giesste", "goss", "gass"], 1]
        ] }
      ]
    }
  });

  U("sp-praet7", "rgramm", "Präteritum 7: Lückentexte", "Profi-Aufgabe: In den Geschichten fehlen Verben. Finde aus dem Zusammenhang heraus, welches Verb passt, und schreibe es im Präteritum.", {
    1: {
      regel: "Lies zuerst die ganze Geschichte. Überlege dann bei jeder Lücke: Was passiert hier? Welches Verb aus dem Wortkasten passt?\n\nSchreibe das Verb im Präteritum und achte auf die Person: ich ging, er ging, wir gingen.\n\nJedes Verb aus dem Wortkasten brauchst du genau einmal.",
      bsp: [["Wortkasten: fallen", "Das Glas fiel auf den Boden."], ["Wortkasten: kommen", "Die Gäste kamen um 7 Uhr."]],
      aufg: [
        { t: "luecke", a: "Der verlorene Schlüssel. Wortkasten: stehen · greifen · anrufen · kommen · gehen · sehen · liegen · finden", i: [
          ["Am Freitagabend {} Jonas vor seiner Haustür.", "stand"],
          ["Er {} in alle Taschen, aber der Schlüssel war weg.", "griff"],
          ["Also {} er seine Mutter an.", "rief"],
          ["Zwanzig Minuten später {} sie mit dem Auto.", "kam"],
          ["Gemeinsam {} sie zurück zur Bushaltestelle.", "gingen"],
          ["Dort {} Jonas etwas Glänzendes im Gras.", "sah"],
          ["Der Schlüssel {} direkt neben der Bank.", "lag"],
          ["Überglücklich {} Jonas seinen Schlüssel.", "fand"]
        ] },
        { t: "luecke", a: "Ein Tag am See. Wortkasten: scheinen · fahren · springen · schwimmen · essen · trinken · einschlafen · werden", i: [
          ["Am Sonntag {} die Sonne schon früh am Morgen.", "schien"],
          ["Wir {} mit dem Velo an den Pfäffikersee.", "fuhren"],
          ["Mein Bruder {} sofort vom Steg ins Wasser.", "sprang"],
          ["Ich {} bis zur Boje und wieder zurück.", "schwamm"],
          ["Am Mittag {} wir Sandwiches.", "assen"],
          ["Dazu {} wir kalten Eistee.", "tranken"],
          ["Nach dem Essen {} Papa auf dem Badetuch ein.", "schlief"],
          ["Am Abend {} es kühl, und wir fuhren nach Hause.", "wurde"]
        ] },
        { t: "luecke", a: "Die Schnupperlehre. Wortkasten: beginnen · geben · tragen · helfen · sprechen · schreiben · mitnehmen · bekommen", i: [
          ["Meine Schnupperlehre als Schreiner {} am Montag um 7 Uhr.", "begann"],
          ["Der Lehrmeister {} mir eine Schutzbrille und einen Gehörschutz.", "gab"],
          ["Den ganzen Morgen {} ich Holzbretter in die Werkstatt.", "trug"],
          ["Am Nachmittag {} ich einem Lernenden beim Schleifen.", "half"],
          ["In der Pause {} wir über die Berufsschule.", "sprachen"],
          ["Ich {} mir ein paar Notizen in mein Heft.", "schrieb"],
          ["Am Ende des Tages {} ich einen kleinen Holzwürfel mit nach Hause.", "nahm"],
          ["Am Freitag {} ich eine sehr gute Rückmeldung.", "bekam"]
        ] }
      ]
    },
    2: {
      regel: "Jetzt gibt es keinen Wortkasten mehr. In der Klammer steht nur der erste Buchstabe des Verbs.\n\nSo gehst du vor:\n1. Lies den Satz und den Satz davor und danach.\n2. Überlege, was passiert.\n3. Suche ein Verb mit dem richtigen Anfangsbuchstaben.\n4. Schreibe es im Präteritum.",
      bsp: [["Im Zug {} Lea ein Buch. (l)", "Im Zug las Lea ein Buch."], ["Er {} vom Velo. (f)", "Er fiel vom Velo."]],
      aufg: [
        { t: "luecke", a: "Die Klassenreise. Der Buchstabe in der Klammer ist der Anfang des Verbs.", i: [
          ["Am Montagmorgen {} unsere Klasse mit dem Zug nach Luzern. (f)", "fuhr"],
          ["Im Zug {} Lea die ganze Zeit in ihrem Buch. (l)", "las"],
          ["In Luzern {} wir zuerst über die Kapellbrücke. (g)", "gingen"],
          ["Unser Lehrer {} sehr viel über die Geschichte der Stadt. (w)", "wusste"],
          ["Am Mittag {} wir am See unser Picknick. (a)", "assen"],
          ["Plötzlich {} eine Möwe Elias das Sandwich aus der Hand. (r)", "riss"],
          ["Elias {} der Möwe wütend hinterher. (s)", ["sah", "schaute"]],
          ["Um 17 Uhr {} wir müde, aber glücklich in Wetzikon an. (k)", "kamen"]
        ] },
        { t: "luecke", a: "Unfall auf dem Pausenplatz. Der Buchstabe in der Klammer ist der Anfang des Verbs.", i: [
          ["In der grossen Pause {} Noah mit dem Fussball über den Pausenplatz. (r)", "rannte"],
          ["Er {} nicht auf den Boden und stolperte über eine Tasche. (s)", ["sah", "schaute"]],
          ["Noah {} hin und schlug mit dem Knie auf. (f)", "fiel"],
          ["Vor Schmerz {} er laut. (s)", "schrie"],
          ["Eine Lehrerin {} sofort zu ihm. (k)", "kam"],
          ["Sie {} ihm ein Pflaster für das Knie. (g)", "gab"],
          ["Den Rest der Pause {} Noah auf der Bank. (s)", "sass"],
          ["Nach ein paar Tagen {} das Knie wieder gut. (w)", ["wurde", "war"]]
        ] },
        { t: "luecke", a: "Das Vorstellungsgespräch. Der Buchstabe in der Klammer ist der Anfang des Verbs.", i: [
          ["Am Dienstag {} Selin um 13.45 Uhr vor dem Gebäude der Firma. (s)", "stand"],
          ["Sie {} ihre beste Hose und eine schöne Bluse. (t)", "trug"],
          ["Eine Frau vom Personaldienst {} sie ins Büro. (b)", ["brachte", "begleitete"]],
          ["Selin {} gegenüber vom Chef Platz. (n)", "nahm"],
          ["Der Chef {} sie, sich kurz vorzustellen. (b)", "bat"],
          ["Selin {} ruhig und deutlich. (s)", "sprach"],
          ["Nach einer halben Stunde {} das Gespräch zu Ende. (g)", "ging"],
          ["Eine Woche später {} Selin die Zusage für die Lehrstelle. (b)", "bekam"]
        ] }
      ]
    },
    3: {
      regel: "Die schwierigste Stufe: Es gibt keine Hilfe mehr. Du musst selbst herausfinden, welches Verb passt.\n\nOft passen mehrere Verben. Wichtig ist: Das Verb passt zum Inhalt, steht im Präteritum und hat die richtige Form für die Person.\n\nTipp: Lies die Geschichte zuerst einmal ganz durch. Achte auf Wörter wie «an», «auf», «ein» oder «zu» am Satzende. Sie gehören oft zum Verb (rief … an).",
      bsp: [["Er {} die Tür hinter sich zu.", "machte, schloss, zog, knallte"], ["Das Kind {} laut.", "schrie, rief, lachte, weinte"]],
      aufg: [
        { t: "luecke", a: "Ein seltsamer Morgen. Setze ein passendes Verb im Präteritum ein. Mehrere Lösungen sind möglich.", i: [
          ["Als ich am Samstag aufwachte, {} es draussen noch ganz dunkel.", ["war", "blieb"]],
          ["Ich {} aus dem Bett und ging ans Fenster.", ["stieg", "sprang", "kroch", "kam", "rollte", "kletterte", "hüpfte"]],
          ["Auf der Strasse {} ein grosser Lastwagen mit blinkenden Lichtern.", ["stand", "hielt", "parkte", "war", "wartete"]],
          ["Zwei Männer {} schwere Kisten aus dem Laderaum.", ["trugen", "holten", "luden", "hoben", "zogen", "nahmen", "schleppten", "wuchteten"]],
          ["Plötzlich {} eine der Kisten auf den Boden und zerbrach.", ["fiel", "krachte", "stürzte", "knallte", "rutschte", "plumpste", "kippte"]],
          ["Aus der kaputten Kiste {} ein kleiner Hund.", ["sprang", "kam", "lief", "kroch", "rannte", "hüpfte", "schlüpfte", "flitzte"]],
          ["Er {} schnell davon, und die Männer folgten ihm.", ["lief", "rannte", "raste", "flitzte", "sprang", "jagte", "sauste", "eilte"]],
          ["Ich {} mich lachend wieder ins Bett.", ["legte", "warf", "kuschelte"]]
        ] },
        { t: "luecke", a: "Der Stromausfall. Setze ein passendes Verb im Präteritum ein. Mehrere Lösungen sind möglich.", i: [
          ["Mitten im Film {} plötzlich das Licht aus.", "ging"],
          ["Die ganze Wohnung {} dunkel.", ["war", "wurde", "lag", "blieb"]],
          ["Meine kleine Schwester {} vor Schreck laut.", ["schrie", "rief", "kreischte", "weinte", "heulte", "quietschte"]],
          ["Mama {} eine Taschenlampe in der Küchenschublade.", ["fand", "suchte", "holte", "hatte", "nahm", "fischte"]],
          ["Zusammen {} wir zum Sicherungskasten im Keller.", ["gingen", "liefen", "stiegen", "schlichen", "tasteten", "tappten", "rannten", "eilten"]],
          ["Papa {} den Schalter wieder nach oben.", ["drückte", "schob", "zog", "stellte", "kippte", "klappte", "legte"]],
          ["Sofort {} alle Lampen wieder.", ["brannten", "leuchteten", "funktionierten", "strahlten"]],
          ["Wir {} den Film weiter, als wäre nichts gewesen.", ["schauten", "sahen", "guckten"]]
        ] },
        { t: "luecke", a: "Die verpasste S-Bahn. Setze ein passendes Verb im Präteritum ein. Mehrere Lösungen sind möglich.", i: [
          ["Am Morgen {} mein Wecker nicht.", ["klingelte", "läutete", "ging", "piepste", "funktionierte"]],
          ["Ich {} eine halbe Stunde zu lang.", ["schlief", "döste", "lag"]],
          ["Ohne Frühstück {} ich aus dem Haus.", ["rannte", "lief", "stürmte", "eilte", "ging", "raste", "hetzte", "stürzte", "sprang", "flitzte"]],
          ["Am Bahnhof {} die S-Bahn gerade ab.", "fuhr"],
          ["Ich {} zwanzig Minuten auf die nächste Bahn.", ["wartete"]],
          ["Als ich ins Schulzimmer {}, schauten mich alle an.", ["kam", "trat", "ging", "rannte", "stürmte", "lief", "schlich", "platzte"]],
          ["Die Lehrerin {} nur: «Guten Morgen, schön, dass du auch da bist.»", ["sagte", "meinte", "rief", "sprach", "lachte", "lächelte", "grinste", "bemerkte"]],
          ["Ich {} rot und setzte mich schnell an meinen Platz.", ["wurde", "lief"]]
        ] }
      ]
    }
  });

  U("sp-praet8", "rgramm", "Präteritum 8: Training gemischt", "Regelmässig, unregelmässig und gemischt: Hier trainierst du alle Präteritumformen – auch als Vorbereitung für das Klassenduell.", {
    1: {
      regel: "Regelmässige (schwache) Verben: Stamm + -te. machen → ich machte. Endet der Stamm auf -d oder -t, kommt -ete dazu: arbeiten → er arbeitete.\n\nUnregelmässige (starke) Verben: Der Vokal ändert sich. gehen → ich ging. Bei ich und er/sie/es gibt es keine Endung: ich sah, er sah.\n\nMischverben: Vokalwechsel und trotzdem -te. denken → dachte, bringen → brachte.",
      bsp: [["machen", "ich machte"], ["arbeiten", "er arbeitete"], ["gehen", "ich ging"], ["denken", "ich dachte"]],
      aufg: [
        { t: "tabelle", a: "Konjugiere im Präteritum. Die erste Zeile zeigt dir ein Beispiel.", i: [
          ["spielen", ["spielte", "spieltest", "spielte", "spielten", "spieltet", "spielten"], "regelmässig", [0]],
          ["kaufen", ["kaufte", "kauftest", "kaufte", "kauften", "kauftet", "kauften"], "regelmässig", [0]],
          ["gehen", ["ging", "gingst", "ging", "gingen", "gingt", "gingen"], "unregelmässig", [0]],
          ["sehen", ["sah", "sahst", "sah", "sahen", "saht", "sahen"], "unregelmässig", [0]]
        ] },
        { t: "zuordnen", a: "Ist das Verb regelmässig oder unregelmässig?", o: RU, i: [
          ["*lachte* (lachen)", 0], ["*schwamm* (schwimmen)", 1], ["*wohnte* (wohnen)", 0], ["*trank* (trinken)", 1],
          ["*fragte* (fragen)", 0], ["*griff* (greifen)", 1], ["*zeigte* (zeigen)", 0], ["*brach* (brechen)", 1],
          ["*kochte* (kochen)", 0], ["*stieg* (steigen)", 1], ["*hörte* (hören)", 0], ["*warf* (werfen)", 1]
        ] },
        { t: "paare", a: "Wähle zu jedem Verb die Präteritumform (ich / er).", o: ["ass", "sprach", "nahm", "gab", "lief", "schlief", "blieb", "half"], i: [
          ["essen", 0], ["sprechen", 1], ["nehmen", 2], ["geben", 3], ["laufen", 4], ["schlafen", 5], ["bleiben", 6], ["helfen", 7]
        ] },
        { t: "paare", a: "Wähle zu jedem Verb die Präteritumform (ich / er).", o: ["sass", "stand", "rief", "begann", "vergass", "zog", "wurde", "brachte"], i: [
          ["sitzen", 0], ["stehen", 1], ["rufen", 2], ["beginnen", 3], ["vergessen", 4], ["ziehen", 5], ["werden", 6], ["bringen", 7]
        ] },
        { t: "wahl", a: "Welche Präteritumform ist richtig?", i: [
          ["Gestern {} ich zur Schule. (laufen)", ["laufte", "lief", "lauf"], 1],
          ["Mein Bruder {} vom Velo. (fallen)", ["fiel", "fallte", "fall"], 0],
          ["Sie {} ein schönes Lied. (singen)", ["singte", "sang", "sung"], 1],
          ["Der Junge {} zum Bus. (rennen)", ["rannte", "rennte", "rann"], 0],
          ["Ich {} dir ein Geschenk mit. (bringen)", ["bringte", "brang", "brachte"], 2],
          ["Der Vogel {} über das Haus. (fliegen)", ["fliegte", "flog", "flug"], 1],
          ["Wir {} zusammen Spaghetti. (kochen)", ["kochten", "kochen", "kocht"], 0],
          ["Er {} einen langen Brief. (schreiben)", ["schreibte", "schrieb", "schrub"], 1]
        ] },
        { t: "luecke", a: "Ausflug nach Zürich: Setze das Verb im Präteritum ein.", i: [
          ["Letzten Samstag {} Elif mit dem Zug nach Zürich. (fahren)", "fuhr"],
          ["Am Bahnhof {} sie ihre Cousine. (treffen)", "traf"],
          ["Zusammen {} die beiden in die Altstadt. (gehen)", "gingen"],
          ["Es {} ein bisschen. (regnen)", "regnete"],
          ["In einem Café {} sie heisse Schokolade. (trinken)", "tranken"],
          ["Danach {} Elif ein Geschenk für ihren Bruder. (suchen)", "suchte"],
          ["Sie {} viele Mützen an. (probieren)", "probierte"],
          ["Endlich {} sie die richtige Mütze. (finden)", "fand"],
          ["Am Abend {} der Zug zu spät. (kommen)", "kam"],
          ["Elif {} ihre Mutter an. (rufen)", "rief"]
        ] },
        { t: "fehler", a: "In jedem Satz ist eine Präteritumform falsch. Tippe sie an.", i: [
          ["Gestern *gehte* ich ins Kino.", "ging"],
          ["Er *trinkte* ein Glas Milch.", "trank"],
          ["Sie *schwimmte* im See.", "schwamm"],
          ["Der Hund *beisste* den Briefträger.", "biss"],
          ["Ich *denkte* die ganze Zeit an dich.", "dachte"],
          ["Das Baby *schlafte* zwei Stunden.", "schlief"]
        ] }
      ]
    },
    2: {
      regel: "Auch im Präteritum hat jede Person ihre Endung.\nregelmässig: ich spielte, du spieltest, er spielte, wir spielten, ihr spieltet, sie spielten.\nunregelmässig: ich ging, du gingst, er ging, wir gingen, ihr gingt, sie gingen.\n\nAchtung bei Stämmen auf -d und -t: du fandest, du arbeitetest, ihr wartetet.",
      bsp: [["du", "du spieltest, du gingst"], ["ihr", "ihr spieltet, ihr gingt"], ["-d / -t", "du fandest, ihr wartetet"]],
      aufg: [
        { t: "tabelle", a: "Konjugiere im Präteritum. Fülle alle Personen aus.", i: [
          ["arbeiten", ["arbeitete", "arbeitetest", "arbeitete", "arbeiteten", "arbeitetet", "arbeiteten"]],
          ["warten", ["wartete", "wartetest", "wartete", "warteten", "wartetet", "warteten"]],
          ["wohnen", ["wohnte", "wohntest", "wohnte", "wohnten", "wohntet", "wohnten"]],
          ["fahren", ["fuhr", "fuhrst", "fuhr", "fuhren", "fuhrt", "fuhren"]],
          ["schreiben", ["schrieb", "schriebst", "schrieb", "schrieben", "schriebt", "schrieben"]],
          ["sein", ["war", "warst", "war", "waren", "wart", "waren"]]
        ] },
        { t: "luecke", a: "Setze das Verb im Präteritum ein. Achte auf die Person.", i: [
          ["Du {} gestern lange Gitarre. (spielen)", "spieltest"],
          ["Ihr {} bis spät am Abend. (arbeiten)", "arbeitetet"],
          ["Wir {} neue Schuhe. (kaufen)", "kauften"],
          ["Du {} am Morgen zu Fuss zur Schule. (gehen)", "gingst"],
          ["Ihr {} den Film im Kino. (sehen)", "saht"],
          ["Wir {} sehr müde. (sein)", "waren"],
          ["Du {} für die Prüfung. (lernen)", "lerntest"],
          ["Ihr {} früher in Uster. (wohnen)", "wohntet"],
          ["Wir {} mit dem Bus nach Hause. (fahren)", "fuhren"],
          ["Du {} einen langen Brief. (schreiben)", "schriebst"],
          ["Ihr {} den Lift. (nehmen)", "nahmt"],
          ["Du {} lange auf mich. (warten)", "wartetest"]
        ] },
        { t: "wahl", a: "Welche Form passt zur Person?", i: [
          ["Du {} ein Lied. (singen)", ["sangst", "sangt", "sang"], 0],
          ["Ihr {} zu spät. (kommen)", ["kamst", "kamt", "kamen"], 1],
          ["Ihr {} gestern krank. (sein)", ["wart", "wartet", "waren"], 0],
          ["Du {} keine Zeit. (haben)", ["hattet", "hatte", "hattest"], 2],
          ["Wir {} die Antwort. (wissen)", ["wissten", "wussten", "wusstet"], 1],
          ["Du {} das Buch in zwei Tagen. (lesen)", ["last", "las", "lest"], 0],
          ["Du {} deinen Schlüssel wieder. (finden)", ["fandet", "findest", "fandest"], 2],
          ["Wir {} lange im Wartezimmer. (sitzen)", ["sassen", "sitzten", "sasst"], 0],
          ["Du {} die Aufgabe im Kopf. (rechnen)", ["rechnest", "rechnetest", "rechntest"], 1]
        ] },
        { t: "paare", a: "Rückwärts: Wähle zu jeder Präteritumform den Infinitiv.", o: ["springen", "fliegen", "tragen", "waschen", "verlieren", "halten", "fallen", "rennen"], i: [
          ["sprang", 0], ["flog", 1], ["trug", 2], ["wusch", 3], ["verlor", 4], ["hielt", 5], ["fiel", 6], ["rannte", 7]
        ] },
        { t: "paare", a: "Rückwärts: Wähle zu jeder Präteritumform den Infinitiv.", o: ["sterben", "liegen", "treffen", "bitten", "heben", "lügen", "schieben", "bieten"], i: [
          ["starb", 0], ["lag", 1], ["traf", 2], ["bat", 3], ["hob", 4], ["log", 5], ["schob", 6], ["bot", 7]
        ] },
        { t: "umformen", a: "Schreibe den Satz im Präteritum.", i: [
          ["Wir spielen im Pausenhof Fussball.", "Präteritum", "Wir spielten im Pausenhof Fussball."],
          ["Der Lehrer erklärt die Aufgabe.", "Präteritum", "Der Lehrer erklärte die Aufgabe."],
          ["Ich schreibe meiner Oma einen Brief.", "Präteritum", "Ich schrieb meiner Oma einen Brief."],
          ["Die Kinder laufen schnell nach Hause.", "Präteritum", "Die Kinder liefen schnell nach Hause."],
          ["Du bringst mir ein Glas Wasser.", "Präteritum", "Du brachtest mir ein Glas Wasser."],
          ["Ihr wartet lange auf den Bus.", "Präteritum", "Ihr wartetet lange auf den Bus."],
          ["Wir besuchen unsere Grosseltern.", "Präteritum", "Wir besuchten unsere Grosseltern."],
          ["Du gewinnst das Spiel.", "Präteritum", "Du gewannst das Spiel."]
        ] },
        { t: "fehler", a: "In jedem Satz passt die Endung nicht zur Person. Tippe die falsche Form an.", i: [
          ["Du *gingt* gestern nicht ins Kino.", "gingst"],
          ["Ihr *kamst* viel zu spät.", "kamt"],
          ["Die Kinder *lieft* schnell nach Hause.", "liefen"],
          ["Ihr *wartetest* lange auf den Bus.", "wartetet"],
          ["Wir *wart* gestern im Kino.", "waren"],
          ["Du *hattet* keine Hausaufgaben dabei.", "hattest"],
          ["Ihr *nahmen* den falschen Bus.", "nahmt"]
        ] },
        { t: "luecke", a: "Schnupperlehre als Koch: Setze das Verb im Präteritum ein.", i: [
          ["Am Montag {} für Luca die Schnupperlehre. (beginnen)", "begann"],
          ["Er {} schon um sechs Uhr auf. (stehen)", "stand"],
          ["Im Restaurant {} ihn der Chef freundlich. (begrüssen)", "begrüsste"],
          ["Zuerst {} Luca Gemüse. (waschen)", "wusch"],
          ["Dann {} er Zwiebeln. (schneiden)", "schnitt"],
          ["Dabei {} ihm Tränen über das Gesicht. (laufen)", "liefen"],
          ["Am Mittag {} viele Gäste. (kommen)", "kamen"],
          ["Luca {} beim Anrichten. (helfen)", "half"],
          ["Nach dem Service {} das Team zusammen. (essen)", "ass"],
          ["Am Abend {} Luca sofort ein. (schlafen)", "schlief"]
        ] }
      ]
    },
    3: {
      regel: "Viele unregelmässige Verben muss man auswendig lernen: schneiden → schnitt, giessen → goss, stehlen → stahl, frieren → fror.\n\nMischverben haben einen Vokalwechsel und trotzdem -te: kennen → kannte, nennen → nannte, rennen → rannte, brennen → brannte.\n\nVerben mit Vorsilbe verhalten sich wie das Grundverb: verbieten → verbot (wie bieten → bot), erfinden → erfand (wie finden → fand).",
      bsp: [["schneiden", "er schnitt"], ["kennen", "sie kannte"], ["verbieten", "er verbot"], ["erfinden", "sie erfand"]],
      aufg: [
        { t: "tabelle", a: "Konjugiere im Präteritum. Achtung: Bei du gibt es manchmal zwei richtige Formen.", i: [
          ["wissen", ["wusste", "wusstest", "wusste", "wussten", "wusstet", "wussten"]],
          ["kennen", ["kannte", "kanntest", "kannte", "kannten", "kanntet", "kannten"]],
          ["finden", ["fand", ["fandest", "fandst"], "fand", "fanden", "fandet", "fanden"]],
          ["stehen", ["stand", ["standest", "standst"], "stand", "standen", "standet", "standen"]],
          ["schneiden", ["schnitt", ["schnittst", "schnittest"], "schnitt", "schnitten", "schnittet", "schnitten"]],
          ["nehmen", ["nahm", "nahmst", "nahm", "nahmen", "nahmt", "nahmen"]]
        ] },
        { t: "paare", a: "Wähle zu jedem Verb die Präteritumform (ich / er).", o: ["tat", "hiess", "gewann", "schnitt", "schloss", "schlug", "wuchs", "schien"], i: [
          ["tun", 0], ["heissen", 1], ["gewinnen", 2], ["schneiden", 3], ["schliessen", 4], ["schlagen", 5], ["wachsen", 6], ["scheinen", 7]
        ] },
        { t: "paare", a: "Wähle zu jedem Verb die Präteritumform (ich / er).", o: ["schrie", "band", "stahl", "trat", "mass", "lieh", "pfiff", "ritt"], i: [
          ["schreien", 0], ["binden", 1], ["stehlen", 2], ["treten", 3], ["messen", 4], ["leihen", 5], ["pfeifen", 6], ["reiten", 7]
        ] },
        { t: "zuordnen", a: "Ist das Verb regelmässig oder unregelmässig?", o: RU, i: [
          ["*schwieg* (schweigen)", 1], ["*putzte* (putzen)", 0], ["*floss* (fliessen)", 1], ["*reiste* (reisen)", 0],
          ["*empfahl* (empfehlen)", 1], ["*glaubte* (glauben)", 0], ["*bewies* (beweisen)", 1], ["*rechnete* (rechnen)", 0],
          ["*zwang* (zwingen)", 1], ["*badete* (baden)", 0], ["*erfand* (erfinden)", 1], ["*betrog* (betrügen)", 1],
          ["*verliess* (verlassen)", 1], ["*malte* (malen)", 0]
        ] },
        { t: "wahl", a: "Welche Präteritumform ist richtig?", i: [
          ["Der Gärtner {} den Rasen. (giessen)", ["goss", "giesste", "gass"], 0],
          ["Der Schreiner {} das Brett genau. (messen)", ["messte", "mass", "miss"], 1],
          ["Der Lehrer {} das Handy im Unterricht. (verbieten)", ["verbietete", "verbat", "verbot"], 2],
          ["Das Boot {} im Sturm. (sinken)", ["sinkte", "sank", "sunk"], 1],
          ["Ich {} meinem Freund mein Velo. (leihen)", ["lieh", "leihte", "lich"], 0],
          ["Der Schiedsrichter {} das Spiel ab. (pfeifen)", ["pfeifte", "pfoff", "pfiff"], 2],
          ["Sie {} ihre Nachbarn gut. (kennen)", ["kennte", "kannte", "kann"], 1],
          ["Die Eltern {} das Baby Mia. (nennen)", ["nannten", "nennten", "nanten"], 0]
        ] },
        { t: "luecke", a: "Vom Präsens zum Präteritum: Ergänze die Form.", i: [
          ["Präsens: er hilft → Präteritum: er {} (helfen)", "half"],
          ["Präsens: er fährt → Präteritum: er {} (fahren)", "fuhr"],
          ["Präsens: er liest → Präteritum: er {} (lesen)", "las"],
          ["Präsens: er trägt → Präteritum: er {} (tragen)", "trug"],
          ["Präsens: er lässt → Präteritum: er {} (lassen)", "liess"],
          ["Präsens: er sieht → Präteritum: er {} (sehen)", "sah"],
          ["Präsens: er hat → Präteritum: er {} (haben)", "hatte"],
          ["Präsens: er antwortet → Präteritum: er {} (antworten)", "antwortete"],
          ["Präsens: er redet → Präteritum: er {} (reden)", "redete"],
          ["Präsens: er zahlt → Präteritum: er {} (zahlen)", "zahlte"]
        ] },
        { t: "umformen", a: "Schreibe den Satz im Präteritum.", i: [
          ["Die Sonne scheint den ganzen Tag.", "Präteritum", "Die Sonne schien den ganzen Tag."],
          ["Ich vergesse meine Hausaufgaben.", "Präteritum", "Ich vergass meine Hausaufgaben."],
          ["Ihr öffnet das Fenster.", "Präteritum", "Ihr öffnetet das Fenster."],
          ["Mein Vater repariert das Velo.", "Präteritum", "Mein Vater reparierte das Velo."],
          ["Der Dieb stiehlt ein Velo.", "Präteritum", "Der Dieb stahl ein Velo."],
          ["Die Kinder streiten um den Ball.", "Präteritum", "Die Kinder stritten um den Ball."],
          ["Du schneidest das Brot.", "Präteritum", ["Du schnittst das Brot.", "Du schnittest das Brot."]]
        ] },
        { t: "markieren", a: "Tippe alle unregelmässigen Verben im Präteritum an.", i: [
          ["Schnupperlehre in der Küche", "Am Montag [+begann] Luca seine Schnupperlehre. Er [+stand] früh auf und [+nahm] den Bus. Der Chef [-begrüsste] ihn freundlich. Zuerst [+wusch] Luca Gemüse, dann [+schnitt] er Zwiebeln. Am Mittag [-arbeiteten] alle sehr schnell. Luca [+half] beim Anrichten und [-lachte] viel."],
          ["Ausflug nach Zürich", "Elif [+fuhr] mit dem Zug nach Zürich. Dort [+traf] sie ihre Cousine. Es [-regnete], aber das [-störte] die beiden nicht. Sie [+tranken] heisse Schokolade und [-suchten] ein Geschenk. Am Abend [+kam] der Zug zu spät."]
        ] },
        { t: "fehler", a: "In jedem Satz ist eine Präteritumform falsch. Tippe sie an.", i: [
          ["Gestern *stehlte* jemand mein Handy.", "stahl"],
          ["Die Tomaten *wachsten* sehr schnell.", "wuchsen"],
          ["Er *schneidete* das Brot in Scheiben.", "schnitt"],
          ["Die Sonne *scheinte* den ganzen Tag.", "schien"],
          ["Ich *kennte* den Weg nicht.", "kannte"],
          ["Wir *streiteten* lange über das Spiel.", "stritten"],
          ["Sie *reitete* auf einem Pony.", "ritt"]
        ] }
      ]
    }
  });

  // Präteritum 8: grosses Training (aus Verbtabelle erzeugt)
  // [Infinitiv, Präteritum (ich/er), falsch1, falsch2, Satz für Lücke (er/sie/es oder Plural mit Form), Satz für Auswahl]
  const PV = {
    1: [
      ["gehen", "ging", "gehte", "gang", ["Am Morgen {} Lea zu Fuss zur Schule.", "ging"], "Gestern {} ich früh ins Bett."],
      ["kommen", "kam", "kommte", "kom", ["Der Zug {} zehn Minuten zu spät.", "kam"], "Mein Onkel {} am Sonntag zu Besuch."],
      ["sehen", "sah", "sehte", "soh", ["Wir {} im Zoo einen Tiger.", "sahen"], "Ich {} den Unfall vom Fenster aus."],
      ["essen", "ass", "esste", "iss", ["Zum Znüni {} Ben einen Apfel.", "ass"], "Sie {} am Abend eine Pizza."],
      ["trinken", "trank", "trinkte", "trunk", ["Nach dem Training {} ich zwei Gläser Wasser.", "trank"], "Er {} seinen Kaffee ohne Zucker."],
      ["schreiben", "schrieb", "schreibte", "schrob", ["Die Klasse {} einen Test in Mathe.", "schrieb"], "Ich {} meiner Freundin eine Nachricht."],
      ["lesen", "las", "leste", "lies", ["Im Bus {} Mia ein spannendes Buch.", "las"], "Er {} die Zeitung am Frühstückstisch."],
      ["fahren", "fuhr", "fahrte", "fahr", ["Wir {} mit dem Zug nach Bern.", "fuhren"], "Mein Vater {} jeden Tag mit dem Auto zur Arbeit."],
      ["laufen", "lief", "laufte", "luf", ["Der Hund {} über die Wiese.", "lief"], "Sie {} den Marathon in vier Stunden."],
      ["schlafen", "schlief", "schlafte", "schluf", ["Am Wochenende {} ich bis zehn Uhr.", "schlief"], "Das Baby {} die ganze Nacht durch."],
      ["finden", "fand", "findete", "fund", ["Ich {} meinen Schlüssel unter dem Sofa.", "fand"], "Sie {} den Film sehr spannend."],
      ["geben", "gab", "gebte", "gib", ["Die Lehrerin {} uns viele Hausaufgaben.", "gab"], "Er {} mir seine Telefonnummer."],
      ["nehmen", "nahm", "nehmte", "nohm", ["Ich {} den Bus um halb acht.", "nahm"], "Sie {} sich ein Stück Kuchen."],
      ["sprechen", "sprach", "sprechte", "sproch", ["Der Chef {} mit allen Lernenden.", "sprach"], "Sie {} lange mit ihrer Freundin."],
      ["helfen", "half", "helfte", "hulf", ["Mein Bruder {} mir beim Umzug.", "half"], "Sie {} ihrer Grossmutter im Garten."],
      ["bleiben", "blieb", "bleibte", "blub", ["Wegen des Regens {} wir zu Hause.", "blieben"], "Er {} nach dem Unterricht noch im Schulzimmer."],
      ["stehen", "stand", "stehte", "stund", ["Vor dem Kino {} eine lange Schlange.", "stand"], "Ich {} eine Stunde an der Bushaltestelle."],
      ["sitzen", "sass", "sitzte", "satz", ["Im Kino {} ich in der ersten Reihe.", "sass"], "Die Katze {} auf dem Fenstersims."],
      ["liegen", "lag", "liegte", "log", ["Das Handy {} auf dem Tisch.", "lag"], "Am Strand {} wir den ganzen Tag in der Sonne."],
      ["rufen", "rief", "rufte", "ruf", ["Der Trainer {} die Spieler zusammen.", "rief"], "Sie {} laut um Hilfe."]
    ],
    2: [
      ["fliegen", "flog", "fliegte", "flug", ["Im Sommer {} wir nach Spanien.", "flogen"], "Der Ball {} über den Zaun."],
      ["schwimmen", "schwamm", "schwimmte", "schwomm", ["Lina {} bis zur Insel.", "schwamm"], "Er {} jeden Morgen im See."],
      ["springen", "sprang", "springte", "sprung", ["Die Katze {} auf den Schrank.", "sprang"], "Er {} vom Dreimeterbrett."],
      ["singen", "sang", "singte", "sung", ["Der Chor {} ein Weihnachtslied.", "sang"], "Sie {} unter der Dusche."],
      ["beginnen", "begann", "beginnte", "begonn", ["Die Schnupperlehre {} am Montag.", "begann"], "Das Konzert {} um acht Uhr."],
      ["gewinnen", "gewann", "gewinnte", "gewonn", ["Unser Team {} das Turnier.", "gewann"], "Sie {} beim Lotto 50 Franken."],
      ["treffen", "traf", "treffte", "trof", ["Ich {} meine Kollegen am Bahnhof.", "traf"], "Der Stürmer {} nur den Pfosten."],
      ["werfen", "warf", "werfte", "wurf", ["Er {} den Abfall in den Kübel.", "warf"], "Sie {} den Ball über das ganze Feld."],
      ["vergessen", "vergass", "vergesste", "vergiss", ["Ich {} mein Turnzeug zu Hause.", "vergass"], "Er {} den Geburtstag seiner Schwester."],
      ["tragen", "trug", "tragte", "trag", ["Der Lernende {} die schweren Kisten ins Lager.", "trug"], "Sie {} an der Party ein rotes Kleid."],
      ["waschen", "wusch", "waschte", "wisch", ["Nach dem Fussball {} ich meine Schuhe.", "wusch"], "Er {} das Auto vor der Garage."],
      ["fallen", "fiel", "fallte", "full", ["Das Glas {} auf den Boden.", "fiel"], "Im Winter {} viel Schnee."],
      ["halten", "hielt", "haltete", "hult", ["Der Bus {} direkt vor dem Schulhaus.", "hielt"], "Sie {} eine Rede vor der Klasse."],
      ["lassen", "liess", "lasste", "luss", ["Er {} sein Velo vor dem Laden stehen.", "liess"], "Die Lehrerin {} uns früher gehen."],
      ["ziehen", "zog", "ziehte", "zug", ["Meine Familie {} nach Wetzikon.", "zog"], "Er {} die Jacke aus."],
      ["verlieren", "verlor", "verlierte", "verlar", ["Wir {} das Spiel knapp.", "verloren"], "Sie {} ihr Portemonnaie im Zug."],
      ["schliessen", "schloss", "schliesste", "schluss", ["Der Laden {} um 18 Uhr.", "schloss"], "Er {} leise die Tür."],
      ["bringen", "brachte", "bringte", "brang", ["Der Pöstler {} ein Paket.", "brachte"], "Sie {} mir ein Glas Wasser."],
      ["denken", "dachte", "denkte", "dank", ["Ich {} den ganzen Tag an die Prüfung.", "dachte"], "Er {}, dass heute Samstag ist."],
      ["wissen", "wusste", "wisste", "wass", ["Niemand {} die richtige Antwort.", "wusste"], "Sie {} nicht, wo der Bahnhof ist."]
    ],
    3: [
      ["schneiden", "schnitt", "schneidete", "schnied", ["Der Coiffeur {} mir die Haare.", "schnitt"], "Sie {} das Brot in Scheiben."],
      ["streiten", "stritt", "streitete", "stried", ["Die Geschwister {} um die Fernbedienung.", "stritten"], "Sie {} sich mit ihrem Bruder."],
      ["greifen", "griff", "greifte", "graf", ["Der Torhüter {} nach dem Ball.", "griff"], "Er {} in seine Tasche."],
      ["schweigen", "schwieg", "schweigte", "schwug", ["Nach der Frage {} die ganze Klasse.", "schwieg"], "Er {} und sagte kein Wort."],
      ["steigen", "stieg", "steigte", "stog", ["Wir {} auf den Uetliberg.", "stiegen"], "Die Temperatur {} auf 35 Grad."],
      ["frieren", "fror", "frierte", "frar", ["An der Bushaltestelle {} ich fürchterlich.", "fror"], "Im Winter {} der See zu."],
      ["riechen", "roch", "riechte", "ruch", ["In der Küche {} es nach frischem Brot.", "roch"], "Der Hund {} an meiner Tasche."],
      ["schieben", "schob", "schiebte", "schub", ["Er {} das kaputte Velo nach Hause.", "schob"], "Sie {} den Tisch an die Wand."],
      ["bieten", "bot", "bietete", "bat", ["Die Firma {} mir eine Lehrstelle an.", "bot"], "Er {} der alten Frau seinen Sitzplatz an."],
      ["giessen", "goss", "giesste", "gass", ["Meine Mutter {} die Blumen.", "goss"], "Es {} den ganzen Tag wie aus Kübeln."],
      ["stehlen", "stahl", "stehlte", "stohl", ["Ein Dieb {} mein Velo.", "stahl"], "Jemand {} ihr Handy aus der Tasche."],
      ["brechen", "brach", "brechte", "broch", ["Beim Skifahren {} er sich das Bein.", "brach"], "Der Ast {} unter dem Schnee."],
      ["schlagen", "schlug", "schlagte", "schlog", ["Die Kirchenglocke {} zwölf Mal.", "schlug"], "Mein Herz {} vor Aufregung schnell."],
      ["wachsen", "wuchs", "wachste", "wichs", ["Die Tomaten {} im Sommer sehr schnell.", "wuchsen"], "Der Junge {} zehn Zentimeter in einem Jahr."],
      ["graben", "grub", "grabte", "grieb", ["Der Hund {} ein Loch im Garten.", "grub"], "Der Bauarbeiter {} einen Graben für die Leitung."],
      ["schmelzen", "schmolz", "schmelzte", "schmalz", ["Die Glace {} in der Sonne.", "schmolz"], "Der Schnee {} im Frühling."],
      ["blasen", "blies", "blaste", "blus", ["Der Wind {} die Blätter von den Bäumen.", "blies"], "Er {} die Kerzen auf dem Kuchen aus."],
      ["schleichen", "schlich", "schleichte", "schlach", ["Die Katze {} leise durch das Gras.", "schlich"], "Er {} spät in der Nacht ins Haus."],
      ["leiden", "litt", "leidete", "lied", ["Der Spieler {} nach dem Foul unter Schmerzen.", "litt"], "Sie {} lange an einer Grippe."],
      ["gelingen", "gelang", "gelingte", "gelung", ["Der Kuchen {} mir sehr gut.", "gelang"], "Dem Team {} ein toller Sieg."]
    ]
  };
  const pv8 = st => {
    const v = PV[st];
    const paare = [0, 1].map(t => { const g = v.slice(t * 10, t * 10 + 10).slice(0, 8); return { t: "paare", a: "Wähle zu jedem Verb die Präteritumform (ich / er).", o: g.map(x => x[1]), i: g.map((x, j) => [x[0], j]) }; });
    return [
      { t: "luecke", a: "Setze das Verb in Klammern im Präteritum ein. Achte auf die Person.", i: v.map(x => [x[4][0].replace("{}", "{}") + " (" + x[0] + ")", x[4][1]]) },
      { t: "wahl", a: "Welche Präteritumform ist richtig?", i: v.map((x, j) => { const o = [x[1], x[2], x[3]]; const r = j % 3; const oo = [o[(3 - r) % 3], o[(4 - r) % 3], o[(5 - r) % 3]]; return [x[5] + " (" + x[0] + ")", oo, oo.indexOf(x[1])]; }) },
      ...paare,
      { t: "fehler", a: "In jedem Satz ist die Präteritumform falsch. Tippe sie an.", i: v.filter((_, j) => j % 2 === 0).map(x => [x[5].replace("{}", "*" + x[2] + "*"), x[1]]) }
    ];
  };
  // Die Verbtabelle ergänzt «Präteritum 2: unregelmässige Verben» um 40 Aufgaben pro Niveau
  {
    const u2 = units.find(u => u.id === "sp-praet2");
    [1, 2, 3].forEach(st => {
      const extra = prep(pv8(st).filter(b => b.t === "luecke" || b.t === "wahl").map(b => Object.assign({}, b, { a: b.t === "luecke" ? "Training: Setze das Verb in Klammern im Präteritum ein." : "Training: Welche Präteritumform ist richtig?" })));
      const ziel = st === 1 ? u2 : window.STUFEN["sp-praet2"][st];
      ziel.aufg = ziel.aufg.concat(extra);
      ziel.dauer = ziel.aufg.reduce((sum, b) => sum + b.i.length, 0) + " Aufgaben";
    });
  }

  // ======================================================= POLITISCHE BILDUNG: So regiert sich die Schweiz (10 Kapitel)
  const GEW = ["Legislative", "Exekutive", "Judikative"];
  const EBENE = ["Gemeinde", "Kanton", "Bund"];
  U("pb-zahlen", "polit", "1 Die Schweiz in Zahlen", "Kantone, Sprachen, Bevölkerung und die Gründung des Bundesstaats 1848.", {
    1: {
      regel: "Die Schweiz hat 26 Kantone und gut 9 Millionen Einwohnerinnen und Einwohner. Etwa ein Viertel davon sind Ausländerinnen und Ausländer.\n\nEs gibt vier Amtssprachen: Deutsch, Französisch, Italienisch und Rätoromanisch. Die Sprachgrenze zwischen Deutsch- und Westschweiz nennt man «Röstigraben».\n\nDie moderne Schweiz ist seit 1848 ein Bundesstaat. Die Bundesverfassung regelt das Zusammenleben.",
      bsp: [["26", "Kantone"], ["4", "Amtssprachen"], ["1848", "Gründung des Bundesstaats"]],
      aufg: [
        { t: "wahl", a: "Wähle die richtige Antwort.", i: [
          ["Wie viele Kantone hat die Schweiz?", ["23", "26", "28"], 1],
          ["Wie viele Menschen leben ungefähr in der Schweiz?", ["gut 5 Millionen", "gut 9 Millionen", "gut 20 Millionen"], 1],
          ["Wie viele Amtssprachen hat die Schweiz?", ["drei", "vier", "fünf"], 1],
          ["Welche Sprache sprechen in der Schweiz am meisten Menschen?", ["Französisch", "Italienisch", "Deutsch"], 2],
          ["Seit wann ist die Schweiz ein Bundesstaat?", ["1291", "1848", "1971"], 1],
          ["Wie nennt man die Sprachgrenze zwischen Deutsch- und Westschweiz?", ["Röstigraben", "Käsegraben", "Alpengrenze"], 0],
          ["Wo spricht man vor allem Rätoromanisch?", ["im Tessin", "in Graubünden", "im Wallis"], 1],
          ["Wie viele Menschen in der Schweiz sind etwa Ausländerinnen und Ausländer?", ["ein Zehntel", "ein Viertel", "die Hälfte"], 1]
        ] },
        { t: "luecke", a: "Setze die richtige Zahl oder das richtige Wort ein.", i: [
          ["Die Schweiz hat {} Kantone.", "26"],
          ["Die Schweiz ist seit dem Jahr {} ein Bundesstaat.", "1848"],
          ["Die {} regelt das Zusammenleben der Menschen in der Schweiz.", ["Bundesverfassung", "Verfassung"]],
          ["Die vierte Amtssprache neben Deutsch, Französisch und Italienisch heisst {}.", "Rätoromanisch"]
        ] },
        { t: "zuordnen", a: "In welcher Sprachregion liegt die Stadt?", o: ["Deutsch", "Französisch", "Italienisch"], i: [
          ["*Zürich*", 0], ["*Genf*", 1], ["*Lugano*", 2], ["*Basel*", 0], ["*Lausanne*", 1], ["*Bellinzona*", 2], ["*Luzern*", 0], ["*Neuenburg*", 1]
        ] }
      ]
    },
    2: {
      regel: "Anteile der Sprachen (Hauptsprache): Deutsch gut 60 %, Französisch gut 20 %, Italienisch etwa 8 %, Rätoromanisch unter 1 %.\n\nEinige Kantone sind zweisprachig (Bern, Freiburg, Wallis), Graubünden ist sogar dreisprachig.\n\nDem Bundesstaat von 1848 ging der Sonderbundskrieg (1847) voraus. Die Schweizer Grenzen sind seit 1815 (Wiener Kongress) international anerkannt.\n\nWichtige Wirtschaftszentren: Zürich und Genf (Finanzplätze), Basel (Chemie und Pharma), Lausanne (Sitze von Firmen und Sportverbänden).",
      bsp: [["Sonderbundskrieg", "1847, kurzer Bürgerkrieg"], ["zweisprachig", "Bern, Freiburg, Wallis"], ["dreisprachig", "Graubünden"]],
      aufg: [
        { t: "paare", a: "Ordne jeder Sprache den ungefähren Anteil zu.", o: ["gut 60 %", "gut 20 %", "etwa 8 %", "unter 1 %"], i: [
          ["Deutsch", 0], ["Französisch", 1], ["Italienisch", 2], ["Rätoromanisch", 3]
        ] },
        { t: "wahl", a: "Wähle die richtige Antwort.", i: [
          ["Welcher Krieg ging der Gründung des Bundesstaats voraus?", ["der Sonderbundskrieg", "der Erste Weltkrieg", "der Schwabenkrieg"], 0],
          ["Seit wann sind die Schweizer Grenzen international anerkannt?", ["1291", "1815", "1914"], 1],
          ["Welcher Kanton ist dreisprachig?", ["Bern", "Graubünden", "Tessin"], 1],
          ["Welche Stadt ist für Chemie und Pharma bekannt?", ["Basel", "Luzern", "Chur"], 0],
          ["Welche Städte sind die grossen Finanzplätze?", ["Bern und Luzern", "Zürich und Genf", "Basel und Lugano"], 1],
          ["Wie heisst der offizielle Sitz von Bundesrat und Parlament?", ["Bundesstadt Bern", "Hauptstadt Zürich", "Bundesstadt Genf"], 0],
          ["Welcher Kanton hat am meisten Einwohnerinnen und Einwohner?", ["Bern", "Waadt", "Zürich"], 2]
        ] },
        { t: "mehrfach", a: "Welche Kantone sind zweisprachig (Deutsch und Französisch)? (mehrere Antworten)", i: [
          ["Zweisprachige Kantone", ["Bern", "Freiburg", "Wallis", "Zürich", "Tessin"], [0, 1, 2]]
        ] },
        { t: "zuordnen", a: "Stimmt die Aussage?", o: ["richtig", "falsch"], i: [
          ["Die Sprachgrenzen schaffen oft mehr Identität als die Kantonsgrenzen.", 0],
          ["Rätoromanisch spricht man vor allem im Tessin.", 1],
          ["In einigen Kantonen werden zwei Amtssprachen gesprochen.", 0],
          ["Die Lebenserwartung in der Schweiz liegt unter dem Durchschnitt der OECD-Länder.", 1],
          ["Gesetze des Bundes werden in mehreren Amtssprachen veröffentlicht.", 0]
        ] }
      ]
    },
    3: {
      regel: "Von den 26 Kantonen waren sechs früher «Halbkantone»: Obwalden und Nidwalden, Basel-Stadt und Basel-Landschaft, Appenzell Ausserrhoden und Appenzell Innerrhoden. Sie haben im Ständerat nur einen Sitz.\n\nDie Bundesverfassung von 1848 wurde 1874 und 1999 ganz überarbeitet (Totalrevision). Die heutige Verfassung gilt seit dem 1. Januar 2000.\n\nDer Nationalfeiertag ist der 1. August; er erinnert an den Bundesbrief von 1291.",
      bsp: [["Halbkantone", "OW/NW, BS/BL, AR/AI"], ["Verfassung", "1848, 1874, 1999"], ["1. August", "Nationalfeiertag"]],
      aufg: [
        { t: "paare", a: "Welche Kantone gehören als frühere Halbkantone zusammen?", o: ["Nidwalden", "Basel-Landschaft", "Appenzell Innerrhoden"], i: [
          ["Obwalden", 0], ["Basel-Stadt", 1], ["Appenzell Ausserrhoden", 2]
        ] },
        { t: "wahl", a: "Wähle die richtige Antwort.", i: [
          ["Seit wann gilt die heutige Bundesverfassung?", ["1848", "1874", "2000"], 2],
          ["Woran erinnert der 1. August?", ["an den Bundesbrief von 1291", "an die Gründung des Bundesstaats", "an das Frauenstimmrecht"], 0],
          ["Wie viele Sitze haben die früheren Halbkantone im Ständerat?", ["keinen", "einen", "zwei"], 1],
          ["Warum gilt Bern als «Bundesstadt» und nicht als «Hauptstadt»?", ["Die Verfassung nennt keine Hauptstadt.", "Bern ist zu klein.", "Die Hauptstadt ist Zürich."], 0],
          ["Welche internationale Organisation hat einen Sitz in Genf?", ["die UNO", "die EU-Kommission", "die NATO"], 0],
          ["Was bedeutet «Totalrevision» der Verfassung?", ["Die ganze Verfassung wird neu geschrieben.", "Ein Artikel wird gestrichen.", "Die Verfassung wird abgeschafft."], 0]
        ] },
        { t: "reihe", a: "Bringe die Ereignisse in die richtige zeitliche Reihenfolge.", i: [
          ["Was geschah zuerst? Ordne von alt nach neu.", ["Bundesbrief der Urkantone", "Die Schweizer Grenzen werden international anerkannt.", "Sonderbundskrieg", "Gründung des Bundesstaats", "Frauenstimmrecht auf Bundesebene", "Die heutige Bundesverfassung tritt in Kraft."], "Bundesbrief 1291 · Grenzen anerkannt 1815 · Sonderbundskrieg 1847 · Bundesstaat 1848 · Frauenstimmrecht 1971 · heutige Verfassung 2000"]
        ] },
        { t: "luecke", a: "Setze die richtige Zahl ein.", i: [
          ["Die heutige Bundesverfassung wurde im Jahr {} vom Volk angenommen.", "1999"],
          ["Sechs Kantone waren früher Halbkantone. Es gibt also {} Kantone mit zwei Sitzen im Ständerat.", "20"],
          ["Der Bundesbrief stammt aus dem Jahr {}.", "1291"]
        ] }
      ]
    }
  });

  U("pb-demokratie", "polit", "2 Die Demokratie", "Was eine Demokratie ausmacht, wie sich die direkte Demokratie der Schweiz unterscheidet und was eine Diktatur ist.", {
    1: {
      regel: "«Demokratie» heisst auf Altgriechisch «Volksherrschaft»: Die Bewohnerinnen und Bewohner eines Landes bestimmen mit.\n\nMerkmale einer Demokratie: freie Wahlen, Rede- und Meinungsfreiheit, mehrere Parteien (Pluralismus), eine Verfassung und Gewaltenteilung.\n\nIn einer Diktatur herrscht eine Person oder eine kleine Gruppe mit Gewalt. Es gibt keine freien Wahlen und kaum Meinungsfreiheit.",
      bsp: [["Demokratie", "Volksherrschaft"], ["Diktatur", "Herrschaft mit Gewalt"], ["Pluralismus", "viele Parteien"]],
      aufg: [
        { t: "zuordnen", a: "Passt das zur Demokratie oder zur Diktatur?", o: ["Demokratie", "Diktatur"], i: [
          ["Es gibt freie Wahlen.", 0], ["Eine Person bestimmt alle Regeln.", 1], ["Man darf seine Meinung frei sagen.", 0], ["Politiker kommen mit Gewalt an die Macht.", 1],
          ["Es gibt mehrere Parteien.", 0], ["Zeitungen dürfen nichts gegen die Regierung schreiben.", 1], ["Man kann sich frei informieren.", 0], ["Demonstrationen sind verboten.", 1]
        ] },
        { t: "wahl", a: "Wähle die richtige Antwort.", i: [
          ["Was bedeutet «Demokratie»?", ["Volksherrschaft", "Königsherrschaft", "Herrschaft der Reichen"], 0],
          ["Was ist besonders an der Schweizer Demokratie?", ["Das Volk stimmt auch direkt über Sachfragen ab.", "Der Bundesrat entscheidet alles allein.", "Nur die Kantone dürfen abstimmen."], 0],
          ["Was ist eine Partei?", ["ein politischer Verein von Menschen mit ähnlichen Meinungen", "ein Gericht", "eine Zeitung"], 0],
          ["Was ist ein Parlament?", ["eine Versammlung gewählter Politikerinnen und Politiker", "eine Polizeistation", "ein Gericht"], 0],
          ["Was heisst «Pluralismus»?", ["Es gibt viele Parteien und Interessengruppen.", "Es gibt nur eine Partei.", "Es gibt keine Wahlen."], 0]
        ] },
        { t: "luecke", a: "Setze das richtige Wort ein.", i: [
          ["In einer {} bestimmen die Bewohnerinnen und Bewohner mit.", "Demokratie"],
          ["In einer {} herrscht eine Person oder Gruppe mit Gewalt.", "Diktatur"],
          ["Die Schweiz ist eine {} Demokratie, weil das Volk auch über Sachfragen abstimmt.", "direkte"]
        ] }
      ]
    },
    2: {
      regel: "In einer direkten Demokratie wählt das Volk nicht nur das Parlament, sondern stimmt auch über Sachfragen ab. Darum haben Politikerinnen und Politiker in der Schweiz weniger Macht als in vielen anderen Ländern.\n\nIn einer parlamentarischen (repräsentativen) Demokratie wählt das Volk vor allem das Parlament. Dieses entscheidet dann stellvertretend, zum Beispiel in Deutschland.\n\nAn einer Landsgemeinde wird unter freiem Himmel abgestimmt, durch Handerheben. Heute gibt es sie noch in Glarus und Appenzell Innerrhoden.\n\nNachteile von Demokratien: Oft dürfen Ausländerinnen und Ausländer nicht mitbestimmen, und Fake News können Menschen beeinflussen.",
      bsp: [["direkt", "Volk stimmt über Sachfragen ab"], ["parlamentarisch", "Parlament entscheidet stellvertretend"], ["Landsgemeinde", "Glarus, Appenzell Innerrhoden"]],
      aufg: [
        { t: "wahl", a: "Wähle die richtige Antwort.", i: [
          ["Was unterscheidet die direkte von der parlamentarischen Demokratie?", ["In der direkten Demokratie stimmt das Volk auch über Sachfragen ab.", "In der direkten Demokratie gibt es kein Parlament.", "In der direkten Demokratie wählt man nie."], 0],
          ["Wie wird an einer Landsgemeinde abgestimmt?", ["unter freiem Himmel mit Handerheben", "nur per Post", "online"], 0],
          ["In welchen Kantonen gibt es heute noch eine Landsgemeinde?", ["Glarus und Appenzell Innerrhoden", "Zürich und Bern", "Genf und Tessin"], 0],
          ["Welcher Nachteil von Demokratien wird oft genannt?", ["Fake News können Menschen beeinflussen.", "Es gibt zu viel Gewaltenteilung.", "Alle müssen der gleichen Partei angehören."], 0],
          ["Warum haben Politiker in der Schweiz weniger Macht als in vielen anderen Ländern?", ["Weil das Volk viele Entscheide selbst fällt.", "Weil es keine Gesetze gibt.", "Weil sie nicht gewählt werden."], 0],
          ["Welches Land ist eine parlamentarische Demokratie?", ["Deutschland", "Nordkorea", "die Schweiz als reine direkte Demokratie"], 0]
        ] },
        { t: "mehrfach", a: "Was sind Merkmale einer Demokratie? (mehrere Antworten)", i: [
          ["Merkmale einer Demokratie", ["freie Wahlen", "Meinungsfreiheit", "nur eine erlaubte Partei", "Gewaltenteilung", "eine Verfassung"], [0, 1, 3, 4]],
          ["Woran erkennt man eine Diktatur?", ["keine freien Wahlen", "Zensur der Medien", "unabhängige Gerichte", "Verhaftung von Kritikern"], [0, 1, 3]]
        ] },
        { t: "zuordnen", a: "Stimmt die Aussage?", o: ["richtig", "falsch"], i: [
          ["In einer Demokratie darf man demonstrieren.", 0],
          ["In einer Demokratie darf ein Politiker Gesetze machen und gleichzeitig als Richter urteilen.", 1],
          ["Einige Länder nennen sich Demokratie, schränken die Mitsprache aber stark ein.", 0],
          ["In der Schweiz dürfen alle Ausländerinnen und Ausländer auf Bundesebene abstimmen.", 1],
          ["Gewaltenteilung verteilt die Macht auf mehrere Stellen.", 0]
        ] }
      ]
    },
    3: {
      regel: "Eine Demokratie braucht einen Rechtsstaat: Auch die Regierung muss sich an Gesetze halten, und unabhängige Gerichte schützen die Grundrechte.\n\nWichtige Grundrechte in der Bundesverfassung: Meinungs- und Informationsfreiheit, Medienfreiheit, Versammlungsfreiheit, Glaubens- und Gewissensfreiheit, Rechtsgleichheit (alle sind vor dem Gesetz gleich).\n\nDie Idee der Gewaltenteilung stammt vom französischen Philosophen Montesquieu (18. Jahrhundert).",
      bsp: [["Rechtsstaat", "auch der Staat hält sich an Gesetze"], ["Grundrechte", "Meinungsfreiheit, Rechtsgleichheit …"], ["Montesquieu", "Idee der Gewaltenteilung"]],
      aufg: [
        { t: "paare", a: "Welches Grundrecht passt zur Situation?", o: ["Meinungsfreiheit", "Medienfreiheit", "Versammlungsfreiheit", "Glaubensfreiheit", "Rechtsgleichheit"], i: [
          ["Lea schreibt auf Social Media, dass sie ein neues Gesetz schlecht findet.", 0],
          ["Eine Zeitung kritisiert den Bundesrat.", 1],
          ["Schülerinnen und Schüler demonstrieren für mehr Klimaschutz.", 2],
          ["Amir besucht die Moschee, Tim die Kirche.", 3],
          ["Ein Gericht urteilt über einen reichen und einen armen Menschen nach denselben Regeln.", 4]
        ] },
        { t: "wahl", a: "Wähle die richtige Antwort.", i: [
          ["Was ist ein Rechtsstaat?", ["Ein Staat, in dem sich auch Regierung und Behörden an die Gesetze halten müssen.", "Ein Staat ohne Gesetze.", "Ein Staat, in dem nur Richter regieren."], 0],
          ["Von wem stammt die Idee der Gewaltenteilung?", ["Montesquieu", "Wilhelm Tell", "Napoleon"], 0],
          ["Was bedeutet Rechtsgleichheit?", ["Alle Menschen sind vor dem Gesetz gleich.", "Alle verdienen gleich viel.", "Alle haben die gleiche Meinung."], 0],
          ["Wo sind die Grundrechte in der Schweiz festgehalten?", ["in der Bundesverfassung", "im Strassenverkehrsgesetz", "in der Schulordnung"], 0],
          ["Warum ist Meinungsfreiheit für eine Demokratie wichtig?", ["Nur wer frei diskutieren kann, kann gut entscheiden.", "Damit alle gleich denken.", "Damit die Regierung nicht kritisiert wird."], 0]
        ] },
        { t: "mehrfach", a: "Mehrere Antworten sind richtig.", i: [
          ["Was gefährdet eine Demokratie?", ["Fake News", "Wahlbetrug", "unabhängige Medien", "Einschüchterung von Journalisten", "freie Wahlen"], [0, 1, 3]],
          ["Welche Rechte stehen als Grundrechte in der Bundesverfassung?", ["Meinungsfreiheit", "Recht auf ein Auto", "Versammlungsfreiheit", "Medienfreiheit", "Recht auf gute Noten"], [0, 2, 3]]
        ] }
      ]
    }
  });

  U("pb-volksrechte", "polit", "3 Wählen und abstimmen", "Wer darf mitbestimmen? Wahlen, Volksinitiative, Referendum, Volks- und Ständemehr.", {
    1: {
      regel: "Wählen und abstimmen darf, wer 18 Jahre alt ist und den Schweizer Pass hat.\n\nWählen heisst: Man bestimmt Personen, zum Beispiel für das Parlament. Abstimmen heisst: Man entscheidet über eine Sachfrage, Ja oder Nein.\n\nDas Parlament wird alle vier Jahre gewählt. Frauen dürfen auf Bundesebene erst seit 1971 wählen und abstimmen.",
      bsp: [["wählen", "Personen bestimmen"], ["abstimmen", "Ja oder Nein zu einer Sachfrage"], ["18", "Stimmrechtsalter"]],
      aufg: [
        { t: "zuordnen", a: "Ist das eine Wahl oder eine Abstimmung?", o: ["Wahl", "Abstimmung"], i: [
          ["Wer soll für den Kanton Zürich im Nationalrat sitzen?", 0], ["Soll die Gemeinde ein neues Schwimmbad bauen?", 1], ["Wer wird neue Gemeindepräsidentin?", 0],
          ["Soll das Rentenalter erhöht werden?", 1], ["Welche Personen kommen in den Kantonsrat?", 0], ["Soll es mehr Velowege geben?", 1]
        ] },
        { t: "wahl", a: "Wähle die richtige Antwort.", i: [
          ["Ab welchem Alter darf man in der Schweiz auf Bundesebene abstimmen?", ["16", "18", "20"], 1],
          ["Was braucht man ausser dem Alter, um abzustimmen?", ["den Schweizer Pass", "einen Führerschein", "eine Lehrstelle"], 0],
          ["Wie oft wird das eidgenössische Parlament gewählt?", ["jedes Jahr", "alle vier Jahre", "alle zehn Jahre"], 1],
          ["Seit wann dürfen Frauen auf Bundesebene wählen und abstimmen?", ["1848", "1971", "2000"], 1],
          ["Was macht man bei einer Abstimmung?", ["Man sagt Ja oder Nein zu einer Sachfrage.", "Man wählt Personen.", "Man bezahlt Steuern."], 0]
        ] },
        { t: "luecke", a: "Setze die richtige Zahl ein.", i: [
          ["Für eine Volksinitiative braucht es {} Unterschriften.", ["100 000", "100000", "100'000"]],
          ["Für ein fakultatives Referendum braucht es {} Unterschriften.", ["50 000", "50000", "50'000"]],
          ["Frauen dürfen auf Bundesebene seit {} abstimmen.", "1971"]
        ] }
      ]
    },
    2: {
      regel: "Volksinitiative: Mit 100 000 Unterschriften in 18 Monaten kann man eine Änderung der Bundesverfassung verlangen. Danach stimmt das Volk ab. Es braucht das Volksmehr (Mehrheit der Stimmenden) und das Ständemehr (Mehrheit der Kantone).\n\nReferendum: Das Volk stimmt über einen Beschluss des Parlaments ab. Fakultatives Referendum: 50 000 Unterschriften in 100 Tagen; es braucht nur das Volksmehr. Obligatorisches Referendum: Bei jeder Änderung der Verfassung wird immer abgestimmt; es braucht Volks- und Ständemehr.\n\nEine Initiative darf nur eine Sachfrage enthalten und nicht gegen zwingendes Völkerrecht verstossen (z. B. Todesstrafe, Sklaverei).",
      bsp: [["Initiative", "100 000 Unterschriften, 18 Monate"], ["fakultatives Referendum", "50 000 Unterschriften, 100 Tage"], ["obligatorisch", "bei Verfassungsänderungen immer"]],
      aufg: [
        { t: "paare", a: "Ordne zu.", o: ["Volksinitiative", "fakultatives Referendum", "obligatorisches Referendum", "Ständemehr", "Volksmehr"], i: [
          ["Das Volk verlangt eine Änderung der Bundesverfassung.", 0],
          ["Das Volk will über ein neues Gesetz des Parlaments abstimmen und sammelt dafür Unterschriften.", 1],
          ["Über eine Verfassungsänderung des Parlaments wird immer abgestimmt.", 2],
          ["Die Mehrheit der Kantone hat Ja gesagt.", 3],
          ["Die Mehrheit aller Stimmenden hat Ja gesagt.", 4]
        ] },
        { t: "luecke", a: "Setze die richtige Zahl ein.", i: [
          ["Für eine Volksinitiative hat man {} Monate Zeit, um die Unterschriften zu sammeln.", "18"],
          ["Für ein fakultatives Referendum hat man {} Tage Zeit.", "100"],
          ["Für ein fakultatives Referendum braucht es {} Unterschriften.", ["50 000", "50000", "50'000"]]
        ] },
        { t: "wahl", a: "Wähle die richtige Antwort.", i: [
          ["Was braucht eine Volksinitiative, damit sie angenommen wird?", ["Volksmehr und Ständemehr", "nur das Volksmehr", "nur die Zustimmung des Bundesrats"], 0],
          ["Was braucht ein Gesetz beim fakultativen Referendum?", ["nur das Volksmehr", "Volks- und Ständemehr", "die Zustimmung aller Kantone"], 0],
          ["Welche Initiative wäre ungültig?", ["eine Initiative für die Einführung der Todesstrafe", "eine Initiative für mehr Ferien", "eine Initiative für tiefere Steuern"], 0],
          ["Was bedeutet «Einheit der Materie»?", ["Eine Initiative darf nur eine Sachfrage enthalten.", "Alle Kantone müssen zustimmen.", "Es braucht 100 000 Unterschriften."], 0],
          ["Wie kam das Frauenstimmrecht 1971 zustande?", ["Die Männer stimmten in einer Volksabstimmung zu.", "Der Bundesrat entschied es allein.", "Die EU verlangte es."], 0]
        ] },
        { t: "reihe", a: "Bringe die Schritte einer Volksinitiative in die richtige Reihenfolge.", i: [
          ["Weg einer Volksinitiative", ["Ein Komitee schreibt den Initiativtext.", "Es sammelt in 18 Monaten 100 000 Unterschriften.", "Bundesrat und Parlament geben eine Empfehlung ab.", "Volk und Kantone stimmen ab.", "Bei Volks- und Ständemehr wird die Verfassung geändert."]]
        ] }
      ]
    },
    3: {
      regel: "Das Ständemehr: Jeder Kanton hat eine Standesstimme, die sechs früheren Halbkantone je eine halbe. Zusammen sind es 23 Standesstimmen. Für das Ständemehr braucht es mindestens 12.\n\nEin fakultatives Referendum kann auch von acht Kantonen verlangt werden (Kantonsreferendum).\n\nAbgestimmt wird auf Bundesebene meist viermal im Jahr. Die meisten stimmen brieflich ab. Die Stimmbeteiligung liegt oft bei etwa 45 %.\n\nDas Frauenstimmrecht wurde in allen Kantonen erst 1990 eingeführt: Appenzell Innerrhoden musste vom Bundesgericht dazu gezwungen werden. Im Kanton Glarus darf man schon ab 16 auf Kantons- und Gemeindeebene abstimmen.",
      bsp: [["23", "Standesstimmen"], ["12", "nötig für das Ständemehr"], ["8 Kantone", "können ein Referendum verlangen"]],
      aufg: [
        { t: "luecke", a: "Setze die richtige Zahl ein.", i: [
          ["Insgesamt gibt es {} Standesstimmen.", "23"],
          ["Für das Ständemehr braucht es mindestens {} Standesstimmen.", "12"],
          ["Auch {} Kantone zusammen können ein Referendum verlangen.", ["8", "acht"]],
          ["Als letzter Kanton führte Appenzell Innerrhoden das Frauenstimmrecht im Jahr {} ein.", "1990"],
          ["Im Kanton Glarus darf man auf Kantonsebene schon ab {} Jahren abstimmen.", "16"]
        ] },
        { t: "wahl", a: "Wähle die richtige Antwort.", i: [
          ["Eine Initiative erhält 52 % Ja-Stimmen, aber nur 10 Standesstimmen. Was gilt?", ["Sie ist abgelehnt.", "Sie ist angenommen.", "Es wird nochmals abgestimmt."], 0],
          ["Ein Gesetz (fakultatives Referendum) erhält 51 % Ja-Stimmen, aber nur 9 Kantone stimmen zu. Was gilt?", ["Es ist angenommen, weil nur das Volksmehr zählt.", "Es ist abgelehnt.", "Der Bundesrat entscheidet."], 0],
          ["Wie stimmen die meisten Stimmberechtigten heute ab?", ["brieflich", "an der Landsgemeinde", "per SMS"], 0],
          ["Wie oft finden auf Bundesebene meist Abstimmungen statt?", ["einmal im Jahr", "viermal im Jahr", "jeden Monat"], 1],
          ["Was kann der Bundesrat einer Volksinitiative gegenüberstellen?", ["einen Gegenvorschlag", "ein Verbot", "eine zweite Initiative"], 0],
          ["Warum gibt es das Ständemehr?", ["Damit kleine Kantone nicht einfach von den grossen überstimmt werden.", "Damit die Abstimmung schneller geht.", "Damit nur Kantone abstimmen."], 0]
        ] },
        { t: "zuordnen", a: "Braucht es nur das Volksmehr oder Volks- und Ständemehr?", o: ["nur Volksmehr", "Volks- und Ständemehr"], i: [
          ["Volksinitiative", 1], ["fakultatives Referendum gegen ein Bundesgesetz", 0], ["Änderung der Bundesverfassung durch das Parlament", 1], ["Beitritt zu einer Gemeinschaft wie der EU", 1], ["Referendum gegen einen Staatsvertrag", 0]
        ] }
      ]
    }
  });

  U("pb-foederalismus", "polit", "4 Föderalismus", "Gemeinde, Kanton und Bund: wer wofür zuständig ist.", {
    1: {
      regel: "Die Schweiz ist in drei Stufen organisiert: Gemeinde (tiefste Stufe), Kanton und Bund (höchste Stufe). Das nennt man Föderalismus.\n\nGemeinden entscheiden über Dinge im Dorf oder in der Stadt, z. B. Schulhaus, Schwimmbad, Feuerwehr, Wasserversorgung.\n\nKantone sind z. B. für Polizei, Spitäler und die Volksschule zuständig. Der Bund regelt, was für die ganze Schweiz gleich sein muss: Währung (Franken), Armee, Aussenpolitik.",
      bsp: [["Gemeinde", "Schulhaus, Feuerwehr"], ["Kanton", "Polizei, Spitäler"], ["Bund", "Armee, Franken"]],
      aufg: [
        { t: "zuordnen", a: "Wer ist zuständig?", o: EBENE, i: [
          ["Bau eines neuen Schulhauses", 0], ["Armee", 2], ["Polizei, die nach einem Verkehrsunfall kommt", 1], ["Wasserversorgung im Dorf", 0], ["Schweizer Franken", 2], ["grosses Spital für die ganze Region", 1],
          ["Beziehungen zu anderen Ländern", 2], ["Feuerwehr", 0], ["Lehrplan der Volksschule", 1], ["Schwimmbad im Dorf", 0]
        ] },
        { t: "wahl", a: "Wähle die richtige Antwort.", i: [
          ["Was ist die tiefste politische Stufe der Schweiz?", ["die Gemeinde", "der Kanton", "der Bund"], 0],
          ["Was ist die höchste politische Stufe?", ["die Gemeinde", "der Kanton", "der Bund"], 2],
          ["Wie nennt man die Verteilung der Macht auf Gemeinde, Kanton und Bund?", ["Föderalismus", "Diktatur", "Pluralismus"], 0],
          ["Wie viele Kantone gibt es?", ["20", "26", "30"], 1]
        ] },
        { t: "reihe", a: "Ordne von der tiefsten zur höchsten Stufe.", i: [
          ["Die drei Stufen", ["Gemeinde", "Kanton", "Bund"]]
        ] }
      ]
    },
    2: {
      regel: "Vorteil des Föderalismus: Entscheidungen werden dort getroffen, wo die Menschen betroffen sind. Es gibt 26 Kantone und über 2000 Gemeinden.\n\nJeder Kanton hat eine eigene Verfassung, ein eigenes Parlament, eine Regierung und Gerichte. Auf allen drei Stufen bezahlt man Steuern.\n\nGemeinden und Kantone dürfen keine Gesetze ändern, die in die Verantwortung des Bundes gehören. Bundesrecht geht vor kantonalem Recht.",
      bsp: [["über 2000", "Gemeinden"], ["Steuern", "an Gemeinde, Kanton und Bund"], ["Bundesrecht", "geht vor"]],
      aufg: [
        { t: "zuordnen", a: "Stimmt die Aussage?", o: ["richtig", "falsch"], i: [
          ["Eine Gemeinde darf Gesetze ändern, für die der Bund verantwortlich ist.", 1],
          ["Jeder Kanton hat ein eigenes Parlament.", 0],
          ["Man bezahlt Steuern an Gemeinde, Kanton und Bund.", 0],
          ["Als Schweizerin oder Schweizer kann man auf allen drei Stufen mitentscheiden.", 0],
          ["Alle Kantone haben die gleichen Schulgesetze.", 1],
          ["Bundesrecht geht vor kantonalem Recht.", 0]
        ] },
        { t: "wahl", a: "Wähle die richtige Antwort.", i: [
          ["Was ist ein Vorteil des Föderalismus?", ["Man entscheidet dort, wo die Menschen betroffen sind.", "Alles wird zentral in Bern entschieden.", "Es gibt nur ein Gesetz für alles."], 0],
          ["Was ist ein Nachteil des Föderalismus?", ["Es gibt 26 verschiedene Regeln, z. B. bei den Schulen.", "Die Kantone haben keine Macht.", "Die Gemeinden dürfen nichts entscheiden."], 0],
          ["Wie viele Gemeinden gibt es ungefähr in der Schweiz?", ["etwa 200", "über 2000", "über 20 000"], 1],
          ["Was hat jeder Kanton?", ["eine eigene Verfassung", "eine eigene Armee", "eine eigene Währung"], 0],
          ["Was ist ein Budget?", ["eine Aufstellung der geplanten Einnahmen und Ausgaben", "ein Gesetz über die Polizei", "eine Abstimmung"], 0]
        ] },
        { t: "zuordnen", a: "Wer ist zuständig?", o: EBENE, i: [
          ["Autobahnen (Nationalstrassen)", 2], ["Abfallentsorgung", 0], ["Universitäten", 1], ["AHV (Altersrente)", 2], ["Ortsplanung: Wo darf gebaut werden?", 0], ["Strafverfolgung durch die Staatsanwaltschaft", 1], ["Zoll an der Grenze", 2], ["Quartierstrasse vor dem Schulhaus", 0]
        ] }
      ]
    },
    3: {
      regel: "Subsidiarität: Was die tiefere Stufe selbst lösen kann, soll sie selbst lösen. Erst wenn sie es nicht kann, übernimmt die höhere Stufe.\n\nDie Bundesverfassung zählt auf, welche Aufgaben der Bund hat. Alle anderen Aufgaben gehören den Kantonen.\n\nIn kleinen Gemeinden entscheidet die Gemeindeversammlung (alle Stimmberechtigten treffen sich). Grössere Gemeinden und Städte haben ein Gemeindeparlament.\n\nDer Finanzausgleich: Reiche Kantone geben Geld an ärmere Kantone, damit alle ihre Aufgaben erfüllen können.",
      bsp: [["Subsidiarität", "zuerst die tiefere Stufe"], ["Gemeindeversammlung", "alle Stimmberechtigten"], ["Finanzausgleich", "Geld von reichen zu ärmeren Kantonen"]],
      aufg: [
        { t: "wahl", a: "Wähle die richtige Antwort.", i: [
          ["Was bedeutet Subsidiarität?", ["Die tiefere Stufe löst, was sie selbst lösen kann.", "Der Bund entscheidet immer zuerst.", "Alle Stufen entscheiden gemeinsam."], 0],
          ["Wem gehören Aufgaben, die die Bundesverfassung dem Bund nicht zuteilt?", ["den Kantonen", "dem Bund", "der EU"], 0],
          ["Was ist der Finanzausgleich?", ["Reichere Kantone unterstützen ärmere Kantone.", "Alle bezahlen gleich viele Steuern.", "Die Gemeinden bezahlen den Bund."], 0],
          ["Wer entscheidet in einer kleinen Gemeinde über das Budget?", ["die Gemeindeversammlung", "der Bundesrat", "das Bundesgericht"], 0],
          ["Warum gibt es in grossen Städten ein Gemeindeparlament statt einer Gemeindeversammlung?", ["Weil sich nicht Tausende Menschen in einem Saal treffen können.", "Weil Städte keine Demokratie sind.", "Weil der Kanton es befiehlt."], 0]
        ] },
        { t: "paare", a: "Welche Behörde gehört zu welcher Stufe? (Beispiel Kanton Zürich)", o: ["Gemeinderat / Stadtrat", "Regierungsrat", "Bundesrat", "Gemeindeversammlung oder Gemeindeparlament", "Kantonsrat", "Bundesversammlung"], i: [
          ["Regierung der Gemeinde", 0], ["Regierung des Kantons", 1], ["Regierung der Schweiz", 2], ["Parlament der Gemeinde", 3], ["Parlament des Kantons", 4], ["Parlament der Schweiz", 5]
        ] },
        { t: "mehrfach", a: "Mehrere Antworten sind richtig.", i: [
          ["Was hat jeder Kanton?", ["eine Verfassung", "ein Parlament", "eine Regierung", "eine eigene Armee", "Gerichte"], [0, 1, 2, 4]],
          ["Wofür sind die Kantone zuständig?", ["Polizei", "Volksschule", "Armee", "Spitäler", "Währung"], [0, 1, 3]]
        ] }
      ]
    }
  });

  U("pb-gewalten", "polit", "5 Die Gewaltenteilung", "Legislative, Exekutive und Judikative: wer Gesetze macht, wer sie umsetzt und wer urteilt.", {
    1: {
      regel: "In einer Demokratie ist die Macht auf drei Gewalten verteilt. Sie kontrollieren sich gegenseitig.\n\nLegislative (gesetzgebende Gewalt): macht und ändert Gesetze, z. B. das Parlament.\nExekutive (ausführende Gewalt): setzt die Gesetze um, z. B. die Regierung und die Polizei.\nJudikative (richterliche Gewalt): urteilt bei Streitfällen, z. B. die Gerichte.\n\nNiemand darf zwei Gewalten gleichzeitig angehören.",
      bsp: [["Legislative", "macht Gesetze"], ["Exekutive", "setzt Gesetze um"], ["Judikative", "urteilt"]],
      aufg: [
        { t: "zuordnen", a: "Zu welcher Gewalt gehört das?", o: GEW, i: [
          ["Das Parlament beschliesst ein neues Gesetz.", 0], ["Die Polizei kontrolliert die Geschwindigkeit.", 1], ["Ein Gericht verurteilt einen Dieb.", 2], ["Der Bundesrat setzt ein Gesetz um.", 1],
          ["Der Nationalrat diskutiert über ein Gesetz.", 0], ["Das Bundesgericht fällt ein Urteil.", 2], ["Der Gemeinderat organisiert die Abfallentsorgung.", 1], ["Der Kantonsrat ändert das Schulgesetz.", 0]
        ] },
        { t: "paare", a: "Ordne zu.", o: ["gesetzgebende Gewalt", "ausführende Gewalt", "richterliche Gewalt"], i: [
          ["Legislative", 0], ["Exekutive", 1], ["Judikative", 2]
        ] },
        { t: "wahl", a: "Wähle die richtige Antwort.", i: [
          ["Warum gibt es die Gewaltenteilung?", ["Damit niemand zu viel Macht hat.", "Damit Gesetze schneller entstehen.", "Damit es weniger Politiker gibt."], 0],
          ["Darf jemand gleichzeitig im Parlament und im Bundesgericht sein?", ["ja", "nein", "nur am Wochenende"], 1],
          ["Wer war früher oft Legislative, Exekutive und Judikative gleichzeitig?", ["ein König", "ein Bauer", "eine Zeitung"], 0]
        ] }
      ]
    },
    2: {
      regel: "Die Gewaltenteilung gibt es auf allen drei Stufen:\n\nBund: Legislative = Bundesversammlung (Nationalrat und Ständerat), Exekutive = Bundesrat, Judikative = Bundesgericht.\nKanton Zürich: Legislative = Kantonsrat, Exekutive = Regierungsrat, Judikative = Obergericht und Bezirksgerichte.\nGemeinde: Legislative = Gemeindeversammlung oder Gemeindeparlament, Exekutive = Gemeinderat oder Stadtrat.\n\nDie Medien nennt man die «vierte Gewalt». Sie sind kein offizieller Teil, kontrollieren die anderen Gewalten aber durch ihre Berichte.",
      bsp: [["Bund", "Bundesversammlung · Bundesrat · Bundesgericht"], ["Kanton ZH", "Kantonsrat · Regierungsrat · Obergericht"], ["vierte Gewalt", "die Medien"]],
      aufg: [
        { t: "zuordnen", a: "Zu welcher Gewalt gehört die Behörde?", o: GEW, i: [
          ["Bundesrat", 1], ["Ständerat", 0], ["Obergericht", 2], ["Regierungsrat", 1], ["Kantonsrat", 0], ["Bezirksgericht", 2], ["Gemeindeversammlung", 0], ["Stadtrat", 1], ["Bundesversammlung", 0], ["Verwaltung", 1]
        ] },
        { t: "wahl", a: "Wähle die richtige Antwort.", i: [
          ["Wer ist die Exekutive des Kantons Zürich?", ["der Regierungsrat", "der Kantonsrat", "das Obergericht"], 0],
          ["Wer ist die Legislative des Bundes?", ["die Bundesversammlung", "der Bundesrat", "das Bundesgericht"], 0],
          ["Warum nennt man die Medien die «vierte Gewalt»?", ["Sie kontrollieren die anderen Gewalten durch ihre Berichte.", "Sie machen Gesetze.", "Sie fällen Urteile."], 0],
          ["Was haben Medien schon oft aufgedeckt?", ["Skandale um bestechliche Politiker", "neue Gesetze des Parlaments", "die Zauberformel"], 0],
          ["Gehört die Polizei zur Exekutive?", ["Ja, sie setzt Gesetze durch.", "Nein, sie gehört zur Judikative.", "Nein, sie gehört zur Legislative."], 0]
        ] },
        { t: "zuordnen", a: "Stimmt die Aussage?", o: ["richtig", "falsch"], i: [
          ["Ein Politiker darf gleichzeitig zur Legislative und zur Judikative gehören.", 1],
          ["Die Medien sind ein offizieller Teil der Gewaltenteilung.", 1],
          ["Die Gewalten kontrollieren sich gegenseitig.", 0],
          ["Die Exekutive macht neue Gesetze.", 1],
          ["Auch auf Kantonsebene gibt es Legislative, Exekutive und Judikative.", 0]
        ] }
      ]
    },
    3: {
      regel: "Die Gewalten kontrollieren sich gegenseitig, zum Beispiel:\n• Das Parlament wählt den Bundesrat und die Bundesrichter und kontrolliert die Arbeit der Regierung (Oberaufsicht).\n• Der Bundesrat schreibt Gesetzesentwürfe und setzt die Gesetze um.\n• Die Gerichte prüfen, ob Behörden die Gesetze richtig anwenden.\n• Das Volk kontrolliert mit Wahlen, Initiativen und Referenden.\n\nPersonelle Gewaltenteilung: Ein Mitglied des Bundesrats darf nicht gleichzeitig im Parlament oder im Bundesgericht sein.",
      bsp: [["Oberaufsicht", "Parlament kontrolliert die Regierung"], ["Wahl", "Parlament wählt Bundesrat und Bundesrichter"], ["Volk", "kontrolliert mit Wahlen und Abstimmungen"]],
      aufg: [
        { t: "wahl", a: "Wähle die richtige Antwort.", i: [
          ["Wer wählt die Mitglieder des Bundesrats?", ["das Volk", "die Bundesversammlung", "das Bundesgericht"], 1],
          ["Wer wählt die Bundesrichterinnen und Bundesrichter?", ["die Bundesversammlung", "der Bundesrat", "das Volk"], 0],
          ["Wie kontrolliert das Parlament die Regierung?", ["mit der Oberaufsicht, z. B. Fragen und Untersuchungen", "mit Gerichtsurteilen", "mit Polizeikontrollen"], 0],
          ["Eine Nationalrätin wird in den Bundesrat gewählt. Was passiert?", ["Sie muss aus dem Nationalrat austreten.", "Sie darf in beiden bleiben.", "Sie wird Bundesrichterin."], 0],
          ["Wie kontrolliert das Volk die Behörden?", ["mit Wahlen, Initiativen und Referenden", "mit Gerichtsurteilen", "gar nicht"], 0]
        ] },
        { t: "paare", a: "Wer kontrolliert wen wie?", o: ["Parlament → Bundesrat", "Gerichte → Behörden", "Volk → Parlament", "Medien → alle Gewalten"], i: [
          ["wählt und beaufsichtigt die Regierung", 0], ["prüft, ob Gesetze richtig angewendet werden", 1], ["wählt es alle vier Jahre neu oder ergreift das Referendum", 2], ["berichten über Fehler und Skandale", 3]
        ] },
        { t: "zuordnen", a: "Welche Gewalt auf welcher Stufe? Ordne die Behörde der Stufe zu.", o: EBENE, i: [
          ["Regierungsrat", 1], ["Nationalrat", 2], ["Stadtrat", 0], ["Obergericht", 1], ["Ständerat", 2], ["Stadtpräsidentin", 0], ["Grosser Rat", 1], ["Bezirksgericht", 1]
        ] }
      ]
    }
  });

  U("pb-legislative", "polit", "6 Die Legislative", "Wie ein Gesetz entsteht: vom Entwurf über die Vernehmlassung bis zur Abstimmung.", {
    1: {
      regel: "Die Legislative macht neue Gesetze oder ändert bestehende. Gesetze regeln das Zusammenleben.\n\nGemeinde: Gemeindeversammlung oder Gemeindeparlament. Kanton: Kantonsrat oder Grosser Rat. Bund: Nationalrat und Ständerat.\n\nEin Gesetz, das noch nicht fertig ist, heisst Gesetzesentwurf.",
      bsp: [["Gemeinde", "Gemeindeversammlung"], ["Kanton", "Kantonsrat"], ["Bund", "Nationalrat und Ständerat"]],
      aufg: [
        { t: "paare", a: "Wer ist die Legislative auf dieser Stufe?", o: ["Gemeindeversammlung oder Gemeindeparlament", "Kantonsrat oder Grosser Rat", "Nationalrat und Ständerat"], i: [
          ["Gemeinde", 0], ["Kanton", 1], ["Bund", 2]
        ] },
        { t: "wahl", a: "Wähle die richtige Antwort.", i: [
          ["Was macht die Legislative?", ["Sie macht und ändert Gesetze.", "Sie urteilt bei Streit.", "Sie verhaftet Verbrecher."], 0],
          ["Wie nennt man ein Gesetz, das noch nicht fertig ist?", ["Gesetzesentwurf", "Urteil", "Budget"], 0],
          ["Wozu braucht es Gesetze?", ["Sie regeln das Zusammenleben.", "Sie machen Politiker reich.", "Sie ersetzen die Schule."], 0],
          ["Wie heisst das Parlament im Kanton Zürich?", ["Kantonsrat", "Ständerat", "Regierungsrat"], 0]
        ] },
        { t: "reihe", a: "Bringe die Schritte in die richtige Reihenfolge.", i: [
          ["Weg eines Gesetzes (einfach)", ["Gesetzesentwurf", "Vernehmlassung", "Debatte im Parlament", "Abstimmung im Parlament"]]
        ] }
      ]
    },
    2: {
      regel: "Weg eines Bundesgesetzes: Gesetzesentwurf → Vernehmlassung → Debatte im Parlament → Abstimmung im Parlament → manchmal Volksabstimmung.\n\nVernehmlassung: Kantone, Parteien, Verbände und andere Organisationen werden zum Entwurf befragt.\n\nEin Gesetzesentwurf kann vom Parlament, von der Regierung oder aus einer Volksinitiative kommen. Ein neues Bundesgesetz braucht die Zustimmung beider Räte.",
      bsp: [["Vernehmlassung", "Organisationen werden befragt"], ["beide Räte", "müssen zustimmen"], ["Referendum", "danach evtl. Volksabstimmung"]],
      aufg: [
        { t: "reihe", a: "Bringe die Schritte eines Bundesgesetzes in die richtige Reihenfolge.", i: [
          ["Weg eines Bundesgesetzes", ["Gesetzesentwurf", "Vernehmlassung", "Debatte im Parlament", "Abstimmung im Parlament", "Volksabstimmung (falls Referendum)"]]
        ] },
        { t: "wahl", a: "Wähle die richtige Antwort.", i: [
          ["Was ist eine Vernehmlassung?", ["Organisationen und Interessengruppen werden zum Entwurf befragt.", "Das Volk stimmt ab.", "Das Gericht prüft das Gesetz."], 0],
          ["Woher kann ein Gesetzesentwurf kommen?", ["vom Parlament, von der Regierung oder aus einer Volksinitiative", "nur vom Bundesgericht", "nur von der Polizei"], 0],
          ["Was braucht ein neues Bundesgesetz?", ["die Zustimmung von Nationalrat und Ständerat", "nur die Zustimmung des Nationalrats", "nur die Zustimmung des Bundesrats"], 0],
          ["Wer wird in der Vernehmlassung zum Beispiel befragt?", ["Kantone, Parteien und Verbände", "nur der Bundesrat", "nur die Schulen"], 0],
          ["Wann gibt es nach einem neuen Gesetz eine Volksabstimmung?", ["wenn ein Referendum zustande kommt", "nie", "immer"], 0]
        ] },
        { t: "zuordnen", a: "Stimmt die Aussage?", o: ["richtig", "falsch"], i: [
          ["Der Kantonsrat darf Gesetze ändern, die in die Verantwortung des Bundes gehören.", 1],
          ["Bei einigen Gesetzen braucht es auch die Zustimmung von Volk und Kantonen.", 0],
          ["Ein Gesetzesentwurf ist schon gültig.", 1],
          ["Nationalrat und Ständerat wählen auch den Bundesrat.", 0]
        ] }
      ]
    },
    3: {
      regel: "Genauer Weg eines Bundesgesetzes:\n1. Der Bundesrat erarbeitet einen Entwurf und schickt ihn in die Vernehmlassung.\n2. Er überarbeitet ihn und schickt ihn mit einer Botschaft ans Parlament.\n3. Eine Kommission des ersten Rats berät den Entwurf vor, dann diskutiert der erste Rat.\n4. Danach berät der zweite Rat. Gibt es Unterschiede, gehen sie hin und her (Differenzbereinigung), wenn nötig in eine Einigungskonferenz.\n5. Schlussabstimmung in beiden Räten.\n6. Referendumsfrist von 100 Tagen; danach tritt das Gesetz in Kraft.\n\nDas Parlament trifft sich viermal im Jahr für je drei Wochen (Sessionen). Die Mitglieder arbeiten meist nebenbei noch in einem Beruf (Milizparlament).",
      bsp: [["Botschaft", "Erklärung des Bundesrats zum Entwurf"], ["Differenzbereinigung", "die Räte gleichen Unterschiede aus"], ["Session", "4-mal pro Jahr, je 3 Wochen"]],
      aufg: [
        { t: "reihe", a: "Bringe die Schritte in die richtige Reihenfolge.", i: [
          ["Ein Bundesgesetz entsteht", ["Der Bundesrat erarbeitet einen Entwurf.", "Vernehmlassung", "Botschaft an das Parlament", "Kommission und erster Rat beraten.", "Der zweite Rat berät.", "Differenzbereinigung", "Schlussabstimmung in beiden Räten", "Referendumsfrist von 100 Tagen"]]
        ] },
        { t: "wahl", a: "Wähle die richtige Antwort.", i: [
          ["Was ist eine Session?", ["eine Sitzungsperiode des Parlaments", "eine Volksabstimmung", "ein Gerichtsurteil"], 0],
          ["Wie oft trifft sich das eidgenössische Parlament zu einer ordentlichen Session?", ["viermal im Jahr", "jede Woche", "einmal in vier Jahren"], 0],
          ["Was bedeutet «Milizparlament»?", ["Die Parlamentsmitglieder haben meist noch einen anderen Beruf.", "Im Parlament sitzen nur Soldaten.", "Das Parlament wird nicht gewählt."], 0],
          ["Was passiert, wenn Nationalrat und Ständerat ein Gesetz unterschiedlich beschliessen?", ["Differenzbereinigung, wenn nötig Einigungskonferenz", "Das Bundesgericht entscheidet.", "Der Bundesrat entscheidet allein."], 0],
          ["Wer berät ein Gesetz im Parlament zuerst im Detail vor?", ["eine Kommission", "das Bundesgericht", "die Medien"], 0],
          ["Wie lange dauert die Referendumsfrist?", ["30 Tage", "100 Tage", "18 Monate"], 1]
        ] },
        { t: "paare", a: "Mit welchem Instrument können Parlamentsmitglieder etwas erreichen?", o: ["Motion", "Postulat", "Interpellation", "Parlamentarische Initiative"], i: [
          ["verpflichtet den Bundesrat, ein Gesetz vorzulegen", 0], ["beauftragt den Bundesrat, etwas zu prüfen und einen Bericht zu schreiben", 1], ["eine Frage an den Bundesrat, die er beantworten muss", 2], ["ein Parlamentsmitglied schlägt selbst ein Gesetz vor", 3]
        ] }
      ]
    }
  });

  U("pb-parlament", "polit", "7 Parteien und Parlament", "Nationalrat, Ständerat, Zweikammersystem und die wichtigsten Parteien.", {
    1: {
      regel: "Das Parlament der Schweiz hat zwei Kammern: Der Nationalrat hat 200 Sitze, der Ständerat 46 Sitze. Zusammen bilden sie die Vereinigte Bundesversammlung.\n\nIm Nationalrat haben grosse Kantone mehr Sitze, Zürich zum Beispiel 36. Im Ständerat hat jeder Kanton zwei Sitze, die früheren Halbkantone je einen.\n\nBeide Räte werden alle vier Jahre gewählt. Das Parlament tagt im Bundeshaus in Bern.",
      bsp: [["Nationalrat", "200 Sitze"], ["Ständerat", "46 Sitze"], ["Bundeshaus", "in Bern"]],
      aufg: [
        { t: "luecke", a: "Setze die richtige Zahl ein.", i: [
          ["Der Nationalrat hat {} Sitze.", "200"],
          ["Der Ständerat hat {} Sitze.", "46"],
          ["Im Ständerat hat ein Kanton normalerweise {} Sitze.", ["2", "zwei"]],
          ["Der Kanton Zürich hat {} Sitze im Nationalrat.", "36"],
          ["Das Parlament wird alle {} Jahre gewählt.", ["4", "vier"]]
        ] },
        { t: "wahl", a: "Wähle die richtige Antwort.", i: [
          ["Wie nennt man National- und Ständerat zusammen?", ["Vereinigte Bundesversammlung", "Bundesrat", "Bundesgericht"], 0],
          ["Wo tagt das Parlament?", ["im Bundeshaus in Bern", "im Rathaus Zürich", "in Lausanne"], 0],
          ["In welchem Rat haben grosse Kantone mehr Sitze?", ["im Nationalrat", "im Ständerat", "im Bundesrat"], 0],
          ["Was ist die grösste Partei der Schweiz?", ["SVP", "Grüne", "GLP"], 0],
          ["Wie heisst ein Parlament mit zwei Räten?", ["Zweikammersystem", "Einparteiensystem", "Zauberformel"], 0]
        ] },
        { t: "zuordnen", a: "Nationalrat oder Ständerat?", o: ["Nationalrat", "Ständerat"], i: [
          ["200 Sitze", 0], ["46 Sitze", 1], ["Grosse Kantone haben mehr Sitze.", 0], ["Jeder Kanton hat fast gleich viele Sitze.", 1], ["auch «grosse Kammer» genannt", 0], ["auch «kleine Kammer» genannt", 1]
        ] }
      ]
    },
    2: {
      regel: "Die meisten Politikerinnen und Politiker gehören einer Partei an. Wichtige Parteien:\n• SVP: grösste Partei, Unabhängigkeit der Schweiz, strenge Ausländerpolitik\n• SP: soziale Gerechtigkeit, Gleichstellung\n• FDP: Wirtschaft, Freiheit, wenig Staat\n• Die Mitte (früher CVP): Familien, Zusammenhalt\n• Grüne: Umwelt- und Klimaschutz\n• GLP (Grünliberale): Umwelt und Wirtschaft\n\nParteien beeinflussen mit Werbekampagnen Wahlen und Abstimmungen. Das Zweikammersystem schützt die Mitsprache der kleinen Kantone.",
      bsp: [["SVP", "Unabhängigkeit"], ["SP", "soziale Gerechtigkeit"], ["Grüne", "Umwelt"]],
      aufg: [
        { t: "paare", a: "Welche Partei passt zum Schwerpunkt?", o: ["SVP", "SP", "FDP", "Die Mitte", "Grüne", "GLP"], i: [
          ["Unabhängigkeit der Schweiz, strenge Ausländerpolitik", 0], ["soziale Gerechtigkeit und Gleichstellung", 1], ["Wirtschaft und Freiheit, wenig Staat", 2],
          ["Familien und Zusammenhalt, früher CVP", 3], ["Umwelt- und Klimaschutz", 4], ["Umwelt und Wirtschaft verbinden", 5]
        ] },
        { t: "wahl", a: "Wähle die richtige Antwort.", i: [
          ["Warum gibt es den Ständerat?", ["Damit auch kleine Kantone gleich viel Mitsprache haben.", "Damit Zürich mehr Macht hat.", "Damit der Bundesrat kontrolliert wird."], 0],
          ["Wie hiess Die Mitte früher?", ["CVP", "SP", "FDP"], 0],
          ["Wie beeinflussen Parteien Abstimmungen?", ["mit Werbekampagnen", "mit Gerichtsurteilen", "mit Polizeieinsätzen"], 0],
          ["Wie viele Nationalratssitze hat ein sehr kleiner Kanton wie Uri mindestens?", ["keinen", "einen", "zwei"], 1],
          ["Wer wählt die Mitglieder des Nationalrats?", ["das Volk des jeweiligen Kantons", "der Bundesrat", "der Ständerat"], 0]
        ] },
        { t: "zuordnen", a: "Stimmt die Aussage?", o: ["richtig", "falsch"], i: [
          ["Kantone mit vielen Einwohnern haben im Nationalrat mehr Sitze.", 0],
          ["Ein neues Bundesgesetz braucht nur die Zustimmung des Nationalrats.", 1],
          ["Im Ständerat sind alle Kantone fast gleich stark.", 0],
          ["Jeder Kanton hat mindestens einen Sitz im Nationalrat.", 0],
          ["Die Grünen sind die grösste Partei der Schweiz.", 1]
        ] }
      ]
    },
    3: {
      regel: "Der Nationalrat wird im Proporzwahlverfahren gewählt: Die Sitze werden nach dem Stimmenanteil der Parteien verteilt. Auf dem Wahlzettel kann man kumulieren (einen Namen zweimal schreiben) und panaschieren (Namen von anderen Listen aufschreiben).\n\nDer Ständerat wird in den meisten Kantonen im Majorzverfahren gewählt: Gewählt ist, wer am meisten Stimmen hat.\n\nParlamentsmitglieder gleicher Parteien bilden eine Fraktion (mindestens fünf Mitglieder). Der Nationalrat und der Ständerat haben jedes Jahr eine neue Präsidentin oder einen neuen Präsidenten.",
      bsp: [["Proporz", "Sitze nach Stimmenanteil"], ["Majorz", "die meisten Stimmen gewinnen"], ["kumulieren / panaschieren", "Namen doppelt / von anderen Listen"]],
      aufg: [
        { t: "paare", a: "Ordne den Begriff der Erklärung zu.", o: ["Proporzwahl", "Majorzwahl", "kumulieren", "panaschieren", "Fraktion"], i: [
          ["Die Sitze werden nach dem Stimmenanteil der Parteien verteilt.", 0], ["Gewählt ist, wer am meisten Stimmen hat.", 1], ["Einen Namen zweimal auf den Wahlzettel schreiben.", 2],
          ["Namen von verschiedenen Parteilisten auf den Wahlzettel schreiben.", 3], ["Parlamentsmitglieder mit ähnlicher Meinung schliessen sich zusammen.", 4]
        ] },
        { t: "wahl", a: "Wähle die richtige Antwort.", i: [
          ["Wie wird der Nationalrat gewählt?", ["im Proporzverfahren", "im Majorzverfahren", "vom Bundesrat"], 0],
          ["Wie wird der Ständerat in den meisten Kantonen gewählt?", ["im Majorzverfahren", "im Proporzverfahren", "vom Nationalrat"], 0],
          ["Wie viele Mitglieder braucht eine Fraktion mindestens?", ["zwei", "fünf", "zwanzig"], 1],
          ["Wie lange ist jemand Präsidentin oder Präsident des Nationalrats?", ["ein Jahr", "vier Jahre", "auf Lebenszeit"], 0],
          ["Welches Wahlverfahren nützt auch kleineren Parteien?", ["Proporz", "Majorz", "beide gleich"], 0]
        ] },
        { t: "luecke", a: "Rechne.", i: [
          ["National- und Ständerat zusammen haben {} Sitze.", "246"],
          ["20 Kantone mit 2 Sitzen und 6 Kantone mit 1 Sitz ergeben {} Ständeratssitze.", "46"],
          ["Für eine Mehrheit im Nationalrat braucht es mindestens {} Stimmen.", "101"]
        ] }
      ]
    }
  });

  U("pb-bundesrat", "polit", "8 Der Bundesrat", "Die Regierung der Schweiz: sieben Mitglieder, Departemente, Zauberformel und Kollegialitätsprinzip.", {
    1: {
      regel: "Der Bundesrat ist die Regierung der Schweiz (Exekutive auf Bundesebene). Er hat sieben Mitglieder mit gleich viel Macht.\n\nEr wird alle vier Jahre von der Vereinigten Bundesversammlung gewählt, nicht vom Volk.\n\nJedes Mitglied leitet ein Departement (in anderen Ländern: Ministerium). Die Exekutive macht keine neuen Gesetze, sondern setzt sie um.",
      bsp: [["7", "Mitglieder"], ["4 Jahre", "Amtsdauer"], ["Departement", "Aufgabenbereich eines Mitglieds"]],
      aufg: [
        { t: "wahl", a: "Wähle die richtige Antwort.", i: [
          ["Wie viele Mitglieder hat der Bundesrat?", ["fünf", "sieben", "neun"], 1],
          ["Wer wählt den Bundesrat?", ["das Volk", "die Vereinigte Bundesversammlung", "die Kantone"], 1],
          ["Für wie lange wird der Bundesrat gewählt?", ["ein Jahr", "vier Jahre", "auf Lebenszeit"], 1],
          ["Zu welcher Gewalt gehört der Bundesrat?", ["Legislative", "Exekutive", "Judikative"], 1],
          ["Wie heisst der Aufgabenbereich eines Bundesratsmitglieds?", ["Departement", "Kanton", "Fraktion"], 0],
          ["Macht der Bundesrat neue Gesetze?", ["Nein, er setzt sie um und schreibt Entwürfe.", "Ja, ganz allein.", "Ja, zusammen mit dem Bundesgericht."], 0]
        ] },
        { t: "luecke", a: "Setze das richtige Wort oder die richtige Zahl ein.", i: [
          ["Der Bundesrat hat {} Mitglieder.", ["7", "sieben"]],
          ["Jedes Mitglied des Bundesrats leitet ein {}.", "Departement"],
          ["Der Bundesrat ist die {} der Schweiz.", "Regierung"]
        ] },
        { t: "zuordnen", a: "Stimmt die Aussage?", o: ["richtig", "falsch"], i: [
          ["Im Bundesrat gibt es einen Präsidenten, der viel mehr Macht hat als die anderen.", 1],
          ["Alle sieben Mitglieder haben gleich viel Macht.", 0],
          ["Das Volk wählt den Bundesrat direkt.", 1],
          ["Der Bundesrat arbeitet im Bundeshaus in Bern.", 0]
        ] }
      ]
    },
    2: {
      regel: "Die sieben Departemente:\n• EDA: Aussenpolitik\n• EDI: Gesundheit, Altersvorsorge, Kultur\n• EJPD: Justiz, Polizei, Migration\n• VBS: Armee, Bevölkerungsschutz, Sport\n• EFD: Finanzen, Steuern, Zoll\n• WBF: Wirtschaft, Bildung, Forschung\n• UVEK: Verkehr, Energie, Umwelt, Kommunikation\n\nZauberformel: SVP, SP und FDP haben je zwei Sitze, Die Mitte einen. Das ist kein Gesetz, sondern eine Abmachung.\n\nKollegialitätsprinzip: Der Bundesrat entscheidet gemeinsam, und alle vertreten nach aussen die Mehrheitsmeinung.",
      bsp: [["Zauberformel", "2 SVP, 2 SP, 2 FDP, 1 Mitte"], ["Kollegialität", "gemeinsam entscheiden, gemeinsam vertreten"], ["UVEK", "Verkehr, Energie, Umwelt"]],
      aufg: [
        { t: "paare", a: "Welches Departement ist zuständig?", o: ["EDA", "EDI", "EJPD", "VBS", "EFD", "WBF", "UVEK"], i: [
          ["Beziehungen zu anderen Ländern", 0], ["Gesundheit und AHV", 1], ["Asyl und Migration", 2], ["Armee und Sport", 3], ["Steuern und Bundesfinanzen", 4], ["Berufsbildung und Wirtschaft", 5], ["Bahn, Strassen und Energie", 6]
        ] },
        { t: "wahl", a: "Wähle die richtige Antwort.", i: [
          ["Was ist die Zauberformel?", ["eine Abmachung, wie die Bundesratssitze auf die Parteien verteilt werden", "ein Gesetz über Steuern", "ein Zaubertrick im Bundeshaus"], 0],
          ["Wie viele Sitze hat Die Mitte nach der Zauberformel?", ["einen", "zwei", "drei"], 0],
          ["Was bedeutet das Kollegialitätsprinzip?", ["Alle vertreten nach aussen die gemeinsame Mehrheitsmeinung.", "Jeder sagt öffentlich seine eigene Meinung.", "Der Präsident entscheidet allein."], 0],
          ["Worauf achtet man bei der Wahl des Bundesrats ausserdem?", ["dass die Sprachregionen vertreten sind", "dass alle aus Zürich kommen", "dass alle gleich alt sind"], 0],
          ["Was passiert meistens mit Bundesratsmitgliedern, die wieder kandidieren?", ["Sie werden wiedergewählt.", "Sie werden abgewählt.", "Sie müssen eine Prüfung machen."], 0]
        ] },
        { t: "zuordnen", a: "Wie viele Bundesratssitze hat die Partei nach der Zauberformel?", o: ["2 Sitze", "1 Sitz", "kein Sitz"], i: [
          ["SVP", 0], ["SP", 0], ["FDP", 0], ["Die Mitte", 1], ["Grüne", 2], ["GLP", 2]
        ] }
      ]
    },
    3: {
      regel: "Die Bundespräsidentin oder der Bundespräsident wird jedes Jahr neu aus dem Bundesrat gewählt. Sie oder er ist «Erste unter Gleichen» (primus inter pares): leitet die Sitzungen und vertritt die Schweiz im Ausland, hat aber nicht mehr Macht.\n\nDie Bundeskanzlerin oder der Bundeskanzler leitet die Bundeskanzlei, bereitet die Sitzungen vor und wird oft «achtes Mitglied» genannt, hat aber kein Stimmrecht.\n\nDie Wahl findet in der Wintersession im Dezember statt. Gewählt ist, wer das absolute Mehr erreicht (mehr als die Hälfte der gültigen Stimmen). Die Departemente verteilt der Bundesrat selbst.\n\nKonkordanz: Die grossen Parteien regieren gemeinsam. Die erste Zauberformel gab es 1959.",
      bsp: [["primus inter pares", "Erste/r unter Gleichen"], ["Bundeskanzler/in", "«achtes Mitglied», ohne Stimmrecht"], ["Konkordanz", "grosse Parteien regieren gemeinsam"]],
      aufg: [
        { t: "wahl", a: "Wähle die richtige Antwort.", i: [
          ["Wie lange ist jemand Bundespräsidentin oder Bundespräsident?", ["ein Jahr", "vier Jahre", "acht Jahre"], 0],
          ["Was bedeutet «primus inter pares»?", ["Erster unter Gleichen", "Chef über alle", "der Jüngste im Bundesrat"], 0],
          ["Wer verteilt die Departemente?", ["der Bundesrat selbst", "das Volk", "das Bundesgericht"], 0],
          ["In welchem Monat wird der Bundesrat gewählt?", ["im Dezember", "im August", "im April"], 0],
          ["Was braucht jemand für die Wahl in den Bundesrat?", ["das absolute Mehr der Stimmen der Bundesversammlung", "100 000 Unterschriften", "das Ständemehr"], 0],
          ["Was bedeutet Konkordanz?", ["Die grossen Parteien regieren gemeinsam.", "Nur eine Partei regiert.", "Das Volk wählt die Regierung."], 0],
          ["Seit wann gibt es eine Zauberformel?", ["1848", "1959", "2008"], 1]
        ] },
        { t: "paare", a: "Ordne zu.", o: ["Bundespräsident/in", "Bundeskanzler/in", "Vizepräsident/in", "Vereinigte Bundesversammlung"], i: [
          ["leitet ein Jahr lang die Sitzungen und vertritt die Schweiz im Ausland", 0], ["leitet die Bundeskanzlei, ohne Stimmrecht im Bundesrat", 1], ["wird meist im nächsten Jahr Bundespräsident/in", 2], ["wählt alle Mitglieder des Bundesrats", 3]
        ] },
        { t: "luecke", a: "Rechne.", i: [
          ["In der Vereinigten Bundesversammlung sitzen {} Personen.", "246"],
          ["Wenn alle 246 eine gültige Stimme abgeben, braucht es für das absolute Mehr {} Stimmen.", "124"]
        ] }
      ]
    }
  });

  U("pb-gerichte", "polit", "9 Die Gerichte", "Die Judikative: Instanzen, das Bundesgericht und wie Richterinnen und Richter gewählt werden.", {
    1: {
      regel: "Die Judikative (Gerichte) urteilt bei Streitfällen, kontrolliert die Anwendung der Gesetze und schützt die Rechte der Menschen. Sie macht keine Gesetze.\n\nDas Bundesgericht ist das höchste Gericht der Schweiz. Sein Urteil ist endgültig. Der Hauptsitz ist in Lausanne.\n\nEine Instanz ist eine Behörde oder ein Gericht, das für eine Entscheidung zuständig ist.",
      bsp: [["Judikative", "urteilt"], ["Bundesgericht", "höchstes Gericht, Lausanne"], ["Instanz", "zuständige Stelle"]],
      aufg: [
        { t: "wahl", a: "Wähle die richtige Antwort.", i: [
          ["Was ist das höchste Gericht der Schweiz?", ["das Bundesgericht", "das Bezirksgericht", "das Obergericht"], 0],
          ["Wo ist der Hauptsitz des Bundesgerichts?", ["in Bern", "in Lausanne", "in Zürich"], 1],
          ["Was macht die Judikative?", ["Sie urteilt bei Streitfällen.", "Sie macht Gesetze.", "Sie leitet die Armee."], 0],
          ["Kann man ein Urteil des Bundesgerichts in der Schweiz weiterziehen?", ["Nein, es ist endgültig.", "Ja, an das Bezirksgericht.", "Ja, an den Bundesrat."], 0],
          ["Was ist eine Instanz?", ["eine Behörde oder ein Gericht, das zuständig ist", "eine Partei", "ein Gesetz"], 0]
        ] },
        { t: "zuordnen", a: "Stimmt die Aussage?", o: ["richtig", "falsch"], i: [
          ["Die Judikative macht Gesetze.", 1], ["Gerichte schützen die Rechte der Bürgerinnen und Bürger.", 0], ["Das Bundesgericht steht in Lausanne.", 0], ["Gerichte kontrollieren, ob Gesetze richtig angewendet werden.", 0]
        ] },
        { t: "reihe", a: "Ordne die Gerichte von unten nach oben (Kanton Zürich).", i: [
          ["Gerichte von unten nach oben", ["Bezirksgericht", "Obergericht", "Bundesgericht"]]
        ] }
      ]
    },
    2: {
      regel: "Stufen der Gerichte: Friedensrichter und Bezirksgericht → Kantonsgericht oder Obergericht → Bundesgericht. Man kann keine Stufe überspringen.\n\nDas Bundesgericht hat Standorte in Lausanne (Hauptsitz) und Luzern. Weitere Gerichte des Bundes sind in Bellinzona (Bundesstrafgericht) und St. Gallen (Bundesverwaltungsgericht).\n\nDie Bundesrichterinnen und Bundesrichter werden von der Vereinigten Bundesversammlung für sechs Jahre gewählt und dürfen bis 68 arbeiten.",
      bsp: [["Friedensrichter", "versucht zuerst eine Einigung"], ["6 Jahre", "Amtsdauer der Bundesrichter"], ["68", "Altersgrenze"]],
      aufg: [
        { t: "reihe", a: "Bringe die Gerichte in die richtige Reihenfolge, von unten nach oben.", i: [
          ["Instanzen", ["Friedensrichter", "Bezirksgericht", "Obergericht / Kantonsgericht", "Bundesgericht"]]
        ] },
        { t: "wahl", a: "Wähle die richtige Antwort.", i: [
          ["Wer wählt die Bundesrichterinnen und Bundesrichter?", ["die Vereinigte Bundesversammlung", "das Volk", "der Bundesrat"], 0],
          ["Für wie viele Jahre werden Bundesrichter gewählt?", ["vier", "sechs", "zwölf"], 1],
          ["Bis zu welchem Alter dürfen Bundesrichter arbeiten?", ["65", "68", "75"], 1],
          ["Darf man vom Bezirksgericht direkt ans Bundesgericht gehen?", ["Nein, man kann keine Stufe überspringen.", "Ja, immer.", "Nur bei Verkehrsunfällen."], 0],
          ["Wo ist das Bundesstrafgericht?", ["in Bellinzona", "in Basel", "in Chur"], 0],
          ["Was versucht der Friedensrichter?", ["eine Einigung ohne Gerichtsverfahren", "eine Gefängnisstrafe", "ein neues Gesetz"], 0]
        ] },
        { t: "luecke", a: "Setze die richtige Zahl oder den richtigen Ort ein.", i: [
          ["Bundesrichter werden für {} Jahre gewählt.", ["6", "sechs"]],
          ["Bundesrichter dürfen bis {} arbeiten.", "68"],
          ["Der Hauptsitz des Bundesgerichts ist in {}.", "Lausanne"]
        ] }
      ]
    },
    3: {
      regel: "Es gibt verschiedene Rechtsgebiete:\n• Zivilrecht: Streit zwischen Privatpersonen, z. B. Miete, Erbschaft, Scheidung, Arbeitsvertrag.\n• Strafrecht: Der Staat verfolgt Straftaten, z. B. Diebstahl, Körperverletzung.\n• Öffentliches Recht: Streit mit dem Staat, z. B. Baubewilligung, Steuern.\n\nDas Jugendstrafrecht gilt für Jugendliche von 10 bis 18 Jahren. Es will vor allem erziehen und schützen.\n\nWer glaubt, dass seine Menschenrechte verletzt wurden, kann nach dem Bundesgericht noch an den Europäischen Gerichtshof für Menschenrechte in Strassburg gelangen.",
      bsp: [["Zivilrecht", "Privatpersonen streiten"], ["Strafrecht", "Straftaten"], ["Strassburg", "Gerichtshof für Menschenrechte"]],
      aufg: [
        { t: "zuordnen", a: "Welches Rechtsgebiet ist betroffen?", o: ["Zivilrecht", "Strafrecht", "Öffentliches Recht"], i: [
          ["Ein Vermieter will die Kaution nicht zurückzahlen.", 0], ["Ein Jugendlicher stiehlt ein Velo.", 1], ["Die Gemeinde verweigert eine Baubewilligung.", 2], ["Zwei Geschwister streiten um ein Erbe.", 0],
          ["Jemand fährt mit 100 km/h durch ein Dorf.", 1], ["Eine Lernende bekommt ihren Lohn nicht.", 0], ["Ein Mann ist mit seiner Steuerrechnung nicht einverstanden.", 2], ["Bei einer Schlägerei wird jemand verletzt.", 1]
        ] },
        { t: "wahl", a: "Wähle die richtige Antwort.", i: [
          ["Für welches Alter gilt das Jugendstrafrecht?", ["10 bis 18 Jahre", "14 bis 25 Jahre", "6 bis 16 Jahre"], 0],
          ["Was ist das Ziel des Jugendstrafrechts?", ["vor allem erziehen und schützen", "möglichst lange Gefängnisstrafen", "hohe Bussen"], 0],
          ["Wo ist der Europäische Gerichtshof für Menschenrechte?", ["in Strassburg", "in Lausanne", "in Brüssel"], 0],
          ["Gehört der Europäische Gerichtshof für Menschenrechte zur EU?", ["Nein, zum Europarat.", "Ja.", "Er gehört zur UNO."], 0],
          ["Warum ist es wichtig, dass Gerichte unabhängig sind?", ["Damit sie nicht von der Regierung beeinflusst werden.", "Damit sie Gesetze machen können.", "Damit sie weniger arbeiten müssen."], 0]
        ] },
        { t: "zuordnen", a: "Stimmt die Aussage?", o: ["richtig", "falsch"], i: [
          ["Die Zahl der Fälle am Bundesgericht ist in den letzten Jahren gestiegen.", 0],
          ["Beim Strafrecht klagt meist der Staat, vertreten durch die Staatsanwaltschaft.", 0],
          ["Ein 8-jähriges Kind kann nach dem Jugendstrafrecht bestraft werden.", 1],
          ["Richterinnen und Richter gehören in der Schweiz oft einer Partei an.", 0]
        ] }
      ]
    }
  });

  U("pb-eu", "polit", "10 Die Schweiz und die EU", "Was die Europäische Union ist und wie die Schweiz mit ihr zusammenarbeitet.", {
    1: {
      regel: "Die Europäische Union (EU) ist ein Zusammenschluss von 27 Ländern mit rund 450 Millionen Menschen. Ziele: Frieden, Stabilität und Wohlstand.\n\nDie Schweiz ist kein Mitglied der EU. Die EU ist aber ihr wichtigster Handelspartner.\n\nDie Schweiz und die EU haben viele Verträge abgeschlossen, die Bilateralen Verträge.",
      bsp: [["27", "Mitgliedsländer"], ["Schweiz", "kein Mitglied"], ["Bilaterale", "Verträge Schweiz–EU"]],
      aufg: [
        { t: "wahl", a: "Wähle die richtige Antwort.", i: [
          ["Wie viele Länder sind in der EU?", ["12", "27", "50"], 1],
          ["Ist die Schweiz Mitglied der EU?", ["ja", "nein", "nur Zürich"], 1],
          ["Was sind Ziele der EU?", ["Frieden, Stabilität und Wohlstand", "eine gemeinsame Armee für die ganze Welt", "gleiche Steuern für alle Menschen"], 0],
          ["Wer ist der wichtigste Handelspartner der Schweiz?", ["die EU", "Japan", "Australien"], 0],
          ["Wie heissen die Verträge zwischen der Schweiz und der EU?", ["Bilaterale Verträge", "Zauberformel", "Landsgemeinde"], 0],
          ["Wie viele Menschen leben ungefähr in der EU?", ["45 Millionen", "450 Millionen", "4,5 Milliarden"], 1]
        ] },
        { t: "zuordnen", a: "Stimmt die Aussage?", o: ["richtig", "falsch"], i: [
          ["Wer von der Schweiz nach Deutschland reist, muss an der Grenze immer den Pass zeigen.", 1],
          ["Viele EU-Länder bezahlen mit dem Euro.", 0],
          ["Die Schweiz bezahlt mit dem Euro.", 1],
          ["Die EU hat ein eigenes Parlament.", 0]
        ] }
      ]
    },
    2: {
      regel: "Die EU wurde 1993 gegründet. Vorläufer war die Montanunion (1951), die den Handel mit Kohle und Stahl vereinfachte. Die EU hat den Euro und ein Parlament.\n\nWichtige Verträge der Schweiz mit der EU: Freihandelsabkommen (1972), Bilaterale I (1999), Bilaterale II (2004).\n\nDie Personenfreizügigkeit erlaubt Schweizerinnen und Schweizern, unkompliziert in der EU zu leben und zu arbeiten, und umgekehrt. Dank Schengen muss man an der Grenze meist keinen Pass zeigen.",
      bsp: [["1951", "Montanunion"], ["1993", "Gründung der EU"], ["1999 / 2004", "Bilaterale I / II"]],
      aufg: [
        { t: "reihe", a: "Bringe die Ereignisse in die richtige Reihenfolge.", i: [
          ["Was geschah zuerst? Ordne von alt nach neu.", ["Montanunion für Kohle und Stahl", "Freihandelsabkommen Schweiz–EU", "Gründung der EU", "Bilaterale I", "Bilaterale II"], "Montanunion 1951 · Freihandelsabkommen 1972 · Gründung der EU 1993 · Bilaterale I 1999 · Bilaterale II 2004"]
        ] },
        { t: "wahl", a: "Wähle die richtige Antwort.", i: [
          ["Wann wurde die EU gegründet?", ["1951", "1993", "2004"], 1],
          ["Was vereinfachte die Montanunion?", ["den Handel mit Kohle und Stahl", "den Handel mit Käse", "das Reisen mit dem Zug"], 0],
          ["Was erlaubt die Personenfreizügigkeit?", ["unkompliziert in der EU zu leben und zu arbeiten", "gratis Zug zu fahren", "in der EU abzustimmen"], 0],
          ["Warum muss man an der Grenze meist keinen Pass zeigen?", ["wegen des Schengen-Abkommens", "weil die Schweiz in der EU ist", "weil es keine Grenzen gibt"], 0],
          ["Wann wurden die Bilateralen I unterzeichnet?", ["1972", "1999", "2021"], 1]
        ] },
        { t: "luecke", a: "Setze die richtige Jahreszahl ein.", i: [
          ["Die EU wurde {} gegründet.", "1993"],
          ["Die Bilateralen II wurden {} unterzeichnet.", "2004"],
          ["Das Freihandelsabkommen mit der EU stammt aus dem Jahr {}.", "1972"]
        ] }
      ]
    },
    3: {
      regel: "1992 sagte das Schweizer Volk knapp Nein zum Europäischen Wirtschaftsraum (EWR). Seither geht die Schweiz den «bilateralen Weg»: einzelne Verträge statt EU-Beitritt.\n\n2021 brach der Bundesrat die Verhandlungen über ein Rahmenabkommen ab. Danach verhandelte die Schweiz ein neues Vertragspaket (Bilaterale III). Es wurde im März 2026 unterzeichnet und wird nun im Parlament beraten. Kommt ein Referendum zustande, stimmt das Volk ab.\n\nEin EU-Beitritt hat in der Schweiz zurzeit keine Mehrheit. Die Schweiz ist aber Mitglied der EFTA, zusammen mit Norwegen, Island und Liechtenstein.",
      bsp: [["1992", "Nein zum EWR"], ["2021", "Rahmenabkommen abgebrochen"], ["Bilaterale III", "neues Paket, 2026 im Parlament"]],
      aufg: [
        { t: "wahl", a: "Wähle die richtige Antwort.", i: [
          ["Wozu sagte das Volk 1992 Nein?", ["zum Europäischen Wirtschaftsraum (EWR)", "zum Frauenstimmrecht", "zur UNO"], 0],
          ["Was bedeutet der «bilaterale Weg»?", ["Einzelne Verträge mit der EU statt Beitritt", "Die Schweiz tritt der EU bei", "Die Schweiz bricht alle Kontakte ab"], 0],
          ["Was passierte 2021?", ["Der Bundesrat brach die Verhandlungen über ein Rahmenabkommen ab.", "Die Schweiz trat der EU bei.", "Die EU wurde gegründet."], 0],
          ["Wie heisst das neue Vertragspaket zwischen der Schweiz und der EU?", ["Bilaterale III", "Montanunion", "Zauberformel"], 0],
          ["Mit welchen Ländern ist die Schweiz in der EFTA?", ["Norwegen, Island, Liechtenstein", "Deutschland, Frankreich, Italien", "USA, Kanada, Mexiko"], 0],
          ["Welches Land ist 2020 aus der EU ausgetreten?", ["Grossbritannien", "Spanien", "Polen"], 0]
        ] },
        { t: "zuordnen", a: "Ist das eher ein Argument für oder gegen enge Verträge mit der EU?", o: ["dafür", "dagegen"], i: [
          ["Schweizer Firmen können einfacher in die EU verkaufen.", 0], ["Die Schweiz muss EU-Regeln übernehmen.", 1], ["Forschende können an EU-Programmen teilnehmen.", 0],
          ["Die Schweiz verliert einen Teil ihrer Unabhängigkeit.", 1], ["Fachkräfte aus der EU können in der Schweiz arbeiten.", 0], ["Es kommen mehr Menschen in die Schweiz.", 1]
        ] },
        { t: "zuordnen", a: "Stimmt die Aussage?", o: ["richtig", "falsch"], i: [
          ["Ein EU-Beitritt hat in der Schweiz zurzeit eine politische Mehrheit.", 1],
          ["Die EU vertritt die Interessen ihrer Mitglieder auch gegenüber anderen Ländern.", 0],
          ["Über ein neues Vertragspaket mit der EU kann das Volk mit einem Referendum abstimmen.", 0],
          ["Die Schweiz ist Mitglied der EFTA.", 0]
        ] }
      ]
    }
  });

  // ======================================================= WORTSCHATZ: REDEWENDUNGEN
  const RW_INFO = "Eine Redewendung ist eine feste Wortgruppe mit einer übertragenen (bildlichen) Bedeutung. Man darf sie nicht wörtlich verstehen: Wer «Tomaten auf den Augen hat», hat keine Tomaten im Gesicht, sondern sieht etwas Offensichtliches nicht.\n\nDie Wörter einer Redewendung kann man nicht einfach austauschen. Es heisst «die Daumen drücken», nicht «die Finger drücken».";

  U("rw-koerper", "rwort", "Redewendungen mit Körperteilen", "Daumen drücken, Nase voll haben, Tomaten auf den Augen: Was meinen diese Redewendungen wirklich?", {
    1: { regel: RW_INFO,
      bsp: [["jemandem die Daumen drücken", "jemandem Glück wünschen"], ["die Nase voll haben", "genug von etwas haben"], ["Tomaten auf den Augen haben", "etwas Offensichtliches nicht sehen"]],
      aufg: [
        { t: "wahl", a: "Was bedeutet die Redewendung?", i: [
          ["Ich drücke dir die Daumen für die Prüfung.", ["Ich wünsche dir Glück.", "Ich tue dir weh.", "Ich halte deine Hand."], 0],
          ["Ich habe die Nase voll vom Regen.", ["Ich bin erkältet.", "Ich habe genug davon.", "Ich rieche den Regen."], 1],
          ["Hast du Tomaten auf den Augen? Das Heft liegt doch vor dir!", ["Bist du müde?", "Siehst du das nicht?", "Hast du Hunger?"], 1],
          ["Kannst du mir unter die Arme greifen?", ["Kannst du mich kitzeln?", "Kannst du mir helfen?", "Kannst du mich tragen?"], 1],
          ["Heute bin ich mit dem linken Fuss aufgestanden.", ["Ich habe schlechte Laune.", "Ich bin früh aufgestanden.", "Mein Fuss tut weh."], 0],
          ["Ich zerbreche mir den Kopf über diese Aufgabe.", ["Ich habe Kopfweh.", "Ich denke lange darüber nach.", "Ich gebe auf."], 1]
        ] },
        { t: "luecke", a: "Ergänze das fehlende Körperteil.", i: [
          ["Ich drücke dir die {} für das Vorstellungsgespräch.", "Daumen"],
          ["Jetzt habe ich aber die {} voll von deinen Ausreden!", "Nase"],
          ["Schreib dir das hinter die {}: Pünktlichkeit ist wichtig!", "Ohren"],
          ["Er nimmt die Prüfung auf die leichte {}.", "Schulter"],
          ["Bei Ali drückt die Lehrerin heute ein {} zu, weil er krank war.", "Auge"]
        ] },
        { t: "paare", a: "Was bedeutet die Redewendung? Wähle die passende Erklärung.", o: ["etwas nicht ernst nehmen", "genau zuhören", "jemanden veräppeln", "etwas gut merken", "Angst bekommen und zögern"], i: [
          ["etwas auf die leichte Schulter nehmen", 0],
          ["die Ohren spitzen", 1],
          ["jemanden auf den Arm nehmen", 2],
          ["sich etwas hinter die Ohren schreiben", 3],
          ["kalte Füsse bekommen", 4]
        ] }
      ] },
    2: { regel: RW_INFO + "\n\nViele Redewendungen mit Körperteilen beschreiben Gefühle (die Nase voll haben, kalte Füsse bekommen) oder wie Menschen miteinander umgehen (jemandem unter die Arme greifen, jemandem die kalte Schulter zeigen).",
      bsp: [["ein Auge zudrücken", "etwas nachsichtig durchgehen lassen"], ["Hand und Fuss haben", "gut durchdacht sein"], ["jemandem die kalte Schulter zeigen", "jemanden absichtlich nicht beachten"]],
      aufg: [
        { t: "wahl", a: "Welche Redewendung passt?", i: [
          ["Dein Plan ist gut überlegt. Er hat …", ["Hand und Fuss.", "Kopf und Kragen.", "Haut und Haare."], 0],
          ["Seit dem Streit beachtet mich Lena nicht mehr. Sie zeigt mir …", ["den Vogel.", "die kalte Schulter.", "die Zähne."], 1],
          ["Vor dem Sprung vom Fünfmeterbrett bekam Jan …", ["kalte Füsse.", "lange Ohren.", "eine weisse Weste."], 0],
          ["Sei vorsichtig mit dem Messer, sonst geht das …", ["ins Auge.", "ins Ohr.", "an die Nieren."], 0],
          ["Die Chefin weiss nicht weiter und sagt: «Ich muss mir das noch durch den … gehen lassen.»", ["Kopf", "Bauch", "Hals"], 0]
        ] },
        { t: "fehler", a: "In jedem Satz ist ein Wort der Redewendung falsch. Tippe es an.", i: [
          ["Hast du *Kartoffeln* auf den Augen? Da steht es doch!", "Tomaten"],
          ["Ich drücke dir alle *Finger* für morgen.", "Daumen"],
          ["Mein Kollege hat mir unter die *Beine* gegriffen.", "Arme"],
          ["Ich habe die *Ohren* voll von diesem Lärm.", "Nase"],
          ["Für die Präsentation hat er sich den *Bauch* zerbrochen.", "Kopf"]
        ] },
        { t: "zuordnen", a: "Ist die Redewendung eher positiv oder eher negativ gemeint?", o: ["eher positiv", "eher negativ"], i: [
          ["jemandem unter die Arme greifen", 0],
          ["die Nase voll haben", 1],
          ["Hand und Fuss haben", 0],
          ["jemandem die kalte Schulter zeigen", 1],
          ["jemandem die Daumen drücken", 0],
          ["mit dem linken Fuss aufstehen", 1]
        ] },
        { t: "offen", a: "Schreibe selbst.", i: [
          ["Schreibe einen eigenen Satz mit «jemandem die Daumen drücken».", "Denke an eine Prüfung, ein Spiel oder eine Bewerbung.", "", "Z. B.: Ich drücke meiner Schwester die Daumen für ihre Lehrabschlussprüfung."]
        ] }
      ] },
    3: { regel: RW_INFO + "\n\nManche Redewendungen sind umgangssprachlich und passen nicht in jeden Text. In einem Bewerbungsschreiben schreibt man nicht «Ich habe die Nase voll von der Schule», sondern zum Beispiel «Ich freue mich auf eine neue Herausforderung».",
      bsp: [["Haare auf den Zähnen haben", "streitlustig, schlagfertig sein"], ["das Herz auf der Zunge tragen", "offen sagen, was man fühlt"], ["etwas übers Knie brechen", "etwas überstürzt entscheiden"]],
      aufg: [
        { t: "paare", a: "Ordne die Bedeutung zu.", o: ["streitlustig und schlagfertig sein", "offen sagen, was man fühlt", "etwas überstürzt entscheiden", "viel Geld ausgeben, aufwendig leben", "sich überwinden, etwas Ungewohntes tun"], i: [
          ["Haare auf den Zähnen haben", 0],
          ["das Herz auf der Zunge tragen", 1],
          ["etwas übers Knie brechen", 2],
          ["auf grossem Fuss leben", 3],
          ["über den eigenen Schatten springen", 4]
        ] },
        { t: "markieren", a: "Tippe die Wörter an, die zu einer Redewendung gehören.", i: [
          ["Der erste Lehrtag", "Am ersten Tag hatte Elif [+kalte] [+Füsse]. Ihre Berufsbildnerin hat sie aber [+unter] [+die] [+Arme] [+gegriffen]. Am Abend [-war] Elif müde, aber zufrieden."],
          ["Streit in der Garderobe", "Als Tim schon wieder zu spät kam, hatte Noah [+die] [+Nase] [+voll]. Er sagte ihm offen die Meinung, denn er [+trägt] [+das] [+Herz] [+auf] [+der] [+Zunge]. Danach [-gingen] beide ins Training."]
        ] },
        { t: "wahl", a: "Passt die Redewendung in diesen Text?", i: [
          ["Bewerbungsschreiben: «Von der Schule habe ich die Nase voll.»", ["passt gut", "passt nicht, zu umgangssprachlich"], 1],
          ["Nachricht an eine Freundin: «Ich drücke dir morgen die Daumen!»", ["passt gut", "passt nicht, zu umgangssprachlich"], 0],
          ["Sachtext im Biologiebuch: «Die Zelle hat Hand und Fuss.»", ["passt gut", "passt nicht, zu umgangssprachlich"], 1]
        ] },
        { t: "offen", a: "Schreibe und vergleiche.", i: [
          ["Erkläre einer Person, die erst seit kurzem Deutsch lernt, was «Tomaten auf den Augen haben» bedeutet. Schreibe zwei bis drei Sätze.", "Erkläre die wörtliche und die übertragene Bedeutung.", "", "Wörtlich hätte man Tomaten auf den Augen und könnte nichts sehen. Gemeint ist: Man sieht etwas nicht, obwohl es direkt vor einem liegt."],
          ["Gibt es in deiner Erstsprache (oder einer anderen Sprache, die du kennst) eine Redewendung mit einem Körperteil? Schreibe sie auf, übersetze sie wörtlich und erkläre die Bedeutung.", "", "", "Eigene Antwort mit Redewendung, wörtlicher Übersetzung und Bedeutung."]
        ] }
      ] }
  });

  U("rw-tiere", "rwort", "Redewendungen mit Tieren und Essen", "Schwein haben, seinen Senf dazugeben, in den sauren Apfel beissen: Tiere und Essen in festen Wendungen.", {
    1: { regel: RW_INFO + "\n\nViele Redewendungen enthalten Tiere oder Essen. Sie sind sehr alt, und ihre Herkunft ist oft nicht mehr bekannt.",
      bsp: [["Schwein haben", "Glück haben"], ["Das ist mir Wurst.", "Das ist mir egal."], ["Schmetterlinge im Bauch haben", "verliebt sein"]],
      aufg: [
        { t: "wahl", a: "Was bedeutet die Redewendung?", i: [
          ["Da hast du aber Schwein gehabt!", ["Du hattest Glück.", "Du warst schmutzig.", "Du hast viel gegessen."], 0],
          ["Das ist mir Wurst.", ["Das schmeckt mir.", "Das ist mir egal.", "Das ist mir zu teuer."], 1],
          ["Seit Ben neben ihr sitzt, hat Sara Schmetterlinge im Bauch.", ["Sie ist krank.", "Sie ist verliebt.", "Sie hat Hunger."], 1],
          ["Ich habe einen Frosch im Hals.", ["Ich bin heiser.", "Ich habe Angst.", "Ich habe Durst."], 0],
          ["Jetzt geht es um die Wurst!", ["Jetzt gibt es Essen.", "Jetzt wird es entscheidend.", "Jetzt ist es vorbei."], 1],
          ["Alles in Butter!", ["Alles ist fettig.", "Alles ist in Ordnung.", "Alles ist kaputt."], 1]
        ] },
        { t: "luecke", a: "Ergänze das fehlende Tier oder Essen.", i: [
          ["Ich habe den Bus noch erwischt. Da habe ich {} gehabt!", "Schwein"],
          ["Ob wir ins Kino oder ins Hallenbad gehen, ist mir {}.", ["Wurst", "wurst", "wurscht"]],
          ["Immer muss Luca seinen {} dazugeben, auch wenn ihn niemand fragt.", "Senf"],
          ["Ich muss in den sauren {} beissen und die Prüfung wiederholen.", "Apfel"],
          ["Im Final gegen Basel geht es um die {}.", "Wurst"]
        ] },
        { t: "paare", a: "Ordne die Bedeutung zu.", o: ["ungefragt seine Meinung sagen", "etwas Unangenehmes tun müssen", "Dinge vergleichen, die man nicht vergleichen kann", "das Beste für sich nehmen"], i: [
          ["seinen Senf dazugeben", 0],
          ["in den sauren Apfel beissen", 1],
          ["Äpfel mit Birnen vergleichen", 2],
          ["die Rosinen herauspicken", 3]
        ] }
      ] },
    2: { regel: RW_INFO + "\n\nAchte auf die genaue Form: Man «kauft die Katze im Sack», man «redet um den heissen Brei herum», man «riecht den Braten».",
      bsp: [["die Katze im Sack kaufen", "etwas kaufen, ohne es zu prüfen"], ["um den heissen Brei herumreden", "nicht direkt sagen, worum es geht"], ["den Braten riechen", "ahnen, dass etwas nicht stimmt"]],
      aufg: [
        { t: "wahl", a: "Welche Redewendung passt?", i: [
          ["Mia kauft ein Handy im Internet, ohne Fotos oder Bewertungen anzuschauen. Sie kauft …", ["die Katze im Sack.", "den Hund an der Leine.", "den Fisch im Wasser."], 0],
          ["Sag doch endlich, was los ist! Rede nicht um den heissen …", ["Brei herum.", "Tee herum.", "Kaffee herum."], 0],
          ["Nach dem Streit sah er aus wie ein begossener …", ["Pudel.", "Hund.", "Hase."], 0],
          ["Die Lehrerin ahnte, dass die Klasse etwas plante. Sie roch …", ["den Braten.", "die Suppe.", "den Käse."], 0],
          ["Das Essen in der Kantine ist okay, aber nicht gerade das Gelbe vom …", ["Ei.", "Brot.", "Käse."], 0]
        ] },
        { t: "fehler", a: "In jedem Satz ist ein Wort der Redewendung falsch. Tippe es an.", i: [
          ["Pia hat beim Wettbewerb gewonnen. Da hat sie *Kuh* gehabt!", "Schwein"],
          ["Ich habe noch ein Hühnchen mit dir zu *braten*.", "rupfen"],
          ["Wer ein Velo ohne Probefahrt kauft, kauft die *Maus* im Sack.", "Katze"],
          ["Er redet immer um den heissen *Tee* herum.", "Brei"],
          ["Sie hat mir Honig ums *Gesicht* geschmiert.", "Maul"]
        ] },
        { t: "paare", a: "Ordne die Bedeutung zu.", o: ["mit jemandem einen Streit klären", "jemandem schmeicheln", "eine ungeeignete Person für eine Aufgabe wählen", "etwas Überflüssiges tun", "beschämt und kleinlaut aussehen"], i: [
          ["mit jemandem ein Hühnchen rupfen", 0],
          ["jemandem Honig ums Maul schmieren", 1],
          ["den Bock zum Gärtner machen", 2],
          ["Eulen nach Athen tragen", 3],
          ["wie ein begossener Pudel dastehen", 4]
        ] }
      ] },
    3: { regel: RW_INFO + "\n\nOft kann man die Bedeutung aus dem Bild erschliessen: Ein Bock (Ziegenbock) als Gärtner frisst die Pflanzen, statt sie zu pflegen. Darum bedeutet «den Bock zum Gärtner machen»: eine ungeeignete Person für eine Aufgabe einsetzen.",
      bsp: [["Da liegt der Hund begraben.", "Das ist der eigentliche Grund des Problems."], ["Perlen vor die Säue werfen", "etwas Wertvolles jemandem geben, der es nicht schätzt"]],
      aufg: [
        { t: "wahl", a: "Was bedeutet die Redewendung im Satz?", i: [
          ["Das Team verliert immer in der zweiten Halbzeit. Da liegt der Hund begraben: Die Spieler sind nicht fit.", ["Der Hund ist gestorben.", "Das ist der Grund des Problems.", "Das ist ein Geheimnis."], 1],
          ["Ausgerechnet Ben, der immer nascht, soll den Süssigkeiten-Vorrat der Klasse verwalten. Das heisst, den Bock zum Gärtner zu machen.", ["Er ist sehr geeignet.", "Er ist ganz ungeeignet für diese Aufgabe.", "Er arbeitet gern im Garten."], 1],
          ["Dem Fussballprofi Tipps zum Dribbeln zu geben, heisst Eulen nach Athen tragen.", ["Das ist überflüssig.", "Das ist gefährlich.", "Das ist teuer."], 0],
          ["Der neue Lernende pickt sich immer die Rosinen heraus.", ["Er isst gern Kuchen.", "Er macht nur die angenehmen Arbeiten.", "Er arbeitet sehr genau."], 1]
        ] },
        { t: "markieren", a: "Tippe die Wörter an, die zu einer Redewendung gehören.", i: [
          ["Im Lager", "Am Montag hatte Kevin [+Schwein]: Der Stapler war gerade frei. Sein Kollege [+gab] [+seinen] [+Senf] [+dazu], wie man richtig fährt. Kevin [-lachte] nur. Am Ende lief [+alles] [+in] [+Butter]."]
        ] },
        { t: "mehrfach", a: "Welche Redewendungen bedeuten «Glück haben» oder «alles ist gut»?", i: [
          ["Kreuze alle an.", ["Schwein haben", "alles in Butter", "in den sauren Apfel beissen", "die Katze im Sack kaufen"], [0, 1]]
        ] },
        { t: "offen", a: "Schreibe.", i: [
          ["Erkläre, warum «Äpfel mit Birnen vergleichen» bedeutet, dass man zwei Dinge unfair vergleicht. Nenne ein eigenes Beispiel.", "", "", "Äpfel und Birnen sind verschiedene Früchte, man kann nicht sagen, welche «besser» ist. Beispiel: den Lohn einer Lernenden mit dem Lohn einer Ärztin vergleichen."],
          ["Schreibe eine kurze Geschichte (3 bis 5 Sätze), in der mindestens zwei Redewendungen aus dieser Übung vorkommen.", "", "", "Eigene Geschichte mit mindestens zwei korrekt verwendeten Redewendungen."]
        ] }
      ] }
  });

  U("rw-alltag", "rwort", "Redewendungen in Schule und Beruf", "Ins kalte Wasser springen, etwas auf die lange Bank schieben, ins Fettnäpfchen treten: Redewendungen, die du in der Lehre oft hörst.", {
    1: { regel: RW_INFO + "\n\nIn der Lehre und im Betrieb hört man viele Redewendungen. Wer sie versteht, versteht auch die Anweisungen und Rückmeldungen besser.",
      bsp: [["ins kalte Wasser springen", "etwas Neues ohne Vorbereitung beginnen"], ["etwas auf die lange Bank schieben", "etwas immer wieder aufschieben"], ["sich ins Zeug legen", "sich sehr anstrengen"]],
      aufg: [
        { t: "wahl", a: "Was bedeutet die Redewendung?", i: [
          ["Am ersten Lehrtag musste ich gleich ins kalte Wasser springen.", ["Ich musste sofort mitarbeiten, ohne Vorbereitung.", "Ich musste schwimmen gehen.", "Ich hatte frei."], 0],
          ["Du schiebst die Bewerbung schon seit Wochen auf die lange Bank.", ["Du schreibst sie sehr gut.", "Du schiebst sie immer wieder auf.", "Du hast sie verloren."], 1],
          ["Für die Prüfung hat sich Aylin richtig ins Zeug gelegt.", ["Sie hat sich sehr angestrengt.", "Sie hat neue Kleider gekauft.", "Sie hat geschwänzt."], 0],
          ["Mit deiner Antwort hast du den Nagel auf den Kopf getroffen.", ["Du hast dich verletzt.", "Du hast genau das Richtige gesagt.", "Du hast etwas repariert."], 1],
          ["Können wir das unter vier Augen besprechen?", ["zu zweit, ohne andere", "mit der ganzen Klasse", "mit Brille"], 0],
          ["Bei der Präsentation habe ich den Faden verloren.", ["Ich wusste nicht mehr weiter.", "Ich habe genäht.", "Ich war zu schnell."], 0]
        ] },
        { t: "luecke", a: "Ergänze das fehlende Wort.", i: [
          ["Am ersten Arbeitstag musste ich gleich ins kalte {} springen.", "Wasser"],
          ["Schieb die Hausaufgaben nicht auf die lange {}!", "Bank"],
          ["Mit deiner Antwort hast du den {} auf den Kopf getroffen.", "Nagel"],
          ["Die Chefin möchte das mit dir unter vier {} besprechen.", "Augen"],
          ["Vor lauter Nervosität habe ich den {} verloren.", "Faden"]
        ] },
        { t: "zuordnen", a: "Ist das ein Lob oder eine Kritik?", o: ["Lob", "Kritik"], i: [
          ["Du hast dich richtig ins Zeug gelegt.", 0],
          ["Du schiebst alles auf die lange Bank.", 1],
          ["Du hast den Nagel auf den Kopf getroffen.", 0],
          ["Du bist mit deinen Gedanken auf dem Holzweg.", 1],
          ["Du bist heute richtig auf Zack!", 0]
        ] }
      ] },
    2: { regel: RW_INFO + "\n\nEinige Redewendungen beschreiben Fehler und unangenehme Situationen: ins Fettnäpfchen treten (etwas Peinliches sagen oder tun), auf dem Holzweg sein (sich irren), Öl ins Feuer giessen (einen Streit schlimmer machen).",
      bsp: [["ins Fettnäpfchen treten", "etwas Peinliches sagen oder tun"], ["auf dem Holzweg sein", "sich irren"], ["Öl ins Feuer giessen", "einen Streit noch schlimmer machen"]],
      aufg: [
        { t: "paare", a: "Ordne die Bedeutung zu.", o: ["etwas Peinliches sagen oder tun", "sich irren", "einen Streit noch schlimmer machen", "ein Geheimnis verraten", "sehr überrascht sein", "heimlich zusammenarbeiten"], i: [
          ["ins Fettnäpfchen treten", 0],
          ["auf dem Holzweg sein", 1],
          ["Öl ins Feuer giessen", 2],
          ["die Katze aus dem Sack lassen", 3],
          ["aus allen Wolken fallen", 4],
          ["unter einer Decke stecken", 5]
        ] },
        { t: "wahl", a: "Welche Redewendung passt in die Situation?", i: [
          ["Leon erzählt einen Witz über Lehrpersonen. Die Lehrerin steht direkt hinter ihm. Leon ist …", ["ins Fettnäpfchen getreten.", "auf Zack.", "unter die Räder gekommen."], 0],
          ["Zwei streiten. Sara ruft: «Er hat dich gestern auch noch ausgelacht!» Sie giesst …", ["Öl ins Feuer.", "Wasser in den Wein.", "Salz in die Suppe."], 0],
          ["Als Ali hörte, dass er die Lehrstelle bekommt, fiel er aus allen …", ["Wolken.", "Wänden.", "Fenstern."], 0],
          ["Der Lernende glaubte, er müsse die Ware wegwerfen. Doch er war auf dem …", ["Holzweg.", "Heimweg.", "Fussweg."], 0]
        ] },
        { t: "fehler", a: "Ein Wort der Redewendung ist falsch. Tippe es an.", i: [
          ["Ich bin gestern voll ins *Fettglas* getreten.", "Fettnäpfchen"],
          ["Du bist leider auf dem *Steinweg*, so geht die Rechnung nicht.", "Holzweg"],
          ["Endlich hat er die *Maus* aus dem Sack gelassen: Er wechselt die Stelle.", "Katze"],
          ["Die beiden stecken unter einem *Teppich* und halten zusammen.", "Decke"]
        ] },
        { t: "offen", a: "Schreibe.", i: [
          ["Beschreibe eine Situation, in der jemand «ins Fettnäpfchen getreten» ist. Das kann erfunden sein.", "", "", "Eigene Situation, in der jemand etwas Peinliches sagt oder tut."]
        ] }
      ] },
    3: { regel: RW_INFO + "\n\nIn Rückmeldungen im Betrieb werden Redewendungen oft benutzt, um Kritik freundlicher zu verpacken: «Da bist du noch etwas auf dem Holzweg» klingt weicher als «Das ist falsch». Es lohnt sich, genau hinzuhören.",
      bsp: [["von der Pike auf lernen", "einen Beruf von Grund auf lernen"], ["etwas aus dem Ärmel schütteln", "etwas mühelos und schnell können"], ["mit offenen Karten spielen", "ehrlich sein, nichts verheimlichen"]],
      aufg: [
        { t: "paare", a: "Ordne die Bedeutung zu.", o: ["einen Beruf von Grund auf lernen", "etwas mühelos und schnell können", "ehrlich sein, nichts verheimlichen", "jemandem die Wahrheit sagen", "Probleme nicht sehen wollen", "alles riskieren"], i: [
          ["von der Pike auf lernen", 0],
          ["etwas aus dem Ärmel schütteln", 1],
          ["mit offenen Karten spielen", 2],
          ["jemandem reinen Wein einschenken", 3],
          ["den Kopf in den Sand stecken", 4],
          ["alles auf eine Karte setzen", 5]
        ] },
        { t: "wahl", a: "Was will die Berufsbildnerin mit ihrer Rückmeldung sagen?", i: [
          ["«Du kannst die Lieferscheine noch nicht aus dem Ärmel schütteln, aber das kommt.»", ["Du brauchst noch Übung.", "Du machst alles perfekt.", "Du sollst andere Kleider tragen."], 0],
          ["«Ich schenke dir reinen Wein ein: So reicht es nicht für ein gutes Zeugnis.»", ["Ich lade dich ein.", "Ich sage dir ehrlich, dass du dich verbessern musst.", "Ich bin zufrieden."], 1],
          ["«Wenn du Probleme hast, steck nicht den Kopf in den Sand.»", ["Rede darüber und such eine Lösung.", "Geh an den Strand.", "Hör auf zu arbeiten."], 0]
        ] },
        { t: "markieren", a: "Tippe die Wörter an, die zu einer Redewendung gehören.", i: [
          ["Rückmeldung nach dem ersten Monat", "Du hast dich [+ins] [+Zeug] [+gelegt] und lernst den Beruf [+von] [+der] [+Pike] [+auf]. Manchmal schiebst du Aufträge [+auf] [+die] [+lange] [+Bank]. Bitte [-melde] dich früher, wenn etwas unklar ist."]
        ] },
        { t: "offen", a: "Schreibe.", i: [
          ["Schreibe eine kurze Rückmeldung an einen Mitlernenden (3 bis 4 Sätze). Verwende mindestens eine lobende und eine kritische Redewendung aus dieser Übung.", "", "", "Eigene Rückmeldung mit mindestens zwei passenden Redewendungen, freundlich formuliert."],
          ["Warum kann es für Menschen, die Deutsch als Zweitsprache lernen, schwierig sein, Redewendungen am Arbeitsplatz zu verstehen? Was hilft?", "", "", "Die Bedeutung ist bildlich und nicht wörtlich, man kann sie nicht aus den einzelnen Wörtern erschliessen. Hilfe: nachfragen, sammeln, im Wörterbuch nachschlagen, mit eigener Sprache vergleichen."]
        ] }
      ] }
  });

  U("rw-sprichwort", "rwort", "Sprichwörter", "Übung macht den Meister, Lügen haben kurze Beine: Sprichwörter sind kurze Lebensweisheiten. Was bedeuten sie?", {
    1: { regel: "Ein Sprichwort ist ein ganzer Satz mit einer Lebensweisheit oder einem Rat. Es ist meistens alt und allgemein bekannt.\n\nUnterschied: Eine Redewendung ist ein Teil eines Satzes (jemandem die Daumen drücken). Ein Sprichwort ist ein ganzer Satz (Übung macht den Meister).",
      bsp: [["Übung macht den Meister.", "Wer viel übt, wird gut."], ["Lügen haben kurze Beine.", "Lügen kommen schnell heraus."], ["Aller Anfang ist schwer.", "Neues ist am Anfang immer schwierig."]],
      aufg: [
        { t: "luecke", a: "Ergänze das Sprichwort.", i: [
          ["Übung macht den {}.", "Meister"],
          ["Lügen haben kurze {}.", "Beine"],
          ["Aller {} ist schwer.", "Anfang"],
          ["Ohne Fleiss kein {}.", "Preis"],
          ["Ende gut, alles {}.", "gut"],
          ["Morgenstund hat {} im Mund.", "Gold"]
        ] },
        { t: "wahl", a: "Was bedeutet das Sprichwort?", i: [
          ["Übung macht den Meister.", ["Wer viel übt, wird gut.", "Nur Meister dürfen üben.", "Üben ist langweilig."], 0],
          ["Lügen haben kurze Beine.", ["Lügner sind klein.", "Lügen kommen schnell heraus.", "Lügen sind lustig."], 1],
          ["Aller Anfang ist schwer.", ["Neues ist am Anfang schwierig.", "Man soll nie anfangen.", "Am Anfang ist alles leicht."], 0],
          ["Ohne Fleiss kein Preis.", ["Ohne Anstrengung erreicht man nichts.", "Alles kostet Geld.", "Preise sind unfair."], 0]
        ] },
        { t: "zuordnen", a: "Redewendung oder Sprichwort?", o: ["Redewendung (Teil eines Satzes)", "Sprichwort (ganzer Satz)"], i: [
          ["jemandem die Daumen drücken", 0],
          ["Übung macht den Meister.", 1],
          ["die Nase voll haben", 0],
          ["Lügen haben kurze Beine.", 1],
          ["Aller Anfang ist schwer.", 1],
          ["Schwein haben", 0]
        ] }
      ] },
    2: { regel: "Sprichwörter geben oft einen Rat (Eile mit Weile) oder beschreiben eine Erfahrung (Viele Köche verderben den Brei).\n\nManche Sprichwörter widersprechen sich sogar: «Wer nicht wagt, der nicht gewinnt» und «Eile mit Weile».",
      bsp: [["Eile mit Weile.", "Lieber langsam und sorgfältig als schnell und mit Fehlern."], ["Viele Köche verderben den Brei.", "Wenn zu viele mitbestimmen, wird das Ergebnis schlecht."]],
      aufg: [
        { t: "paare", a: "Ordne die Bedeutung zu.", o: ["Lieber langsam und sorgfältig arbeiten.", "Wenn zu viele mitbestimmen, wird das Ergebnis schlecht.", "Wer etwas Mutiges probiert, kann Erfolg haben.", "Kinder sind oft ähnlich wie ihre Eltern.", "Wer etwas beginnt, muss es auch zu Ende führen.", "Wie man etwas sagt, ist ebenso wichtig wie was man sagt."], i: [
          ["Eile mit Weile.", 0],
          ["Viele Köche verderben den Brei.", 1],
          ["Wer nicht wagt, der nicht gewinnt.", 2],
          ["Der Apfel fällt nicht weit vom Stamm.", 3],
          ["Wer A sagt, muss auch B sagen.", 4],
          ["Der Ton macht die Musik.", 5]
        ] },
        { t: "wahl", a: "Welches Sprichwort passt zur Situation?", i: [
          ["Fünf Leute wollen gleichzeitig das Plakat gestalten. Am Schluss ist es ein Durcheinander.", ["Viele Köche verderben den Brei.", "Morgenstund hat Gold im Mund.", "Ende gut, alles gut."], 0],
          ["Jana bewirbt sich für eine Lehrstelle, obwohl sie denkt, sie habe keine Chance. Sie bekommt sie!", ["Lügen haben kurze Beine.", "Wer nicht wagt, der nicht gewinnt.", "Eile mit Weile."], 1],
          ["Tim antwortet seinem Chef frech. Der Chef ist verärgert, obwohl Tim inhaltlich recht hatte.", ["Der Ton macht die Musik.", "Aller Anfang ist schwer.", "Ohne Fleiss kein Preis."], 0],
          ["Lina hat sich für den Lauf angemeldet. Jetzt hat sie keine Lust mehr, aber ihr Team zählt auf sie.", ["Wer A sagt, muss auch B sagen.", "Kleider machen Leute.", "Reden ist Silber, Schweigen ist Gold."], 0]
        ] },
        { t: "luecke", a: "Ergänze.", i: [
          ["Eile mit {}.", "Weile"],
          ["Wer A sagt, muss auch {} sagen.", "B"],
          ["Der {} macht die Musik.", "Ton"],
          ["Der Apfel fällt nicht weit vom {}.", "Stamm"]
        ] }
      ] },
    3: { regel: "Sprichwörter sind kurz und einprägsam, oft mit Reim (Ohne Fleiss kein Preis) oder Gegensatz (Reden ist Silber, Schweigen ist Gold).\n\nSie gelten nicht immer: Ein Sprichwort ist eine Erfahrung, keine Regel. Man kann sie auch kritisch hinterfragen.",
      bsp: [["Reden ist Silber, Schweigen ist Gold.", "Manchmal ist es klüger, nichts zu sagen."], ["Kleider machen Leute.", "Das Aussehen beeinflusst, wie andere einen sehen."], ["Einem geschenkten Gaul schaut man nicht ins Maul.", "Ein Geschenk kritisiert man nicht."]],
      aufg: [
        { t: "paare", a: "Ordne die Bedeutung zu.", o: ["Manchmal ist es klüger, nichts zu sagen.", "Das Aussehen beeinflusst, wie andere einen sehen.", "Ein Geschenk kritisiert man nicht.", "Wenn man etwas wirklich will, findet man eine Lösung.", "Erledige Aufgaben sofort und schiebe sie nicht auf."], i: [
          ["Reden ist Silber, Schweigen ist Gold.", 0],
          ["Kleider machen Leute.", 1],
          ["Einem geschenkten Gaul schaut man nicht ins Maul.", 2],
          ["Wo ein Wille ist, ist auch ein Weg.", 3],
          ["Was du heute kannst besorgen, das verschiebe nicht auf morgen.", 4]
        ] },
        { t: "mehrfach", a: "Welche Sprichwörter passen zum Thema «Lehre und Arbeit»? Es gibt mehrere richtige Antworten.", i: [
          ["Kreuze alle passenden an.", ["Übung macht den Meister.", "Ohne Fleiss kein Preis.", "Aller Anfang ist schwer.", "Einem geschenkten Gaul schaut man nicht ins Maul."], [0, 1, 2]]
        ] },
        { t: "wahl", a: "Welches Sprichwort widerspricht «Wer nicht wagt, der nicht gewinnt» am ehesten?", i: [
          ["Wähle.", ["Eile mit Weile.", "Übung macht den Meister.", "Ende gut, alles gut."], 0, "Das eine rät zu Mut, das andere zu Vorsicht."]
        ] },
        { t: "offen", a: "Nimm Stellung.", i: [
          ["«Kleider machen Leute.» Stimmt das deiner Meinung nach, zum Beispiel beim Vorstellungsgespräch? Begründe in 3 bis 4 Sätzen.", "", "", "Eigene, begründete Stellungnahme, z. B. der erste Eindruck zählt, gepflegte Kleidung zeigt Respekt; aber Können und Verhalten sind wichtiger."],
          ["Kennst du ein Sprichwort aus deiner Erstsprache oder einer anderen Sprache? Schreibe es auf, übersetze es und erkläre, ob es ein deutsches Sprichwort mit ähnlicher Bedeutung gibt.", "", "", "Eigenes Sprichwort mit Übersetzung, Bedeutung und, wenn möglich, deutscher Entsprechung."]
        ] }
      ] }
  });

  const BI = n => "bilder/rw/" + n + ".png";
  U("rw-bilder", "rwort", "Redewendungen in Bildern", "Die Bilder zeigen Redewendungen wörtlich, also so, wie sie gar nicht gemeint sind. Erkennst du die Redewendung und weisst du, was sie wirklich bedeutet?", {
    1: { regel: RW_INFO + "\n\nDie Bilder in dieser Übung nehmen die Redewendungen wörtlich. Das ist lustig, weil niemand wirklich Tomaten auf den Augen hat. Überlege bei jedem Bild: Welche Redewendung ist gemeint?",
      bsp: [["Bild: Fuss in einem Topf mit Fett", "ins Fettnäpfchen treten"], ["Bedeutung", "etwas Peinliches sagen oder tun"]],
      aufg: [
        { t: "wahl", a: "Welche Redewendung zeigt das Bild?", i: [
          ["Bild 1", ["Tomaten auf den Augen haben", "rot sehen", "einen Frosch im Hals haben"], 0, "", BI("tomaten")],
          ["Bild 2", ["jemandem die Daumen drücken", "jemandem unter die Arme greifen", "die Ohren spitzen"], 0, "", BI("daumen")],
          ["Bild 3", ["Schwein haben", "den Bock zum Gärtner machen", "die Katze im Sack kaufen"], 0, "", BI("schwein")],
          ["Bild 4", ["seinen Senf dazugeben", "in den sauren Apfel beissen", "Honig ums Maul schmieren"], 0, "", BI("senf")],
          ["Bild 5", ["die Katze im Sack kaufen", "die Katze aus dem Sack lassen", "Eulen nach Athen tragen"], 0, "Der Preis zeigt: Jemand kauft den Sack, ohne hineinzuschauen.", BI("katze")],
          ["Bild 6", ["ins kalte Wasser springen", "aus allen Wolken fallen", "Öl ins Feuer giessen"], 0, "", BI("kaltwasser")],
          ["Bild 7", ["etwas auf die lange Bank schieben", "unter einer Decke stecken", "den Faden verlieren"], 0, "", BI("bank")],
          ["Bild 8", ["den Nagel auf den Kopf treffen", "sich den Kopf zerbrechen", "jemandem den Kopf waschen"], 0, "", BI("nagel")],
          ["Bild 9", ["einen Frosch im Hals haben", "Schmetterlinge im Bauch haben", "Haare auf den Zähnen haben"], 0, "", BI("frosch")],
          ["Bild 10", ["Schmetterlinge im Bauch haben", "die Nase voll haben", "kalte Füsse bekommen"], 0, "", BI("schmetterlinge")]
        ] }
      ] },
    2: { regel: RW_INFO + "\n\nAchtung: Das Bild zeigt die wörtliche Bedeutung. Gefragt ist aber oft die übertragene Bedeutung, also was die Redewendung im Alltag wirklich heisst.",
      bsp: [["Bild: Tomaten im Gesicht", "Tomaten auf den Augen haben"], ["Bedeutung", "etwas Offensichtliches nicht sehen"]],
      aufg: [
        { t: "luecke", a: "Ergänze die Redewendung zum Bild.", i: [
          ["ins {} treten", "Fettnäpfchen", "", BI("fettnaepfchen")],
          ["aus allen {} fallen", "Wolken", "", BI("wolken")],
          ["den Kopf in den {} stecken", "Sand", "", BI("sand")],
          ["{} mit Birnen vergleichen", "Äpfel", "", BI("apfelbirne")],
          ["{} nach Athen tragen", "Eulen", "", BI("eulen")],
          ["{} ins Feuer giessen", ["Öl", "Oel"], "", BI("oel")],
          ["sich etwas hinter die {} schreiben", "Ohren", "", BI("ohren")],
          ["Haare auf den {} haben", "Zähnen", "", BI("zaehne")]
        ] },
        { t: "wahl", a: "Was bedeutet die Redewendung auf dem Bild wirklich?", i: [
          ["Bild: ins Fettnäpfchen treten", ["etwas Peinliches sagen oder tun", "schmutzige Schuhe haben", "beim Kochen helfen"], 0, "", BI("fettnaepfchen")],
          ["Bild: aus allen Wolken fallen", ["sehr überrascht sein", "Angst vor dem Fliegen haben", "schlechtes Wetter haben"], 0, "", BI("wolken")],
          ["Bild: den Kopf in den Sand stecken", ["Probleme nicht sehen wollen", "am Strand spielen", "müde sein"], 0, "", BI("sand")],
          ["Bild: Öl ins Feuer giessen", ["einen Streit noch schlimmer machen", "ein Feuer löschen", "grillieren"], 0, "", BI("oel")],
          ["Bild: Haare auf den Zähnen haben", ["streitlustig und schlagfertig sein", "die Zähne nicht putzen", "beim Zahnarzt sein"], 0, "", BI("zaehne")],
          ["Bild: Eulen nach Athen tragen", ["etwas Überflüssiges tun", "in die Ferien reisen", "Tiere retten"], 0, "In Athen gab es früher sehr viele Eulen, sie waren das Wappentier der Stadt.", BI("eulen")]
        ] }
      ] },
    3: { regel: RW_INFO + "\n\nWer Redewendungen sicher beherrscht, kann sie im richtigen Moment einsetzen. Überlege bei jedem Bild: Welche Redewendung? Was bedeutet sie? In welcher Situation passt sie?",
      bsp: [["Bild: Mensch umarmt ein Schwein", "Schwein haben"], ["Bedeutung", "Glück haben"], ["Situation", "Der Bus fährt gerade ab, als du ankommst, aber er hält noch einmal an."]],
      aufg: [
        { t: "offen", a: "Schreibe zu jedem Bild: 1. die Redewendung, 2. ihre Bedeutung, 3. einen eigenen Satz.", i: [
          ["Bild 1", "Hammer, Nagel, Kopf …", "", "den Nagel auf den Kopf treffen: genau das Richtige sagen. Z. B.: Mit deiner Frage hast du den Nagel auf den Kopf getroffen.", BI("nagel")],
          ["Bild 2", "Eine Bank und Papiere …", "", "etwas auf die lange Bank schieben: etwas immer wieder aufschieben. Z. B.: Schieb deine Bewerbung nicht auf die lange Bank.", BI("bank")],
          ["Bild 3", "Eine Waage mit Früchten …", "", "Äpfel mit Birnen vergleichen: Dinge vergleichen, die man nicht vergleichen kann. Z. B.: Ein Velo und ein Auto zu vergleichen heisst Äpfel mit Birnen vergleichen.", BI("apfelbirne")],
          ["Bild 4", "Ein Sack mit Preisschild …", "", "die Katze im Sack kaufen: etwas kaufen, ohne es zu prüfen. Z. B.: Kauf das Handy nicht ungesehen, sonst kaufst du die Katze im Sack.", BI("katze")]
        ] },
        { t: "wahl", a: "Zu welcher Situation passt die Redewendung auf dem Bild?", i: [
          ["Bild: ins kalte Wasser springen", ["Am ersten Lehrtag muss Ardit sofort an der Kasse arbeiten.", "Ardit geht im Winter schwimmen.", "Ardit trinkt kaltes Wasser."], 0, "", BI("kaltwasser")],
          ["Bild: sich etwas hinter die Ohren schreiben", ["Der Chef sagt: «Das darf nicht wieder passieren!»", "Lea schreibt eine Notiz in ihr Heft.", "Tim hat Ohrenschmerzen."], 0, "", BI("ohren")],
          ["Bild: Schmetterlinge im Bauch haben", ["Sara ist frisch verliebt.", "Sara hat Bauchweh.", "Sara geht in den Zoo."], 0, "", BI("schmetterlinge")],
          ["Bild: den Kopf in den Sand stecken", ["Nico öffnet seine Rechnungen nicht mehr, weil er Angst davor hat.", "Nico baut am Strand eine Sandburg.", "Nico sucht seinen Schlüssel."], 0, "", BI("sand")]
        ] },
        { t: "offen", a: "Werde selbst kreativ.", i: [
          ["Wähle eine Redewendung, die in dieser Übung nicht abgebildet ist (z. B. «die Nase voll haben» oder «auf dem Holzweg sein»). Beschreibe genau, wie man sie wörtlich zeichnen könnte. Auf dem Arbeitsblatt darfst du sie auch zeichnen.", "", "", "Eigene Beschreibung oder Zeichnung, die die Redewendung wörtlich darstellt."]
        ] }
      ] }
  });

  U("rw-farben", "rwort", "Redewendungen mit Farben und Zahlen", "Blau machen, schwarzsehen, auf Wolke sieben schweben, fünf gerade sein lassen: Farben und Zahlen in festen Wendungen.", {
    1: { regel: RW_INFO + "\n\nFarben haben in Redewendungen oft eine feste Bedeutung: Schwarz steht oft für etwas Negatives (schwarzsehen), Grün für etwas Unreifes oder Gutes (grün hinter den Ohren, im grünen Bereich), Rot für Wut (rotsehen).",
      bsp: [["blau machen", "nicht zur Arbeit oder Schule gehen, ohne krank zu sein"], ["schwarzsehen", "pessimistisch sein, das Schlimmste erwarten"], ["auf Wolke sieben schweben", "sehr glücklich und verliebt sein"]],
      aufg: [
        { t: "wahl", a: "Was bedeutet die Redewendung?", i: [
          ["Am Montag hat Jonas einfach blau gemacht.", ["Er hat ohne Grund gefehlt.", "Er hat sein Zimmer blau gestrichen.", "Er war traurig."], 0],
          ["Für die Prüfung sehe ich schwarz.", ["Ich erwarte, dass sie schlecht ausgeht.", "Ich sehe nichts.", "Ich trage schwarze Kleider."], 0],
          ["Der neue Lernende ist noch grün hinter den Ohren.", ["Er ist noch unerfahren.", "Er ist krank.", "Er wäscht sich nicht."], 0],
          ["Seit sie zusammen sind, schweben die beiden auf Wolke sieben.", ["Sie sind sehr glücklich und verliebt.", "Sie fliegen in die Ferien.", "Sie wohnen im 7. Stock."], 0],
          ["Keine Sorge, die Temperatur ist im grünen Bereich.", ["Alles ist in Ordnung.", "Es ist zu heiss.", "Es ist im Garten."], 0],
          ["Als Ali beleidigt wurde, hat er rotgesehen.", ["Er wurde sehr wütend.", "Er wurde rot vor Scham.", "Er hat eine Ampel gesehen."], 0]
        ] },
        { t: "luecke", a: "Ergänze die Farbe oder die Zahl.", i: [
          ["Wer ohne Grund nicht zur Arbeit geht, macht {}.", "blau"],
          ["Ich habe es {} auf weiss: Der Vertrag ist unterschrieben.", "schwarz"],
          ["Sie ist frisch verliebt und schwebt auf Wolke {}.", ["sieben", "7"]],
          ["Er ist noch {} hinter den Ohren.", "grün"],
          ["Mit deiner Antwort hast du ins {} getroffen.", "Schwarze"],
          ["Mit dem Velo zur Schule und gleichzeitig trainieren: So schlage ich zwei Fliegen mit einer {}.", "Klappe"]
        ] }
      ] },
    2: { regel: RW_INFO + "\n\nAuch Zahlen kommen in vielen Redewendungen vor: zwei Fliegen mit einer Klappe schlagen, das fünfte Rad am Wagen sein, unter vier Augen, seine sieben Sachen packen.",
      bsp: [["zwei Fliegen mit einer Klappe schlagen", "mit einer Handlung zwei Ziele erreichen"], ["das fünfte Rad am Wagen sein", "überflüssig sein, nicht gebraucht werden"], ["fünf gerade sein lassen", "nicht so streng sein"]],
      aufg: [
        { t: "paare", a: "Ordne die Bedeutung zu.", o: ["mit einer Handlung zwei Ziele erreichen", "überflüssig sein, sich nicht dazugehörig fühlen", "nicht so streng sein", "alle seine Sachen zusammenpacken", "kein Risiko eingehen", "sich zwischen zwei Seiten nicht entscheiden können"], i: [
          ["zwei Fliegen mit einer Klappe schlagen", 0],
          ["das fünfte Rad am Wagen sein", 1],
          ["fünf gerade sein lassen", 2],
          ["seine sieben Sachen packen", 3],
          ["auf Nummer sicher gehen", 4],
          ["zwischen zwei Stühlen sitzen", 5]
        ] },
        { t: "fehler", a: "Ein Wort der Redewendung ist falsch. Tippe es an.", i: [
          ["Heute mache ich *grün* und gehe nicht zur Schule.", "blau"],
          ["Sie schwebt auf Wolke *neun*, seit sie verliebt ist.", "sieben"],
          ["Damit schlägst du zwei *Mücken* mit einer Klappe.", "Fliegen"],
          ["Ich habe den Vertrag schwarz auf *rot*.", "weiss"]
        ] },
        { t: "wahl", a: "Welche Redewendung passt zur Situation?", i: [
          ["Zwei Kolleginnen planen ein Fest und reden nur miteinander. Mia steht daneben und fühlt sich überflüssig.", ["Sie ist das fünfte Rad am Wagen.", "Sie ist im grünen Bereich.", "Sie macht blau."], 0],
          ["Der Lehrer korrigiert einen kleinen Fehler nicht, weil der Schüler sonst alles richtig hat.", ["Er lässt fünf gerade sein.", "Er sieht schwarz.", "Er sieht rot."], 0],
          ["Lena nimmt einen Schirm mit, obwohl die Sonne scheint.", ["Sie geht auf Nummer sicher.", "Sie trifft ins Schwarze.", "Sie ist grün hinter den Ohren."], 0],
          ["Ardit soll im Streit zwischen zwei Freunden Partei ergreifen.", ["Er sitzt zwischen zwei Stühlen.", "Er schwebt auf Wolke sieben.", "Er packt seine sieben Sachen."], 0]
        ] }
      ] },
    3: { regel: RW_INFO + "\n\nManche Farb-Redewendungen haben mit Recht und Regeln zu tun: schwarzfahren (ohne Ticket fahren), Schwarzarbeit (Arbeit ohne Anmeldung und Steuern), eine weisse Weste haben (nichts Verbotenes getan haben).",
      bsp: [["schwarzfahren", "ohne gültiges Billett fahren"], ["eine weisse Weste haben", "nichts Unrechtes getan haben"], ["mit einem blauen Auge davonkommen", "eine schwierige Lage mit wenig Schaden überstehen"]],
      aufg: [
        { t: "paare", a: "Ordne die Bedeutung zu.", o: ["ohne gültiges Billett fahren", "nichts Unrechtes getan haben", "mit wenig Schaden davonkommen", "Unmögliches versprechen", "alles zu positiv sehen", "sich sehr ärgern"], i: [
          ["schwarzfahren", 0],
          ["eine weisse Weste haben", 1],
          ["mit einem blauen Auge davonkommen", 2],
          ["das Blaue vom Himmel versprechen", 3],
          ["die Welt durch eine rosarote Brille sehen", 4],
          ["sich grün und blau ärgern", 5]
        ] },
        { t: "markieren", a: "Tippe die Wörter an, die zu einer Redewendung gehören.", i: [
          ["Die Abschlussreise", "Die Klasse war [+aus] [+dem] [+Häuschen], als die Reise nach Berlin feststand. Die Reiseleiterin hat ihnen aber nicht [+das] [+Blaue] [+vom] [+Himmel] [+versprochen]. Im Zug wurde ein Jugendlicher beim [+Schwarzfahren] erwischt. Am Ende kam die Klasse trotz Gewitter [+mit] [+einem] [+blauen] [+Auge] [+davon] und [-fuhr] glücklich nach Hause."]
        ] },
        { t: "wahl", a: "Welche Aussage stimmt?", i: [
          ["Wer schwarzfährt …", ["fährt ohne gültiges Billett.", "fährt in der Nacht.", "fährt ein schwarzes Auto."], 0, "Schwarzfahren ist in der Schweiz strafbar und kostet einen Zuschlag."],
          ["Wer die Welt durch eine rosarote Brille sieht …", ["sieht alles zu positiv.", "braucht eine neue Brille.", "ist farbenblind."], 0]
        ] },
        { t: "offen", a: "Schreibe.", i: [
          ["Schreibe eine kurze Nachricht an eine Freundin oder einen Freund (3 bis 4 Sätze) über deine Woche. Verwende mindestens zwei Redewendungen mit Farben oder Zahlen.", "", "", "Eigene Nachricht mit mindestens zwei passend verwendeten Redewendungen."],
          ["In vielen Sprachen haben Farben andere Bedeutungen. Welche Farbe steht in deiner Erstsprache oder Kultur für Glück, Trauer oder Wut? Vergleiche mit dem Deutschen.", "", "", "Eigener Vergleich, z. B. Weiss als Trauerfarbe in manchen Ländern, Rot als Glücksfarbe in China."]
        ] }
      ] }
  });

  // Bilder auch in den einfachen Niveaus der anderen Redewendungs-Übungen zeigen
  const BILD_ZU = [["Tomaten auf den Augen", "tomaten"], ["Daumen", "daumen"], ["Schwein gehabt", "schwein"], ["Schwein haben", "schwein"], ["Senf", "senf"], ["Katze im Sack", "katze"], ["kalte Wasser", "kaltwasser"], ["lange Bank", "bank"], ["Nagel auf den Kopf", "nagel"], ["Frosch im Hals", "frosch"], ["Schmetterlinge", "schmetterlinge"], ["hinter die Ohren", "ohren"], ["Fettnäpfchen", "fettnaepfchen"], ["Öl ins Feuer", "oel"], ["Kopf in den Sand", "sand"], ["aus allen Wolken", "wolken"], ["Äpfel mit Birnen", "apfelbirne"], ["Eulen nach Athen", "eulen"], ["Haare auf den Zähnen", "zaehne"]];
  units.filter(u => u.r === "rwort" && u.id !== "rw-bilder").forEach(u => u.aufg.forEach(b => {
    if (b.t !== "wahl" && b.t !== "luecke") return;
    b.i.forEach(it => { if (it.bild) return; const t = it.s + " " + (b.t === "luecke" ? it.k[0] : ""); const f = BILD_ZU.find(([w]) => t.replace("{}", it.k && b.t === "luecke" ? it.k[0] : "").includes(w)); if (f) it.bild = BI(f[1]); });
  }));

  // Antwortpositionen bei den Redewendungen mischen (feste, wiederholbare Reihenfolge)
  units.filter(u => u.r === "rwort").forEach(u => [u, window.STUFEN[u.id][2], window.STUFEN[u.id][3]].forEach(L => {
    let z = 0;
    L.aufg.forEach(b => { if (b.t !== "wahl") return; b.i.forEach(it => { const n = it.o.length; if (n < 3) return; const rot = (z++ * 2 + 1) % n; const o = it.o.map((_, j) => it.o[(j + rot) % n]); it.k = o.indexOf(it.o[it.k]); it.o = o; }); });
  }));
  window.SPRACHE_UNITS = units;
})();
