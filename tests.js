/* Tests Deutsch (3. Sek B): Hören, Lesen, Sprache im Fokus · feste Tests, automatische Auswertung, Freischaltung mit Tagescode */
(function () {
  // ======================= TEST DEUTSCH HÖREN (3. Sek B) · korrekte Antwort jeweils zuerst, wird gemischt
  const T_HOEREN = { id: "test-de-hoeren", fach: "deutsch", komp: "hoeren", titel: "Test Deutsch Hören", kurz: "4 Hörtexte: Durchsage, Telefongespräch, Radiobeitrag, Diskussion", dauer: "ca. 25 Minuten", sprache: "de",
    teile: [
      { titel: "Teil 1 · Durchsage am Bahnhof", typ: "audio", tempo: 0.95,
        text: "Sprecherin : Geschätzte Fahrgäste, bitte beachten Sie: Der InterRegio nach Bern, planmässige Abfahrt vierzehn Uhr zwölf, fährt heute ausnahmsweise auf Gleis sieben statt auf Gleis vier. Grund dafür sind Bauarbeiten im Bereich der Gleise drei und vier. Der Zug hat zudem etwa zehn Minuten Verspätung. Reisende nach Thun steigen bitte in Bern um. Der Speisewagen ist heute geschlossen. Wir bitten um Entschuldigung.",
        fragen: [
          { t: "mc", q: "Auf welchem Gleis fährt der Zug nach Bern heute ab?", o: ["Gleis 7", "Gleis 4", "Gleis 3", "Gleis 12"] },
          { t: "mc", q: "Warum fährt der Zug auf einem anderen Gleis?", o: ["Wegen Bauarbeiten", "Wegen der Verspätung", "Wegen eines Unfalls", "Wegen eines Zugausfalls"] },
          { t: "mc", q: "Wann fährt der Zug ungefähr ab?", o: ["Um 14.22 Uhr", "Um 14.12 Uhr", "Um 14.02 Uhr", "Um 14.32 Uhr"] },
          { t: "mc", q: "Was erfahren Reisende nach Thun?", o: ["Sie steigen in Bern um", "Sie nehmen einen Ersatzbus", "Sie fahren direkt nach Thun", "Sie warten auf Gleis 4"] }
        ] },
      { titel: "Teil 2 · Telefongespräch wegen einer Schnupperlehre", typ: "audio", tempo: 1.0,
        text: "Herr Huber : Garage Huber, Huber am Apparat, grüezi.\nLena : Guten Tag, Herr Huber. Mein Name ist Lena Rossi. Ich besuche die dritte Sek in Wetzikon und interessiere mich für eine Lehre als Automobil-Fachfrau. Kann ich bei Ihnen schnuppern?\nHerr Huber : Das freut mich. Wann hätten Sie denn Zeit?\nLena : Am liebsten in den Sportferien, also in der Woche vom zehnten Februar.\nHerr Huber : Da sind wir leider schon ausgebucht. Aber in der Woche danach ginge es, von Montag bis Mittwoch.\nLena : Das passt mir auch. Was muss ich mitbringen?\nHerr Huber : Arbeitskleider und Sicherheitsschuhe bekommen Sie von uns. Bringen Sie einfach ein Znüni mit. Mittagessen können Sie bei uns im Pausenraum, wir haben eine Mikrowelle.\nLena : Und um welche Zeit fängt die Arbeit an?\nHerr Huber : Um Viertel nach sieben. Bitte seien Sie pünktlich. Und schicken Sie mir bis Freitag noch Ihren Lebenslauf und Ihr letztes Zeugnis per E-Mail.\nLena : Mache ich. Vielen Dank, Herr Huber!\nHerr Huber : Gern geschehen. Auf Wiederhören.",
        fragen: [
          { t: "mc", q: "Welchen Beruf möchte Lena kennenlernen?", o: ["Automobil-Fachfrau", "Automobil-Mechatronikerin", "Kauffrau in einer Garage", "Detailhandelsfachfrau"] },
          { t: "mc", q: "Warum klappt die Woche in den Sportferien nicht?", o: ["Die Garage ist schon ausgebucht", "Die Garage ist geschlossen", "Herr Huber ist in den Ferien", "Lena ist in den Skiferien"] },
          { t: "mc", q: "Was muss Lena selbst mitbringen?", o: ["Ein Znüni", "Arbeitskleider", "Sicherheitsschuhe", "Ein warmes Mittagessen"] },
          { t: "mc", q: "Wann beginnt die Arbeit?", o: ["Um 7.15 Uhr", "Um 7.45 Uhr", "Um 6.45 Uhr", "Um 8.15 Uhr"] },
          { t: "mc", q: "Was soll Lena bis Freitag schicken?", o: ["Lebenslauf und letztes Zeugnis", "Lebenslauf und Bewerbungsbrief", "Nur das letzte Zeugnis", "Ein Foto und den Lebenslauf"] }
        ] },
      { titel: "Teil 3 · Radiobeitrag: Schlaf und Bildschirm", typ: "audio", tempo: 1.0,
        text: "Moderatorin : Jugendliche schlafen oft zu wenig. Das zeigt auch eine Umfrage an einer Sekundarschule in Winterthur. Unser Reporter Tim Keller war dort.\nTim : Zweihundert Schülerinnen und Schüler haben mitgemacht. Fast die Hälfte sagt, dass sie am Abend noch im Bett am Handy sind, oft bis nach elf Uhr. Viele erzählen, dass sie am Morgen müde sind und sich in der ersten Lektion schlecht konzentrieren können.\nModeratorin : Was sagen denn Fachleute dazu?\nTim : Eine Schulärztin hat mir erklärt, dass das helle Licht vom Bildschirm den Körper wach hält. Ausserdem sind Nachrichten und Videos spannend, man will immer noch eines schauen. Ihr Tipp: das Handy eine Stunde vor dem Schlafen weglegen, und zwar nicht neben das Bett, sondern in ein anderes Zimmer.\nModeratorin : Und machen die Jugendlichen mit?\nTim : Die Schule hat einen Versuch gemacht. Eine Klasse hat zwei Wochen lang die Handys am Abend in der Küche gelassen. Am Anfang fanden das viele mühsam. Am Schluss sagten aber die meisten, sie hätten besser geschlafen. Ein Schüler meinte sogar: Ich habe wieder angefangen, Bücher zu lesen.",
        fragen: [
          { t: "mc", q: "Wie viele Jugendliche haben an der Umfrage teilgenommen?", o: ["200", "100", "2000", "20"] },
          { t: "mc", q: "Was berichten viele Jugendliche?", o: ["Sie sind am Morgen müde und können sich schlecht konzentrieren", "Sie gehen schon um neun Uhr ins Bett", "Sie haben in der Nacht Albträume", "Sie stehen am Morgen zu früh auf"] },
          { t: "mc", q: "Warum hält der Bildschirm laut der Schulärztin wach?", o: ["Wegen des hellen Lichts und der spannenden Inhalte", "Wegen der Strahlung des Handys", "Wegen der lauten Töne", "Weil das Handy zu warm wird"] },
          { t: "mc", q: "Was empfiehlt die Schulärztin?", o: ["Das Handy eine Stunde vor dem Schlafen in ein anderes Zimmer legen", "Das Handy im Flugmodus neben das Bett legen", "Vor dem Schlafen nur noch Musik hören", "Das Handy nur am Wochenende benutzen"] },
          { t: "mc", q: "Wie ging der Versuch mit der Klasse aus?", o: ["Am Anfang mühsam, am Schluss schliefen die meisten besser", "Die meisten brachen den Versuch nach zwei Tagen ab", "Niemand merkte einen Unterschied", "Die Eltern waren gegen den Versuch"] }
        ] },
      { titel: "Teil 4 · Diskussion im Klassenrat: die Abschlussreise", typ: "audio", tempo: 1.0,
        text: "Frau Meier : Wir müssen heute entscheiden, wohin unsere Abschlussreise geht. Es gibt zwei Vorschläge: Berlin oder das Tessin. Selin, du willst nach Berlin.\nSelin : Ja! Berlin ist eine riesige Stadt mit viel Geschichte, zum Beispiel die Berliner Mauer. Und am Abend kann man viel unternehmen.\nLuca : Aber Berlin ist teuer. Allein die Reise kostet viel, und viele Eltern können nicht so viel bezahlen. Im Tessin wäre es günstiger, und wir könnten mit dem Zug fahren.\nSelin : Mit einem Nachtzug wäre Berlin gar nicht so teuer. Und das Tessin kennen doch schon alle aus den Ferien.\nLuca : Das stimmt nicht. Ich war zum Beispiel noch nie dort. Wir könnten wandern, im See baden und einen Tag nach Mailand fahren.\nFrau Meier : Beide haben gute Argumente. Die Schule bezahlt höchstens dreihundert Franken pro Person. Ich schlage vor: Wir berechnen bis nächste Woche die Kosten für beide Reisen. Dann stimmen wir ab.\nSelin : Einverstanden. Ich kümmere mich um die Preise für Berlin.\nLuca : Und ich mache das fürs Tessin.",
        fragen: [
          { t: "mc", q: "Welches Argument bringt Selin für Berlin?", o: ["Viel Geschichte und am Abend viele Möglichkeiten", "Die Reise ist günstiger als ins Tessin", "Man kann dort im See baden", "Alle kennen Berlin schon"] },
          { t: "mc", q: "Welches Argument bringt Luca gegen Berlin?", o: ["Die Reise ist für viele Familien zu teuer", "Berlin ist zu gefährlich", "In Berlin spricht man eine andere Sprache", "Die Fahrt mit dem Nachtzug ist zu lang"] },
          { t: "mc", q: "Wie reagiert Selin auf das Kostenargument?", o: ["Mit dem Nachtzug sei Berlin gar nicht so teuer", "Die Schule bezahle die ganze Reise", "Sie wolle selber mehr bezahlen", "Sie gibt Luca sofort recht"] },
          { t: "mc", q: "Was möchte Luca im Tessin unternehmen?", o: ["Wandern, baden und einen Ausflug nach Mailand", "Wandern, Ski fahren und nach Zürich fahren", "Museen besuchen und shoppen", "Nur baden und am Strand liegen"] },
          { t: "mc", q: "Wie viel bezahlt die Schule höchstens pro Person?", o: ["300 Franken", "200 Franken", "350 Franken", "Die ganze Reise"] },
          { t: "mc", q: "Wie geht es weiter?", o: ["Beide berechnen die Kosten, nächste Woche wird abgestimmt", "Die Klasse fährt nach Berlin", "Frau Meier entscheidet allein", "Die Klasse stimmt sofort ab"] }
        ] }
    ] };
  // ======================= TEST DEUTSCH LESEN (3. Sek B)
  const T_LESEN = { id: "test-de-lesen", fach: "deutsch", komp: "lesen", titel: "Test Deutsch Lesen", kurz: "3 Texte: Sachtext, Kurzgeschichte, Hausordnung", dauer: "ca. 30 Minuten", sprache: "de",
    teile: [
      { titel: "Teil 1 · Sachtext: Lehrabbruch – und dann?", typ: "text",
        text: "In der Schweiz beginnen jedes Jahr rund zwei Drittel der Jugendlichen nach der obligatorischen Schule eine Berufslehre. Nicht alle schliessen sie aber im gleichen Betrieb ab: Etwa jeder fünfte Lehrvertrag wird vorzeitig aufgelöst. Man spricht dann von einem Lehrabbruch, obwohl dieser Begriff nicht ganz stimmt. Denn viele Jugendliche beginnen danach eine neue Lehre, in einem anderen Betrieb oder in einem anderen Beruf.\n\nDie Gründe für eine Auflösung sind verschieden. Manche merken, dass der Beruf nicht zu ihnen passt. Andere haben Probleme mit dem Lehrmeister oder im Team. Häufig spielen auch schlechte Noten in der Berufsfachschule oder gesundheitliche Gründe eine Rolle.\n\nFachleute raten, bei Problemen nicht zu lange zu warten. «Wer früh das Gespräch sucht, findet oft eine Lösung», sagt eine Berufsberaterin. Eine wichtige Anlaufstelle ist das kantonale Amt für Berufsbildung. Dort gibt es Berufsinspektorinnen und Berufsinspektoren, die zwischen Lernenden und Betrieb vermitteln. Sie helfen auch, wenn eine Auflösung nicht mehr zu verhindern ist, und unterstützen bei der Suche nach einer neuen Lehrstelle.\n\nWichtig ist: Ein Lehrvertrag kann nicht einfach gekündigt werden wie eine normale Arbeitsstelle. Nach der Probezeit braucht es entweder einen wichtigen Grund oder die Zustimmung beider Seiten. Bei Minderjährigen müssen auch die Eltern einverstanden sein.",
        fragen: [
          { t: "mc", q: "Wie viele Lehrverträge werden laut Text vorzeitig aufgelöst?", o: ["Etwa jeder fünfte", "Etwa jeder zweite", "Etwa zwei Drittel", "Etwa jeder zehnte"] },
          { t: "mc", q: "Warum ist der Begriff «Lehrabbruch» laut Text nicht ganz richtig?", o: ["Viele beginnen danach eine neue Lehre", "Die meisten bleiben im gleichen Betrieb", "Es geht dabei nur um die Probezeit", "Der Begriff ist veraltet"] },
          { t: "rf", s: "Schlechte Noten in der Berufsfachschule können ein Grund für eine Auflösung sein.", a: true },
          { t: "rf", s: "Die Berufsberaterin rät, bei Problemen zuerst einige Monate abzuwarten.", a: false },
          { t: "mc", q: "Was machen die Berufsinspektorinnen und Berufsinspektoren?", o: ["Sie vermitteln zwischen Lernenden und Betrieb", "Sie kontrollieren die Noten in der Berufsfachschule", "Sie stellen neue Lernende ein", "Sie schreiben die Lehrverträge"] },
          { t: "rf", s: "Nach der Probezeit kann man einen Lehrvertrag jederzeit ohne Grund kündigen.", a: false },
          { t: "mc", q: "Wer muss bei Minderjährigen zusätzlich einverstanden sein?", o: ["Die Eltern", "Die Berufsfachschule", "Die Berufsberaterin", "Das Arbeitsamt"] }
        ] },
      { titel: "Teil 2 · Kurzgeschichte: Der Zettel", typ: "text",
        text: "Als Dario am Montagmorgen seinen Spind öffnete, fiel ein gefalteter Zettel heraus. «Ich weiss, was du am Freitag gemacht hast», stand darauf, mit Bleistift geschrieben, ohne Namen.\n\nDario spürte, wie sein Gesicht heiss wurde. Am Freitag hatte er nach dem Turnen das Handy von Jonas auf der Bank liegen sehen. Er hatte es eingesteckt, um es ihm später zu geben. Doch dann war der Bus gekommen, und er hatte das Handy vergessen. Erst am Abend, zu Hause, hatte er es in seiner Jackentasche gefunden. Seither lag es in seiner Schublade. Er hatte sich nicht getraut, es zurückzugeben. Was, wenn alle dachten, er habe es gestohlen?\n\nIn der Pause beobachtete er die anderen. Wer könnte den Zettel geschrieben haben? Mia lachte mit ihren Freundinnen. Jonas stand allein am Fenster und schaute auf den Boden. Er sah müde aus.\n\nNach der Schule ging Dario nicht direkt zum Bus. Er wartete, bis Jonas aus dem Schulhaus kam. Sein Herz klopfte. «Jonas, warte», sagte er und zog das Handy aus der Tasche. «Das hast du am Freitag liegen lassen. Ich wollte es dir geben, aber dann …» Jonas starrte auf das Handy. Dann lächelte er zum ersten Mal an diesem Tag. «Ich dachte, ich hätte es im Bus verloren. Meine Mutter war so wütend.»\n\nAuf dem Heimweg zog Dario den Zettel noch einmal aus der Tasche. Plötzlich bemerkte er auf der Rückseite eine kleine Zeichnung: ein Fussball mit einem Smiley. So zeichnete nur einer in der Klasse. Dario musste lachen. Sein Banknachbar Elias hatte also alles gesehen – und ihm nur einen Schubs gegeben.",
        fragen: [
          { t: "mc", q: "Warum hatte Dario das Handy von Jonas?", o: ["Er wollte es ihm später geben, vergass es dann aber", "Er hatte es Jonas weggenommen, um ihn zu ärgern", "Jonas hatte es ihm ausgeliehen", "Er hatte es im Bus gefunden"] },
          { t: "mc", q: "Warum gab Dario das Handy nicht sofort zurück?", o: ["Er hatte Angst, dass man ihn für einen Dieb hält", "Er wollte es selber behalten", "Jonas war krank und nicht in der Schule", "Er wusste nicht, wem es gehört"] },
          { t: "rf", s: "Auf dem Zettel stand der Name der Person, die ihn geschrieben hatte.", a: false },
          { t: "mc", q: "Woran merkt man, dass es Jonas wegen des Handys nicht gut ging?", o: ["Er stand allein am Fenster und sah müde aus", "Er schrie in der Pause herum", "Er lachte mit seinen Freunden", "Er fehlte in der Schule"] },
          { t: "rf", s: "Jonas glaubte, er habe sein Handy im Bus verloren.", a: true },
          { t: "mc", q: "Woran erkennt Dario, wer den Zettel geschrieben hat?", o: ["An der kleinen Zeichnung auf der Rückseite", "An der Handschrift auf der Vorderseite", "Elias sagt es ihm direkt", "Jonas verrät es ihm"] },
          { t: "mc", q: "Was meint der letzte Satz «und ihm nur einen Schubs gegeben»?", o: ["Elias wollte Dario dazu bringen, das Richtige zu tun", "Elias hat Dario auf dem Pausenplatz gestossen", "Elias wollte Dario bei der Lehrerin verpetzen", "Elias wollte Dario Angst machen, um ihn zu erpressen"] }
        ] },
      { titel: "Teil 3 · Hausordnung des Jugendtreffs «Box»", typ: "text",
        text: "Jugendtreff «Box» – Hausordnung\n\nÖffnungszeiten: Mittwoch 14–18 Uhr, Freitag 17–22 Uhr, Samstag 14–22 Uhr. In den Schulferien bleibt der Treff geschlossen.\n\nDer Treff ist für Jugendliche von 12 bis 18 Jahren. Jüngere Geschwister dürfen nur am Mittwoch mitkommen, wenn eine ältere Begleitperson dabei ist.\n\nAlkohol, Rauchen und Vapen sind im ganzen Haus und auf dem Vorplatz verboten. Wer sich nicht daran hält, darf den Treff eine Woche lang nicht mehr besuchen.\n\nDie Küche darf benutzt werden. Wer kocht, räumt danach auch auf und wäscht das Geschirr ab.\n\nDie Spielkonsole und der Töggelikasten stehen allen zur Verfügung. Wenn andere warten, wird nach 30 Minuten gewechselt.\n\nMusik darf laut sein – aber nur bis 21 Uhr. Danach nehmen wir Rücksicht auf die Nachbarn.\n\nIdeen für Anlässe sind willkommen! Meldet euch beim Leitungsteam.",
        fragen: [
          { t: "rf", s: "Am Freitag ist der Treff bis 22 Uhr offen.", a: true },
          { t: "rf", s: "In den Sommerferien ist der Treff jeden Tag geöffnet.", a: false },
          { t: "mc", q: "Wann dürfen jüngere Geschwister mitkommen?", o: ["Am Mittwoch, wenn eine ältere Begleitperson dabei ist", "Jederzeit, wenn sie leise sind", "Nur am Samstag", "Nie"] },
          { t: "mc", q: "Was passiert, wenn jemand auf dem Vorplatz vapt?", o: ["Die Person darf eine Woche lang nicht mehr kommen", "Die Person muss die Küche putzen", "Die Eltern werden angerufen", "Es passiert nichts, draussen ist es erlaubt"] },
          { t: "mc", q: "Was gilt für die Spielkonsole?", o: ["Wenn andere warten, wird nach 30 Minuten gewechselt", "Man darf höchstens 30 Minuten pro Tag spielen", "Sie ist nur für über 16-Jährige", "Man muss sie beim Leitungsteam reservieren"] },
          { t: "rf", s: "Nach 21 Uhr soll die Musik leiser sein.", a: true }
        ] }
    ] };
  // ======================= TEST DEUTSCH SPRACHE IM FOKUS (3. Sek B)
  const wa = (q, o) => ({ t: "mc", q, o });
  const FAELLE = ["Nominativ", "Akkusativ", "Dativ", "Genitiv"];
  const fall = (q, richtig) => ({ t: "mc", q, o: [richtig, ...FAELLE.filter(x => x !== richtig)] });
  const T_SPRACHE = { id: "test-de-sprache", fach: "deutsch", komp: "sprache", titel: "Test Deutsch Sprache im Fokus", kurz: "Wortarten, Fälle, Zeitformen, Satzglieder, das/dass, Komma, Gross-/Kleinschreibung, Passiv, indirekte Rede", dauer: "ca. 25 Minuten", sprache: "de",
    teile: [
      { titel: "A · Wortarten", hinweis: "Bestimme die Wortart des Wortes in «Guillemets».", fragen: [
        wa("«Trotz» des Regens gingen wir baden.", ["Präposition", "Konjunktion", "Adverb", "Nomen"]),
        wa("Sie kam zu spät, «weil» der Bus Verspätung hatte.", ["Konjunktion", "Präposition", "Adverb", "Pronomen"]),
        wa("Der Tee ist noch sehr «heiss».", ["Adjektiv", "Adverb", "Verb", "Nomen"]) ] },
      { titel: "B · Fälle", hinweis: "In welchem Fall steht der Ausdruck in «Guillemets»?", fragen: [
        fall("Ich gebe «dem Lehrer» das Heft.", "Dativ"),
        fall("Das Dach «des Hauses» ist undicht.", "Genitiv"),
        fall("Elif schiesst «den Ball» ins Tor.", "Akkusativ") ] },
      { titel: "C · Zeitformen", fragen: [
        { t: "mc", q: "Bestimme die Zeitform: «Als wir ankamen, war der Zug schon abgefahren.» (abgefahren war)", o: ["Plusquamperfekt", "Perfekt", "Präteritum", "Futur I"] },
        { t: "mc", q: "Bestimme die Zeitform: «Morgen wird es regnen.»", o: ["Futur I", "Präsens", "Perfekt", "Präteritum"] },
        { t: "in", q: "Setze ins Präteritum: «Der Pöstler (bringen) ein Paket.»", l: ["brachte"], h: "Setze ins Präteritum (bringen):", vor: "Der Pöstler", nach: "ein Paket." },
        { t: "in", q: "Setze ins Präteritum: «Letztes Jahr (ziehen) wir nach Uster um.»", l: ["zogen"], h: "Setze ins Präteritum (umziehen → ziehen … um):", vor: "Letztes Jahr", nach: "wir nach Uster um." },
        { t: "mc", q: "Welche Perfekt-Form ist richtig?", o: ["Ich bin nach Hause gelaufen.", "Ich habe nach Hause gelaufen.", "Ich bin nach Hause gelauft.", "Ich habe nach Hause gelauft."] } ] },
      { titel: "D · Satzglieder", fragen: [
        { t: "mc", q: "Was ist das Subjekt? «Am Abend schenkte mir meine Schwester ein Buch.»", o: ["meine Schwester", "Am Abend", "mir", "ein Buch"] },
        { t: "mc", q: "Was ist das Akkusativobjekt? «Am Abend schenkte mir meine Schwester ein Buch.»", o: ["ein Buch", "mir", "meine Schwester", "Am Abend"] } ] },
      { titel: "E · das oder dass?", hinweis: "Schreibe «das» oder «dass» in die Lücke.", fragen: [
        { t: "in", q: "Ich hoffe, ___ du morgen kommst.", l: ["dass"], vor: "Ich hoffe,", nach: "du morgen kommst." },
        { t: "in", q: "Das Velo, ___ dort steht, gehört mir.", l: ["das"], vor: "Das Velo,", nach: "dort steht, gehört mir." },
        { t: "mc", q: "Welcher Satz ist richtig geschrieben?", o: ["Er sagt, dass das Wetter schön wird.", "Er sagt, das dass Wetter schön wird.", "Er sagt, das das Wetter schön wird.", "Er sagt, dass dass Wetter schön wird."] } ] },
      { titel: "F · Kommasetzung", hinweis: "Welcher Satz ist richtig?", fragen: [
        { t: "mc", q: "Satz 1", o: ["Ich komme mit, wenn du mich abholst.", "Ich komme mit wenn, du mich abholst.", "Ich komme, mit wenn du mich abholst.", "Ich komme mit wenn du, mich abholst."] },
        { t: "mc", q: "Satz 2", o: ["Der Mann, der dort wartet, ist mein Onkel.", "Der Mann der dort wartet, ist mein Onkel.", "Der Mann, der dort wartet ist mein Onkel.", "Der Mann der, dort wartet ist mein Onkel."] },
        { t: "mc", q: "Satz 3", o: ["Wir kaufen Brot, Käse, Äpfel und Milch.", "Wir kaufen Brot Käse Äpfel und Milch.", "Wir kaufen Brot, Käse, Äpfel, und Milch.", "Wir kaufen, Brot, Käse, Äpfel und Milch."] } ] },
      { titel: "G · Gross- und Kleinschreibung", hinweis: "Welche Schreibweise ist richtig?", fragen: [
        { t: "mc", q: "Satz 1", o: ["Beim Laufen höre ich Musik.", "Beim laufen höre ich Musik.", "beim Laufen höre ich musik.", "Beim laufen höre ich musik."] },
        { t: "mc", q: "Satz 2", o: ["Ich wünsche dir alles Gute.", "Ich wünsche dir alles gute.", "Ich wünsche Dir alles gute.", "ich wünsche dir Alles gute."] },
        { t: "mc", q: "Satz 3", o: ["Wir treffen uns heute Abend.", "Wir treffen uns heute abend.", "Wir treffen uns Heute Abend.", "Wir treffen uns Heute abend."] } ] },
      { titel: "H · Aktiv und Passiv", fragen: [
        { t: "mc", q: "Setze ins Passiv: «Der Mechaniker repariert das Auto.»", o: ["Das Auto wird vom Mechaniker repariert.", "Das Auto ist vom Mechaniker repariert worden.", "Der Mechaniker wird das Auto reparieren.", "Das Auto repariert der Mechaniker."] },
        { t: "mc", q: "Welcher Satz steht im Passiv?", o: ["Die Turnhalle wurde letztes Jahr renoviert.", "Die Firma renovierte letztes Jahr die Turnhalle.", "Die Turnhalle sieht jetzt schön aus.", "Wir haben die Turnhalle letztes Jahr renoviert."] } ] },
      { titel: "I · Indirekte Rede", hinweis: "Welche indirekte Rede ist richtig?", fragen: [
        { t: "mc", q: "Er sagt: «Ich bin müde.»", o: ["Er sagt, er sei müde.", "Er sagt, ich bin müde.", "Er sagt, er wäre müde gewesen.", "Er sagt, er ist müde gewesen."] },
        { t: "mc", q: "Sie sagt: «Ich habe keine Zeit.»", o: ["Sie sagt, sie habe keine Zeit.", "Sie sagt, ich habe keine Zeit.", "Sie sagt, sie hat gehabt keine Zeit.", "Sie sagt, sie hätte gehabt keine Zeit."] } ] }
    ] };

  const TESTS = [T_HOEREN, T_LESEN, T_SPRACHE];
  TESTS.forEach(T => { let n = 0; T.teile.forEach(t => t.fragen.forEach(f => { f.nr = ++n; })); T.max = n; });
  const findeTest = id => TESTS.find(t => t.id === id);
  const mischen = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const norm = t => String(t || "").trim().toLowerCase().replace(/\s+/g, " ").replace(/[.!?]$/, "");
  const note = (p, m) => Math.round((5 * p / m + 1) * 10) / 10;
  const key = id => "test:" + (S.email || "gast") + ":" + id;
  const laden = id => { try { return JSON.parse(localStorage.getItem(key(id)) || "null"); } catch (e) { return null; } };
  const sichern = (id, st) => { try { st ? localStorage.setItem(key(id), JSON.stringify(st)) : localStorage.removeItem(key(id)); } catch (e) {} };
  const codeOk = () => window.einstufungCodeOk ? window.einstufungCodeOk() : true;
  const abgabe = id => (S.myResults || []).filter(e => e.unit_id === id).sort((a, b) => String(b.created_at).localeCompare(String(a.created_at)))[0];

  // ------------------------------------------------------------ Kacheln auf den Deutsch-Seiten
  window.testsBanner = function (k, komp) {
    if (k !== "deutsch") return "";
    const liste = TESTS.filter(T => !komp || T.komp === komp);
    if (!liste.length) return "";
    return `<section class="block tbanner"><span class="eyebrow">📝 Tests · 3. Sek B</span>
      <h2>${liste.length > 1 ? "Wähle deinen Test" : "Test"}</h2>
      <div class="tgrid">${liste.map(T => { const r = abgabe(T.id), l = laden(T.id);
        return `<button class="tkachel" data-go-t="${T.id}"><strong>${esc(T.titel.replace("Test Deutsch ", ""))}</strong>
          <span class="hint">${esc(T.kurz)}</span><span class="hint">${T.max} Punkte · ${esc(T.dauer)}</span>
          <span class="tstatus">${r ? `✅ Abgegeben: ${r.punkte}/${r.total}` : l ? "⏸ Angefangen – weitermachen" : "▶ Starten"}</span></button>`; }).join("")}</div>
      ${S.isTeacher && window.einstufungCode ? `<p class="hint" style="margin:8px 0 0">Die SuS brauchen den heutigen Code: <strong>${window.einstufungCode()}</strong></p>` : ""}
    </section>`;
  };
  window.testsBind = function () { document.querySelectorAll("[data-go-t]").forEach(b => b.onclick = () => { location.hash = b.dataset.goT; }); };
  window.testsInfo = function (e) { const T = findeTest(e.unit_id); if (!T) return null; return { fach: "Deutsch", titel: T.titel + " · Note " + note(e.punkte, e.total || T.max) }; };

  // ------------------------------------------------------------ Ansicht
  const kopf = (T, h1) => topbar() + `<a class="back" href="#fach-deutsch">← Deutsch</a><header class="top"><span class="eyebrow">Deutsch · Test · 3. Sek B</span><h1>${h1}</h1></header>`;
  window.renderTest = function (id) {
    const T = findeTest(id); if (!T) { location.hash = "fach-deutsch"; return; }
    document.title = T.titel + " · Unterricht Egg";
    stopp();
    const r = abgabe(id);
    if (r && !S.isTeacher) return zeigeAbgegeben(T, r);
    let st = laden(id);
    if (!st && !S.isTeacher && !codeOk()) return zeigeCode(T);
    if (!st) return zeigeStart(T);
    zeigeTest(T, st);
  };

  function zeigeCode(T) {
    app.innerHTML = kopf(T, esc(T.titel)) + `<section class="block"><p class="egross">🔒 Freischaltcode eingeben</p><p>Den Code bekommst du von deiner Lehrperson.</p>
      <form id="tcodeform" class="actions" autocomplete="off"><input id="tcode" type="text" placeholder="Code" aria-label="Freischaltcode" style="max-width:220px" autocapitalize="off" spellcheck="false"><button class="btn" type="submit">Weiter</button></form>
      <p class="err" id="tcodefehler" hidden>Dieser Code stimmt nicht.</p></section>`;
    bindTop();
    const inp = document.getElementById("tcode"); inp.focus();
    document.getElementById("tcodeform").onsubmit = ev => { ev.preventDefault();
      if (window.einstufungCodePruefen && window.einstufungCodePruefen(inp.value)) window.renderTest(T.id);
      else { document.getElementById("tcodefehler").hidden = false; inp.select(); } };
  }

  function zeigeStart(T) {
    app.innerHTML = kopf(T, esc(T.titel)) + `<section class="block"><h3>So funktioniert der Test</h3><ul class="eliste">
      <li>${T.teile.length} Teile, <strong>${T.max} Punkte</strong>, Dauer ${esc(T.dauer)}.</li>
      ${T.komp === "hoeren" ? `<li>🎧 Setze Kopfhörer auf. Lies zuerst die Fragen, dann höre den Text. Jeden Hörtext kannst du <strong>höchstens zweimal</strong> anhören.</li>` : ""}
      ${T.komp === "sprache" ? `<li>Bei den Lücken schreibst du die Lösung selbst. Achte auf die Rechtschreibung.</li>` : `<li>Wähle bei jeder Frage <strong>eine</strong> Antwort.</li>`}
      <li>Deine Antworten werden laufend gespeichert. Am Schluss klickst du auf <strong>«Test abgeben»</strong>. Du kannst den Test nur einmal abgeben.</li>
      <li>Keine Hilfsmittel (kein Handy, keine Übersetzungs-App).</li></ul>
      ${T.komp === "hoeren" ? `<div class="actions"><button class="btn ghost" id="ttontest" type="button">🔈 Ton testen</button><span class="hint" id="ttoninfo">Prüfe vor dem Start, ob du die Stimme hörst.</span></div>` : ""}
      <div class="actions"><button class="btn" id="tstart">Test starten</button></div>
      ${S.isTeacher ? `<p class="hint">Als Lehrperson können Sie den Test ausprobieren. Ihr Ergebnis wird nicht gespeichert. Heutiger Code für die SuS: <strong>${window.einstufungCode ? window.einstufungCode() : ""}</strong></p>` : ""}</section>`;
    bindTop();
    const tt = document.getElementById("ttontest");
    if (tt) tt.onclick = () => sprechen([{ t: "Hallo! Das ist ein Tontest. Hörst du mich gut?" }], 1, {}, { info: document.getElementById("ttoninfo"), fertig: () => { document.getElementById("ttoninfo").textContent = "Hast du die Stimme gehört? Dann kann es losgehen."; } });
    document.getElementById("tstart").onclick = () => {
      const st = { start: Date.now(), a: {}, plays: {}, perm: {} };
      T.teile.forEach(t => t.fragen.forEach(f => { if (f.t === "mc") st.perm[f.nr] = mischen(f.o.map((_, j) => j)); }));
      sichern(T.id, st); zeigeTest(T, st);
    };
    window.scrollTo(0, 0);
  }

  function frageHtml(f, st) {
    const a = st.a[f.nr];
    if (f.t === "mc") return `<fieldset class="q"><legend><span class="tnr">${f.nr}</span> ${esc(f.q)}</legend>
      ${st.perm[f.nr].map(j => `<label class="opt"><input type="radio" name="t${f.nr}" value="${j}" ${a === j ? "checked" : ""}><span>${esc(f.o[j])}</span></label>`).join("")}</fieldset>`;
    if (f.t === "rf") return `<fieldset class="q"><legend><span class="tnr">${f.nr}</span> ${esc(f.s)}</legend>
      <label class="opt"><input type="radio" name="t${f.nr}" value="1" ${a === 1 ? "checked" : ""}><span>richtig</span></label>
      <label class="opt"><input type="radio" name="t${f.nr}" value="0" ${a === 0 ? "checked" : ""}><span>falsch</span></label></fieldset>`;
    return `<div class="tin"><span class="tnr">${f.nr}</span> ${f.h ? `<span class="tinh">${esc(f.h)}</span><br>` : ""}${esc(f.vor)} <input type="text" data-in="${f.nr}" value="${esc(a || "")}" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Lücke ${f.nr}"> ${esc(f.nach)}</div>`;
  }

  function zeigeTest(T, st) {
    const teil = (t, ti) => `<section class="block ${t.typ === "audio" ? "audio" : ""}"><h3>${esc(t.titel)}</h3>
      ${t.hinweis ? `<p class="hint" style="margin-top:0">${esc(t.hinweis)}</p>` : ""}
      ${t.typ === "text" ? `<div class="ttext">${String(t.text).split("\n\n").map(p => `<p class="lesetext">${esc(p).replace(/\n/g, "<br>")}</p>`).join("")}</div>` : ""}
      ${t.typ === "audio" ? `<div class="aplayer"><button class="btn" type="button" data-play="${ti}">▶ Abspielen</button></div><div class="aprog"><span id="tbar${ti}"></span></div><p class="hint" id="tinfo${ti}" aria-live="polite"></p>` : ""}
      ${t.fragen.map(f => frageHtml(f, st)).join("")}</section>`;
    app.innerHTML = kopf(T, esc(T.titel)) + `<p class="hint" id="tstand"></p>` + T.teile.map(teil).join("") + `
      <section class="block"><div class="actions"><button class="btn" id="tabgabe">Test abgeben</button></div><p class="hint" id="tabginfo"></p></section>`;
    bindTop();
    const stand = () => { const n = Object.keys(st.a).filter(k => st.a[k] !== "" && st.a[k] != null).length; document.getElementById("tstand").textContent = `${n} von ${T.max} Aufgaben beantwortet · wird automatisch gespeichert`; return n; };
    stand();
    app.querySelectorAll("input[type=radio]").forEach(r => r.onchange = () => { st.a[r.name.slice(1)] = +r.value; sichern(T.id, st); stand(); });
    app.querySelectorAll("[data-in]").forEach(i => i.oninput = () => { st.a[i.dataset.in] = i.value; sichern(T.id, st); stand(); });
    // Hörtexte
    app.querySelectorAll("[data-play]").forEach(b => {
      const ti = +b.dataset.play, t = T.teile[ti], info = document.getElementById("tinfo" + ti), bar = document.getElementById("tbar" + ti);
      const status = () => { const p = st.plays[ti] || 0; b.disabled = p >= 2; b.textContent = p === 0 ? "▶ Abspielen" : p < 2 ? "▶ Nochmals abspielen (letztes Mal)" : "Kein weiteres Abspielen möglich"; info.textContent = p === 0 ? "Lies zuerst die Fragen, dann klicke auf «Abspielen»." : p < 2 ? "Du kannst den Text noch einmal hören." : "Du hast den Text zweimal gehört."; };
      status();
      b.onclick = () => {
        if ((st.plays[ti] || 0) >= 2) return;
        app.querySelectorAll("[data-play]").forEach(x => x.disabled = true); b.textContent = "… wird abgespielt";
        sprechen(audioSaetze(t.text), t.tempo || 1, st, { info, bar,
          gestartet: () => { st.plays[ti] = (st.plays[ti] || 0) + 1; sichern(T.id, st); },
          fertig: () => { app.querySelectorAll("[data-play]").forEach(x => { const k = +x.dataset.play; x.disabled = (st.plays[k] || 0) >= 2; }); status(); },
          fehler: () => { app.querySelectorAll("[data-play]").forEach(x => { const k = +x.dataset.play; x.disabled = (st.plays[k] || 0) >= 2; }); status(); info.textContent = "Kein Ton? Lautstärke prüfen, Kopfhörer einstecken, beim iPad den Lautlos-Schalter ausschalten. Dein Abspielen wurde nicht gezählt."; } });
      };
    });
    document.getElementById("tabgabe").onclick = async () => {
      const n = stand(), offen = T.max - n;
      if (offen > 0 && !confirmBox(`Es sind noch ${offen} Aufgaben offen. Trotzdem abgeben?`)) return;
      stopp();
      document.getElementById("tabgabe").disabled = true;
      await abgeben(T, st);
    };
    window.scrollTo(0, 0);
  }
  const confirmBox = t => { const el = document.getElementById("tabginfo"); if (el.dataset.ok === t) return true; el.dataset.ok = t; el.innerHTML = `<strong>${esc(t)}</strong> Klicke nochmals auf «Test abgeben».`; return false; };

  function auswerten(T, st) {
    const ok = {}; let p = 0;
    T.teile.forEach(t => t.fragen.forEach(f => {
      const a = st.a[f.nr]; let r = false;
      if (f.t === "mc") r = a === 0; else if (f.t === "rf") r = a === (f.a ? 1 : 0); else r = f.l.some(x => norm(x) === norm(a));
      ok[f.nr] = r ? 1 : 0; p += r ? 1 : 0;
    }));
    return { p, ok };
  }

  async function abgeben(T, st) {
    const { p, ok } = auswerten(T, st), dauer = Math.round((Date.now() - st.start) / 1000);
    const erg = { punkte: p, total: T.max, dauer, ok, gespeichert: false };
    if (!S.isTeacher && S.email) {
      const antworten = { test: 1, dauer, ok, a: st.a };
      const { error } = await sb.from("ergebnisse").insert({ email: S.email, unit_id: T.id, punkte: p, total: T.max, antworten });
      erg.gespeichert = !error; erg.fehler = error ? error.message : null;
      if (!error) { (S.myResults = S.myResults || []).unshift({ unit_id: T.id, punkte: p, total: T.max, created_at: new Date().toISOString() }); sichern(T.id, null); }
    } else sichern(T.id, null);
    zeigeErgebnis(T, erg, st);
  }

  function teilPunkte(T, ok) { return T.teile.map(t => ({ titel: t.titel, p: t.fragen.reduce((s, f) => s + (ok[f.nr] || 0), 0), m: t.fragen.length })); }

  function zeigeErgebnis(T, e, st) {
    const tp = teilPunkte(T, e.ok);
    app.innerHTML = kopf(T, `${esc(T.titel)}: abgegeben`) + `<section class="block">
      <p class="egross"><span>${e.punkte}</span> von ${e.total} Punkten (${Math.round(100 * e.punkte / e.total)} %)</p>
      <table class="vtab"><tbody>${tp.map(x => `<tr><td>${esc(x.titel)}</td><td><strong>${x.p}/${x.m}</strong></td></tr>`).join("")}</tbody></table>
      ${S.isTeacher ? `<p class="hint">Note nach linearer Skala: ${note(e.punkte, e.total)} · Als Lehrperson nicht gespeichert.</p>`
        : e.gespeichert ? `<p class="okmsg">Dein Test ist abgegeben. Deine Lehrperson sieht das Ergebnis.</p>`
        : `<p class="err">Speichern fehlgeschlagen${e.fehler ? ": " + esc(e.fehler) : ""}. Prüfe die Internetverbindung.</p><div class="actions"><button class="btn" id="tnochmal">Nochmals abgeben</button></div>`}
      <div class="actions"><a class="btn ghost" href="#fach-deutsch">Zurück zu Deutsch</a></div></section>`;
    bindTop();
    const nm = document.getElementById("tnochmal"); if (nm) { sichern(T.id, st); nm.onclick = () => { nm.disabled = true; abgeben(T, st); }; }
    window.scrollTo(0, 0);
  }

  function zeigeAbgegeben(T, r) {
    app.innerHTML = kopf(T, esc(T.titel)) + `<section class="block"><p class="egross">✅ Bereits abgegeben</p>
      <p>Dein Ergebnis: <strong>${r.punkte} von ${r.total} Punkten</strong> (${Math.round(100 * r.punkte / r.total)} %), abgegeben am ${new Date(r.created_at).toLocaleDateString("de-CH")}.</p>
      <div class="actions"><a class="btn ghost" href="#fach-deutsch">Zurück zu Deutsch</a></div></section>`;
    bindTop();
  }

  // ------------------------------------------------------------ Vorlesen (deutsche Stimme, Abspielen zählt erst bei Ton)
  let gen = 0;
  function stopp() { gen++; if ("speechSynthesis" in window) speechSynthesis.cancel(); }
  window.addEventListener("hashchange", stopp);
  function sprechen(saetze, tempo, st, cb) {
    if (!("speechSynthesis" in window)) { cb.info && (cb.info.textContent = "Dieser Browser kann nicht vorlesen. Bitte Edge, Chrome oder Safari verwenden."); cb.fehler && cb.fehler(); return; }
    const synth = speechSynthesis, sprecher = [...new Set(saetze.map(x => x.wer).filter(Boolean))];
    let ohne = false;
    const versuch = () => {
      const g = ++gen; synth.cancel();
      let i = 0, gezaehlt = false, wache = null, erste = null;
      const fehler = () => {
        if (g !== gen) return; gen++; clearTimeout(wache); synth.cancel();
        if (erste || !ohne) { if (erste) STIMME.sperre(erste); else ohne = true; cb.info && (cb.info.textContent = "Kein Ton – es wird eine andere Stimme versucht …"); setTimeout(versuch, 200); return; }
        cb.fehler && cb.fehler();
      };
      const satz = () => {
        if (g !== gen) return; clearTimeout(wache);
        if (i >= saetze.length) { cb.bar && (cb.bar.style.width = "100%"); cb.fertig && cb.fertig(); return; }
        const x = saetze[i], ut = new SpeechSynthesisUtterance(x.t);
        ut.lang = "de-DE";
        const stimme = ohne ? null : STIMME.fuer(x.wer, sprecher, "de");
        if (stimme) ut.voice = stimme;
        if (!gezaehlt) erste = stimme;
        if (x.wer && STIMME.verschieden(sprecher, "de") < Math.min(2, sprecher.length)) ut.pitch = sprecher.indexOf(x.wer) % 2 ? 1.2 : 0.92;
        ut.rate = tempo;
        let weiter = false;
        const naechster = () => { if (g !== gen || weiter) return; weiter = true; clearTimeout(wache); i++; cb.bar && (cb.bar.style.width = Math.round(100 * i / saetze.length) + "%"); setTimeout(satz, x.wer ? 450 : 250); };
        ut.onstart = () => { if (g !== gen) return; if (!gezaehlt) { gezaehlt = true; cb.gestartet && cb.gestartet(); } clearTimeout(wache); wache = setTimeout(() => { synth.cancel(); naechster(); }, 4000 + x.t.length * 160 / tempo); };
        ut.onend = naechster;
        ut.onerror = ev => { if (ev && (ev.error === "interrupted" || ev.error === "canceled")) return; gezaehlt ? naechster() : fehler(); };
        cb.info && (cb.info.textContent = `Satz ${i + 1} von ${saetze.length}`);
        synth.speak(ut);
        if (!gezaehlt) wache = setTimeout(fehler, STIMME.startZeit(stimme));
      };
      cb.bar && (cb.bar.style.width = "0%");
      setTimeout(satz, 150);
    };
    versuch();
  }

  // ------------------------------------------------------------ Lehrpersonen-Ansicht
  window.renderTestsLP = function (body) {
    const mem = membersInSel();
    const neu = (email, id) => S.ergebnisse.filter(e => e.email === email && e.unit_id === id).sort((a, b) => String(b.created_at).localeCompare(String(a.created_at)))[0];
    const rows = mem.map(m => ({ m, r: TESTS.map(T => neu(m.email, T.id)) })).sort((a, b) => a.m.name.localeCompare(b.m.name, "de"));
    const zelle = (r, T) => r ? `<td><strong>${r.punkte}/${r.total}</strong> · Note ${note(r.punkte, r.total || T.max)}<br><span class="hint">${new Date(r.created_at).toLocaleDateString("de-CH")}${r.antworten && r.antworten.dauer ? " · " + Math.round(r.antworten.dauer / 60) + " Min." : ""}</span></td>` : `<td class="hint">–</td>`;
    const schnitt = i => { const v = rows.map(x => x.r[i]).filter(Boolean); return v.length ? v.reduce((s, r) => s + note(r.punkte, r.total), 0) / v.length : null; };
    body.innerHTML = `
      <section class="block ebanner"><div><span class="eyebrow">🔓 Freischaltung</span><h2>Heutiger Code: <span class="ecodegross">${window.einstufungCode ? window.einstufungCode() : "–"}</span></h2>
        <p class="hint" style="margin:0">Gilt heute für alle Tests und Einstufungstests. Jeder Test kann nur einmal abgegeben werden.</p></div></section>
      <div class="toolbar"><label for="gsel">Gruppe</label><select id="gsel">${groupSelectHtml()}</select><button class="btn ghost" id="tcsv">CSV exportieren</button></div>
      <p class="hint">Note nach linearer Skala: Note = Punkte / Maximum × 5 + 1 (eine Dezimalstelle).</p>
      <div class="hwrap"><table class="vtab"><thead><tr><th>Name</th>${TESTS.map(T => `<th>${esc(T.titel.replace("Test Deutsch ", ""))} (${T.max})</th>`).join("")}</tr></thead>
      <tbody>${rows.map(x => `<tr><td>${esc(x.m.name)}</td>${x.r.map((r, i) => zelle(r, TESTS[i])).join("")}</tr>`).join("")}</tbody>
      <tfoot><tr><td><strong>Notenschnitt</strong></td>${TESTS.map((T, i) => { const s = schnitt(i); return `<td><strong>${s ? s.toFixed(2) : "–"}</strong></td>`; }).join("")}</tr></tfoot></table></div>
      ${TESTS.map(T => { const rs = rows.map(x => x.r[TESTS.indexOf(T)]).filter(r => r && r.antworten && r.antworten.ok); if (!rs.length) return "";
        return `<details class="block"><summary><strong>${esc(T.titel)}: Auswertung pro Aufgabe</strong> <span class="hint">(${rs.length} Abgaben)</span></summary>
          <div class="hwrap"><table class="vtab"><thead><tr><th>Nr.</th><th>Aufgabe</th><th>Lösung</th><th>richtig</th></tr></thead><tbody>
          ${T.teile.flatMap(t => t.fragen).map(f => { const k = rs.filter(r => r.antworten.ok[f.nr]).length, pr = Math.round(100 * k / rs.length);
            const loes = f.t === "mc" ? f.o[0] : f.t === "rf" ? (f.a ? "richtig" : "falsch") : f.l.join(" / ");
            return `<tr><td>${f.nr}</td><td>${esc(f.q || f.s)}</td><td>${esc(loes)}</td><td class="${pr < 50 ? "err" : ""}"><strong>${pr} %</strong> (${k}/${rs.length})</td></tr>`; }).join("")}
          </tbody></table></div></details>`; }).join("")}`;
    body.querySelector("#gsel").onchange = ev => { S.gruppeSel = ev.target.value; window.renderTestsLP(body); };
    body.querySelector("#tcsv").onclick = () => {
      const q = v => `"${String(v ?? "").replace(/"/g, '""')}"`;
      const kopfz = ["Name", "E-Mail", ...TESTS.flatMap(T => [T.titel + " Punkte", T.titel + " Max", T.titel + " Note", T.titel + " Datum"])].map(q).join(";");
      const zeilen = rows.map(x => [x.m.name, x.m.email, ...x.r.flatMap((r, i) => r ? [r.punkte, r.total, String(note(r.punkte, r.total)).replace(".", ","), new Date(r.created_at).toLocaleDateString("de-CH")] : ["", TESTS[i].max, "", ""])].map(q).join(";"));
      const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob(["\uFEFF" + [kopfz, ...zeilen].join("\n")], { type: "text/csv" })); a.download = "tests-deutsch.csv"; a.click();
    };
  };

  window.TESTS_DE = { TESTS, auswerten, note };
})();
