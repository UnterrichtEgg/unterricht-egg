// Französisch: zusätzliche Hörtexte (Vorlesestimme) und Lesetexte, je 3 Niveaus
(function () {
  const UNITS = [];
  window.STUFEN = window.STUFEN || {};
  const woerter = t => String(t).split(/\s+/).filter(Boolean).length;
  const dauer = (typ, t, st) => typ === "audio" ? "ca. " + Math.max(1, Math.round(woerter(t) / ({ 1: 95, 2: 110, 3: 125 }[st]))) + " Min." : "ca. " + Math.round(woerter(t) / 10) * 10 + " Wörter";
  const F = (id, r, typ, titel, kurz, L) => {
    const basis = { id, r, typ, titel, kurz, kanal: typ === "audio" ? "🔊 Vorlesestimme" : "Lesetext", texttitel: typ === "text" ? "Le texte" : undefined };
    UNITS.push(Object.assign(basis, L[1], { dauer: dauer(typ, L[1].text, 1), offen: L[1].offen || [], rf: L[1].rf || [], mc: L[1].mc || [] }));
    window.STUFEN[id] = {
      2: Object.assign({}, L[2], { dauer: dauer(typ, L[2].text, 2), offen: L[2].offen || [], rf: L[2].rf || [], mc: L[2].mc || [] }),
      3: Object.assign({}, L[3], { dauer: dauer(typ, L[3].text, 3), offen: L[3].offen || [], rf: L[3].rf || [], mc: L[3].mc || [] })
    };
  };
  // ======================= HÖREN · AU QUOTIDIEN (Dialoge) =======================
  F("aq-boulangerie", "fquotidien", "audio", "À la boulangerie", "Léa kauft in der Bäckerei ein. Ein Dialog.", {
    1: { vor: "Was kauft man in einer Bäckerei? Kennst du französische Wörter dafür?",
      text: "Vendeuse : Bonjour ! Vous désirez ?\nLéa : Bonjour ! Je voudrais une baguette, s'il vous plaît.\nVendeuse : Voilà. Et avec ça ?\nLéa : Deux croissants, s'il vous plaît.\nVendeuse : Très bien. C'est tout ?\nLéa : Oui, c'est tout. Ça fait combien ?\nVendeuse : Ça fait quatre francs cinquante.\nLéa : Voilà cinq francs.\nVendeuse : Merci. Et voilà cinquante centimes. Bonne journée !\nLéa : Merci, au revoir !",
      wort: [["je voudrais","ich möchte"],["la baguette","das Pariserbrot"],["Et avec ça ?","Sonst noch etwas?"],["Ça fait combien ?","Wie viel kostet das?"],["Bonne journée !","Schönen Tag!"]],
      mc: [
        { q: "Was kauft Léa zuerst?", o: ["Eine Baguette","Ein Croissant","Einen Kuchen"], a: 0 },
        { q: "Wie viele Croissants kauft sie?", o: ["Eins","Zwei","Drei"], a: 1 },
        { q: "Wie viel kostet alles zusammen?", o: ["4.50 Franken","5.40 Franken","14.50 Franken"], a: 0 }
      ],
      rf: [
        { s: "Léa bezahlt mit einer 5-Franken-Münze.", a: true },
        { s: "Léa bekommt kein Rückgeld.", a: false, x: "Sie bekommt 50 Rappen zurück: «voilà cinquante centimes»." },
        { s: "Die Verkäuferin wünscht einen schönen Tag.", a: true }
      ],
      offen: [{ q: "Wie sagst du auf Französisch «Ich möchte eine Baguette, bitte»?", l: "Je voudrais une baguette, s'il vous plaît." }] },
    2: { vor: "Was sagst du in einem Laden, wenn du etwas kaufen möchtest und nach dem Preis fragst?",
      text: "Vendeur : Bonjour madame ! Qu'est-ce que je vous sers ?\nLéa : Bonjour ! Je voudrais un pain complet et quatre petits pains, s'il vous plaît.\nVendeur : Désolé, il n'y a plus de pain complet. Il y a du pain aux noix ou du pain de seigle.\nLéa : Alors, un pain aux noix. Il coûte combien ?\nVendeur : Cinq francs vingt.\nLéa : D'accord. Et les tartes aux pommes, elles sont à combien ?\nVendeur : Trois francs la part, ou dix-huit francs la tarte entière.\nLéa : Je prends deux parts, c'est pour le dessert ce soir.\nVendeur : Très bien. Alors, le pain aux noix, quatre petits pains et deux parts de tarte : ça fait quinze francs soixante.\nLéa : Je peux payer avec la carte ?\nVendeur : Bien sûr. Voilà, merci et bonne soirée !",
      wort: [["Qu'est-ce que je vous sers ?","Was darf es sein?"],["le pain complet","das Vollkornbrot"],["il n'y a plus de …","es gibt kein … mehr"],["le pain aux noix","das Nussbrot"],["la part","das Stück"],["entier, entière","ganz"]],
      mc: [
        { q: "Warum kauft Léa kein Vollkornbrot?", o: ["Es ist zu teuer","Es gibt keins mehr","Sie mag es nicht","Es ist nicht frisch"], a: 1 },
        { q: "Welches Brot nimmt sie stattdessen?", o: ["Roggenbrot","Nussbrot","Zopf","Baguette"], a: 1 },
        { q: "Wie viel kostet ein Stück Apfelkuchen?", o: ["3 Franken","5.20 Franken","18 Franken","8 Franken"], a: 0 },
        { q: "Wie bezahlt Léa?", o: ["Bar","Mit Karte","Mit dem Handy","Gar nicht"], a: 1 }
      ],
      rf: [
        { s: "Léa kauft vier kleine Brötchen.", a: true },
        { s: "Sie kauft einen ganzen Apfelkuchen.", a: false, x: "Sie nimmt zwei Stücke: «deux parts»." },
        { s: "Der Kuchen ist für das Dessert am Abend.", a: true },
        { s: "Alles zusammen kostet 15.60 Franken.", a: true }
      ],
      offen: [{ q: "Wie fragst du auf Französisch nach dem Preis? Schreibe zwei Möglichkeiten aus dem Dialog.", l: "Il coûte combien ? / Elles sont à combien ? (auch: Ça fait combien ?)" },
        { q: "Was bedeutet «Il n'y a plus de pain complet»?", l: "Es gibt kein Vollkornbrot mehr." }] },
    3: { vor: "Bestellen für eine Gruppe ist schwieriger als für sich allein. Worauf musst du achten?",
      text: "Vendeuse : Bonjour ! C'est à vous ?\nLéa : Oui, bonjour. Voilà, j'organise un petit-déjeuner pour ma classe demain matin. Nous sommes vingt-deux. Qu'est-ce que vous me conseillez ?\nVendeuse : Pour vingt-deux personnes, je vous conseille des croissants et des pains au chocolat. Comptez un ou deux par personne.\nLéa : D'accord. Alors je prends vingt croissants et vingt pains au chocolat. Est-ce que vous avez aussi quelque chose sans gluten ? Une copine est allergique.\nVendeuse : Oui, nous avons des petits pains sans gluten, mais il faut les commander. Vous les voulez pour quelle heure ?\nLéa : Pour sept heures et quart, si possible. Le petit-déjeuner commence à huit heures.\nVendeuse : Pas de problème, nous ouvrons à six heures et demie. Je vous mets aussi deux pains sans gluten. Pour une commande de plus de cinquante francs, on vous fait dix pour cent de réduction.\nLéa : Super ! Ça fait combien en tout ?\nVendeuse : Avec la réduction, ça fait soixante-trois francs. Vous payez maintenant ou demain ?\nLéa : Demain, quand je viens chercher la commande. C'est la caisse de classe qui paie.\nVendeuse : Parfait. Votre nom, s'il vous plaît ?\nLéa : Léa Rochat, R-O-C-H-A-T.\nVendeuse : Merci, Madame Rochat. À demain !",
      wort: [["conseiller","empfehlen"],["compter","rechnen (hier: einplanen)"],["sans gluten","glutenfrei"],["allergique","allergisch"],["commander / la commande","bestellen / die Bestellung"],["la réduction","die Ermässigung"],["venir chercher","abholen"],["la caisse de classe","die Klassenkasse"]],
      mc: [
        { q: "Für wen organisiert Léa das Frühstück?", o: ["Für ihre Familie","Für ihre Klasse","Für ihr Sportteam","Für ihre Nachbarn"], a: 1 },
        { q: "Warum fragt Léa nach etwas Glutenfreiem?", o: ["Eine Kollegin ist allergisch","Sie macht eine Diät","Es ist billiger","Die Lehrerin will es so"], a: 0 },
        { q: "Wann will Léa die Bestellung abholen?", o: ["Um 6.30 Uhr","Um 7.15 Uhr","Um 8.00 Uhr","Um 7.45 Uhr"], a: 1 },
        { q: "Warum bekommt Léa eine Ermässigung?", o: ["Weil sie Schülerin ist","Weil die Bestellung mehr als 50 Franken kostet","Weil sie früh kommt","Weil es Aktion ist"], a: 1 }
      ],
      rf: [
        { s: "In der Klasse sind 22 Personen.", a: true },
        { s: "Die glutenfreien Brötchen sind schon im Laden bereit.", a: false, x: "Man muss sie bestellen: «il faut les commander»." },
        { s: "Die Bäckerei öffnet um halb sieben.", a: true },
        { s: "Léa bezahlt sofort.", a: false, x: "Sie bezahlt morgen beim Abholen, mit der Klassenkasse." }
      ],
      offen: [{ q: "Erkläre auf Deutsch, wie die Verkäuferin auf den Preis von 63 Franken kommt.", l: "Die Bestellung kostet mehr als 50 Franken, darum gibt es 10 % Rabatt; mit Rabatt sind es 63 Franken (ohne Rabatt also 70 Franken)." },
        { q: "Schreibe auf Französisch: «Ich organisiere ein Frühstück für meine Klasse.»", l: "J'organise un petit-déjeuner pour ma classe." },
        { q: "Écris une question en français pour demander un conseil au vendeur.", l: "Zum Beispiel: Qu'est-ce que vous me conseillez ?" }] }
  });

  F("aq-restaurant", "fquotidien", "audio", "Au restaurant", "Eine Familie bestellt im Restaurant. Ein Dialog.", {
    1: { vor: "Was isst du gern im Restaurant?",
      text: "Serveur : Bonsoir ! Vous avez choisi ?\nMaman : Oui. Pour moi, une salade, s'il vous plaît.\nServeur : Et pour vous, jeune homme ?\nNoah : Une pizza margherita, s'il vous plaît.\nServeur : Et comme boisson ?\nMaman : Une eau minérale.\nNoah : Et pour moi, un jus de pomme.\nServeur : Très bien. Merci !\nNoah : Maman, j'ai très faim !\nMaman : Patience, Noah. La pizza arrive bientôt.",
      wort: [["Vous avez choisi ?","Haben Sie gewählt?"],["la boisson","das Getränk"],["l'eau minérale","das Mineralwasser"],["le jus de pomme","der Apfelsaft"],["j'ai faim","ich habe Hunger"]],
      mc: [
        { q: "Was bestellt die Mutter zum Essen?", o: ["Einen Salat","Eine Pizza","Eine Suppe"], a: 0 },
        { q: "Was trinkt Noah?", o: ["Mineralwasser","Apfelsaft","Cola"], a: 1 },
        { q: "Welche Pizza bestellt Noah?", o: ["Margherita","Prosciutto","Hawaii"], a: 0 }
      ],
      rf: [
        { s: "Die Mutter trinkt Mineralwasser.", a: true },
        { s: "Noah hat keinen Hunger.", a: false, x: "«J'ai très faim» – er hat sehr Hunger." },
        { s: "Das Gespräch findet am Abend statt.", a: true, x: "Der Kellner sagt «Bonsoir»." }
      ],
      offen: [{ q: "Was heisst «la boisson» auf Deutsch?", l: "das Getränk" }] },
    2: { vor: "Was kann im Restaurant schiefgehen?",
      text: "Serveuse : Bonsoir, voici la carte. Je vous apporte quelque chose à boire ?\nPapa : Oui, une carafe d'eau et un thé froid pour mon fils, s'il vous plaît.\nServeuse : Très bien.\nPapa : Alors, Noah, qu'est-ce que tu prends ?\nNoah : Je ne sais pas. Le burger avec des frites, peut-être. Ou les spaghettis bolognaise.\nServeuse : Vous avez choisi ?\nNoah : Oui, je prends le burger, mais sans oignons, s'il vous plaît.\nPapa : Et pour moi, le poisson du jour avec du riz.\nServeuse : Je suis désolée, il n'y a plus de poisson ce soir. Je vous propose le poulet au curry.\nPapa : D'accord, le poulet alors.\nServeuse : Et un dessert ?\nNoah : Oui, une mousse au chocolat !\nPapa : Plus tard, Noah. D'abord le plat principal.\n… Après le repas …\nPapa : L'addition, s'il vous plaît.\nServeuse : Voilà. Ça fait cinquante-quatre francs.",
      wort: [["la carte","die Speisekarte"],["apporter","bringen"],["la carafe d'eau","der Krug Leitungswasser"],["sans oignons","ohne Zwiebeln"],["le poisson du jour","der Fisch des Tages"],["le plat principal","das Hauptgericht"],["l'addition","die Rechnung"]],
      mc: [
        { q: "Was möchte Noah nicht auf seinem Burger?", o: ["Käse","Zwiebeln","Tomaten","Salat"], a: 1 },
        { q: "Warum kann der Vater keinen Fisch essen?", o: ["Er ist allergisch","Es gibt keinen Fisch mehr","Er ist zu teuer","Er mag keinen Fisch"], a: 1 },
        { q: "Was isst der Vater am Ende?", o: ["Poulet mit Curry","Spaghetti","Einen Burger","Fisch mit Reis"], a: 0 },
        { q: "Was trinkt Noah?", o: ["Eistee","Apfelsaft","Leitungswasser","Cola"], a: 0 }
      ],
      rf: [
        { s: "Noah weiss sofort, was er bestellen will.", a: false, x: "«Je ne sais pas» – er überlegt zuerst." },
        { s: "Noah möchte eine Schokoladenmousse.", a: true },
        { s: "Der Vater sagt, Noah soll das Dessert sofort bestellen.", a: false, x: "«Plus tard» – zuerst das Hauptgericht." },
        { s: "Die Rechnung beträgt 54 Franken.", a: true }
      ],
      offen: [{ q: "Wie verlangst du auf Französisch die Rechnung?", l: "L'addition, s'il vous plaît." },
        { q: "Wie bestellst du einen Burger ohne Zwiebeln?", l: "Je prends le burger sans oignons, s'il vous plaît." }] },
    3: { vor: "Hast du dich schon einmal im Restaurant beschwert? Wie macht man das höflich?",
      text: "Serveur : Bonsoir, vous avez réservé ?\nMme Favre : Oui, au nom de Favre, une table pour quatre personnes à dix-neuf heures trente.\nServeur : Parfait, suivez-moi. Voici votre table, près de la fenêtre.\n… Plus tard …\nMme Favre : Excusez-moi, monsieur. Nous attendons nos plats depuis quarante minutes. Et ma fille a commandé un plat végétarien, mais il y a du jambon dans ses pâtes.\nServeur : Oh, je suis vraiment désolé, madame. Il y a beaucoup de monde ce soir et la cuisine a fait une erreur. Je vous apporte tout de suite un nouveau plat.\nMme Favre : Merci. Ma fille ne mange pas de viande, c'est important pour elle.\nServeur : Je comprends tout à fait. Pour nous excuser, les desserts sont offerts.\nMme Favre : C'est gentil, merci beaucoup.\n… À la fin …\nServeur : Tout s'est bien passé finalement ?\nMme Favre : Oui, les pâtes étaient délicieuses et le service très aimable. On reviendra !\nServeur : Avec plaisir. Je vous souhaite une bonne fin de soirée.",
      wort: [["réserver","reservieren"],["au nom de","auf den Namen"],["suivez-moi","folgen Sie mir"],["attendre depuis","warten seit"],["végétarien","vegetarisch"],["le jambon","der Schinken"],["offert","offeriert, gratis"],["Tout s'est bien passé ?","Ist alles gut gegangen?"]],
      mc: [
        { q: "Für wie viele Personen hat Frau Favre reserviert?", o: ["Für zwei","Für vier","Für sechs","Für acht"], a: 1 },
        { q: "Worüber beschwert sich Frau Favre?", o: ["Die Musik ist zu laut","Langes Warten und Schinken im vegetarischen Gericht","Der Tisch ist schmutzig","Die Rechnung ist falsch"], a: 1 },
        { q: "Wie erklärt der Kellner den Fehler?", o: ["Viele Gäste, die Küche hat einen Fehler gemacht","Der Koch ist krank","Es gibt kein Gemüse mehr","Die Tochter hat falsch bestellt"], a: 0 },
        { q: "Wie entschuldigt sich das Restaurant?", o: ["Die Getränke sind gratis","Die Desserts sind gratis","Das ganze Essen ist gratis","Es gibt einen Gutschein"], a: 1 }
      ],
      rf: [
        { s: "Die Familie hat einen Tisch beim Fenster.", a: true },
        { s: "Die Familie wartet seit 14 Minuten auf das Essen.", a: false, x: "«depuis quarante minutes» – seit 40 Minuten." },
        { s: "Die Tochter isst kein Fleisch.", a: true },
        { s: "Am Ende ist Frau Favre unzufrieden und will nicht mehr kommen.", a: false, x: "«On reviendra !» – sie wollen wiederkommen." }
      ],
      offen: [{ q: "Schreibe auf Französisch, wie Frau Favre die Beschwerde höflich beginnt.", l: "Excusez-moi, monsieur. Nous attendons nos plats depuis quarante minutes." },
        { q: "Was bedeutet «On reviendra !» und was zeigt der Satz über den Abend?", l: "«Wir kommen wieder!» – Trotz des Fehlers war die Familie am Ende zufrieden." },
        { q: "Réserve une table en français : pour combien de personnes, à quelle heure ?", l: "Zum Beispiel: Bonjour, je voudrais réserver une table pour trois personnes à vingt heures, au nom de …" }] }
  });

  F("aq-gare", "fquotidien", "audio", "À la gare", "Am Bahnschalter in Lausanne: ein Billett kaufen.", {
    1: { vor: "Wohin fährst du gern mit dem Zug?",
      text: "Employé : Bonjour ! Je peux vous aider ?\nTim : Bonjour ! Un billet pour Genève, s'il vous plaît.\nEmployé : Un aller simple ou un aller-retour ?\nTim : Un aller-retour, s'il vous plaît.\nEmployé : Vous avez un abonnement demi-tarif ?\nTim : Oui, voilà.\nEmployé : Alors ça fait vingt-deux francs.\nTim : Le train part à quelle heure ?\nEmployé : À dix heures quinze, voie trois.\nTim : Merci beaucoup !",
      wort: [["le billet","das Billett"],["l'aller simple","die einfache Fahrt"],["l'aller-retour","die Hin- und Rückfahrt"],["le demi-tarif","das Halbtax"],["la voie","das Gleis"]],
      mc: [
        { q: "Wohin fährt Tim?", o: ["Nach Genf","Nach Bern","Nach Basel"], a: 0 },
        { q: "Was für ein Billett kauft Tim?", o: ["Einfache Fahrt","Hin- und Rückfahrt","Tageskarte"], a: 1 },
        { q: "Auf welchem Gleis fährt der Zug?", o: ["Gleis 2","Gleis 3","Gleis 10"], a: 1 }
      ],
      rf: [
        { s: "Tim hat ein Halbtax-Abo.", a: true },
        { s: "Das Billett kostet 32 Franken.", a: false, x: "«vingt-deux francs» – 22 Franken." },
        { s: "Der Zug fährt um 10.15 Uhr.", a: true }
      ],
      offen: [{ q: "Was heisst «la voie» auf Deutsch?", l: "das Gleis" }] },
    2: { vor: "Was machst du, wenn dein Zug Verspätung hat?",
      text: "Haut-parleur : Mesdames et messieurs, le train pour Genève-Aéroport de dix heures quinze a environ dix minutes de retard. Merci de votre compréhension.\nTim : Oh non ! Excusez-moi, madame, j'ai une question.\nEmployée : Oui ?\nTim : Je dois aller à Genève et ensuite prendre un bus pour le stade. Le match commence à onze heures et demie. Avec dix minutes de retard, est-ce que c'est encore possible ?\nEmployée : Le train arrive à Genève à onze heures. Le bus pour le stade part toutes les dix minutes. Le trajet dure environ vingt minutes. Vous avez juste assez de temps.\nTim : Ouf ! Et où est-ce que je prends le bus ?\nEmployée : Devant la gare Cornavin, ligne vingt-trois. Mais attention, le samedi il y a beaucoup de monde.\nTim : Merci beaucoup, vous êtes très gentille !\nEmployée : De rien. Bon match !",
      wort: [["le haut-parleur","der Lautsprecher"],["le retard","die Verspätung"],["le trajet","die Fahrt, die Strecke"],["toutes les dix minutes","alle zehn Minuten"],["juste assez de temps","gerade genug Zeit"],["devant","vor"]],
      mc: [
        { q: "Wie viel Verspätung hat der Zug?", o: ["Etwa 5 Minuten","Etwa 10 Minuten","Etwa 20 Minuten","Etwa 30 Minuten"], a: 1 },
        { q: "Wohin will Tim nach Genf?", o: ["Zum Flughafen","Ins Stadion","Ins Museum","Zu seiner Tante"], a: 1 },
        { q: "Wie oft fährt der Bus zum Stadion?", o: ["Alle 5 Minuten","Alle 10 Minuten","Alle 20 Minuten","Jede Stunde"], a: 1 },
        { q: "Welche Buslinie muss Tim nehmen?", o: ["Linie 3","Linie 13","Linie 23","Linie 33"], a: 2 }
      ],
      rf: [
        { s: "Der Match beginnt um 11.30 Uhr.", a: true },
        { s: "Die Busfahrt dauert etwa eine Stunde.", a: false, x: "«environ vingt minutes» – etwa 20 Minuten." },
        { s: "Tim hat noch gerade genug Zeit.", a: true },
        { s: "Am Samstag hat es wenig Leute.", a: false, x: "«il y a beaucoup de monde» – es hat viele Leute." }
      ],
      offen: [{ q: "Was bedeutet «le retard»?", l: "die Verspätung" },
        { q: "Wo fährt der Bus ab? Antworte auf Französisch.", l: "Devant la gare Cornavin." }] },
    3: { vor: "Stell dir vor, dein Anschlusszug ist weg. Was fragst du am Schalter?",
      text: "Tim : Bonjour, madame. J'ai un problème. Mon train de Fribourg avait vingt-cinq minutes de retard et j'ai raté ma correspondance pour Sion.\nEmployée : Je suis désolée. Il y a eu un problème technique sur la ligne ce matin. Vous avez votre billet ?\nTim : Oui, le voici. C'est un billet à prix réduit, un « billet dégriffé ». Il est seulement valable pour le train de neuf heures trente-quatre.\nEmployée : Normalement, oui. Mais comme le retard n'est pas de votre faute, je vous donne une confirmation. Avec ce papier, vous pouvez prendre le prochain train sans payer de supplément.\nTim : Super. Le prochain train part quand ?\nEmployée : À dix heures quatre, voie six. Vous changez à Martigny ? Non, attendez, ce train est direct jusqu'à Sion. Vous arrivez à onze heures douze.\nTim : Parfait. Est-ce que je peux aussi demander un remboursement ? J'arrive plus d'une heure en retard à un rendez-vous important.\nEmployée : Pour un retard de plus d'une heure à la destination, vous pouvez remplir un formulaire en ligne. On vous rembourse une partie du prix du billet.\nTim : D'accord, je le ferai ce soir. Merci pour votre aide !\nEmployée : Je vous en prie. Bon voyage !",
      wort: [["rater la correspondance","den Anschluss verpassen"],["le billet dégriffé","das Sparbillett"],["valable","gültig"],["ce n'est pas de votre faute","das ist nicht Ihre Schuld"],["le supplément","der Zuschlag"],["le remboursement / rembourser","die Rückerstattung / zurückzahlen"],["remplir un formulaire","ein Formular ausfüllen"]],
      mc: [
        { q: "Warum hat Tim seinen Anschluss verpasst?", o: ["Er hat verschlafen","Sein Zug hatte 25 Minuten Verspätung","Er war am falschen Gleis","Der Anschlusszug fuhr zu früh"], a: 1 },
        { q: "Was ist das Problem mit Tims Sparbillett?", o: ["Es ist abgelaufen","Es gilt nur für einen bestimmten Zug","Es ist für die erste Klasse","Es ist verloren"], a: 1 },
        { q: "Was gibt ihm die Angestellte?", o: ["Ein neues Billett","Eine Bestätigung, damit er ohne Zuschlag fahren kann","Geld zurück","Einen Gutschein fürs Restaurant"], a: 1 },
        { q: "Wann kann man einen Teil des Billettpreises zurückverlangen?", o: ["Bei jeder Verspätung","Bei mehr als einer Stunde Verspätung am Ziel","Nur mit einem Abo","Nie"], a: 1 }
      ],
      rf: [
        { s: "Am Morgen gab es ein technisches Problem auf der Strecke.", a: true },
        { s: "Tim muss in Martigny umsteigen.", a: false, x: "Die Angestellte korrigiert sich: Der Zug fährt direkt bis Sion." },
        { s: "Tim kommt um 11.12 Uhr in Sion an.", a: true },
        { s: "Das Formular für die Rückerstattung füllt man am Schalter aus.", a: false, x: "«remplir un formulaire en ligne» – online." }
      ],
      offen: [{ q: "Erkläre auf Deutsch, warum Tim keinen Zuschlag bezahlen muss.", l: "Die Verspätung ist nicht seine Schuld (technisches Problem); deshalb erhält er eine Bestätigung und darf den nächsten Zug ohne Zuschlag nehmen." },
        { q: "Wie sagt man auf Französisch «Ich habe meinen Anschluss verpasst»?", l: "J'ai raté ma correspondance." },
        { q: "Écris en français : Quand part le prochain train pour Berne ?", l: "Quand part le prochain train pour Berne ? / Le prochain train pour Berne part quand ?" }] }
  });

  F("aq-medecin", "fquotidien", "audio", "Chez le médecin", "Sara ist krank und geht zur Ärztin.", {
    1: { vor: "Welche Körperteile kennst du auf Französisch?",
      text: "Médecin : Bonjour Sara. Qu'est-ce qui ne va pas ?\nSara : Bonjour docteur. J'ai mal à la tête et j'ai mal à la gorge.\nMédecin : Tu as de la fièvre ?\nSara : Oui, trente-huit degrés.\nMédecin : Ouvre la bouche, s'il te plaît. Hmm, c'est un rhume. Ce n'est pas grave.\nSara : Je peux aller à l'école ?\nMédecin : Non, reste à la maison deux jours. Bois beaucoup de thé et dors bien.\nSara : D'accord. Merci, docteur !",
      wort: [["Qu'est-ce qui ne va pas ?","Was fehlt dir?"],["j'ai mal à la tête","ich habe Kopfweh"],["la gorge","der Hals"],["la fièvre","das Fieber"],["le rhume","die Erkältung"]],
      mc: [
        { q: "Wo hat Sara Schmerzen?", o: ["Am Kopf und am Hals","Am Bauch","Am Bein"], a: 0 },
        { q: "Wie viel Fieber hat Sara?", o: ["37 Grad","38 Grad","39 Grad"], a: 1 },
        { q: "Was hat Sara?", o: ["Eine Erkältung","Ein gebrochenes Bein","Eine Allergie"], a: 0 }
      ],
      rf: [
        { s: "Die Ärztin sagt, es ist nicht schlimm.", a: true },
        { s: "Sara darf morgen in die Schule.", a: false, x: "Sie soll zwei Tage zu Hause bleiben." },
        { s: "Sara soll viel Tee trinken.", a: true }
      ],
      offen: [{ q: "Wie sagst du auf Französisch «Ich habe Kopfweh»?", l: "J'ai mal à la tête." }] },
    2: { vor: "Beim Sport kann man sich verletzen. Welche Verletzungen kennst du?",
      text: "Médecin : Bonjour Sara, assieds-toi. Qu'est-ce qui t'arrive ?\nSara : Hier, au basket, je suis tombée. Maintenant j'ai très mal à la cheville droite.\nMédecin : Montre-moi. Tu peux bouger le pied ?\nSara : Un peu, mais ça fait mal. Et c'est tout gonflé.\nMédecin : Je vais faire une radio pour être sûr.\n… Un peu plus tard …\nMédecin : Bonne nouvelle : la cheville n'est pas cassée. C'est une entorse.\nSara : Ouf ! Je peux jouer au match samedi ?\nMédecin : Non, pas ce samedi. Tu dois mettre de la glace trois fois par jour et garder le pied en haut. Pendant deux semaines, pas de sport.\nSara : Deux semaines ? C'est long !\nMédecin : Je sais. Voici une ordonnance pour une crème et une bande. Et je te fais un certificat pour la gym à l'école.",
      wort: [["Qu'est-ce qui t'arrive ?","Was ist passiert?"],["tomber","fallen, stürzen"],["la cheville","der Knöchel"],["gonflé","geschwollen"],["la radio","das Röntgenbild"],["cassé","gebrochen"],["l'entorse","die Verstauchung"],["l'ordonnance","das Rezept"]],
      mc: [
        { q: "Wie hat sich Sara verletzt?", o: ["Beim Fussball","Beim Basketball","Beim Skifahren","Auf der Treppe"], a: 1 },
        { q: "Was hat Sara?", o: ["Einen gebrochenen Fuss","Eine Verstauchung am Knöchel","Eine Schnittwunde","Eine Grippe"], a: 1 },
        { q: "Wie lange darf Sara keinen Sport machen?", o: ["Zwei Tage","Eine Woche","Zwei Wochen","Einen Monat"], a: 2 },
        { q: "Wie oft soll sie Eis auflegen?", o: ["Einmal pro Tag","Dreimal pro Tag","Jede Stunde","Nur am Abend"], a: 1 }
      ],
      rf: [
        { s: "Sara hat Schmerzen am rechten Knöchel.", a: true },
        { s: "Die Ärztin macht ein Röntgenbild.", a: true },
        { s: "Sara darf am Samstag am Match spielen.", a: false, x: "«Non, pas ce samedi.»" },
        { s: "Sara bekommt ein Zeugnis für den Turnunterricht.", a: true }
      ],
      offen: [{ q: "Was soll Sara mit dem Fuss machen? Nenne zwei Dinge auf Deutsch.", l: "Eis auflegen (dreimal am Tag) und den Fuss hochlagern; zwei Wochen kein Sport." },
        { q: "Was heisst «la cheville n'est pas cassée»?", l: "Der Knöchel ist nicht gebrochen." }] },
    3: { vor: "Warum ist es wichtig, beim Arzt genau zu erklären, was man hat?",
      text: "Médecin : Bonjour, mademoiselle. Je vois que c'est votre première visite chez moi. Qu'est-ce qui vous amène ?\nSara : Depuis environ trois semaines, je suis toujours fatiguée. Le matin, j'ai du mal à me lever, et à l'école, je n'arrive pas à me concentrer.\nMédecin : Je vois. Est-ce que vous dormez bien ?\nSara : Je me couche vers minuit, parce que je regarde des vidéos sur mon portable. Et je me lève à six heures et quart.\nMédecin : Donc vous dormez environ six heures. À votre âge, il faut plutôt huit à neuf heures de sommeil. Et vous mangez le matin ?\nSara : Pas vraiment. Je n'ai pas faim et je n'ai pas le temps.\nMédecin : D'accord. Je vais quand même faire une prise de sang pour vérifier votre fer. Parfois, la fatigue vient d'un manque de fer.\n… Une semaine plus tard, au téléphone …\nMédecin : Les résultats sont bons, vous ne manquez de rien. Je pense que la fatigue vient surtout du manque de sommeil. Essayez de poser votre portable à vingt-deux heures et de prendre un petit-déjeuner, même petit.\nSara : D'accord, je vais essayer. Et si je suis encore fatiguée ?\nMédecin : Alors revenez me voir dans un mois.",
      wort: [["Qu'est-ce qui vous amène ?","Weshalb kommen Sie?"],["avoir du mal à","Mühe haben zu"],["se concentrer","sich konzentrieren"],["le sommeil","der Schlaf"],["la prise de sang","die Blutentnahme"],["le fer / le manque de fer","das Eisen / der Eisenmangel"],["poser le portable","das Handy weglegen"]],
      mc: [
        { q: "Seit wann ist Sara immer müde?", o: ["Seit drei Tagen","Seit etwa drei Wochen","Seit drei Monaten","Seit einem Jahr"], a: 1 },
        { q: "Wie viele Stunden schläft Sara etwa?", o: ["Etwa 4","Etwa 6","Etwa 8","Etwa 10"], a: 1 },
        { q: "Warum macht die Ärztin eine Blutentnahme?", o: ["Um eine Allergie zu finden","Um zu prüfen, ob Sara zu wenig Eisen hat","Weil Sara Fieber hat","Für eine Impfung"], a: 1 },
        { q: "Was ist laut Ärztin der Hauptgrund für die Müdigkeit?", o: ["Eisenmangel","Zu wenig Schlaf","Zu viel Sport","Eine Grippe"], a: 1 }
      ],
      rf: [
        { s: "Sara geht gegen Mitternacht schlafen.", a: true },
        { s: "Jugendliche brauchen laut Ärztin acht bis neun Stunden Schlaf.", a: true },
        { s: "Die Blutwerte zeigen einen Eisenmangel.", a: false, x: "«Les résultats sont bons, vous ne manquez de rien.»" },
        { s: "Sara soll das Handy um 22 Uhr weglegen.", a: true }
      ],
      offen: [{ q: "Nenne die zwei Ratschläge der Ärztin auf Deutsch.", l: "Das Handy um 22 Uhr weglegen (früher schlafen) und am Morgen etwas frühstücken." },
        { q: "Wie sagt Sara auf Französisch, dass sie sich in der Schule nicht konzentrieren kann?", l: "À l'école, je n'arrive pas à me concentrer." },
        { q: "Écris deux phrases en français : À quelle heure est-ce que tu te couches et tu te lèves ?", l: "Zum Beispiel: Je me couche à vingt-deux heures. Je me lève à six heures et demie." }] }
  });

  F("aq-vetements", "fquotidien", "audio", "Dans un magasin de vêtements", "Inès sucht eine Jacke und probiert Kleider an.", {
    1: { vor: "Welche Kleider kennst du auf Französisch?",
      text: "Vendeur : Bonjour ! Je peux vous aider ?\nInès : Oui, je cherche une veste.\nVendeur : Quelle couleur ?\nInès : Noire ou bleue.\nVendeur : Voilà une veste bleue. Quelle taille faites-vous ?\nInès : Je fais du trente-huit.\nVendeur : La cabine est là-bas.\nInès : Elle est un peu grande. Vous avez la taille trente-six ?\nVendeur : Oui, voilà.\nInès : Parfait ! Elle coûte combien ?\nVendeur : Quarante-neuf francs.\nInès : Je la prends.",
      wort: [["chercher","suchen"],["la veste","die Jacke"],["la taille","die Grösse"],["la cabine","die Umkleidekabine"],["Je la prends.","Ich nehme sie."]],
      mc: [
        { q: "Was sucht Inès?", o: ["Eine Jacke","Eine Hose","Schuhe"], a: 0 },
        { q: "Welche Farbe hat die Jacke, die sie anprobiert?", o: ["Schwarz","Blau","Rot"], a: 1 },
        { q: "Welche Grösse kauft Inès am Ende?", o: ["36","38","40"], a: 0 }
      ],
      rf: [
        { s: "Die erste Jacke ist ein bisschen zu gross.", a: true },
        { s: "Die Jacke kostet 59 Franken.", a: false, x: "«quarante-neuf» – 49 Franken." },
        { s: "Inès kauft die Jacke.", a: true }
      ],
      offen: [{ q: "Wie fragst du auf Französisch nach einer anderen Grösse?", l: "Vous avez la taille trente-six ?" }] },
    2: { vor: "Was machst du, wenn ein gekauftes Kleidungsstück nicht passt?",
      text: "Inès : Bonjour, monsieur. La semaine dernière, j'ai acheté ce pull ici. Mais à la maison, j'ai vu qu'il a un petit trou à la manche.\nVendeur : Oh, je suis désolé. Vous avez le ticket de caisse ?\nInès : Oui, le voici.\nVendeur : Merci. Vous voulez un autre pull, ou vous préférez être remboursée ?\nInès : Je préfère échanger. Mais en rouge, il n'y en a plus ?\nVendeur : Non, malheureusement. En rouge, il ne reste rien. Mais nous l'avons en vert et en gris.\nInès : Hmm. Le vert est joli. Je peux l'essayer ?\nVendeur : Bien sûr, les cabines sont au fond, à gauche.\n… Un peu plus tard …\nInès : Il me va bien. Je prends le vert.\nVendeur : Très bien. Comme c'est un échange, vous ne payez rien. Bonne journée !",
      wort: [["j'ai acheté","ich habe gekauft"],["le pull","der Pullover"],["le trou","das Loch"],["la manche","der Ärmel"],["le ticket de caisse","die Quittung"],["échanger","umtauschen"],["Il me va bien.","Er passt mir gut."]],
      mc: [
        { q: "Was ist das Problem mit dem Pullover?", o: ["Er ist zu klein","Er hat ein Loch am Ärmel","Er hat die falsche Farbe","Er ist zu teuer"], a: 1 },
        { q: "Was zeigt Inès dem Verkäufer?", o: ["Die Quittung","Ihre ID","Ein Foto","Eine Kundenkarte"], a: 0 },
        { q: "Welche Farbe nimmt Inès am Ende?", o: ["Rot","Grau","Grün","Blau"], a: 2 },
        { q: "Wie viel muss Inès bezahlen?", o: ["Nichts","10 Franken","Den halben Preis","Den ganzen Preis"], a: 0 }
      ],
      rf: [
        { s: "Inès hat den Pullover gestern gekauft.", a: false, x: "«la semaine dernière» – letzte Woche." },
        { s: "Inès möchte lieber umtauschen als das Geld zurück.", a: true },
        { s: "In Rot gibt es den Pullover nicht mehr.", a: true },
        { s: "Die Umkleidekabinen sind hinten links.", a: true }
      ],
      offen: [{ q: "Was bedeutet «Il me va bien»?", l: "Er passt mir gut / steht mir gut." },
        { q: "Schreibe auf Französisch: «Ich habe diesen Pullover hier gekauft.»", l: "J'ai acheté ce pull ici." }] },
    3: { vor: "Kleider kaufen: Wie wichtig sind dir Preis, Marke und Umwelt?",
      text: "Vendeuse : Bonjour ! Vous cherchez quelque chose de précis ?\nInès : Oui, je cherche des chaussures pour mon stage dans un hôpital. Elles doivent être confortables, parce que je vais être debout toute la journée.\nVendeuse : Je comprends. Nous avons ce modèle en cuir, très solide, ou celui-ci en tissu, plus léger.\nInès : Ils coûtent combien ?\nVendeuse : Celles en cuir coûtent cent vingt francs, celles en tissu soixante-cinq.\nInès : C'est cher… Est-ce qu'il y a des chaussures d'occasion ou en solde ?\nVendeuse : Pas d'occasion, mais nous avons une action cette semaine : sur le modèle en cuir, il y a vingt-cinq pour cent de réduction. Et elles sont fabriquées en Europe, avec du cuir de bonne qualité. Si vous en prenez soin, elles durent plusieurs années.\nInès : Hmm. Ça fait donc quatre-vingt-dix francs. C'est plus cher que les autres, mais si elles durent longtemps, ça vaut la peine. Je peux les essayer en trente-neuf ?\nVendeuse : Voilà. Marchez un peu dans le magasin pour voir.\nInès : Elles sont vraiment confortables. D'accord, je les prends. Est-ce que je peux les rendre si elles me font mal après une journée ?\nVendeuse : Si vous ne les avez pas portées dehors, vous pouvez les échanger pendant trente jours.",
      wort: [["précis","bestimmt, genau"],["le stage","das Praktikum, die Schnupperlehre"],["être debout","stehen"],["le cuir / le tissu","das Leder / der Stoff"],["d'occasion","gebraucht, Occasion"],["en solde","im Ausverkauf"],["ça vaut la peine","es lohnt sich"],["rendre","zurückgeben"]],
      mc: [
        { q: "Wofür braucht Inès Schuhe?", o: ["Für eine Hochzeit","Für ein Praktikum im Spital","Für den Sportunterricht","Für die Ferien"], a: 1 },
        { q: "Warum sollen die Schuhe bequem sein?", o: ["Sie geht weit zu Fuss zur Arbeit","Sie steht den ganzen Tag","Sie hat Fussschmerzen","Sie tanzt gern"], a: 1 },
        { q: "Wie viel kosten die Lederschuhe mit Rabatt?", o: ["65 Franken","90 Franken","120 Franken","95 Franken"], a: 1 },
        { q: "Warum entscheidet sich Inès für die teureren Schuhe?", o: ["Sie sind schöner","Sie halten länger, es lohnt sich","Ihre Mutter bezahlt","Es gibt keine anderen"], a: 1 }
      ],
      rf: [
        { s: "Die Stoffschuhe sind leichter als die Lederschuhe.", a: true },
        { s: "Der Laden verkauft auch gebrauchte Schuhe.", a: false, x: "«Pas d'occasion» – keine gebrauchten." },
        { s: "Die Lederschuhe werden in Europa hergestellt.", a: true },
        { s: "Inès kann die Schuhe auch nach dem Tragen draussen umtauschen.", a: false, x: "Nur wenn sie sie nicht draussen getragen hat." }
      ],
      offen: [{ q: "Rechne nach: Warum kosten die Lederschuhe 90 Franken?", l: "120 Franken minus 25 % (30 Franken) = 90 Franken." },
        { q: "Erkläre auf Deutsch, was Inès mit «ça vaut la peine» meint.", l: "Es lohnt sich, mehr zu bezahlen, weil die Schuhe mehrere Jahre halten." },
        { q: "Écris en français : Je cherche des chaussures confortables pour mon stage.", l: "Je cherche des chaussures confortables pour mon stage." }] }
  });

  F("aq-telephone", "fquotidien", "audio", "Au téléphone : un rendez-vous", "Ein Telefongespräch: einen Termin abmachen.", {
    1: { vor: "Wie beginnst und beendest du ein Telefongespräch?",
      text: "Secrétaire : Cabinet dentaire Morel, bonjour !\nLuca : Bonjour, je m'appelle Luca Rossi. Je voudrais un rendez-vous, s'il vous plaît.\nSecrétaire : Oui. Lundi à quatorze heures, ça va ?\nLuca : Non, lundi j'ai l'école. Mercredi, c'est possible ?\nSecrétaire : Mercredi à quinze heures trente.\nLuca : Parfait, merci !\nSecrétaire : Au revoir, Luca. À mercredi !",
      wort: [["le cabinet dentaire","die Zahnarztpraxis"],["le rendez-vous","der Termin"],["ça va ?","passt das?"],["possible","möglich"]],
      mc: [
        { q: "Wohin ruft Luca an?", o: ["Zum Zahnarzt","Zum Coiffeur","In die Schule"], a: 0 },
        { q: "Warum geht Montag nicht?", o: ["Luca hat Schule","Luca hat Training","Luca ist in den Ferien"], a: 0 },
        { q: "Wann ist der Termin?", o: ["Montag, 14.00 Uhr","Mittwoch, 15.30 Uhr","Mittwoch, 13.30 Uhr"], a: 1 }
      ],
      rf: [
        { s: "Luca heisst mit Nachnamen Rossi.", a: true },
        { s: "Luca möchte zwei Termine.", a: false, x: "«un rendez-vous» – einen Termin." },
        { s: "Die Sekretärin sagt am Ende «À mercredi !».", a: true }
      ],
      offen: [{ q: "Wie sagst du auf Französisch «Ich möchte einen Termin»?", l: "Je voudrais un rendez-vous." }] },
    2: { vor: "Wann muss man einen Termin verschieben? Was sagt man dann?",
      text: "Coiffeuse : Salon Belle Tête, bonjour !\nLuca : Bonjour, c'est Luca Rossi. J'ai un rendez-vous jeudi à seize heures. Mais j'ai un problème : jeudi, j'ai un entretien pour une place d'apprentissage. Est-ce que je peux changer mon rendez-vous ?\nCoiffeuse : Bien sûr. Vous préférez vendredi ou samedi ?\nLuca : Plutôt vendredi, après l'école. Je finis à seize heures.\nCoiffeuse : Vendredi, j'ai encore une place à dix-sept heures quinze. Ça vous va ?\nLuca : Oui, très bien.\nCoiffeuse : C'est noté : vendredi, dix-sept heures quinze. Une coupe simple, comme d'habitude ?\nLuca : Oui, mais un peu plus courte sur les côtés, s'il vous plaît. C'est pour l'entretien.\nCoiffeuse : Ah, mais l'entretien est jeudi, non ?\nLuca : Oh… vous avez raison ! Bon, alors c'est pour le prochain entretien !",
      wort: [["l'entretien","das Vorstellungsgespräch"],["la place d'apprentissage","die Lehrstelle"],["changer le rendez-vous","den Termin verschieben"],["plutôt","eher, lieber"],["C'est noté.","Ist notiert."],["comme d'habitude","wie immer"],["court(e)","kurz"]],
      mc: [
        { q: "Warum will Luca den Termin verschieben?", o: ["Er ist krank","Er hat ein Vorstellungsgespräch","Er hat Training","Er hat eine Prüfung"], a: 1 },
        { q: "Bis wann hat Luca am Freitag Schule?", o: ["14 Uhr","15 Uhr","16 Uhr","17 Uhr"], a: 2 },
        { q: "Wann ist der neue Termin?", o: ["Donnerstag, 16.00 Uhr","Freitag, 17.15 Uhr","Samstag, 17.15 Uhr","Freitag, 16.15 Uhr"], a: 1 },
        { q: "Was merkt Luca am Schluss?", o: ["Der neue Termin ist nach dem Gespräch","Er hat das Datum vergessen","Der Salon ist zu","Er hat zu wenig Geld"], a: 0 }
      ],
      rf: [
        { s: "Luca telefoniert mit einem Coiffeursalon.", a: true },
        { s: "Luca möchte den neuen Termin lieber am Samstag.", a: false, x: "«Plutôt vendredi.»" },
        { s: "Luca möchte die Haare an den Seiten kürzer.", a: true },
        { s: "Das Vorstellungsgespräch ist am Donnerstag.", a: true }
      ],
      offen: [{ q: "Wie fragt Luca, ob er den Termin ändern kann? Schreibe den Satz auf Französisch.", l: "Est-ce que je peux changer mon rendez-vous ?" },
        { q: "Warum ist das Ende des Gesprächs lustig?", l: "Luca will die Frisur für das Gespräch, aber der neue Termin ist erst am Freitag, also nach dem Gespräch am Donnerstag." }] },
    3: { vor: "Am Telefon sieht man das Gegenüber nicht. Was ist dadurch schwieriger?",
      text: "Mme Keller : Garage Dubois, Sandra Keller à l'appareil, bonjour.\nLuca : Bonjour, madame. Je m'appelle Luca Rossi, j'ai seize ans et je suis en dernière année de l'école secondaire. J'ai vu sur votre site que vous proposez des stages d'une semaine pour les futurs mécaniciens. Est-ce qu'il y a encore des places ?\nMme Keller : Oui, nous prenons des stagiaires toute l'année. Quelle période vous intéresse ?\nLuca : Si possible pendant les vacances de février, du douze au seize.\nMme Keller : Malheureusement, cette semaine-là est déjà prise. Mais la semaine suivante, du dix-neuf au vingt-trois, il reste une place. Ce n'est plus pendant les vacances, est-ce que votre école est d'accord ?\nLuca : Je dois demander à mon enseignant, mais normalement, oui. Pour les stages, on peut manquer l'école.\nMme Keller : Très bien. Alors envoyez-moi d'abord votre dossier par e-mail : une lettre de motivation, votre CV et vos deux derniers bulletins scolaires. Je réserve la place jusqu'à vendredi.\nLuca : D'accord, je vous envoie tout demain. Vous pouvez me donner votre adresse e-mail ?\nMme Keller : Oui : s point keller arobase garage-dubois point ch.\nLuca : Je répète : s.keller@garage-dubois.ch. C'est juste ?\nMme Keller : Parfait. J'attends votre dossier. Au revoir, monsieur Rossi.\nLuca : Merci beaucoup, au revoir, madame.",
      wort: [["… à l'appareil","… am Apparat"],["le/la stagiaire","der/die Praktikant/in"],["la période","der Zeitraum"],["manquer l'école","in der Schule fehlen"],["le dossier","die Bewerbungsunterlagen"],["la lettre de motivation","das Motivationsschreiben"],["le bulletin scolaire","das Schulzeugnis"],["l'arobase","das @-Zeichen"]],
      mc: [
        { q: "Was möchte Luca?", o: ["Ein Auto kaufen","Eine Schnupperwoche in der Garage machen","Sein Velo reparieren lassen","Eine Lehrstelle als Coiffeur"], a: 1 },
        { q: "Warum klappt die Woche vom 12. bis 16. Februar nicht?", o: ["Die Garage ist zu","Die Woche ist schon besetzt","Luca hat Prüfungen","Frau Keller ist in den Ferien"], a: 1 },
        { q: "Welche Unterlagen soll Luca schicken?", o: ["Nur den Lebenslauf","Motivationsschreiben, Lebenslauf und die zwei letzten Zeugnisse","Einen Arztbericht","Ein Foto und die ID"], a: 1 },
        { q: "Bis wann reserviert Frau Keller den Platz?", o: ["Bis morgen","Bis Freitag","Bis Ende Monat","Bis zu den Ferien"], a: 1 }
      ],
      rf: [
        { s: "Luca ist 16 Jahre alt.", a: true },
        { s: "Die Ersatzwoche liegt auch in den Ferien.", a: false, x: "«Ce n'est plus pendant les vacances.»" },
        { s: "Luca muss zuerst seinen Lehrer fragen.", a: true },
        { s: "Luca schickt die Unterlagen per Post.", a: false, x: "«par e-mail»." }
      ],
      offen: [{ q: "Wie meldet sich Frau Keller am Telefon? Erkläre auf Deutsch, was «Sandra Keller à l'appareil» bedeutet.", l: "Sie nennt die Firma und ihren Namen: «Sandra Keller am Apparat»." },
        { q: "Warum wiederholt Luca die E-Mail-Adresse? Was lernst du daraus fürs Telefonieren?", l: "Um sicher zu sein, dass er sie richtig verstanden hat; wichtige Angaben am Telefon immer wiederholen/kontrollieren." },
        { q: "Écris en français : Est-ce qu'il y a encore une place de stage en mars ?", l: "Est-ce qu'il y a encore une place de stage en mars ?" }] }
  });

  F("aq-chemin", "fquotidien", "audio", "Demander le chemin", "Eine Touristin fragt in Neuchâtel nach dem Weg.", {
    1: { vor: "Welche Wörter brauchst du, um nach dem Weg zu fragen?",
      text: "Touriste : Pardon, monsieur. Où est la gare, s'il vous plaît ?\nHomme : La gare ? C'est facile. Allez tout droit.\nTouriste : Tout droit, d'accord.\nHomme : Puis, tournez à gauche à la boulangerie.\nTouriste : À gauche à la boulangerie.\nHomme : Oui. La gare est à droite. C'est à cinq minutes à pied.\nTouriste : Merci beaucoup !\nHomme : De rien. Bonne journée !",
      wort: [["Où est … ?","Wo ist …?"],["tout droit","geradeaus"],["à gauche","links"],["à droite","rechts"],["à pied","zu Fuss"]],
      mc: [
        { q: "Was sucht die Touristin?", o: ["Den Bahnhof","Das Museum","Den See"], a: 0 },
        { q: "Wo muss sie links abbiegen?", o: ["Bei der Bäckerei","Bei der Post","Bei der Kirche"], a: 0 },
        { q: "Wie lange geht man zu Fuss?", o: ["2 Minuten","5 Minuten","15 Minuten"], a: 1 }
      ],
      rf: [
        { s: "Zuerst geht sie geradeaus.", a: true },
        { s: "Der Bahnhof ist links.", a: false, x: "«La gare est à droite» – rechts." },
        { s: "Der Mann sagt «De rien».", a: true }
      ],
      offen: [{ q: "Wie heissen «links» und «rechts» auf Französisch?", l: "à gauche, à droite" }] },
    2: { vor: "Wie erklärst du einem Fremden den Weg von deiner Schule zum Bahnhof?",
      text: "Touriste : Excusez-moi, madame. Je cherche le musée d'histoire naturelle. C'est loin d'ici ?\nFemme : Non, pas trop. Vous êtes à pied ?\nTouriste : Oui.\nFemme : Alors, vous descendez cette rue jusqu'au lac. Là, vous tournez à droite et vous suivez le quai. Vous passez devant un grand hôtel et un parc. Après le parc, prenez la deuxième rue à gauche. Le musée est au bout de la rue, en face de l'église.\nTouriste : Attendez, je répète : je descends jusqu'au lac, à droite, je passe l'hôtel et le parc, puis la deuxième à gauche. Le musée est en face de l'église.\nFemme : C'est ça ! Il faut environ quinze minutes. Mais attention, le lundi, le musée est fermé.\nTouriste : Aujourd'hui, c'est mardi. Parfait ! Merci beaucoup.",
      wort: [["loin","weit"],["descendre","hinuntergehen"],["jusqu'à","bis zu"],["le quai","die Uferpromenade"],["au bout de","am Ende von"],["en face de","gegenüber von"],["fermé","geschlossen"]],
      mc: [
        { q: "Was sucht die Touristin?", o: ["Das Naturhistorische Museum","Den Bahnhof","Ein Hotel","Die Kirche"], a: 0 },
        { q: "Wo muss sie zuerst hin?", o: ["Zum Park","Bis zum See","Zur Kirche","Zum Hotel"], a: 1 },
        { q: "Wo liegt das Museum?", o: ["Neben dem Hotel","Gegenüber der Kirche","Im Park","Am See"], a: 1 },
        { q: "Wann ist das Museum geschlossen?", o: ["Am Montag","Am Dienstag","Am Sonntag","Nie"], a: 0 }
      ],
      rf: [
        { s: "Die Touristin ist mit dem Auto unterwegs.", a: false, x: "Sie ist zu Fuss: «Oui» auf «Vous êtes à pied ?»." },
        { s: "Nach dem Park nimmt sie die zweite Strasse links.", a: true },
        { s: "Der Weg dauert etwa 15 Minuten.", a: true },
        { s: "Heute ist Montag.", a: false, x: "«Aujourd'hui, c'est mardi.»" }
      ],
      offen: [{ q: "Was bedeutet «en face de»?", l: "gegenüber von" },
        { q: "Warum wiederholt die Touristin den Weg?", l: "Damit sie sicher ist, dass sie alles richtig verstanden hat." }] },
    3: { vor: "Heute benutzen viele das Handy statt nach dem Weg zu fragen. Was sind Vor- und Nachteile?",
      text: "Jonas : Excusez-moi, vous êtes d'ici ? Mon téléphone n'a plus de batterie et je suis complètement perdu. Je dois être à l'hôpital des Cadolles à quatorze heures pour un entretien d'embauche.\nHomme : Oh, ce n'est pas tout près. Il est quelle heure ? Treize heures vingt. À pied, il faut presque une demi-heure, et ça monte beaucoup. Je vous conseille de prendre le bus.\nJonas : Quel bus ?\nHomme : Le numéro neuf. L'arrêt est derrière la poste, à deux minutes d'ici. Vous descendez à l'arrêt « Cadolles », c'est le terminus, donc vous ne pouvez pas vous tromper. Le bus passe toutes les quinze minutes, le prochain à treize heures trente-deux, je crois.\nJonas : Et le billet, je peux l'acheter dans le bus ?\nHomme : Non, ici il faut l'acheter au distributeur à l'arrêt, ou avec l'application. Mais votre téléphone est vide… Il y a un distributeur, vous pouvez payer avec la carte.\nJonas : D'accord. Et de l'arrêt, c'est loin jusqu'à l'entrée de l'hôpital ?\nHomme : Non, l'entrée principale est juste en face. Pour un entretien, demandez à l'accueil, ils vous montreront le chemin.\nJonas : Merci mille fois, vous me sauvez la vie !\nHomme : Bonne chance pour votre entretien !",
      wort: [["être perdu","sich verirrt haben"],["l'entretien d'embauche","das Vorstellungsgespräch"],["ça monte","es geht bergauf"],["l'arrêt","die Haltestelle"],["le terminus","die Endstation"],["se tromper","sich irren"],["le distributeur","der Automat"],["l'accueil","der Empfang"]],
      mc: [
        { q: "Warum fragt Jonas nach dem Weg?", o: ["Sein Handy hat keinen Akku mehr","Er spricht kein Französisch","Er hat keine Karte","Er sucht einen Freund"], a: 0 },
        { q: "Warum rät der Mann zum Bus?", o: ["Es regnet","Zu Fuss dauert es fast 30 Minuten und es geht stark bergauf","Der Bus ist gratis","Jonas ist verletzt"], a: 1 },
        { q: "Warum kann sich Jonas bei der Haltestelle nicht irren?", o: ["Sie ist gut beschriftet","Es ist die Endstation","Der Chauffeur ruft sie aus","Es gibt nur eine Haltestelle"], a: 1 },
        { q: "Wo kauft Jonas das Billett?", o: ["Im Bus","Am Automaten an der Haltestelle","Auf der Post","Am Kiosk"], a: 1 }
      ],
      rf: [
        { s: "Das Vorstellungsgespräch ist um 14 Uhr.", a: true },
        { s: "Die Haltestelle ist hinter der Post.", a: true },
        { s: "Der Bus fährt alle 30 Minuten.", a: false, x: "«toutes les quinze minutes» – alle 15 Minuten." },
        { s: "Vom Bus bis zum Spitaleingang ist es weit.", a: false, x: "Der Haupteingang ist gerade gegenüber." }
      ],
      offen: [{ q: "Erkläre auf Deutsch den Weg von Jonas Schritt für Schritt.", l: "Zur Haltestelle hinter der Post (2 Minuten), Billett am Automaten kaufen, Bus Nr. 9 bis zur Endstation «Cadolles», der Eingang ist gegenüber; am Empfang nachfragen." },
        { q: "Was bedeutet «vous me sauvez la vie» wörtlich und was meint Jonas damit?", l: "Wörtlich «Sie retten mir das Leben»; er meint: Sie helfen mir enorm." },
        { q: "Écris en français : Excusez-moi, où est l'arrêt du bus numéro neuf ?", l: "Excusez-moi, où est l'arrêt du bus numéro neuf ?" }] }
  });

  F("aq-supermarche", "fquotidien", "audio", "Au supermarché", "Einkaufen für ein Znacht mit Freunden.", {
    1: { vor: "Was steht auf deiner Einkaufsliste?",
      text: "Maman : Bon, Emma, on a besoin de quoi ?\nEmma : Du lait, du pain et des pommes.\nMaman : Et pour ce soir ?\nEmma : Des pâtes et du fromage. Et une sauce tomate.\nMaman : D'accord. Tu prends aussi des œufs ?\nEmma : Oui, six œufs. Et du chocolat ?\nMaman : Non, Emma, pas de chocolat aujourd'hui.\nEmma : Oh, dommage !",
      wort: [["avoir besoin de","brauchen"],["le lait","die Milch"],["les pâtes","die Teigwaren"],["le fromage","der Käse"],["les œufs","die Eier"],["dommage","schade"]],
      mc: [
        { q: "Was essen sie heute Abend?", o: ["Pizza","Teigwaren mit Käse und Tomatensauce","Suppe"], a: 1 },
        { q: "Wie viele Eier kauft Emma?", o: ["Vier","Sechs","Zehn"], a: 1 },
        { q: "Was darf Emma nicht kaufen?", o: ["Schokolade","Äpfel","Brot"], a: 0 }
      ],
      rf: [
        { s: "Sie brauchen Milch.", a: true },
        { s: "Sie kaufen Birnen.", a: false, x: "«des pommes» – Äpfel." },
        { s: "Emma findet es schade, dass es keine Schokolade gibt.", a: true }
      ],
      offen: [{ q: "Wie heisst «die Milch» auf Französisch?", l: "le lait" }] },
    2: { vor: "Du kochst für vier Personen. Was ist beim Einkaufen wichtig?",
      text: "Emma : Salut Noah ! Tu fais aussi les courses ?\nNoah : Oui, ce soir je fais un repas pour mes amis. On est cinq. Je veux faire des tacos.\nEmma : Bonne idée ! Tu as une liste ?\nNoah : Oui : de la viande hachée, des tomates, un oignon, du fromage râpé, de la salade et des tortillas.\nEmma : Et Mia ? Elle est végétarienne, non ?\nNoah : Ah oui, c'est vrai ! Alors, je prends aussi des haricots rouges pour elle.\nEmma : Et pour boire ?\nNoah : Une grande bouteille de thé froid et de l'eau gazeuse.\n… À la caisse …\nCaissière : Ça fait quarante-trois francs vingt. Vous avez la carte de fidélité ?\nNoah : Non. Je peux avoir un sac, s'il vous plaît ?\nCaissière : Oui, c'est trente centimes.",
      wort: [["faire les courses","einkaufen"],["la viande hachée","das Hackfleisch"],["le fromage râpé","der geriebene Käse"],["les haricots rouges","die roten Bohnen"],["l'eau gazeuse","das Mineralwasser mit Kohlensäure"],["la carte de fidélité","die Kundenkarte"],["le sac","die Tasche, der Sack"]],
      mc: [
        { q: "Wie viele Personen essen heute Abend bei Noah?", o: ["Drei","Vier","Fünf","Sechs"], a: 2 },
        { q: "Was kocht Noah?", o: ["Pizza","Tacos","Spaghetti","Fondue"], a: 1 },
        { q: "Warum kauft Noah rote Bohnen?", o: ["Weil sie billig sind","Weil Mia Vegetarierin ist","Weil Emma es sagt","Für das Dessert"], a: 1 },
        { q: "Wie viel kostet der Einkauf?", o: ["34.20 Franken","43.20 Franken","42.30 Franken","13.20 Franken"], a: 1 }
      ],
      rf: [
        { s: "Noah hat eine Einkaufsliste.", a: true },
        { s: "Noah hat eine Kundenkarte.", a: false, x: "Er sagt «Non»." },
        { s: "Die Tasche kostet 30 Rappen.", a: true },
        { s: "Noah kauft Orangensaft.", a: false, x: "Er kauft Eistee und Mineralwasser." }
      ],
      offen: [{ q: "Nenne drei Zutaten für die Tacos auf Französisch.", l: "Zum Beispiel: de la viande hachée, des tomates, un oignon, du fromage râpé, de la salade, des tortillas" },
        { q: "Was bedeutet «faire les courses»?", l: "einkaufen" }] },
    3: { vor: "Wie kann man beim Einkaufen Geld sparen und gleichzeitig weniger Abfall produzieren?",
      text: "Voici un petit reportage de la radio des jeunes.\nJournaliste : Aujourd'hui, nous sommes au supermarché avec Emma, quinze ans. Emma, tu fais les courses pour toute ta famille chaque samedi. Pourquoi ?\nEmma : Mes parents travaillent tous les deux le samedi. Alors, c'est moi qui m'occupe des courses. Ma mère me donne une liste et un budget de cent cinquante francs pour la semaine.\nJournaliste : Ce n'est pas beaucoup pour quatre personnes. Comment tu fais ?\nEmma : D'abord, je compare les prix au kilo, pas seulement le prix du paquet. Souvent, le grand paquet n'est pas moins cher. Ensuite, je prends les produits de la marque du magasin, ils sont presque aussi bons. Et je regarde toujours les produits avec un autocollant orange : ils sont à cinquante pour cent parce qu'ils doivent être mangés le jour même ou le lendemain.\nJournaliste : Et pour l'environnement ?\nEmma : J'apporte mes propres sacs et je prends les fruits et légumes en vrac, sans plastique. J'achète aussi des produits de saison : en hiver, pas de fraises d'Espagne, mais des pommes et des carottes de Suisse.\nJournaliste : Et tu arrives à respecter le budget ?\nEmma : Presque toujours ! Le mois dernier, j'ai même économisé vingt francs. Avec l'argent, on a commandé une pizza en famille.",
      wort: [["s'occuper de","sich kümmern um"],["comparer","vergleichen"],["le prix au kilo","der Kilopreis"],["la marque du magasin","die Eigenmarke"],["l'autocollant","der Kleber"],["le lendemain","der nächste Tag"],["en vrac","offen, unverpackt"],["économiser","sparen"]],
      mc: [
        { q: "Warum macht Emma den Einkauf für die Familie?", o: ["Weil sie gern einkauft","Weil ihre Eltern am Samstag arbeiten","Weil es ein Schulprojekt ist","Weil sie Geld verdienen will"], a: 1 },
        { q: "Welches Budget hat Emma pro Woche?", o: ["50 Franken","100 Franken","150 Franken","200 Franken"], a: 2 },
        { q: "Warum sind die Produkte mit orangem Kleber billiger?", o: ["Sie sind beschädigt","Sie müssen bald gegessen werden","Sie sind aus dem Ausland","Sie sind Bio"], a: 1 },
        { q: "Was kauft Emma im Winter statt Erdbeeren aus Spanien?", o: ["Bananen","Äpfel und Karotten aus der Schweiz","Tiefkühlbeeren","Orangen"], a: 1 }
      ],
      rf: [
        { s: "Emma vergleicht nur den Preis der Packung.", a: false, x: "Sie vergleicht den Kilopreis." },
        { s: "Grosse Packungen sind laut Emma nicht immer billiger.", a: true },
        { s: "Emma bringt ihre eigenen Taschen mit.", a: true },
        { s: "Letzten Monat hat Emma das Budget überschritten.", a: false, x: "Sie hat sogar 20 Franken gespart." }
      ],
      offen: [{ q: "Nenne drei Spartipps von Emma auf Deutsch.", l: "Kilopreise vergleichen, Eigenmarken kaufen, Produkte mit orangem Kleber (50 %) nehmen." },
        { q: "Was bedeutet «acheter en vrac» und warum ist das gut für die Umwelt?", l: "Unverpackt kaufen; so entsteht weniger Plastikabfall." },
        { q: "Écris en français deux conseils pour faire des courses écologiques.", l: "Zum Beispiel: J'apporte mes propres sacs. J'achète des produits de saison." }] }
  });

  F("aq-poste", "fquotidien", "audio", "À la poste", "Ein Paket verschicken und Briefmarken kaufen.", {
    1: { vor: "Was kann man auf der Post machen?",
      text: "Employée : Bonjour ! Je vous écoute.\nMarc : Bonjour ! Je voudrais envoyer ce paquet en Italie.\nEmployée : Je le pèse… Deux kilos. En courrier normal, c'est vingt-six francs.\nMarc : D'accord. Il arrive quand ?\nEmployée : Dans une semaine environ.\nMarc : Bien. Et je voudrais aussi cinq timbres pour des cartes postales.\nEmployée : Pour la Suisse ?\nMarc : Oui, pour la Suisse.\nEmployée : Voilà. Ça fait trente-et-un francs en tout.",
      wort: [["envoyer","schicken"],["le paquet","das Paket"],["peser","wägen"],["le timbre","die Briefmarke"],["la carte postale","die Postkarte"]],
      mc: [
        { q: "Wohin schickt Marc das Paket?", o: ["Nach Italien","Nach Frankreich","Nach Deutschland"], a: 0 },
        { q: "Wie schwer ist das Paket?", o: ["1 Kilo","2 Kilo","5 Kilo"], a: 1 },
        { q: "Wie viele Briefmarken kauft Marc?", o: ["Drei","Fünf","Zehn"], a: 1 }
      ],
      rf: [
        { s: "Das Paket kommt in etwa einer Woche an.", a: true },
        { s: "Die Postkarten gehen ins Ausland.", a: false, x: "«Pour la Suisse.»" },
        { s: "Marc bezahlt 31 Franken.", a: true }
      ],
      offen: [{ q: "Was heisst «le timbre»?", l: "die Briefmarke" }] },
    2: { vor: "Was machst du, wenn ein Paket nicht ankommt?",
      text: "Marc : Bonjour, madame. J'ai un problème. J'ai commandé des baskets sur Internet il y a dix jours. Sur le site, ils écrivent que le colis est arrivé à la poste. Mais je n'ai rien reçu.\nEmployée : Vous avez reçu un avis dans votre boîte aux lettres ?\nMarc : Oui, ce matin. Le voici. Mais hier, j'étais à la maison toute la journée !\nEmployée : Peut-être que le facteur n'a pas sonné, ou vous n'avez pas entendu. Ce n'est pas grave. Le colis est ici. Vous avez une pièce d'identité ?\nMarc : J'ai ma carte d'élève, ça va ?\nEmployée : Non, il faut une carte d'identité ou un passeport.\nMarc : Oh non, je ne l'ai pas sur moi.\nEmployée : Le colis reste ici sept jours. Vous pouvez revenir demain avec votre carte d'identité. Ou bien, avec l'application, vous pouvez choisir une autre date de livraison.\nMarc : Ah, c'est pratique. Je vais faire ça. Merci !",
      wort: [["commander sur Internet","online bestellen"],["le colis","das Paket"],["l'avis","die Abholungseinladung"],["la boîte aux lettres","der Briefkasten"],["le facteur","der Pöstler"],["sonner","klingeln"],["la pièce d'identité","der Ausweis"],["la livraison","die Lieferung"]],
      mc: [
        { q: "Was hat Marc online bestellt?", o: ["Ein Handy","Turnschuhe","Ein T-Shirt","Ein Buch"], a: 1 },
        { q: "Was fand Marc im Briefkasten?", o: ["Das Paket","Eine Abholungseinladung","Eine Rechnung","Nichts"], a: 1 },
        { q: "Warum bekommt Marc das Paket nicht sofort?", o: ["Es ist noch nicht da","Er hat keinen gültigen Ausweis dabei","Er muss Zoll bezahlen","Die Post ist geschlossen"], a: 1 },
        { q: "Wie lange bleibt das Paket auf der Post?", o: ["Drei Tage","Sieben Tage","Zwei Wochen","Einen Monat"], a: 1 }
      ],
      rf: [
        { s: "Marc hat vor zehn Tagen bestellt.", a: true },
        { s: "Marc war gestern nicht zu Hause.", a: false, x: "Er war den ganzen Tag zu Hause." },
        { s: "Die Schülerkarte reicht als Ausweis.", a: false, x: "Es braucht eine ID oder einen Pass." },
        { s: "Mit der App kann Marc ein anderes Lieferdatum wählen.", a: true }
      ],
      offen: [{ q: "Welche Ausweise akzeptiert die Post? Antworte auf Französisch.", l: "une carte d'identité ou un passeport" },
        { q: "Was bedeutet «Je n'ai rien reçu»?", l: "Ich habe nichts bekommen." }] },
    3: { vor: "Online-Shopping und Pakete: Welche Folgen hat das für die Umwelt und für die Arbeit bei der Post?",
      text: "Bienvenue dans notre émission « Derrière les coulisses ». Aujourd'hui, nous visitons le grand centre colis de la Poste à Daillens, dans le canton de Vaud.\nIci, la journée commence à quatre heures du matin. Les camions arrivent de toute la Suisse romande. Chaque jour, plus de deux cent mille colis passent par ce centre. Avant Noël, c'est presque le double.\nLes colis roulent sur des tapis roulants qui font plusieurs kilomètres. Des caméras lisent automatiquement le code-barres et le numéro postal. Ensuite, une machine envoie chaque colis vers la bonne sortie, selon la région de destination. Les colis trop lourds ou mal emballés sont triés à la main.\nNathalie travaille ici depuis douze ans. « Avant, on triait presque tout à la main. Aujourd'hui, les machines font la plus grande partie du travail. Mais il faut toujours des gens pour contrôler, réparer les machines et s'occuper des problèmes. Le plus difficile, ce sont les horaires : je commence souvent à cinq heures. »\nLe centre doit aussi devenir plus écologique : il y a des panneaux solaires sur le toit, et une grande partie des colis part en train au lieu du camion.\nUn dernier conseil de Nathalie : « Si vous commandez sur Internet, regroupez vos achats. Un colis au lieu de trois, c'est moins de transport et moins d'emballage. »",
      wort: [["les coulisses","die Kulissen (hinter den Kulissen)"],["le tapis roulant","das Förderband"],["le code-barres","der Strichcode"],["le numéro postal","die Postleitzahl"],["trier","sortieren"],["emballer / l'emballage","verpacken / die Verpackung"],["les horaires","die Arbeitszeiten"],["regrouper","zusammenfassen"]],
      mc: [
        { q: "Wo steht das Paketzentrum?", o: ["In Genf","In Daillens im Kanton Waadt","In Bern","In Freiburg"], a: 1 },
        { q: "Wie viele Pakete kommen täglich durch das Zentrum?", o: ["Über 20 000","Über 200 000","Über 2 Millionen","Etwa 2000"], a: 1 },
        { q: "Welche Pakete werden von Hand sortiert?", o: ["Alle Pakete","Zu schwere oder schlecht verpackte","Nur die Pakete ins Ausland","Die Pakete vor Weihnachten"], a: 1 },
        { q: "Was findet Nathalie am schwierigsten?", o: ["Die schweren Pakete","Die Arbeitszeiten am frühen Morgen","Die Maschinen","Den Lärm"], a: 1 }
      ],
      rf: [
        { s: "Vor Weihnachten gibt es fast doppelt so viele Pakete.", a: true },
        { s: "Die Kameras lesen den Strichcode und die Postleitzahl.", a: true },
        { s: "Nathalie arbeitet seit zwei Jahren im Zentrum.", a: false, x: "«depuis douze ans» – seit zwölf Jahren." },
        { s: "Ein grosser Teil der Pakete wird mit dem Zug transportiert.", a: true }
      ],
      offen: [{ q: "Wie hat sich die Arbeit im Zentrum laut Nathalie verändert? Antworte auf Deutsch.", l: "Früher wurde fast alles von Hand sortiert; heute machen Maschinen den grössten Teil, Menschen kontrollieren, reparieren und lösen Probleme." },
        { q: "Erkläre Nathalies Tipp und warum er der Umwelt hilft.", l: "Einkäufe zusammenfassen: ein Paket statt drei bedeutet weniger Transport und weniger Verpackung." },
        { q: "Écris en français une phrase sur tes achats en ligne : Qu'est-ce que tu commandes ?", l: "Zum Beispiel: Je commande parfois des vêtements sur Internet." }] }
  });

  F("aq-meteo", "fquotidien", "audio", "La météo", "Der Wetterbericht im Radio.", {
    1: { vor: "Wie ist das Wetter heute? Kennst du die Wörter auf Französisch?",
      text: "Bonjour et voici la météo pour aujourd'hui.\nLe matin, il fait froid : trois degrés. Il y a du brouillard sur le Plateau.\nL'après-midi, il fait beau. Il y a du soleil partout.\nEn montagne, il fait très beau, mais il y a du vent.\nDemain, il pleut. Prenez votre parapluie !\nBonne journée à tous !",
      wort: [["la météo","der Wetterbericht"],["il fait froid","es ist kalt"],["le brouillard","der Nebel"],["le soleil","die Sonne"],["le vent","der Wind"],["il pleut","es regnet"],["le parapluie","der Regenschirm"]],
      mc: [
        { q: "Wie warm ist es am Morgen?", o: ["3 Grad","13 Grad","30 Grad"], a: 0 },
        { q: "Wie ist das Wetter am Nachmittag?", o: ["Es regnet","Es ist schön","Es schneit"], a: 1 },
        { q: "Was soll man morgen mitnehmen?", o: ["Eine Sonnenbrille","Einen Regenschirm","Eine Mütze"], a: 1 }
      ],
      rf: [
        { s: "Am Morgen hat es Nebel im Mittelland.", a: true },
        { s: "In den Bergen gibt es keinen Wind.", a: false, x: "«il y a du vent» – es hat Wind." },
        { s: "Morgen regnet es.", a: true }
      ],
      offen: [{ q: "Wie heisst «es regnet» auf Französisch?", l: "il pleut" }] },
    2: { vor: "Wie sieht das Wetter in der Schweiz im Winter aus?",
      text: "Bonsoir, voici les prévisions météo pour le week-end.\nSamedi, le ciel sera nuageux sur toute la Suisse romande. Il va neiger dès huit cents mètres d'altitude. En plaine, il va pleuvoir, avec des températures entre deux et cinq degrés.\nAttention sur les routes : en montagne, il faut des pneus d'hiver.\nDimanche, ça va mieux ! Le matin, il y a encore quelques nuages, mais l'après-midi, le soleil revient. Il va faire plus froid : moins quatre degrés à Genève le matin, et moins douze à La Chaux-de-Fonds.\nPour les skieurs, c'est une bonne nouvelle : avec la neige fraîche de samedi, les pistes seront parfaites dimanche.\nBonne soirée et bon week-end !",
      wort: [["les prévisions","die Vorhersage"],["nuageux","bewölkt"],["neiger / la neige","schneien / der Schnee"],["l'altitude","die Höhe (über Meer)"],["en plaine","im Flachland"],["les pneus d'hiver","die Winterreifen"],["la piste","die Skipiste"]],
      mc: [
        { q: "Ab welcher Höhe schneit es am Samstag?", o: ["Ab 500 Metern","Ab 800 Metern","Ab 1500 Metern","Ab 2000 Metern"], a: 1 },
        { q: "Wie ist das Wetter am Samstag im Flachland?", o: ["Sonnig","Es regnet","Es schneit","Es ist neblig"], a: 1 },
        { q: "Wie kalt ist es am Sonntagmorgen in La Chaux-de-Fonds?", o: ["Minus 4 Grad","Minus 12 Grad","Plus 2 Grad","Minus 20 Grad"], a: 1 },
        { q: "Warum ist das eine gute Nachricht für Skifahrer?", o: ["Es gibt Rabatt","Es hat frischen Schnee und am Sonntag Sonne","Die Pisten sind leer","Es ist warm"], a: 1 }
      ],
      rf: [
        { s: "Am Samstag ist es bewölkt.", a: true },
        { s: "Am Sonntagnachmittag kommt die Sonne zurück.", a: true },
        { s: "Am Sonntag ist es wärmer als am Samstag.", a: false, x: "«Il va faire plus froid» – kälter." },
        { s: "In den Bergen braucht man Winterreifen.", a: true }
      ],
      offen: [{ q: "Was bedeutet «Ça va mieux»?", l: "Es wird besser." },
        { q: "Beschreibe das Wetter von heute auf Französisch in einem Satz.", l: "Zum Beispiel: Aujourd'hui, il fait beau et il y a du soleil." }] },
    3: { vor: "Extreme Wetterereignisse gibt es auch in der Schweiz. Welche kennst du?",
      text: "Bonjour, ici la radio. Voici un bulletin spécial de MétéoSuisse.\nDes orages violents sont attendus cet après-midi et ce soir sur l'ouest du pays, surtout dans les cantons de Vaud, de Fribourg et de Neuchâtel. Le niveau de danger est de trois sur cinq, c'est-à-dire un danger important.\nAprès plusieurs jours de forte chaleur, avec plus de trente-trois degrés à Genève hier, l'air chaud et humide va rencontrer un front froid venant de France. Cela peut provoquer de la grêle, des rafales de vent jusqu'à cent kilomètres à l'heure et de fortes pluies en peu de temps.\nQuelques conseils : rangez les objets sur vos balcons et dans vos jardins, ne vous abritez pas sous un arbre et évitez les lacs et les rivières pendant l'orage. Si vous êtes en voiture, ne roulez pas dans les routes inondées.\nLes organisateurs du festival en plein air de Nyon ont déjà annoncé que les concerts de ce soir commenceront plus tard, à vingt-deux heures seulement, si la situation le permet.\nDemain, le temps redevient plus calme et plus frais, avec des températures autour de vingt-quatre degrés. Les orages reviendront probablement en fin de semaine.",
      wort: [["l'orage","das Gewitter"],["le niveau de danger","die Gefahrenstufe"],["humide","feucht"],["le front froid","die Kaltfront"],["la grêle","der Hagel"],["les rafales","die Windböen"],["s'abriter","Schutz suchen"],["inondé","überschwemmt"]],
      mc: [
        { q: "Welche Gefahrenstufe gilt?", o: ["Stufe 2 von 5","Stufe 3 von 5","Stufe 4 von 5","Stufe 5 von 5"], a: 1 },
        { q: "Was verursacht die Gewitter?", o: ["Warme, feuchte Luft trifft auf eine Kaltfront aus Frankreich","Ein Sturm vom Meer","Schnee in den Alpen","Wind aus Italien"], a: 0 },
        { q: "Welcher Rat wird NICHT gegeben?", o: ["Gegenstände auf dem Balkon wegräumen","Nicht unter einem Baum Schutz suchen","Fenster offen lassen","Seen und Flüsse meiden"], a: 2 },
        { q: "Was passiert mit den Konzerten in Nyon?", o: ["Sie fallen ganz aus","Sie beginnen später, erst um 22 Uhr","Sie finden drinnen statt","Sie werden verschoben auf morgen"], a: 1 }
      ],
      rf: [
        { s: "Gestern war es in Genf über 33 Grad heiss.", a: true },
        { s: "Die Windböen können bis 100 km/h erreichen.", a: true },
        { s: "Die Gewitter betreffen vor allem den Osten der Schweiz.", a: false, x: "Vor allem den Westen: Waadt, Freiburg, Neuenburg." },
        { s: "Morgen wird es wieder heisser.", a: false, x: "Es wird ruhiger und kühler, um 24 Grad." }
      ],
      offen: [{ q: "Nenne drei Gefahren eines solchen Gewitters auf Französisch und Deutsch.", l: "la grêle (Hagel), des rafales de vent (Windböen), de fortes pluies (starker Regen); auch: routes inondées (überschwemmte Strassen)" },
        { q: "Warum soll man sich bei Gewitter nicht unter einen Baum stellen?", l: "Bäume werden oft vom Blitz getroffen, und Äste können herunterfallen." },
        { q: "Écris en français la météo d'aujourd'hui dans ta région (deux phrases).", l: "Zum Beispiel: Aujourd'hui, il fait froid et il y a du brouillard. L'après-midi, le soleil revient." }] }
  });
  // ======================= HÖREN · MA VIE (Jugendliche erzählen) =======================
  F("mv-presente", "fados", "audio", "Je me présente", "Noah aus Freiburg stellt sich vor.", {
    1: { vor: "Was sagst du, wenn du dich vorstellst?",
      text: "Salut ! Je m'appelle Noah. J'ai quinze ans. J'habite à Fribourg, en Suisse. Fribourg est une ville bilingue : on parle français et allemand. Je parle français à la maison et allemand à l'école. J'ai les cheveux bruns et les yeux verts. Je suis grand et sportif. J'aime le foot et la musique. Je n'aime pas les maths. Et toi ?",
      wort: [["Je m'appelle …","Ich heisse …"],["J'ai quinze ans.","Ich bin 15 Jahre alt."],["habiter","wohnen"],["bilingue","zweisprachig"],["les cheveux","die Haare"],["les yeux","die Augen"]],
      mc: [
        { q: "Wie alt ist Noah?", o: ["13","15","17"], a: 1 },
        { q: "Wo wohnt Noah?", o: ["In Freiburg","In Genf","In Bern"], a: 0 },
        { q: "Welche Augenfarbe hat Noah?", o: ["Blau","Braun","Grün"], a: 2 }
      ],
      rf: [
        { s: "In Freiburg spricht man Französisch und Deutsch.", a: true },
        { s: "Noah mag Mathematik.", a: false, x: "«Je n'aime pas les maths.»" },
        { s: "Noah ist gross und sportlich.", a: true }
      ],
      offen: [{ q: "Stelle dich auf Französisch vor: Name und Alter.", l: "Je m'appelle … J'ai … ans." }] },
    2: { vor: "Was erzählst du über dich, wenn du neue Leute kennenlernst?",
      text: "Bonjour à tous ! Je m'appelle Noah Bertschy et j'ai quinze ans. Je suis né à Berne, mais depuis six ans, j'habite à Fribourg avec ma mère, mon beau-père et ma petite sœur Lina. Ma mère est romande et mon père est suisse allemand, alors je suis bilingue.\nCette année, je suis en dernière année d'école secondaire. L'année prochaine, je voudrais commencer un apprentissage d'électricien. J'ai déjà fait deux stages et ça m'a beaucoup plu.\nPendant mon temps libre, je joue au foot dans le club de ma ville. Je m'entraîne deux fois par semaine, le mardi et le jeudi, et on a des matchs le samedi. J'écoute aussi beaucoup de rap français.\nMon défaut ? Je suis un peu désordonné : ma chambre est souvent en chaos !",
      wort: [["je suis né","ich bin geboren"],["le beau-père","der Stiefvater"],["romand(e)","aus der Westschweiz"],["l'apprentissage","die Lehre"],["ça m'a plu","es hat mir gefallen"],["s'entraîner","trainieren"],["le défaut","die Schwäche"],["désordonné","unordentlich"]],
      mc: [
        { q: "Wo ist Noah geboren?", o: ["In Freiburg","In Bern","In Genf","In Zürich"], a: 1 },
        { q: "Warum ist Noah zweisprachig?", o: ["Er hat es in der Schule gelernt","Seine Mutter ist Romande, sein Vater Deutschschweizer","Er hat in Frankreich gelebt","Sein Stiefvater spricht Deutsch"], a: 1 },
        { q: "Welche Lehre möchte Noah machen?", o: ["Koch","Elektriker","Mechaniker","Informatiker"], a: 1 },
        { q: "Wann trainiert Noah?", o: ["Montag und Mittwoch","Dienstag und Donnerstag","Jeden Tag","Nur am Samstag"], a: 1 }
      ],
      rf: [
        { s: "Noah wohnt seit sechs Jahren in Freiburg.", a: true },
        { s: "Noah hat einen kleinen Bruder.", a: false, x: "Er hat eine kleine Schwester, Lina." },
        { s: "Noah hat schon zwei Schnupperlehren gemacht.", a: true },
        { s: "Noah ist sehr ordentlich.", a: false, x: "Er ist «désordonné», sein Zimmer ist oft ein Chaos." }
      ],
      offen: [{ q: "Was ist Noahs Schwäche? Antworte auf Deutsch.", l: "Er ist unordentlich, sein Zimmer ist oft ein Chaos." },
        { q: "Schreibe zwei Sätze über dich auf Französisch: Wohnort und Hobby.", l: "Zum Beispiel: J'habite à Wetzikon. Je joue au basket." }] },
    3: { vor: "Wie stellst du dich in einem Vorstellungsgespräch vor? Was ist anders als unter Freunden?",
      text: "Bonjour, je m'appelle Noah Bertschy. Je vous remercie de m'avoir invité à cet entretien.\nJ'ai quinze ans et je termine l'école secondaire à Fribourg en juillet. Je suis bilingue français-allemand, parce que ma famille vient des deux régions linguistiques. Pour moi, c'est un avantage, surtout à Fribourg, où beaucoup d'entreprises travaillent dans les deux langues.\nJe m'intéresse au métier d'électricien depuis longtemps. Quand j'avais douze ans, j'ai aidé mon oncle à installer des lampes dans son garage, et j'ai trouvé ça passionnant. L'année dernière, j'ai fait deux stages, un chez un électricien à Bulle et un dans une grande entreprise à Fribourg. J'ai beaucoup aimé le travail sur les chantiers, même s'il fallait se lever très tôt.\nMes points forts sont la précision et la patience. Je suis aussi à l'aise en équipe : au foot, je suis capitaine de mon équipe depuis cette saison. Un point faible, c'est que je ne suis pas toujours très organisé. Mais je travaille dessus : maintenant, je note tout dans un agenda sur mon téléphone.\nEn mathématiques, mes notes sont moyennes, mais je prends des cours d'appui le mercredi pour m'améliorer, parce que je sais que c'est important pour ce métier.",
      wort: [["remercier","danken"],["l'avantage","der Vorteil"],["s'intéresser à","sich interessieren für"],["passionnant","spannend"],["le chantier","die Baustelle"],["les points forts / le point faible","die Stärken / die Schwäche"],["être à l'aise","sich wohlfühlen"],["les cours d'appui","der Stützunterricht"]],
      mc: [
        { q: "In welcher Situation spricht Noah?", o: ["In einem Vorstellungsgespräch","An einer Party","Im Klassenrat","Im Fussballclub"], a: 0 },
        { q: "Warum ist Zweisprachigkeit laut Noah ein Vorteil?", o: ["Weil viele Firmen in Freiburg in beiden Sprachen arbeiten","Weil er dann mehr verdient","Weil er gern reist","Weil sein Onkel es sagt"], a: 0 },
        { q: "Wann hat Noahs Interesse für den Beruf begonnen?", o: ["In der Schnupperlehre","Mit zwölf, als er seinem Onkel half","Im Fussballclub","Durch ein Video"], a: 1 },
        { q: "Was macht Noah gegen seine schwache Organisation?", o: ["Er fragt seine Mutter","Er notiert alles in einer Agenda auf dem Handy","Er steht früher auf","Nichts"], a: 1 }
      ],
      rf: [
        { s: "Noah hat eine Schnupperlehre in Bulle gemacht.", a: true },
        { s: "Noah ist seit mehreren Jahren Captain seiner Mannschaft.", a: false, x: "«depuis cette saison» – seit dieser Saison." },
        { s: "Noah hat sehr gute Noten in Mathematik.", a: false, x: "Seine Noten sind mittelmässig («moyennes»)." },
        { s: "Noah besucht Stützunterricht, um besser zu werden.", a: true }
      ],
      offen: [{ q: "Nenne Noahs Stärken und seine Schwäche auf Deutsch.", l: "Stärken: Genauigkeit, Geduld, Teamfähigkeit. Schwäche: nicht immer gut organisiert." },
        { q: "Warum erwähnt Noah den Stützunterricht? Was will er damit zeigen?", l: "Er zeigt, dass er seine Schwäche in Mathe kennt und aktiv daran arbeitet, weil Mathe für den Beruf wichtig ist." },
        { q: "Écris en français une phrase sur ton point fort.", l: "Zum Beispiel: Mon point fort, c'est la patience." }] }
  });

  F("mv-famille", "fados", "audio", "Ma famille", "Amira erzählt von ihrer Familie.", {
    1: { vor: "Wie viele Personen gibt es in deiner Familie?",
      text: "Bonjour ! Je m'appelle Amira. Voici ma famille. Mon père s'appelle Karim. Il est cuisinier. Ma mère s'appelle Sophie. Elle est infirmière. J'ai un frère et une sœur. Mon frère Yanis a dix-huit ans. Ma sœur Nour a huit ans. Elle est très drôle. Nous avons aussi un chat. Il s'appelle Minou. Ma grand-mère habite avec nous. J'aime beaucoup ma famille !",
      wort: [["le père / la mère","der Vater / die Mutter"],["le frère / la sœur","der Bruder / die Schwester"],["cuisinier","Koch"],["infirmière","Pflegefachfrau"],["drôle","lustig"],["la grand-mère","die Grossmutter"]],
      mc: [
        { q: "Was ist Amiras Vater von Beruf?", o: ["Koch","Lehrer","Pfleger"], a: 0 },
        { q: "Wie alt ist Amiras Bruder?", o: ["8","15","18"], a: 2 },
        { q: "Wie heisst die Katze?", o: ["Minou","Nour","Yanis"], a: 0 }
      ],
      rf: [
        { s: "Amiras Mutter ist Pflegefachfrau.", a: true },
        { s: "Amira hat zwei Schwestern.", a: false, x: "Sie hat einen Bruder und eine Schwester." },
        { s: "Die Grossmutter wohnt bei der Familie.", a: true }
      ],
      offen: [{ q: "Wie heissen «der Bruder» und «die Schwester» auf Französisch?", l: "le frère, la sœur" }] },
    2: { vor: "Familien sind verschieden. Welche Familienformen kennst du?",
      text: "Salut, c'est Amira. Ma famille est un peu compliquée, mais je l'adore ! Mes parents sont divorcés depuis quatre ans. La semaine, j'habite chez ma mère à Lausanne, avec mon petit frère Elias. Ma mère travaille à l'hôpital, alors parfois elle rentre tard. Dans ce cas, c'est moi qui prépare le repas.\nUn week-end sur deux, nous allons chez mon père à Morges. Il habite avec sa nouvelle femme, Laura, et leur bébé, Lou. Lou a seulement six mois, elle est trop mignonne ! Au début, ce n'était pas facile avec Laura, mais maintenant on s'entend bien. Elle m'aide même pour mes devoirs d'anglais.\nLe dimanche, toute la famille de mon père mange ensemble chez mes grands-parents. Mon grand-père vient du Maroc et il cuisine un couscous délicieux. On est souvent quinze à table !",
      wort: [["divorcé","geschieden"],["rentrer tard","spät heimkommen"],["un week-end sur deux","jedes zweite Wochenende"],["mignon(ne)","herzig, süss"],["s'entendre bien","sich gut verstehen"],["les devoirs","die Hausaufgaben"]],
      mc: [
        { q: "Wo wohnt Amira unter der Woche?", o: ["Bei ihrem Vater in Morges","Bei ihrer Mutter in Lausanne","Bei den Grosseltern","In Genf"], a: 1 },
        { q: "Wie oft geht Amira zu ihrem Vater?", o: ["Jedes Wochenende","Jedes zweite Wochenende","Einmal im Monat","In den Ferien"], a: 1 },
        { q: "Wer ist Lou?", o: ["Amiras Cousine","Die Tochter von Amiras Vater und Laura","Amiras Katze","Amiras Freundin"], a: 1 },
        { q: "Woher kommt Amiras Grossvater?", o: ["Aus Tunesien","Aus Marokko","Aus Frankreich","Aus Algerien"], a: 1 }
      ],
      rf: [
        { s: "Amiras Eltern sind seit vier Jahren geschieden.", a: true },
        { s: "Manchmal kocht Amira das Abendessen.", a: true },
        { s: "Amira versteht sich immer noch schlecht mit Laura.", a: false, x: "Heute verstehen sie sich gut." },
        { s: "Am Sonntag essen sie oft zu fünfzehnt.", a: true }
      ],
      offen: [{ q: "Wie hilft Laura Amira? Antworte auf Deutsch.", l: "Sie hilft ihr bei den Englisch-Hausaufgaben." },
        { q: "Was bedeutet «on s'entend bien»?", l: "Wir verstehen uns gut." }] },
    3: { vor: "Welche Aufgaben übernehmen Jugendliche in der Familie? Ist das fair?",
      text: "Depuis que ma grand-mère est tombée malade l'année dernière, notre vie de famille a beaucoup changé. Elle a quatre-vingt-deux ans et elle ne peut plus vivre seule. Alors, mes parents ont décidé qu'elle viendrait habiter chez nous. Mon frère Yanis a dû laisser sa chambre et maintenant, il dort dans le bureau.\nAu début, c'était difficile pour tout le monde. Ma grand-mère ne parle presque pas français, seulement arabe, et elle oublie souvent les choses. Ma petite sœur avait un peu peur d'elle. Mais petit à petit, on a trouvé une organisation. Le matin, une infirmière vient l'aider. L'après-midi, quand je rentre de l'école, je passe une heure avec elle. On regarde des photos et elle me raconte sa jeunesse en Algérie. Grâce à elle, mon arabe s'est beaucoup amélioré !\nParfois, c'est lourd. Je ne peux pas toujours sortir avec mes amis, et je dois faire attention qu'elle prenne ses médicaments. Mais je suis fière de pouvoir aider. Ma mère dit que je suis une « jeune aidante », comme beaucoup d'adolescents en Suisse. Il existe même des associations qui proposent des week-ends de pause pour les jeunes comme moi. Je vais peut-être en profiter cet été.",
      wort: [["tomber malade","krank werden"],["vivre seule","allein leben"],["le bureau","das Büro, das Arbeitszimmer"],["oublier","vergessen"],["petit à petit","nach und nach"],["la jeunesse","die Jugend"],["c'est lourd","es ist schwer, belastend"],["être fier, fière","stolz sein"],["la jeune aidante","die junge pflegende Angehörige"]],
      mc: [
        { q: "Warum wohnt die Grossmutter jetzt bei der Familie?", o: ["Sie ist krank und kann nicht mehr allein leben","Sie hat ihre Wohnung verloren","Sie will Französisch lernen","Sie hilft im Haushalt"], a: 0 },
        { q: "Was musste Yanis tun?", o: ["Ausziehen","Sein Zimmer abgeben und im Büro schlafen","Arabisch lernen","Die Grossmutter pflegen"], a: 1 },
        { q: "Was macht Amira jeden Nachmittag?", o: ["Sie macht Sport","Sie verbringt eine Stunde mit der Grossmutter","Sie geht zur Infirmière","Sie macht Hausaufgaben mit der Schwester"], a: 1 },
        { q: "Was bieten gewisse Vereine an?", o: ["Gratis Nachhilfe","Wochenenden zur Erholung für junge pflegende Angehörige","Ferien in Algerien","Arabischkurse"], a: 1 }
      ],
      rf: [
        { s: "Die Grossmutter spricht gut Französisch.", a: false, x: "Sie spricht fast nur Arabisch." },
        { s: "Am Morgen kommt eine Pflegefachfrau.", a: true },
        { s: "Amiras Arabisch ist besser geworden.", a: true },
        { s: "Amira findet die Situation nur positiv.", a: false, x: "Sie sagt auch: «Parfois, c'est lourd.»" }
      ],
      offen: [{ q: "Nenne zwei Schwierigkeiten und eine positive Seite der Situation für Amira.", l: "Schwierig: kann nicht immer mit Freunden weg, muss auf die Medikamente achten (auch: Grossmutter vergisst viel). Positiv: Sie ist stolz zu helfen, ihr Arabisch hat sich verbessert, sie hört Geschichten aus der Jugend der Grossmutter." },
        { q: "Erkläre auf Deutsch, was eine «jeune aidante» ist.", l: "Eine Jugendliche, die regelmässig ein krankes oder pflegebedürftiges Familienmitglied betreut." },
        { q: "Écris en français : Qui habite chez toi ? (une ou deux phrases)", l: "Zum Beispiel: J'habite avec ma mère, mon père et mon frère." }] }
  });

  F("mv-journee", "fados", "audio", "Ma journée", "Ein ganz normaler Schultag von Lucas.", {
    1: { vor: "Wann stehst du am Morgen auf?",
      text: "Le matin, je me lève à six heures et demie. Je prends une douche et je m'habille. Je mange du pain avec du beurre et je bois un chocolat chaud. À sept heures et quart, je prends le bus pour l'école. L'école commence à sept heures quarante-cinq. À midi, je mange à la cantine. L'après-midi, j'ai encore trois leçons. Je rentre à la maison à seize heures. Le soir, je fais mes devoirs et je regarde une série. Je me couche à vingt-deux heures.",
      wort: [["se lever","aufstehen"],["la douche","die Dusche"],["s'habiller","sich anziehen"],["la cantine","die Mensa"],["rentrer","nach Hause gehen"],["se coucher","ins Bett gehen"]],
      mc: [
        { q: "Wann steht Lucas auf?", o: ["Um 6.30 Uhr","Um 7.15 Uhr","Um 7.45 Uhr"], a: 0 },
        { q: "Was trinkt Lucas am Morgen?", o: ["Kaffee","Heisse Schokolade","Orangensaft"], a: 1 },
        { q: "Wo isst Lucas zu Mittag?", o: ["Zu Hause","In der Mensa","Bei der Grossmutter"], a: 1 }
      ],
      rf: [
        { s: "Lucas fährt mit dem Velo zur Schule.", a: false, x: "Er nimmt den Bus." },
        { s: "Die Schule beginnt um 7.45 Uhr.", a: true },
        { s: "Lucas geht um 22 Uhr ins Bett.", a: true }
      ],
      offen: [{ q: "Wann stehst du auf? Antworte auf Französisch.", l: "Je me lève à … heures." }] },
    2: { vor: "Wie sieht dein Tag aus, wenn du eine Schnupperlehre machst?",
      text: "Hier, c'était une journée spéciale : je n'étais pas à l'école, mais en stage dans une boulangerie. Je me suis levé à quatre heures du matin ! D'habitude, à cette heure-là, je dors profondément. J'ai pris mon vélo et je suis arrivé à la boulangerie à quatre heures et demie.\nLe boulanger, monsieur Perret, m'a montré comment faire les croissants. C'est beaucoup plus difficile que je pensais ! Mes premiers croissants n'étaient pas très beaux, mais ils étaient bons. À six heures, nous avons ouvert le magasin et les premiers clients sont arrivés.\nÀ dix heures, j'ai fait une pause et j'ai mangé un sandwich. Ensuite, j'ai nettoyé les machines. J'ai fini à midi et je suis rentré à la maison. L'après-midi, j'ai dormi trois heures ! Le soir, j'ai raconté ma journée à mes parents. Le métier me plaît, mais je ne suis pas sûr de vouloir me lever si tôt tous les jours.",
      wort: [["le stage","die Schnupperlehre"],["d'habitude","normalerweise"],["profondément","tief"],["montrer","zeigen"],["nettoyer","reinigen"],["raconter","erzählen"],["le métier","der Beruf"]],
      mc: [
        { q: "Wo war Lucas gestern?", o: ["In der Schule","In einer Bäckerei","In einem Restaurant","Beim Arzt"], a: 1 },
        { q: "Wann ist Lucas aufgestanden?", o: ["Um 4 Uhr","Um 4.30 Uhr","Um 6 Uhr","Um 6.30 Uhr"], a: 0 },
        { q: "Wie waren Lucas' erste Croissants?", o: ["Schön und gut","Nicht schön, aber gut","Verbrannt","Zu klein"], a: 1 },
        { q: "Was hat Lucas am Nachmittag gemacht?", o: ["Er ist ins Training gegangen","Er hat drei Stunden geschlafen","Er war in der Schule","Er hat weitergearbeitet"], a: 1 }
      ],
      rf: [
        { s: "Lucas ist mit dem Velo zur Bäckerei gefahren.", a: true },
        { s: "Der Laden öffnet um 6 Uhr.", a: true },
        { s: "Lucas hat bis am Abend gearbeitet.", a: false, x: "Er hat um 12 Uhr aufgehört." },
        { s: "Lucas ist sicher, dass er Bäcker werden will.", a: false, x: "Er ist nicht sicher wegen der frühen Arbeitszeiten." }
      ],
      offen: [{ q: "Was gefällt Lucas am Beruf nicht so? Antworte auf Deutsch.", l: "Das sehr frühe Aufstehen jeden Tag." },
        { q: "Schreibe auf Französisch: «Gestern bin ich um sechs Uhr aufgestanden.»", l: "Hier, je me suis levé(e) à six heures." }] },
    3: { vor: "Wie viel Zeit verbringst du an einem Tag mit dem Handy, der Schule und dem Schlaf?",
      text: "Pour un projet en classe, nous avons dû noter tout ce que nous faisons pendant une journée normale. Voici mes résultats, et j'avoue que certains chiffres m'ont surpris.\nJe passe environ sept heures à l'école, avec les pauses. Le trajet en bus prend quarante minutes par jour, aller et retour. Pour les devoirs, je compte en moyenne quarante-cinq minutes, sauf avant les examens, où c'est plutôt une heure et demie.\nLe sport, c'est trois fois par semaine : deux entraînements de basket d'une heure et demie et un match le samedi. Je dors environ sept heures par nuit, ce qui est un peu trop peu selon les médecins.\nMais le résultat le plus étonnant, c'est le temps passé sur mon téléphone : presque quatre heures par jour ! Je ne pensais pas que c'était autant. Ce sont surtout des petits moments : dans le bus, pendant les pauses, le soir au lit. Ensemble, ça fait beaucoup.\nAprès ce projet, j'ai décidé de changer deux choses : je laisse mon téléphone dans la cuisine la nuit, et dans le bus, j'écoute des podcasts au lieu de scroller. Après deux semaines, je dors mieux et je me sens moins stressé le matin. Mon objectif, c'est de descendre à deux heures et demie par jour.",
      wort: [["noter","aufschreiben"],["avouer","zugeben"],["le chiffre","die Zahl"],["le trajet","der Weg, die Fahrt"],["en moyenne","im Durchschnitt"],["étonnant","erstaunlich"],["au lieu de","anstatt"],["l'objectif","das Ziel"]],
      mc: [
        { q: "Warum hat Lucas seinen Tag aufgeschrieben?", o: ["Für ein Klassenprojekt","Für seinen Arzt","Für den Basketballtrainer","Aus Langeweile"], a: 0 },
        { q: "Was hat Lucas am meisten überrascht?", o: ["Die Zeit in der Schule","Die Zeit am Handy","Die Zeit im Bus","Die Zeit für Hausaufgaben"], a: 1 },
        { q: "Wo legt Lucas das Handy nachts jetzt hin?", o: ["Neben das Bett","In die Küche","In die Schultasche","Ins Wohnzimmer"], a: 1 },
        { q: "Was ist Lucas' Ziel?", o: ["Gar kein Handy mehr","Zweieinhalb Stunden Handy pro Tag","Mehr Sport","Mehr Schlaf am Wochenende"], a: 1 }
      ],
      rf: [
        { s: "Lucas fährt 40 Minuten pro Tag Bus, hin und zurück.", a: true },
        { s: "Vor Prüfungen braucht Lucas weniger Zeit für Hausaufgaben.", a: false, x: "Vor Prüfungen eher anderthalb Stunden, also mehr." },
        { s: "Lucas schläft laut Ärzten etwas zu wenig.", a: true },
        { s: "Nach zwei Wochen schläft Lucas besser.", a: true }
      ],
      offen: [{ q: "Erkläre auf Deutsch, warum Lucas so viel Zeit am Handy verbringt, obwohl er es nicht merkt.", l: "Es sind viele kleine Momente (im Bus, in den Pausen, abends im Bett), die zusammen viel Zeit ergeben." },
        { q: "Welche zwei Veränderungen macht Lucas? Antworte auf Französisch, wie im Text.", l: "Je laisse mon téléphone dans la cuisine la nuit; dans le bus, j'écoute des podcasts au lieu de scroller." },
        { q: "Écris en français : Combien de temps est-ce que tu passes sur ton téléphone par jour ?", l: "Zum Beispiel: Je passe environ trois heures par jour sur mon téléphone." }] }
  });

  F("mv-loisirs", "fados", "audio", "Mes loisirs", "Zoé erzählt von ihren Hobbys.", {
    1: { vor: "Was machst du in deiner Freizeit?",
      text: "Salut, c'est Zoé ! Pendant mon temps libre, j'aime faire beaucoup de choses. Le lundi, je fais de la danse. Le mercredi après-midi, je joue de la guitare. Le week-end, je vais à la piscine avec mes amies. J'aime aussi lire des mangas. Je n'aime pas regarder la télé. Mon sport préféré, c'est la natation.",
      wort: [["le temps libre","die Freizeit"],["faire de la danse","tanzen"],["jouer de la guitare","Gitarre spielen"],["la piscine","das Schwimmbad"],["la natation","das Schwimmen"],["préféré","Lieblings-"]],
      mc: [
        { q: "Was macht Zoé am Montag?", o: ["Tanzen","Gitarre spielen","Schwimmen"], a: 0 },
        { q: "Wann spielt Zoé Gitarre?", o: ["Am Montag","Am Mittwochnachmittag","Am Wochenende"], a: 1 },
        { q: "Was ist Zoés Lieblingssport?", o: ["Tanzen","Schwimmen","Fussball"], a: 1 }
      ],
      rf: [
        { s: "Zoé geht am Wochenende ins Schwimmbad.", a: true },
        { s: "Zoé schaut gern fern.", a: false, x: "«Je n'aime pas regarder la télé.»" },
        { s: "Zoé liest gern Mangas.", a: true }
      ],
      offen: [{ q: "Was machst du gern in der Freizeit? Schreibe einen Satz auf Französisch.", l: "Zum Beispiel: J'aime jouer au foot." }] },
    2: { vor: "Hast du ein Hobby, für das du viel Zeit brauchst?",
      text: "Mon grand hobby, c'est la musique. Je joue de la guitare depuis cinq ans. Au début, j'ai pris des cours à l'école de musique, mais maintenant j'apprends surtout avec des vidéos sur Internet.\nIl y a un an, avec trois copains, nous avons créé un groupe. Il s'appelle « Les Pingouins ». Moi, je joue de la guitare et je chante. Théo joue de la batterie, Mila de la basse et Sami du clavier. Nous répétons chaque vendredi soir dans le garage des parents de Théo. Heureusement, les voisins sont patients !\nLe mois dernier, nous avons joué notre premier concert à la fête de l'école. J'avais très peur avant, mais le public a adoré. Maintenant, nous écrivons nos propres chansons, en français et en anglais. Mon rêve ? Jouer un jour au Paléo Festival à Nyon !",
      wort: [["depuis cinq ans","seit fünf Jahren"],["créer un groupe","eine Band gründen"],["la batterie","das Schlagzeug"],["le clavier","das Keyboard"],["répéter","proben"],["le public","das Publikum"],["le rêve","der Traum"]],
      mc: [
        { q: "Seit wann spielt Zoé Gitarre?", o: ["Seit einem Jahr","Seit drei Jahren","Seit fünf Jahren","Seit zehn Jahren"], a: 2 },
        { q: "Wie lernt Zoé heute vor allem?", o: ["In der Musikschule","Mit Videos im Internet","Mit ihrem Vater","In der Band"], a: 1 },
        { q: "Wer spielt Schlagzeug?", o: ["Théo","Mila","Sami","Zoé"], a: 0 },
        { q: "Wo probt die Band?", o: ["In der Schule","Im Garage von Théos Eltern","Bei Zoé zu Hause","Im Jugendhaus"], a: 1 }
      ],
      rf: [
        { s: "Die Band heisst «Les Pingouins».", a: true },
        { s: "Die Band probt jeden Samstagmorgen.", a: false, x: "«chaque vendredi soir» – jeden Freitagabend." },
        { s: "Zoé hatte vor dem ersten Konzert Angst.", a: true },
        { s: "Die Band singt nur auf Französisch.", a: false, x: "Auf Französisch und Englisch." }
      ],
      offen: [{ q: "Was ist Zoés Traum? Antworte auf Deutsch.", l: "Einmal am Paléo Festival in Nyon zu spielen." },
        { q: "Wie sagt man auf Französisch «Ich spiele seit drei Jahren Gitarre»?", l: "Je joue de la guitare depuis trois ans." }] },
    3: { vor: "Kann ein Hobby zum Beruf werden? Kennst du Beispiele?",
      text: "Quand j'ai commencé la guitare à dix ans, c'était juste pour m'amuser. Aujourd'hui, à seize ans, la musique prend une grande place dans ma vie, et je me pose une question importante : est-ce que je peux en faire mon métier ?\nMes parents sont un peu inquiets. Ma mère me dit souvent : « La musique, c'est beau, mais ce n'est pas un vrai métier. » Elle préférerait que je fasse un apprentissage d'employée de commerce. Mon père est plus ouvert. Il connaît un ingénieur du son qui travaille pour des festivals et pour la radio, et il m'a organisé une journée de stage avec lui.\nCette journée m'a ouvert les yeux. J'ai découvert qu'il existe beaucoup de métiers autour de la musique : technicien du son, technicienne de scène, facteur d'instruments, ou encore professeur de musique. Il y a même un apprentissage de « technologue en audiovisuel ». L'ingénieur du son m'a dit que le travail est passionnant, mais que les horaires sont irréguliers : on travaille souvent le soir et le week-end.\nMaintenant, j'ai un plan. Je vais faire des stages dans deux ou trois de ces métiers. En même temps, je continue à jouer avec mon groupe. Si je ne deviens pas une star, ce n'est pas grave : je veux surtout travailler dans un domaine que j'aime.",
      wort: [["s'amuser","Spass haben"],["se poser une question","sich eine Frage stellen"],["inquiet, inquiète","besorgt"],["ouvert","offen"],["l'ingénieur du son","der Tontechniker"],["ouvrir les yeux","die Augen öffnen"],["le facteur d'instruments","der Instrumentenbauer"],["irrégulier","unregelmässig"],["le domaine","der Bereich"]],
      mc: [
        { q: "Welche Frage stellt sich Zoé?", o: ["Ob sie mit der Gitarre aufhören soll","Ob sie die Musik zum Beruf machen kann","Ob sie in eine andere Band soll","Ob sie Klavier lernen soll"], a: 1 },
        { q: "Was denkt Zoés Mutter?", o: ["Musik ist kein richtiger Beruf","Zoé soll Musikerin werden","Zoé soll Tontechnikerin werden","Zoé soll mehr üben"], a: 0 },
        { q: "Was hat der Vater organisiert?", o: ["Einen Musikkurs","Einen Schnuppertag bei einem Tontechniker","Ein Konzert","Einen Termin bei der Berufsberatung"], a: 1 },
        { q: "Was ist laut dem Tontechniker ein Nachteil des Berufs?", o: ["Der tiefe Lohn","Die unregelmässigen Arbeitszeiten","Die laute Musik","Die langen Reisen"], a: 1 }
      ],
      rf: [
        { s: "Zoé hat mit zehn Jahren mit der Gitarre begonnen.", a: true },
        { s: "Die Mutter möchte, dass Zoé eine KV-Lehre macht.", a: true },
        { s: "Zoé will mit der Band aufhören, um sich auf Schnupperlehren zu konzentrieren.", a: false, x: "Sie spielt gleichzeitig weiter mit ihrer Band." },
        { s: "Für Zoé ist es am wichtigsten, ein Star zu werden.", a: false, x: "Sie will vor allem in einem Bereich arbeiten, den sie liebt." }
      ],
      offen: [{ q: "Nenne drei Berufe rund um die Musik aus dem Text (Französisch oder Deutsch).", l: "Zum Beispiel: technicien du son (Tontechniker), technicienne de scène (Bühnentechnikerin), facteur d'instruments (Instrumentenbauer), professeur de musique (Musiklehrer), technologue en audiovisuel" },
        { q: "Was bedeutet «Cette journée m'a ouvert les yeux» in diesem Zusammenhang?", l: "Der Schnuppertag hat ihr gezeigt, dass es viele Berufe rund um die Musik gibt, die sie vorher nicht kannte." },
        { q: "Écris en français : Mon hobby, c'est … Je voudrais travailler comme …", l: "Zum Beispiel: Mon hobby, c'est le foot. Je voudrais travailler comme mécanicien." }] }
  });

  F("mv-weekend", "fados", "audio", "Le week-end dernier", "Elias erzählt, was er am Wochenende gemacht hat.", {
    1: { vor: "Was hast du letztes Wochenende gemacht?",
      text: "Samedi, j'ai dormi jusqu'à dix heures. Après, j'ai mangé des crêpes avec ma famille. L'après-midi, j'ai joué au foot avec mes amis au parc. Le soir, nous avons regardé un film à la maison. Dimanche, il a plu. Je suis resté à la maison. J'ai fait mes devoirs et j'ai joué aux jeux vidéo. C'était un week-end tranquille.",
      wort: [["j'ai dormi","ich habe geschlafen"],["j'ai mangé","ich habe gegessen"],["j'ai joué","ich habe gespielt"],["il a plu","es hat geregnet"],["je suis resté","ich bin geblieben"],["tranquille","ruhig"]],
      mc: [
        { q: "Bis wann hat Elias am Samstag geschlafen?", o: ["Bis 8 Uhr","Bis 10 Uhr","Bis 12 Uhr"], a: 1 },
        { q: "Was hat Elias am Samstagnachmittag gemacht?", o: ["Fussball gespielt","Hausaufgaben gemacht","Einen Film geschaut"], a: 0 },
        { q: "Wie war das Wetter am Sonntag?", o: ["Es war sonnig","Es hat geregnet","Es hat geschneit"], a: 1 }
      ],
      rf: [
        { s: "Elias hat Crêpes gegessen.", a: true },
        { s: "Am Samstagabend war Elias im Kino.", a: false, x: "Sie haben zu Hause einen Film geschaut." },
        { s: "Elias hat am Sonntag Videospiele gespielt.", a: true }
      ],
      offen: [{ q: "Schreibe auf Französisch: «Am Samstag habe ich Fussball gespielt.»", l: "Samedi, j'ai joué au foot." }] },
    2: { vor: "Hast du schon einmal ein Wochenende erlebt, an dem alles schiefging?",
      text: "Le week-end dernier, je suis allé à Zermatt avec mon club de ski. Nous sommes partis samedi à six heures du matin en car. Le voyage a duré presque quatre heures. Quand nous sommes arrivés, il faisait un temps magnifique et on voyait le Cervin.\nLe samedi, nous avons skié toute la journée. Le soir, nous avons dormi dans une auberge de jeunesse. On était huit dans une chambre et mon copain Tim a ronflé toute la nuit !\nDimanche matin, il y avait du brouillard et on ne voyait rien. Notre entraîneur a dit : « On skie seulement sur les pistes faciles. » Mais moi, je suis tombé quand même et j'ai perdu un ski. Heureusement, une monitrice l'a retrouvé.\nLe soir, je suis rentré fatigué mais content. C'était un super week-end, même avec le brouillard !",
      wort: [["le car","der Car, der Reisebus"],["le Cervin","das Matterhorn"],["l'auberge de jeunesse","die Jugendherberge"],["ronfler","schnarchen"],["l'entraîneur","der Trainer"],["perdre","verlieren"],["la monitrice","die Skilehrerin"]],
      mc: [
        { q: "Wohin ist Elias gefahren?", o: ["Nach Verbier","Nach Zermatt","Nach Crans-Montana","Nach Davos"], a: 1 },
        { q: "Wie lange hat die Reise gedauert?", o: ["Etwa 2 Stunden","Fast 4 Stunden","6 Stunden","1 Stunde"], a: 1 },
        { q: "Was hat Tim in der Nacht gemacht?", o: ["Gesprochen","Geschnarcht","Gelesen","Gegessen"], a: 1 },
        { q: "Wer hat den verlorenen Ski gefunden?", o: ["Der Trainer","Tim","Eine Skilehrerin","Elias selbst"], a: 2 }
      ],
      rf: [
        { s: "Sie sind am Samstag um 6 Uhr morgens losgefahren.", a: true },
        { s: "Am Samstag konnte man das Matterhorn sehen.", a: true },
        { s: "In der Jugendherberge schlief Elias allein im Zimmer.", a: false, x: "Sie waren zu acht in einem Zimmer." },
        { s: "Am Sonntag sind sie nur auf schwierigen Pisten gefahren.", a: false, x: "Nur auf den leichten Pisten, wegen des Nebels." }
      ],
      offen: [{ q: "Wie war das Wetter am Samstag und am Sonntag? Antworte auf Deutsch.", l: "Samstag: wunderschön, man sah das Matterhorn. Sonntag: Nebel, man sah nichts." },
        { q: "Schreibe auf Französisch: «Wir sind am Abend nach Hause gefahren.»", l: "Le soir, nous sommes rentrés à la maison." }] },
    3: { vor: "Hast du schon einmal jemandem geholfen, der in Not war?",
      text: "Je dois vous raconter ce qui m'est arrivé dimanche dernier, parce que je n'arrive toujours pas à y croire.\nJ'étais en train de faire du vélo le long du lac, près d'Yverdon, avec mon cousin Malik. Il faisait chaud et il y avait beaucoup de monde sur la plage. Tout à coup, nous avons entendu quelqu'un crier. Une petite fille, peut-être six ans, était dans l'eau, assez loin du bord, et elle n'arrivait plus à nager. Sa mère était sur la plage, complètement paniquée, parce qu'elle ne savait pas nager.\nMalik a tout de suite appelé le cent quarante-quatre, le numéro des urgences. Moi, j'ai pris la bouée de sauvetage qui était accrochée près de la plage et je suis entré dans l'eau. Heureusement, j'ai fait le cours de sauvetage de la SSS l'été dernier. J'ai lancé la bouée à la fille, elle l'a attrapée, et je l'ai tirée jusqu'au bord.\nQuand l'ambulance est arrivée, la petite fille allait déjà mieux. Elle avait seulement bu un peu d'eau et elle avait très peur. Sa mère m'a serré dans ses bras en pleurant.\nLe lendemain, un journaliste du journal local m'a appelé pour une interview. Tout le monde me dit que je suis un héros, mais moi, je pense que j'ai juste fait ce qu'il fallait faire. Ce qui m'a vraiment aidé, c'est d'avoir appris les bons gestes avant.",
      wort: [["arriver à croire","glauben können"],["le long du lac","dem See entlang"],["crier","schreien"],["le bord","das Ufer"],["les urgences","der Notruf"],["la bouée de sauvetage","der Rettungsring"],["attraper","fangen, packen"],["serrer dans ses bras","umarmen"],["le geste","der Handgriff"]],
      mc: [
        { q: "Wo war Elias am letzten Sonntag?", o: ["Am Genfersee bei Lausanne","Am See bei Yverdon","In den Bergen","Im Hallenbad"], a: 1 },
        { q: "Warum konnte die Mutter nicht helfen?", o: ["Sie war nicht da","Sie konnte nicht schwimmen","Sie war verletzt","Sie hat telefoniert"], a: 1 },
        { q: "Was hat Malik gemacht?", o: ["Er ist ins Wasser gesprungen","Er hat den Notruf 144 angerufen","Er hat die Mutter beruhigt","Er hat einen Bademeister geholt"], a: 1 },
        { q: "Was hat Elias am meisten geholfen?", o: ["Dass er schnell schwimmt","Dass er vorher einen Rettungskurs gemacht hat","Dass es warm war","Dass viele Leute da waren"], a: 1 }
      ],
      rf: [
        { s: "Das Mädchen war etwa sechs Jahre alt.", a: true },
        { s: "Elias ist ohne Hilfsmittel ins Wasser gesprungen.", a: false, x: "Er nahm den Rettungsring, der beim Strand hing." },
        { s: "Als der Krankenwagen kam, ging es dem Mädchen schon besser.", a: true },
        { s: "Elias findet sich selbst einen grossen Helden.", a: false, x: "Er sagt, er habe nur getan, was nötig war." }
      ],
      offen: [{ q: "Beschreibe die Rettung in drei Schritten auf Deutsch.", l: "Malik ruft 144 an; Elias nimmt den Rettungsring, geht ins Wasser und wirft ihn dem Mädchen zu; sie hält sich fest und er zieht sie ans Ufer." },
        { q: "Welche Botschaft hat Elias am Ende?", l: "Es ist wichtig, die richtigen Handgriffe vorher zu lernen (z. B. in einem Rettungskurs)." },
        { q: "Écris en français trois phrases au passé composé sur ton dernier week-end.", l: "Zum Beispiel: Samedi, j'ai joué au foot. Dimanche, j'ai rendu visite à ma grand-mère. Le soir, j'ai regardé un film." }] }
  });

  F("mv-animal", "fados", "audio", "Mon animal", "Léon erzählt von seinem Hund.", {
    1: { vor: "Hast du ein Haustier?",
      text: "J'ai un chien. Il s'appelle Rocky. Il a trois ans. Il est noir et blanc. Il est petit, mais il est très rapide. Rocky aime jouer avec une balle. Le matin et le soir, je promène Rocky dans le parc. Il mange deux fois par jour. Il dort dans ma chambre. Rocky est mon meilleur ami !",
      wort: [["le chien","der Hund"],["rapide","schnell"],["la balle","der Ball"],["promener","spazieren führen"],["le meilleur ami","der beste Freund"]],
      mc: [
        { q: "Wie heisst der Hund?", o: ["Rocky","Rex","Max"], a: 0 },
        { q: "Welche Farbe hat Rocky?", o: ["Braun","Schwarz und weiss","Grau"], a: 1 },
        { q: "Wo schläft Rocky?", o: ["Im Garten","In Léons Zimmer","In der Küche"], a: 1 }
      ],
      rf: [
        { s: "Rocky ist drei Jahre alt.", a: true },
        { s: "Rocky ist gross und langsam.", a: false, x: "Er ist klein, aber sehr schnell." },
        { s: "Rocky frisst zweimal am Tag.", a: true }
      ],
      offen: [{ q: "Beschreibe ein Tier auf Französisch in einem Satz.", l: "Zum Beispiel: Mon chat est gris et très gentil." }] },
    2: { vor: "Was braucht ein Haustier alles? Wer kümmert sich bei dir darum?",
      text: "Depuis deux mois, j'ai deux lapins. Ils s'appellent Caramel et Biscuit. Je les ai adoptés dans un refuge pour animaux à Sainte-Croix. Avant, ils vivaient chez une famille qui ne pouvait plus s'occuper d'eux.\nMes parents ont dit oui, mais à une condition : c'est moi qui m'occupe de tout. Chaque matin, avant l'école, je leur donne du foin frais et de l'eau. Le soir, ils mangent des légumes : des carottes, de la salade ou du céleri. Une fois par semaine, je nettoie leur cage, et ça sent mauvais !\nLes lapins n'aiment pas être seuls, c'est pour ça qu'il en faut au moins deux. Dans la journée, ils courent dans un grand enclos dans le jardin. Caramel est curieux et il vient tout de suite vers moi. Biscuit est plus timide, mais maintenant, il mange dans ma main.",
      wort: [["le lapin","das Kaninchen"],["adopter","adoptieren, aufnehmen"],["le refuge pour animaux","das Tierheim"],["à une condition","unter einer Bedingung"],["le foin","das Heu"],["l'enclos","das Gehege"],["curieux","neugierig"],["timide","scheu"]],
      mc: [
        { q: "Seit wann hat Léon die Kaninchen?", o: ["Seit zwei Wochen","Seit zwei Monaten","Seit zwei Jahren","Seit einem Jahr"], a: 1 },
        { q: "Woher kommen die Kaninchen?", o: ["Aus einer Zoohandlung","Aus einem Tierheim","Von einem Bauern","Vom Nachbarn"], a: 1 },
        { q: "Was bekommen die Kaninchen am Morgen?", o: ["Gemüse","Frisches Heu und Wasser","Brot","Körner"], a: 1 },
        { q: "Warum braucht es mindestens zwei Kaninchen?", o: ["Sie sind gern nicht allein","Sie sind billiger","Sie fressen weniger","Sie sind sauberer"], a: 0 }
      ],
      rf: [
        { s: "Léon muss sich selbst um alles kümmern.", a: true },
        { s: "Léon putzt den Käfig jeden Tag.", a: false, x: "«Une fois par semaine» – einmal pro Woche." },
        { s: "Caramel ist neugierig.", a: true },
        { s: "Biscuit frisst immer noch nicht aus Léons Hand.", a: false, x: "Jetzt frisst er aus seiner Hand." }
      ],
      offen: [{ q: "Welche Bedingung haben die Eltern gestellt? Antworte auf Deutsch.", l: "Léon muss sich um alles selbst kümmern." },
        { q: "Was heisst «le refuge pour animaux»?", l: "das Tierheim" }] },
    3: { vor: "Ist es richtig, Tiere als Haustiere zu halten? Was meinst du?",
      text: "Dans ma classe, nous avons fait un débat sur la question : « Est-ce que c'est une bonne idée d'avoir un animal de compagnie quand on est jeune ? » Je vais vous résumer les arguments.\nPour, il y a beaucoup de raisons. Un animal apprend aux jeunes à être responsables : il faut le nourrir, le soigner et passer du temps avec lui, même quand on n'a pas envie. Les chiens, par exemple, nous obligent à sortir et à bouger tous les jours. Plusieurs études montrent aussi que les animaux réduisent le stress et la solitude.\nMais il y a aussi des arguments contre. Un animal coûte cher : la nourriture, le vétérinaire, l'assurance… Pour un chien, il faut compter environ mille cinq cents francs par an, parfois plus. Ensuite, un animal vit longtemps : un chat peut vivre quinze ou vingt ans. Que se passe-t-il quand on part en apprentissage ou qu'on déménage ? Chaque été, les refuges suisses accueillent beaucoup d'animaux abandonnés avant les vacances. C'est triste.\nÀ la fin du débat, nous avons voté. La majorité a dit oui, mais seulement si toute la famille est d'accord et si on réfléchit bien avant. Moi, j'ai deux lapins et je suis d'accord avec ça : un animal, ce n'est pas un jouet, c'est une responsabilité pour des années.",
      wort: [["l'animal de compagnie","das Haustier"],["résumer","zusammenfassen"],["nourrir / la nourriture","füttern / das Futter"],["soigner","pflegen"],["la solitude","die Einsamkeit"],["le vétérinaire","der Tierarzt"],["déménager","umziehen"],["abandonné","ausgesetzt"],["le jouet","das Spielzeug"]],
      mc: [
        { q: "Worum ging es in der Debatte?", o: ["Ob Jugendliche ein Haustier haben sollen","Ob Tiere in die Schule dürfen","Welches Tier am besten ist","Ob man Fleisch essen soll"], a: 0 },
        { q: "Welches Argument spricht FÜR ein Haustier?", o: ["Es ist teuer","Es lernt Jugendliche, Verantwortung zu übernehmen","Es lebt lange","Es braucht Platz"], a: 1 },
        { q: "Wie viel kostet ein Hund etwa pro Jahr?", o: ["150 Franken","500 Franken","1500 Franken","15 000 Franken"], a: 2 },
        { q: "Wann nehmen Schweizer Tierheime viele ausgesetzte Tiere auf?", o: ["Vor Weihnachten","Vor den Sommerferien","Im Frühling","Am Schulanfang"], a: 1 }
      ],
      rf: [
        { s: "Laut Studien können Tiere Stress und Einsamkeit verringern.", a: true },
        { s: "Eine Katze kann 15 bis 20 Jahre alt werden.", a: true },
        { s: "Die Mehrheit der Klasse hat ohne Bedingungen Ja gesagt.", a: false, x: "Ja, aber nur wenn die ganze Familie einverstanden ist und man es sich gut überlegt." },
        { s: "Léon findet, ein Tier ist eine Verantwortung für Jahre.", a: true }
      ],
      offen: [{ q: "Nenne zwei Argumente dafür und zwei dagegen auf Deutsch.", l: "Dafür: Verantwortung lernen, Bewegung (Hund), weniger Stress und Einsamkeit. Dagegen: hohe Kosten, Tiere leben lange (Probleme bei Lehre/Umzug), ausgesetzte Tiere." },
        { q: "Was meint Léon mit «un animal, ce n'est pas un jouet»?", l: "Ein Tier ist kein Spielzeug, das man weglegen kann; man trägt jahrelang Verantwortung." },
        { q: "Écris en français ton avis : Tu es pour ou contre ? Pourquoi ? (deux phrases)", l: "Zum Beispiel: Je suis pour, parce qu'un animal apprend à être responsable. Mais ça coûte cher." }] }
  });

  F("mv-vacances", "fados", "audio", "Les vacances", "Maya erzählt von ihren Sommerferien.", {
    1: { vor: "Wohin gehst du gern in die Ferien?",
      text: "Cet été, je vais en vacances au Tessin avec ma famille. Nous allons à Locarno. Nous partons en train. Là-bas, il fait chaud et il y a du soleil. Je vais nager dans le lac Majeur. Je vais aussi manger beaucoup de glaces. Ma glace préférée, c'est la glace à la fraise. Nous restons deux semaines. J'adore les vacances !",
      wort: [["les vacances","die Ferien"],["partir","abreisen"],["il fait chaud","es ist heiss"],["nager","schwimmen"],["la glace","das Glacé"],["rester","bleiben"]],
      mc: [
        { q: "Wohin fährt Maya in die Ferien?", o: ["Nach Locarno","Nach Genf","Nach Paris"], a: 0 },
        { q: "Womit reist die Familie?", o: ["Mit dem Auto","Mit dem Zug","Mit dem Flugzeug"], a: 1 },
        { q: "Was ist Mayas Lieblingsglacé?", o: ["Schokolade","Vanille","Erdbeere"], a: 2 }
      ],
      rf: [
        { s: "Im Tessin ist es heiss.", a: true },
        { s: "Maya bleibt eine Woche.", a: false, x: "«deux semaines» – zwei Wochen." },
        { s: "Maya schwimmt im Lago Maggiore.", a: true }
      ],
      offen: [{ q: "Wie heisst «die Ferien» auf Französisch?", l: "les vacances" }] },
    2: { vor: "Was war dein schönstes Ferienerlebnis?",
      text: "L'été dernier, je suis partie pour la première fois sans mes parents ! Avec mon amie Chloé, nous avons fait un camp de vacances au bord de la mer, en Bretagne, dans l'ouest de la France. Le voyage était long : d'abord le train jusqu'à Paris, puis un autre train jusqu'à Saint-Malo.\nAu camp, il y avait quarante jeunes de France, de Belgique et de Suisse. Le matin, nous avons fait de la voile. C'était difficile au début, mais après trois jours, je savais diriger le bateau toute seule ! L'après-midi, nous avons visité la région : des villages, des châteaux et des plages immenses.\nLe meilleur moment ? La dernière soirée : nous avons fait un grand feu sur la plage et nous avons chanté jusqu'à minuit. Le pire moment ? Le premier jour, j'ai eu le mal de mer et j'ai vomi dans le bateau. Heureusement, ça n'est pas revenu.",
      wort: [["pour la première fois","zum ersten Mal"],["le camp de vacances","das Ferienlager"],["au bord de la mer","am Meer"],["faire de la voile","segeln"],["diriger","steuern"],["le feu","das Feuer"],["le mal de mer","die Seekrankheit"]],
      mc: [
        { q: "Mit wem ist Maya in die Ferien gefahren?", o: ["Mit ihren Eltern","Mit ihrer Freundin Chloé","Mit ihrer Klasse","Allein"], a: 1 },
        { q: "Wo war das Ferienlager?", o: ["In der Bretagne","In Paris","In Belgien","Im Tessin"], a: 0 },
        { q: "Was haben die Jugendlichen am Morgen gemacht?", o: ["Geschwommen","Gesegelt","Gewandert","Besichtigungen"], a: 1 },
        { q: "Was war der schlimmste Moment?", o: ["Der lange Weg","Seekrank im Boot","Ein Sturm","Heimweh"], a: 1 }
      ],
      rf: [
        { s: "Maya musste in Paris umsteigen.", a: true },
        { s: "Im Lager waren nur Jugendliche aus der Schweiz.", a: false, x: "Auch aus Frankreich und Belgien." },
        { s: "Nach drei Tagen konnte Maya das Boot allein steuern.", a: true },
        { s: "Maya war jeden Tag seekrank.", a: false, x: "Nur am ersten Tag, danach nicht mehr." }
      ],
      offen: [{ q: "Was war der beste Moment für Maya? Antworte auf Deutsch.", l: "Der letzte Abend mit einem grossen Feuer am Strand und Singen bis Mitternacht." },
        { q: "Schreibe auf Französisch: «Ich bin zum ersten Mal ohne meine Eltern verreist.»", l: "Je suis parti(e) pour la première fois sans mes parents." }] },
    3: { vor: "Ferien und Umwelt: Wie kann man reisen, ohne der Umwelt stark zu schaden?",
      text: "Cette année, ma famille a pris une décision qui a surpris tous nos amis : pour nos vacances d'été, nous ne prenons pas l'avion. Depuis des années, nous partions toujours en Grèce ou en Espagne. Mais en classe, j'ai fait un exposé sur le climat et j'ai calculé qu'un aller-retour en avion pour quatre personnes jusqu'en Grèce produit plus de deux tonnes de CO2. Ça représente presque la moitié de ce que notre voiture produit en un an.\nJ'ai montré mes résultats à mes parents. Mon père a d'abord dit : « Les vacances, c'est pour se reposer, pas pour se sentir coupable. » Mais ma mère a trouvé l'idée intéressante, et finalement, nous avons trouvé un compromis : des vacances en train en Italie.\nLe voyage a duré neuf heures au lieu de deux, mais c'était déjà une partie des vacances : nous avons joué aux cartes, regardé les paysages des Alpes et mangé un pique-nique. Nous avons passé une semaine dans les Cinque Terre et une semaine à Florence.\nBien sûr, il y a eu des inconvénients : les billets de train étaient presque aussi chers que l'avion, et à Florence, il faisait trente-huit degrés. Mais tout le monde a aimé l'expérience. Même mon père a avoué : « C'était différent, mais c'était bien. » L'année prochaine, nous voulons découvrir la Provence, toujours en train.",
      wort: [["prendre une décision","einen Entscheid fällen"],["l'exposé","der Vortrag"],["calculer","berechnen"],["la moitié","die Hälfte"],["se sentir coupable","sich schuldig fühlen"],["le compromis","der Kompromiss"],["le paysage","die Landschaft"],["l'inconvénient","der Nachteil"]],
      mc: [
        { q: "Was ist an den diesjährigen Ferien anders?", o: ["Sie bleiben zu Hause","Sie fliegen nicht","Sie reisen ohne Eltern","Sie gehen campen"], a: 1 },
        { q: "Was hat Maya im Vortrag berechnet?", o: ["Die Kosten der Ferien","Den CO2-Ausstoss eines Flugs nach Griechenland","Die Reisezeit","Die Temperatur in Florenz"], a: 1 },
        { q: "Wie hat der Vater zuerst reagiert?", o: ["Begeistert","Skeptisch: Ferien sind zum Erholen","Wütend","Gleichgültig"], a: 1 },
        { q: "Welcher Nachteil wird genannt?", o: ["Der Zug war zu voll","Die Zugbillette waren fast so teuer wie der Flug","Die Hotels waren schlecht","Es hat geregnet"], a: 1 }
      ],
      rf: [
        { s: "Früher machte die Familie oft Ferien in Griechenland oder Spanien.", a: true },
        { s: "Die Zugreise dauerte zwei Stunden.", a: false, x: "Neun Stunden statt zwei mit dem Flugzeug." },
        { s: "Die Familie war eine Woche in den Cinque Terre und eine Woche in Florenz.", a: true },
        { s: "Nächstes Jahr wollen sie wieder fliegen.", a: false, x: "Sie wollen mit dem Zug in die Provence." }
      ],
      offen: [{ q: "Erkläre den Kompromiss der Familie auf Deutsch.", l: "Sie machen trotzdem Ferien im Süden (Italien), aber mit dem Zug statt mit dem Flugzeug." },
        { q: "Warum war die lange Zugfahrt für die Familie kein Problem?", l: "Die Reise wurde Teil der Ferien: Karten spielen, Alpenlandschaft anschauen, Picknick." },
        { q: "Écris en français : Pour mes prochaines vacances, je voudrais aller … en …", l: "Zum Beispiel: Pour mes prochaines vacances, je voudrais aller en Italie en train." }] }
  });

  F("mv-ecole", "fados", "audio", "Mon école", "Inès stellt ihre Schule in Genf vor.", {
    1: { vor: "Welche Schulfächer kennst du auf Französisch?",
      text: "Je m'appelle Inès et je vais au cycle d'orientation à Genève. Mon école est grande : il y a sept cents élèves. Ma classe a vingt élèves. J'ai beaucoup de matières : le français, les maths, l'allemand, l'anglais, la géographie et le sport. Ma matière préférée, c'est l'anglais. Je n'aime pas l'allemand, c'est difficile ! Mon professeur de maths est très sympa.",
      wort: [["le cycle d'orientation","die Oberstufe (Genf)"],["l'élève","der Schüler, die Schülerin"],["la matière","das Schulfach"],["difficile","schwierig"],["sympa","nett"]],
      mc: [
        { q: "Wo geht Inès zur Schule?", o: ["In Genf","In Lausanne","In Zürich"], a: 0 },
        { q: "Wie viele Schüler hat Inès' Klasse?", o: ["20","70","700"], a: 0 },
        { q: "Was ist Inès' Lieblingsfach?", o: ["Deutsch","Englisch","Mathematik"], a: 1 }
      ],
      rf: [
        { s: "Die Schule hat 700 Schülerinnen und Schüler.", a: true },
        { s: "Inès findet Deutsch einfach.", a: false, x: "«C'est difficile !»" },
        { s: "Der Mathelehrer ist nett.", a: true }
      ],
      offen: [{ q: "Wie heisst dein Lieblingsfach auf Französisch?", l: "Zum Beispiel: Ma matière préférée, c'est le sport." }] },
    2: { vor: "Was gefällt dir an deiner Schule, was nicht?",
      text: "Dans mon école, il y a des choses que j'aime et d'autres que je n'aime pas.\nCe que j'aime : le bâtiment est moderne, avec une grande bibliothèque et une cafétéria où on peut acheter des sandwiches et des salades pas chers. Le mercredi après-midi, il y a des activités : moi, je fais partie du club de théâtre. En juin, nous allons jouer une pièce devant les parents.\nCe que je n'aime pas : les journées sont longues. Le mardi, je commence à huit heures et je finis à seize heures cinquante. Et il y a beaucoup d'examens. La semaine dernière, nous en avons eu trois : en maths, en allemand et en histoire !\nUne autre règle que je trouve injuste : les téléphones sont interdits dans tout le bâtiment, même pendant la pause. Si un prof voit ton téléphone, il le garde jusqu'au soir.",
      wort: [["le bâtiment","das Gebäude"],["la bibliothèque","die Bibliothek"],["faire partie de","dazugehören"],["la pièce de théâtre","das Theaterstück"],["l'examen","die Prüfung"],["la règle","die Regel"],["injuste","ungerecht"],["garder","behalten"]],
      mc: [
        { q: "Was macht Inès am Mittwochnachmittag?", o: ["Sport","Theater","Musik","Nichts"], a: 1 },
        { q: "Wann endet der Unterricht am Dienstag?", o: ["15.50 Uhr","16.50 Uhr","17.15 Uhr","12.00 Uhr"], a: 1 },
        { q: "Wie viele Prüfungen hatte Inès letzte Woche?", o: ["Eine","Zwei","Drei","Vier"], a: 2 },
        { q: "Welche Regel findet Inès ungerecht?", o: ["Kein Essen im Schulzimmer","Handyverbot im ganzen Gebäude","Pflicht für das Theater","Keine Pausen"], a: 1 }
      ],
      rf: [
        { s: "Das Schulgebäude ist modern.", a: true },
        { s: "In der Cafeteria ist das Essen teuer.", a: false, x: "Die Sandwiches und Salate sind «pas chers» – nicht teuer." },
        { s: "Die Theatergruppe spielt im Juni vor den Eltern.", a: true },
        { s: "Wenn ein Lehrer ein Handy sieht, nimmt er es bis am Abend.", a: true }
      ],
      offen: [{ q: "Nenne zwei Dinge, die Inès an der Schule gefallen (auf Deutsch).", l: "Das moderne Gebäude mit Bibliothek, die günstige Cafeteria, der Theaterclub." },
        { q: "Was bedeutet «Ce que je n'aime pas»?", l: "Was ich nicht mag" }] },
    3: { vor: "Sollen Handys in der Schule verboten sein? Was denkst du?",
      text: "Depuis la rentrée, une nouvelle règle est en vigueur dans les cycles d'orientation de Genève : les téléphones portables doivent rester éteints et rangés dans le sac pendant toute la journée, même pendant les pauses. La direction de mon école explique que cette mesure doit améliorer la concentration et diminuer le harcèlement sur les réseaux sociaux.\nAu début, presque tous les élèves étaient contre. Nous avions l'impression d'être traités comme des enfants. Certains parents aussi ont protesté : ils veulent pouvoir joindre leurs enfants en cas d'urgence. L'école a répondu que les parents peuvent toujours appeler le secrétariat.\nAprès trois mois, je dois reconnaître que les choses ont changé. Pendant les pauses, les gens se parlent à nouveau. On joue au ping-pong ou aux cartes dans la cour, ce qui n'arrivait presque jamais avant. Un sondage dans l'école montre que soixante pour cent des élèves trouvent maintenant que l'ambiance est meilleure.\nPourtant, tout n'est pas parfait. Pour certains travaux, nous aurions besoin d'Internet, et il n'y a pas assez d'ordinateurs pour tout le monde. Et pour les élèves qui ont de longs trajets en bus, c'est compliqué de prévenir leurs parents s'ils ratent le bus. Mon avis personnel ? La règle est utile, mais il faudrait des exceptions pour le travail en classe.",
      wort: [["la rentrée","der Schulbeginn"],["être en vigueur","in Kraft sein"],["éteint","ausgeschaltet"],["la direction","die Schulleitung"],["le harcèlement","das Mobbing, die Belästigung"],["joindre","erreichen"],["reconnaître","zugeben, anerkennen"],["le sondage","die Umfrage"],["prévenir","benachrichtigen"]],
      mc: [
        { q: "Was verlangt die neue Regel?", o: ["Handys nur in der Pause","Handys den ganzen Tag ausgeschaltet in der Tasche","Handys beim Eingang abgeben","Handys nur für den Unterricht"], a: 1 },
        { q: "Welche zwei Ziele nennt die Schulleitung?", o: ["Weniger Kosten und mehr Ruhe","Bessere Konzentration und weniger Mobbing in sozialen Netzwerken","Bessere Noten und mehr Sport","Mehr Lesen und weniger Lärm"], a: 1 },
        { q: "Was hat sich nach drei Monaten in den Pausen verändert?", o: ["Es ist ruhiger","Die Schüler sprechen und spielen wieder miteinander","Die Pausen sind kürzer","Es gibt mehr Streit"], a: 1 },
        { q: "Was schlägt Inès vor?", o: ["Die Regel abschaffen","Ausnahmen für Arbeiten im Unterricht","Mehr Strafen","Handys auch im Bus verbieten"], a: 1 }
      ],
      rf: [
        { s: "Am Anfang waren fast alle Schülerinnen und Schüler gegen die Regel.", a: true },
        { s: "Eltern können ihre Kinder im Notfall über das Sekretariat erreichen.", a: true },
        { s: "Laut Umfrage finden 40 % die Stimmung besser.", a: false, x: "60 Prozent." },
        { s: "Es gibt genug Computer für alle.", a: false, x: "«il n'y a pas assez d'ordinateurs»." }
      ],
      offen: [{ q: "Nenne zwei Probleme der Regel, die Inès erwähnt (auf Deutsch).", l: "Für gewisse Arbeiten bräuchte man Internet und es gibt zu wenig Computer; Schüler mit langem Busweg können die Eltern nicht benachrichtigen, wenn sie den Bus verpassen." },
        { q: "Erkläre, warum einige Schüler sich «wie Kinder behandelt» fühlten.", l: "Weil sie das Handy nicht einmal in der Pause benutzen dürfen und man ihnen nicht zutraut, selbst vernünftig damit umzugehen." },
        { q: "Écris ton avis en français : Les portables à l'école, oui ou non ? (deux phrases)", l: "Zum Beispiel: Je suis pour l'interdiction pendant les cours. Mais pendant la pause, on devrait pouvoir utiliser son portable." }] }
  });

  F("mv-amis", "fados", "audio", "Mes amis", "Sami erzählt von seinen Freunden.", {
    1: { vor: "Wie ist dein bester Freund oder deine beste Freundin?",
      text: "Mon meilleur ami s'appelle Jonas. Il a quinze ans, comme moi. Il est blond et il porte des lunettes. Il est drôle et gentil. Nous sommes dans la même classe. Après l'école, nous jouons aux jeux vidéo ou nous allons au skatepark. Jonas aime la pizza et le hip-hop. Moi aussi ! Nous sommes amis depuis l'école enfantine.",
      wort: [["le meilleur ami","der beste Freund"],["blond","blond"],["les lunettes","die Brille"],["gentil","nett, lieb"],["la même classe","die gleiche Klasse"],["l'école enfantine","der Kindergarten"]],
      mc: [
        { q: "Wie heisst Samis bester Freund?", o: ["Jonas","Sami","Noah"], a: 0 },
        { q: "Was trägt Jonas?", o: ["Eine Mütze","Eine Brille","Eine Zahnspange"], a: 1 },
        { q: "Seit wann sind sie Freunde?", o: ["Seit dem Kindergarten","Seit letztem Jahr","Seit den Ferien"], a: 0 }
      ],
      rf: [
        { s: "Jonas ist 15 Jahre alt.", a: true },
        { s: "Sie gehen in verschiedene Klassen.", a: false, x: "«Nous sommes dans la même classe.»" },
        { s: "Beide mögen Hip-Hop.", a: true }
      ],
      offen: [{ q: "Beschreibe einen Freund auf Französisch: Wie ist er/sie?", l: "Zum Beispiel: Mon amie est drôle et sportive." }] },
    2: { vor: "Was macht eine gute Freundschaft aus?",
      text: "Pour moi, un bon ami, c'est quelqu'un qui est là quand ça ne va pas. L'année dernière, j'ai eu une période difficile : mes parents se sont séparés et j'avais de mauvaises notes. Je ne voulais parler à personne. Mais Jonas a remarqué que quelque chose n'allait pas. Un soir, il est venu chez moi avec deux pizzas et il a dit : « Tu n'es pas obligé de parler. On mange et on regarde un film. »\nCe soir-là, finalement, je lui ai tout raconté. Il m'a écouté sans me juger. Après, il m'a aidé à réviser pour les examens de maths, parce qu'il est très fort dans cette matière.\nBien sûr, on se dispute aussi parfois. Une fois, il a raconté un de mes secrets à une autre personne. J'étais très fâché, et nous ne nous sommes pas parlé pendant une semaine. Puis il s'est excusé, et j'ai accepté ses excuses. Une vraie amitié, ça survit à ce genre de problème.",
      wort: [["quand ça ne va pas","wenn es nicht gut geht"],["se séparer","sich trennen"],["remarquer","bemerken"],["juger","verurteilen"],["réviser","repetieren, lernen"],["se disputer","streiten"],["fâché","wütend"],["s'excuser","sich entschuldigen"]],
      mc: [
        { q: "Was ist letztes Jahr bei Sami passiert?", o: ["Er ist umgezogen","Seine Eltern haben sich getrennt","Er war krank","Er hat die Schule gewechselt"], a: 1 },
        { q: "Was hat Jonas an jenem Abend mitgebracht?", o: ["Einen Film","Zwei Pizzas","Ein Geschenk","Hausaufgaben"], a: 1 },
        { q: "Wobei hat Jonas Sami geholfen?", o: ["Beim Lernen für Mathe","Beim Umzug","Bei den Eltern","Beim Sport"], a: 0 },
        { q: "Warum war Sami einmal wütend auf Jonas?", o: ["Jonas kam zu spät","Jonas hat ein Geheimnis weitererzählt","Jonas hat seine Pizza gegessen","Jonas hat ihn ausgelacht"], a: 1 }
      ],
      rf: [
        { s: "Sami wollte am Anfang mit niemandem reden.", a: true },
        { s: "Jonas hat Sami gezwungen, alles zu erzählen.", a: false, x: "«Tu n'es pas obligé de parler.»" },
        { s: "Jonas ist stark in Mathematik.", a: true },
        { s: "Nach dem Streit haben sie nie mehr miteinander gesprochen.", a: false, x: "Nach einer Woche entschuldigte sich Jonas." }
      ],
      offen: [{ q: "Was ist für Sami ein guter Freund? Antworte auf Deutsch.", l: "Jemand, der da ist, wenn es einem nicht gut geht." },
        { q: "Was bedeutet «Il m'a écouté sans me juger»?", l: "Er hat mir zugehört, ohne mich zu verurteilen." }] },
    3: { vor: "Freundschaften online und offline: Was ist anders?",
      text: "On dit souvent que les jeunes d'aujourd'hui n'ont plus de vrais amis, seulement des « followers ». Je ne suis pas d'accord, mais je pense que les réseaux sociaux ont changé nos amitiés.\nPar exemple, j'ai un ami, Matteo, que je n'ai jamais vu en vrai. Nous nous sommes rencontrés il y a deux ans sur un jeu en ligne. Il habite au Tessin. Nous parlons presque tous les jours, en français, parce qu'il l'apprend à l'école et il veut s'améliorer. Il me corrige aussi quand je fais des fautes en italien. Est-ce que c'est un vrai ami ? Pour moi, oui. Il connaît mes problèmes, et moi les siens.\nMais il y a aussi des dangers. Sur Internet, on ne sait jamais vraiment qui est de l'autre côté. Au début, mes parents étaient très méfiants. Ils m'ont dit de ne jamais donner mon adresse et de ne jamais accepter de rencontre seul. Ils avaient raison : un copain de ma classe a été contacté par un adulte qui se faisait passer pour un ado.\nCet été, Matteo et moi, nous allons enfin nous rencontrer. Mais pas n'importe comment : nos deux familles vont passer un week-end ensemble à Lugano. Mes parents ont déjà parlé avec les siens par vidéo. Je suis très curieux de voir si notre amitié est la même dans la vraie vie.",
      wort: [["en vrai","in echt"],["rencontrer","treffen, kennenlernen"],["les siens","seine (Leute, Probleme)"],["méfiant","misstrauisch"],["la rencontre","das Treffen"],["se faire passer pour","sich ausgeben als"],["pas n'importe comment","nicht irgendwie"],["curieux","gespannt, neugierig"]],
      mc: [
        { q: "Wie hat Sami Matteo kennengelernt?", o: ["In den Ferien","In einem Online-Spiel","In der Schule","Im Sportclub"], a: 1 },
        { q: "Warum sprechen sie Französisch?", o: ["Matteo will sein Französisch verbessern","Sami spricht kein Italienisch","Das Spiel ist auf Französisch","Matteos Eltern wollen es"], a: 0 },
        { q: "Was haben Samis Eltern verlangt?", o: ["Den Kontakt sofort abbrechen","Nie die Adresse geben und sich nie allein treffen","Nur auf Deutsch schreiben","Jeden Chat zeigen"], a: 1 },
        { q: "Wie werden sich Sami und Matteo treffen?", o: ["Allein in Zürich","Bei einem Wochenende der beiden Familien in Lugano","An einem Gaming-Turnier","Gar nicht"], a: 1 }
      ],
      rf: [
        { s: "Sami findet, Jugendliche haben heute keine echten Freunde mehr.", a: false, x: "«Je ne suis pas d'accord.»" },
        { s: "Matteo korrigiert Samis Italienisch.", a: true },
        { s: "Ein Klassenkamerad wurde von einem Erwachsenen kontaktiert, der sich als Jugendlicher ausgab.", a: true },
        { s: "Die Eltern haben noch nie miteinander gesprochen.", a: false, x: "Sie haben schon per Video gesprochen." }
      ],
      offen: [{ q: "Warum ist Matteo für Sami ein «echter» Freund? Antworte auf Deutsch.", l: "Sie sprechen fast täglich, helfen sich gegenseitig mit der Sprache und kennen die Probleme des anderen." },
        { q: "Nenne zwei Sicherheitsregeln aus dem Text für Online-Freundschaften.", l: "Nie die Adresse geben; nie allein ein Treffen annehmen (Eltern einbeziehen)." },
        { q: "Écris en français : Comment est-ce que tu as rencontré ton meilleur ami ou ta meilleure amie ?", l: "Zum Beispiel: J'ai rencontré mon meilleur ami à l'école enfantine." }] }
  });

  F("mv-hockey", "fados", "audio", "Ma passion : le hockey", "Luca spielt Eishockey im Juniorenteam.", {
    1: { vor: "Welche Sportarten sind in der Schweiz beliebt?",
      text: "Je m'appelle Luca et je joue au hockey sur glace. Je joue dans l'équipe des juniors de Lausanne. Nous avons un entraînement trois fois par semaine. Le samedi, nous avons un match. Je suis défenseur. Mon équipement est lourd : le casque, les patins, les gants et la crosse. Le hockey est rapide et un peu dangereux, mais c'est super !",
      wort: [["le hockey sur glace","das Eishockey"],["l'équipe","die Mannschaft"],["le défenseur","der Verteidiger"],["lourd","schwer"],["le casque","der Helm"],["les patins","die Schlittschuhe"],["la crosse","der Hockeystock"]],
      mc: [
        { q: "In welcher Mannschaft spielt Luca?", o: ["Bei den Junioren von Lausanne","In Genf","In Freiburg"], a: 0 },
        { q: "Wie oft trainiert Luca?", o: ["Einmal pro Woche","Dreimal pro Woche","Jeden Tag"], a: 1 },
        { q: "Auf welcher Position spielt Luca?", o: ["Torhüter","Stürmer","Verteidiger"], a: 2 }
      ],
      rf: [
        { s: "Die Matches sind am Samstag.", a: true },
        { s: "Die Ausrüstung ist leicht.", a: false, x: "«Mon équipement est lourd» – schwer." },
        { s: "Luca findet Eishockey super.", a: true }
      ],
      offen: [{ q: "Nenne zwei Teile der Ausrüstung auf Französisch.", l: "Zum Beispiel: le casque, les patins, les gants, la crosse" }] },
    2: { vor: "Wie viel Zeit investierst du in ein Hobby?",
      text: "Le hockey, c'est toute ma vie, mais ça demande beaucoup de sacrifices. Je m'entraîne quatre fois par semaine, et le week-end, il y a souvent des matchs à l'extérieur. Le mois dernier, nous avons joué à Davos : nous sommes partis à cinq heures du matin en bus et nous sommes rentrés à minuit ! Et nous avons perdu quatre à deux…\nPour l'école, ce n'est pas toujours facile. Je fais mes devoirs dans le bus ou le soir après l'entraînement. Ma mère vérifie mes notes : si elles sont trop mauvaises, je dois rater un entraînement. C'est la règle à la maison.\nCe qui me plaît le plus, c'est l'esprit d'équipe. Avec mes coéquipiers, nous sommes comme des frères. L'an prochain, je vais peut-être entrer dans une école « sport-études », où on a moins de cours pour pouvoir s'entraîner plus. Mon rêve, c'est de jouer un jour en National League.",
      wort: [["le sacrifice","das Opfer, der Verzicht"],["à l'extérieur","auswärts"],["vérifier","kontrollieren"],["rater","verpassen"],["l'esprit d'équipe","der Teamgeist"],["le coéquipier","der Teamkollege"],["sport-études","Sportschule (Sport und Schule)"]],
      mc: [
        { q: "Wo hat Lucas Team letzten Monat gespielt?", o: ["In Zürich","In Davos","In Bern","In Genf"], a: 1 },
        { q: "Wie ist das Spiel ausgegangen?", o: ["4:2 gewonnen","2:4 verloren","Unentschieden","3:1 gewonnen"], a: 1 },
        { q: "Was passiert, wenn Lucas Noten zu schlecht sind?", o: ["Er muss mit Hockey aufhören","Er muss ein Training auslassen","Er bekommt Nachhilfe","Nichts"], a: 1 },
        { q: "Was gefällt Luca am meisten?", o: ["Die Siege","Der Teamgeist","Die Reisen","Die Zuschauer"], a: 1 }
      ],
      rf: [
        { s: "Luca trainiert viermal pro Woche.", a: true },
        { s: "Luca macht seine Hausaufgaben manchmal im Bus.", a: true },
        { s: "Die Mannschaft kam um 22 Uhr aus Davos zurück.", a: false, x: "Sie kamen um Mitternacht zurück." },
        { s: "Luca träumt davon, in der National League zu spielen.", a: true }
      ],
      offen: [{ q: "Was ist eine Schule «sport-études»? Erkläre auf Deutsch.", l: "Eine Schule mit weniger Unterricht, damit man mehr trainieren kann (Sport und Schule kombiniert)." },
        { q: "Was heisst «l'esprit d'équipe»?", l: "der Teamgeist" }] },
    3: { vor: "Profisport: Welche Chancen und Risiken gibt es für Jugendliche?",
      text: "Il y a trois mois, j'ai vécu le pire moment de ma jeune carrière. Pendant un match contre Fribourg, un adversaire m'a poussé contre la bande. Je suis tombé sur l'épaule et j'ai entendu un craquement. Diagnostic : une clavicule cassée. Le médecin m'a dit : « Pas de hockey pendant au moins trois mois. »\nAu début, j'étais désespéré. C'était juste avant les sélections pour l'équipe nationale des moins de seize ans, et je savais que les entraîneurs allaient observer les joueurs. Tout ce travail pour rien, je pensais.\nMais cette pause m'a aussi appris beaucoup de choses. J'ai eu plus de temps pour l'école, et mes notes se sont améliorées, surtout en allemand. J'ai aussi découvert que j'aime analyser les matchs : avec l'accord du coach, j'ai filmé les entraînements et j'ai préparé des statistiques pour l'équipe. Le coach m'a dit que j'avais un bon « œil tactique ».\nAujourd'hui, je peux de nouveau patiner, mais je dois faire attention. Je fais de la physiothérapie deux fois par semaine pour renforcer mes muscles. Je n'ai pas été sélectionné cette année, mais il y aura d'autres occasions.\nCette expérience m'a fait réfléchir : une carrière de hockeyeur professionnel peut s'arrêter à cause d'une seule blessure. Alors, je vais faire un apprentissage, peut-être de physiothérapeute ou d'employé de commerce dans un club de sport. Le hockey restera ma passion, mais je veux avoir un plan B.",
      wort: [["l'adversaire","der Gegner"],["la bande","die Bande"],["le craquement","das Knacken"],["la clavicule","das Schlüsselbein"],["désespéré","verzweifelt"],["les sélections","die Auswahl, die Selektion"],["renforcer","stärken"],["la blessure","die Verletzung"],["le plan B","der Plan B"]],
      mc: [
        { q: "Wie hat sich Luca verletzt?", o: ["Beim Training allein","Ein Gegner stiess ihn gegen die Bande","Auf dem Weg zum Match","Beim Skifahren"], a: 1 },
        { q: "Warum war die Verletzung besonders schlimm für ihn?", o: ["Kurz vor der Selektion für die U16-Nationalmannschaft","Kurz vor den Ferien","Vor einer Prüfung","Vor dem Final"], a: 0 },
        { q: "Was hat Luca während der Pause entdeckt?", o: ["Er analysiert gern Spiele","Er will Arzt werden","Er mag Fussball lieber","Er will mit Sport aufhören"], a: 0 },
        { q: "Warum will Luca eine Lehre machen?", o: ["Seine Eltern zwingen ihn","Eine Profikarriere kann durch eine Verletzung enden","Er mag Hockey nicht mehr","Er wurde aus dem Team geworfen"], a: 1 }
      ],
      rf: [
        { s: "Luca hatte ein gebrochenes Schlüsselbein.", a: true },
        { s: "Lucas Noten wurden während der Pause schlechter.", a: false, x: "Sie wurden besser, vor allem in Deutsch." },
        { s: "Luca wurde dieses Jahr für die Nationalmannschaft ausgewählt.", a: false, x: "«Je n'ai pas été sélectionné cette année.»" },
        { s: "Luca macht zweimal pro Woche Physiotherapie.", a: true }
      ],
      offen: [{ q: "Was hat Luca aus seiner Verletzung gelernt? Nenne zwei Punkte auf Deutsch.", l: "Mehr Zeit für die Schule (bessere Noten); er hat sein Talent für Spielanalyse entdeckt; eine Karriere kann schnell enden, darum braucht er einen Plan B." },
        { q: "Erkläre den Ausdruck «avoir un plan B» in Lucas Situation.", l: "Eine zweite Möglichkeit haben: eine Berufslehre, falls die Hockeykarriere nicht klappt." },
        { q: "Écris en français : Quel est ton sport préféré et pourquoi ?", l: "Zum Beispiel: Mon sport préféré, c'est le basket, parce que c'est rapide." }] }
  });
  // ======================= HÖREN · LE MONDE DU TRAVAIL =======================
  F("mt-cuisinier", "ftravail", "audio", "Apprenti cuisinier", "Kevin macht eine Lehre als Koch in Montreux.", {
    1: { vor: "Was macht ein Koch den ganzen Tag?",
      text: "Bonjour, je m'appelle Kevin. J'ai dix-sept ans. Je suis apprenti cuisinier dans un hôtel à Montreux. L'apprentissage dure trois ans. Je commence à huit heures. D'abord, je coupe les légumes. Après, je prépare les sauces. À midi, il y a beaucoup de clients. C'est stressant ! J'aime mon métier, parce que j'adore cuisiner.",
      wort: [["l'apprenti","der Lehrling"],["le cuisinier","der Koch"],["couper","schneiden"],["les légumes","das Gemüse"],["stressant","stressig"]],
      mc: [
        { q: "Wo arbeitet Kevin?", o: ["In einem Hotel in Montreux","In einer Bäckerei","In einem Spital"], a: 0 },
        { q: "Wie lange dauert die Lehre?", o: ["Zwei Jahre","Drei Jahre","Vier Jahre"], a: 1 },
        { q: "Was macht Kevin zuerst?", o: ["Er schneidet Gemüse","Er macht Saucen","Er putzt"], a: 0 }
      ],
      rf: [
        { s: "Kevin ist 17 Jahre alt.", a: true },
        { s: "Am Mittag ist es ruhig.", a: false, x: "Es hat viele Gäste, es ist stressig." },
        { s: "Kevin kocht sehr gern.", a: true }
      ],
      offen: [{ q: "Wie heisst «der Lehrling» auf Französisch?", l: "l'apprenti" }] },
    2: { vor: "Welche Vor- und Nachteile hat der Beruf Koch/Köchin?",
      text: "Je suis en deuxième année d'apprentissage de cuisinier dans un grand hôtel à Montreux. Mes horaires sont un peu spéciaux : je travaille souvent de dix heures à quatorze heures, puis de dix-sept heures à vingt-deux heures. Entre les deux, j'ai une pause de trois heures. Je travaille aussi le week-end, mais j'ai deux jours de congé pendant la semaine.\nUn jour par semaine, je vais à l'école professionnelle à Vevey. Là, j'apprends la théorie : l'hygiène, la nutrition, le calcul des prix et aussi un peu d'anglais.\nCe que j'aime, c'est le travail en équipe et la créativité. Le mois dernier, le chef m'a permis de créer un dessert pour la carte : une mousse aux framboises avec du basilic. Les clients l'ont adorée ! Ce que j'aime moins, c'est la chaleur dans la cuisine en été et le stress quand il y a deux cents repas à servir.",
      wort: [["les horaires","die Arbeitszeiten"],["le jour de congé","der freie Tag"],["l'école professionnelle","die Berufsschule"],["l'hygiène","die Hygiene"],["permettre","erlauben"],["la framboise","die Himbeere"],["la chaleur","die Hitze"]],
      mc: [
        { q: "Im wievielten Lehrjahr ist Kevin?", o: ["Im ersten","Im zweiten","Im dritten","Im vierten"], a: 1 },
        { q: "Wie lange ist seine Pause zwischen Mittag und Abend?", o: ["Eine Stunde","Zwei Stunden","Drei Stunden","Vier Stunden"], a: 2 },
        { q: "Wo besucht Kevin die Berufsschule?", o: ["In Montreux","In Vevey","In Lausanne","In Genf"], a: 1 },
        { q: "Was hat Kevin kreiert?", o: ["Eine Suppe","Ein Dessert mit Himbeeren und Basilikum","Eine Pizza","Eine Sauce"], a: 1 }
      ],
      rf: [
        { s: "Kevin arbeitet auch am Wochenende.", a: true },
        { s: "Kevin hat keinen freien Tag in der Woche.", a: false, x: "Er hat zwei freie Tage unter der Woche." },
        { s: "In der Berufsschule lernt Kevin auch etwas Englisch.", a: true },
        { s: "Kevin mag die Hitze in der Küche im Sommer.", a: false, x: "Das mag er weniger." }
      ],
      offen: [{ q: "Was gefällt Kevin an seinem Beruf? Nenne zwei Dinge auf Deutsch.", l: "Die Teamarbeit und die Kreativität." },
        { q: "Was bedeutet «Les clients l'ont adorée»?", l: "Die Gäste haben sie (die Mousse) geliebt." }] },
    3: { vor: "Was passiert in einer grossen Hotelküche, wenn etwas schiefgeht?",
      text: "Samedi dernier, nous avions un mariage de cent quatre-vingts personnes à l'hôtel. Toute l'équipe était sous pression depuis le matin. Le menu était prévu depuis des semaines : une entrée de saumon fumé, un filet de bœuf avec des légumes de saison, et un gâteau de mariage à trois étages.\nÀ seize heures, catastrophe : le frigo de la chambre froide est tombé en panne. Personne ne l'a remarqué tout de suite, et quand mon collègue est entré, il faisait déjà douze degrés à l'intérieur. Pour des raisons d'hygiène, le chef a décidé de jeter tout le saumon. C'est la règle : si la chaîne du froid est interrompue, on ne prend aucun risque.\nIl fallait trouver une solution en deux heures. Le chef a appelé un fournisseur, mais il n'avait plus de saumon. Alors, il a changé l'entrée : une soupe froide de petits pois à la menthe, avec des croûtons. Moi, j'étais responsable des croûtons et de la décoration. Mes mains tremblaient, mais j'ai réussi.\nLe soir, la mariée est venue en cuisine pour nous remercier. Elle a dit que la soupe était son plat préféré. Personne n'a su qu'il y avait eu un problème. Ce jour-là, j'ai compris deux choses : dans une cuisine, il faut savoir improviser, et l'hygiène est plus importante que tout.",
      wort: [["sous pression","unter Druck"],["le saumon fumé","der Räucherlachs"],["la chambre froide","der Kühlraum"],["tomber en panne","ausfallen"],["jeter","wegwerfen"],["la chaîne du froid","die Kühlkette"],["le fournisseur","der Lieferant"],["trembler","zittern"],["improviser","improvisieren"]],
      mc: [
        { q: "Was für ein Anlass war am Samstag?", o: ["Ein Geburtstag","Eine Hochzeit mit 180 Personen","Ein Firmenfest","Ein Kongress"], a: 1 },
        { q: "Was ist um 16 Uhr passiert?", o: ["Der Strom fiel aus","Der Kühlraum ist ausgefallen","Ein Koch wurde krank","Der Lieferant kam nicht"], a: 1 },
        { q: "Warum wurde der Lachs weggeworfen?", o: ["Er schmeckte schlecht","Die Kühlkette war unterbrochen, aus Hygienegründen","Er war verbrannt","Die Braut wollte keinen Fisch"], a: 1 },
        { q: "Was war Kevins Aufgabe für die neue Vorspeise?", o: ["Die Suppe kochen","Die Croûtons und die Dekoration","Den Lieferanten anrufen","Die Gäste informieren"], a: 1 }
      ],
      rf: [
        { s: "Im Kühlraum war es schon 12 Grad.", a: true },
        { s: "Der Lieferant konnte neuen Lachs liefern.", a: false, x: "Er hatte keinen Lachs mehr." },
        { s: "Die neue Vorspeise war eine kalte Erbsensuppe mit Minze.", a: true },
        { s: "Die Gäste haben bemerkt, dass es ein Problem gab.", a: false, x: "«Personne n'a su qu'il y avait eu un problème.»" }
      ],
      offen: [{ q: "Welche zwei Dinge hat Kevin an diesem Tag gelernt? Antworte auf Deutsch.", l: "In der Küche muss man improvisieren können, und Hygiene ist wichtiger als alles andere." },
        { q: "Erkläre auf Deutsch, was «la chaîne du froid» ist und warum sie wichtig ist.", l: "Die Kühlkette: Lebensmittel müssen ohne Unterbruch gekühlt bleiben; sonst können sich Bakterien vermehren und Gäste krank werden." },
        { q: "Écris en français : Le frigo est tombé en panne. Qu'est-ce qu'on fait ? (une phrase)", l: "Zum Beispiel: On jette les produits et on cherche une autre solution." }] }
  });

  F("mt-coiffeuse", "ftravail", "audio", "Apprentie coiffeuse", "Lina erzählt von ihrer Lehre als Coiffeuse.", {
    1: { vor: "Was braucht eine Coiffeuse für ihre Arbeit?",
      text: "Salut ! Je m'appelle Lina et je suis apprentie coiffeuse à Neuchâtel. J'aime beaucoup mon travail. Je lave les cheveux des clients. Je fais aussi des brushings. Le mercredi, je coupe les cheveux d'une poupée pour m'entraîner. Les clients sont gentils. Je suis debout toute la journée, alors j'ai souvent mal aux pieds.",
      wort: [["la coiffeuse","die Coiffeuse"],["laver","waschen"],["les cheveux","die Haare"],["la poupée","die Puppe (hier: Übungskopf)"],["s'entraîner","üben"],["être debout","stehen"]],
      mc: [
        { q: "Wo macht Lina ihre Lehre?", o: ["In Neuchâtel","In Genf","In Sion"], a: 0 },
        { q: "Woran übt Lina am Mittwoch?", o: ["An ihrer Mutter","An einem Übungskopf","An einer Kollegin"], a: 1 },
        { q: "Was tut Lina oft weh?", o: ["Der Rücken","Die Füsse","Der Kopf"], a: 1 }
      ],
      rf: [
        { s: "Lina wäscht den Kundinnen und Kunden die Haare.", a: true },
        { s: "Lina sitzt den ganzen Tag.", a: false, x: "Sie steht den ganzen Tag." },
        { s: "Die Kundschaft ist nett.", a: true }
      ],
      offen: [{ q: "Wie heisst «die Haare» auf Französisch?", l: "les cheveux" }] },
    2: { vor: "Was macht eine gute Coiffeuse aus? Nur die Technik?",
      text: "Dans mon métier, la technique est importante, mais le contact avec les clients l'est encore plus. Les gens viennent souvent chez le coiffeur pour se détendre et pour parler. Certaines clientes me racontent toute leur vie !\nAu début de mon apprentissage, j'étais très timide. Je ne savais pas quoi dire. Ma patronne m'a conseillé de poser des questions simples : « Vous avez des projets pour le week-end ? » ou « Vous partez en vacances bientôt ? ». Maintenant, c'est plus facile.\nIl faut aussi bien écouter. Une fois, une cliente m'a demandé de couper « juste un peu ». J'ai coupé cinq centimètres, mais pour elle, « un peu », c'était un centimètre ! Elle n'était pas contente. Depuis, je montre toujours avec mes doigts combien je vais couper avant de commencer.\nL'apprentissage dure trois ans. Après, je voudrais me spécialiser dans les coiffures de mariage.",
      wort: [["le contact","der Kontakt"],["se détendre","sich entspannen"],["timide","schüchtern"],["la patronne","die Chefin"],["poser des questions","Fragen stellen"],["les doigts","die Finger"],["se spécialiser","sich spezialisieren"]],
      mc: [
        { q: "Was ist laut Lina noch wichtiger als die Technik?", o: ["Schnell arbeiten","Der Kontakt mit der Kundschaft","Teure Produkte","Gute Werbung"], a: 1 },
        { q: "Wie war Lina am Anfang der Lehre?", o: ["Sehr gesprächig","Sehr schüchtern","Ungeduldig","Unordentlich"], a: 1 },
        { q: "Was ist mit der unzufriedenen Kundin passiert?", o: ["Lina hat die falsche Farbe gemacht","Lina hat zu viel abgeschnitten","Lina war zu spät","Lina hat zu viel geredet"], a: 1 },
        { q: "Worauf möchte sich Lina spezialisieren?", o: ["Auf Herrenschnitte","Auf Hochzeitsfrisuren","Auf Haarfarben","Auf Kinderfrisuren"], a: 1 }
      ],
      rf: [
        { s: "Viele Leute kommen zum Coiffeur, um sich zu entspannen und zu plaudern.", a: true },
        { s: "Die Chefin hat Lina geraten, einfache Fragen zu stellen.", a: true },
        { s: "Für die Kundin bedeutete «ein bisschen» fünf Zentimeter.", a: false, x: "Für sie war es ein Zentimeter; Lina schnitt fünf." },
        { s: "Die Lehre dauert vier Jahre.", a: false, x: "Drei Jahre." }
      ],
      offen: [{ q: "Was macht Lina heute immer, bevor sie schneidet? Antworte auf Deutsch.", l: "Sie zeigt mit den Fingern, wie viel sie schneiden wird." },
        { q: "Schreibe eine Frage auf Französisch, die man einer Kundin stellen kann.", l: "Zum Beispiel: Vous avez des projets pour le week-end ? / Vous partez en vacances bientôt ?" }] },
    3: { vor: "Welche Gesundheitsrisiken gibt es in Berufen, in denen man mit Chemie arbeitet?",
      text: "On pense souvent que le métier de coiffeuse est facile et propre. En réalité, c'est un métier physique et il y a aussi des risques pour la santé. Pendant ma première année, j'ai eu un gros problème : mes mains étaient rouges, sèches et elles me faisaient mal. Le médecin a diagnostiqué un eczéma de contact, causé par l'eau, les shampoings et surtout les produits de coloration.\nPendant quelques semaines, j'ai eu peur de devoir arrêter mon apprentissage. Ma patronne a été très compréhensive. Ensemble, nous avons changé plusieurs choses : maintenant, je porte toujours des gants pour laver les cheveux et pour les colorations. Après le travail, j'utilise une crème spéciale. Et le salon a choisi des produits avec moins de substances chimiques.\nÀ l'école professionnelle, nous avons appris que beaucoup d'apprenties coiffeuses ont ce problème. C'est même une des raisons pour lesquelles certaines abandonnent le métier. Mais avec une bonne protection, on peut éviter la plupart des problèmes. Il faut aussi faire attention au dos : nous sommes debout huit heures par jour, souvent penchées. J'ai appris à régler la hauteur des chaises des clients pour ne pas me faire mal.\nAujourd'hui, mes mains vont beaucoup mieux. Je suis en troisième année et je prépare mon examen final. Mon conseil aux futures apprenties : protégez votre corps dès le premier jour, parce que vous allez travailler avec lui pendant toute votre carrière.",
      wort: [["propre","sauber"],["sec, sèche","trocken"],["l'eczéma de contact","das Kontaktekzem"],["la coloration","das Färben, die Haarfarbe"],["compréhensif, -ive","verständnisvoll"],["abandonner","aufgeben"],["penché","vornübergebeugt"],["régler la hauteur","die Höhe einstellen"]],
      mc: [
        { q: "Welches Problem hatte Lina im ersten Lehrjahr?", o: ["Rückenschmerzen","Ein Kontaktekzem an den Händen","Eine Allergie gegen Tiere","Kopfschmerzen"], a: 1 },
        { q: "Was hat das Ekzem vor allem verursacht?", o: ["Kaltes Wetter","Wasser, Shampoos und vor allem Haarfarben","Die Scheren","Zu wenig Schlaf"], a: 1 },
        { q: "Was hat der Salon geändert?", o: ["Weniger Kundinnen","Produkte mit weniger Chemie","Kürzere Arbeitszeiten","Neue Scheren"], a: 1 },
        { q: "Wie schützt Lina ihren Rücken?", o: ["Sie macht Sport","Sie stellt die Höhe der Kundenstühle ein","Sie sitzt beim Arbeiten","Sie trägt ein Korsett"], a: 1 }
      ],
      rf: [
        { s: "Lina hatte Angst, die Lehre abbrechen zu müssen.", a: true },
        { s: "Die Chefin hatte kein Verständnis.", a: false, x: "Sie war sehr verständnisvoll («très compréhensive»)." },
        { s: "Hautprobleme sind ein Grund, warum manche Lernende den Beruf aufgeben.", a: true },
        { s: "Lina ist im zweiten Lehrjahr.", a: false, x: "Sie ist im dritten Jahr und bereitet die Abschlussprüfung vor." }
      ],
      offen: [{ q: "Nenne drei Massnahmen gegen die Hautprobleme auf Deutsch.", l: "Handschuhe tragen (Haare waschen, Färben), nach der Arbeit eine Spezialcreme, Produkte mit weniger Chemie." },
        { q: "Erkläre Linas Rat an zukünftige Lernende in eigenen Worten.", l: "Man soll den eigenen Körper von Anfang an schützen, weil man ihn das ganze Berufsleben lang braucht." },
        { q: "Écris en français : Pour protéger mes mains, je porte …", l: "Pour protéger mes mains, je porte des gants." }] }
  });

  F("mt-electricien", "ftravail", "audio", "Installateur-électricien", "Arben arbeitet auf Baustellen als Elektroinstallateur in Ausbildung.", {
    1: { vor: "Wo braucht es überall Elektrizität?",
      text: "Je m'appelle Arben. Je suis apprenti installateur-électricien à Sion. Mon apprentissage dure quatre ans. Je travaille souvent sur des chantiers. J'installe des câbles, des prises et des lampes. Il faut être précis et prudent, parce que l'électricité est dangereuse. Je porte des chaussures de sécurité et un casque. J'aime travailler dehors et avec mes mains.",
      wort: [["le chantier","die Baustelle"],["le câble","das Kabel"],["la prise","die Steckdose"],["précis","genau"],["prudent","vorsichtig"],["dangereux","gefährlich"]],
      mc: [
        { q: "Wie lange dauert Arbens Lehre?", o: ["Drei Jahre","Vier Jahre","Zwei Jahre"], a: 1 },
        { q: "Was installiert Arben?", o: ["Kabel, Steckdosen und Lampen","Fenster","Heizungen"], a: 0 },
        { q: "Warum muss man vorsichtig sein?", o: ["Strom ist gefährlich","Der Chef ist streng","Es ist teuer"], a: 0 }
      ],
      rf: [
        { s: "Arben arbeitet oft auf Baustellen.", a: true },
        { s: "Arben trägt keine Schutzkleidung.", a: false, x: "Er trägt Sicherheitsschuhe und einen Helm." },
        { s: "Arben arbeitet gern mit den Händen.", a: true }
      ],
      offen: [{ q: "Was heisst «la prise»?", l: "die Steckdose" }] },
    2: { vor: "Elektroinstallateur/in oder Montage-Elektriker/in: Kennst du den Unterschied?",
      text: "Avant de choisir mon métier, j'ai fait des stages comme électricien de montage et comme installateur-électricien. Les deux métiers se ressemblent, mais il y a des différences. L'apprentissage d'électricien de montage dure trois ans. On installe surtout les câbles et les appareils. L'installateur-électricien, c'est quatre ans. On apprend aussi à contrôler les installations, à chercher les pannes et à lire des plans compliqués. Comme j'étais bon en maths, j'ai choisi la formation de quatre ans.\nUne journée typique commence à sept heures sur le chantier. Cette semaine, nous travaillons dans un nouvel immeuble de vingt appartements. Je pose les câbles dans les murs avant que les peintres arrivent. L'après-midi, j'aide mon formateur à installer le tableau électrique.\nLe plus important, c'est la sécurité. Avant de toucher un câble, on coupe toujours le courant et on vérifie avec un appareil de mesure. Mon formateur répète toujours : « Le courant ne pardonne pas. »",
      wort: [["se ressembler","sich ähneln"],["l'appareil","das Gerät"],["la panne","die Störung, der Defekt"],["le plan","der Plan"],["l'immeuble","das Mehrfamilienhaus"],["le formateur","der Berufsbildner"],["le tableau électrique","der Sicherungskasten"],["couper le courant","den Strom abschalten"]],
      mc: [
        { q: "Wie lange dauert die Lehre als Montage-Elektriker?", o: ["Zwei Jahre","Drei Jahre","Vier Jahre","Fünf Jahre"], a: 1 },
        { q: "Warum hat Arben die vierjährige Ausbildung gewählt?", o: ["Weil sie besser bezahlt ist","Weil er gut in Mathe war","Weil sein Vater es wollte","Weil es keine andere Stelle gab"], a: 1 },
        { q: "Wo arbeitet Arben diese Woche?", o: ["In einer Fabrik","In einem neuen Wohnhaus mit 20 Wohnungen","In einer Schule","In einem Spital"], a: 1 },
        { q: "Was macht man immer, bevor man ein Kabel berührt?", o: ["Handschuhe anziehen","Den Strom abschalten und mit einem Messgerät prüfen","Den Chef anrufen","Ein Foto machen"], a: 1 }
      ],
      rf: [
        { s: "Arben hat zwei Schnupperlehren gemacht.", a: true },
        { s: "Elektroinstallateure lernen auch, Störungen zu suchen.", a: true },
        { s: "Arben legt die Kabel, nachdem die Maler fertig sind.", a: false, x: "Bevor die Maler kommen." },
        { s: "Der Arbeitstag auf der Baustelle beginnt um 8 Uhr.", a: false, x: "Um 7 Uhr." }
      ],
      offen: [{ q: "Was bedeutet der Satz «Le courant ne pardonne pas»?", l: "Der Strom verzeiht nicht: Ein Fehler kann lebensgefährlich sein." },
        { q: "Nenne einen Unterschied zwischen den beiden Berufen auf Deutsch.", l: "Elektroinstallateur: 4 Jahre, lernt zusätzlich Installationen kontrollieren, Störungen suchen und komplizierte Pläne lesen; Montage-Elektriker: 3 Jahre, vor allem Kabel und Geräte installieren." }] },
    3: { vor: "Wie verändert die Energiewende (Solaranlagen, Elektroautos) die Arbeit von Elektrikerinnen und Elektrikern?",
      text: "Quand mon grand-père était électricien, il installait surtout des lampes et des prises. Aujourd'hui, notre métier a beaucoup changé, et c'est en grande partie à cause de la transition énergétique.\nDe plus en plus de propriétaires installent des panneaux solaires sur leur toit. Mais produire de l'électricité ne suffit pas : il faut la stocker dans des batteries, la distribuer dans la maison et, parfois, la renvoyer dans le réseau. Tout ça, c'est nous qui l'installons. Et avec les voitures électriques, beaucoup de gens veulent une borne de recharge dans leur garage. Ce n'est pas juste une prise : il faut calculer si l'installation de la maison supporte la puissance nécessaire.\nIl y a aussi les maisons intelligentes. Avec une application, on peut contrôler le chauffage, les stores et les lampes depuis son téléphone. Pour installer ces systèmes, il faut des connaissances en informatique. Dans mon entreprise, nous avons des formations régulières, parce que la technique change très vite.\nLe problème, c'est qu'il manque des électriciens en Suisse. Beaucoup d'entreprises cherchent du personnel et refusent même des commandes. Pour les jeunes, c'est une bonne nouvelle : après l'apprentissage, on trouve facilement du travail, et il existe beaucoup de possibilités de formation continue, jusqu'au brevet ou même à la haute école spécialisée.\nPour moi, c'est un métier d'avenir : sans électriciens, pas de transition énergétique.",
      wort: [["la transition énergétique","die Energiewende"],["le propriétaire","der Eigentümer"],["les panneaux solaires","die Solarpanels"],["stocker","speichern"],["le réseau","das Stromnetz"],["la borne de recharge","die Ladestation"],["la puissance","die Leistung"],["manquer","fehlen"],["la formation continue","die Weiterbildung"]],
      mc: [
        { q: "Was installierte Arbens Grossvater vor allem?", o: ["Solaranlagen","Lampen und Steckdosen","Ladestationen","Computer"], a: 1 },
        { q: "Warum ist eine Ladestation mehr als eine Steckdose?", o: ["Sie ist grösser","Man muss berechnen, ob die Hausinstallation die Leistung aushält","Sie braucht eine App","Sie ist teurer"], a: 1 },
        { q: "Was braucht man für «intelligente Häuser»?", o: ["Kenntnisse in Informatik","Einen Führerschein","Kenntnisse in Chemie","Eine Lehre als Maler"], a: 0 },
        { q: "Welches Problem gibt es in der Schweiz?", o: ["Zu viele Elektriker","Es fehlen Elektriker","Zu wenig Aufträge","Zu hohe Strompreise"], a: 1 }
      ],
      rf: [
        { s: "Elektriker installieren auch Batterien für Solarstrom.", a: true },
        { s: "Arbens Firma bietet keine Weiterbildungen an.", a: false, x: "Es gibt regelmässige Weiterbildungen." },
        { s: "Manche Firmen lehnen Aufträge ab, weil Personal fehlt.", a: true },
        { s: "Nach der Lehre ist es schwierig, Arbeit zu finden.", a: false, x: "Man findet leicht Arbeit." }
      ],
      offen: [{ q: "Nennt Arben drei neue Aufgaben von Elektrikerinnen und Elektrikern (auf Deutsch).", l: "Solaranlagen mit Batterien anschliessen, Ladestationen für Elektroautos installieren, Smart-Home-Systeme einrichten." },
        { q: "Erkläre den letzten Satz: «sans électriciens, pas de transition énergétique».", l: "Ohne Elektriker kann niemand Solaranlagen, Batterien und Ladestationen installieren; die Energiewende wäre also nicht möglich." },
        { q: "Écris en français : Je trouve ce métier intéressant parce que …", l: "Zum Beispiel: Je trouve ce métier intéressant parce qu'on travaille pour l'environnement." }] }
  });

  F("mt-mpa", "ftravail", "audio", "Assistante médicale", "Jessica arbeitet in einer Arztpraxis.", {
    1: { vor: "Was macht eine MPA (medizinische Praxisassistentin)?",
      text: "Bonjour, je suis Jessica. Je suis apprentie assistante médicale dans un cabinet à Bienne. Le matin, j'ouvre le cabinet et je réponds au téléphone. Je donne des rendez-vous aux patients. Je fais aussi des prises de sang et des radios. J'aime aider les gens. Il faut être calme et gentille, parce que les patients sont souvent malades ou inquiets.",
      wort: [["le cabinet","die Praxis"],["répondre au téléphone","das Telefon beantworten"],["le patient","der Patient"],["la prise de sang","die Blutentnahme"],["inquiet","besorgt"]],
      mc: [
        { q: "Wo arbeitet Jessica?", o: ["In einer Arztpraxis in Biel","In einem Spital in Bern","In einer Apotheke"], a: 0 },
        { q: "Was macht Jessica am Morgen?", o: ["Sie öffnet die Praxis und beantwortet Anrufe","Sie operiert","Sie putzt"], a: 0 },
        { q: "Wie muss eine MPA sein?", o: ["Ruhig und freundlich","Schnell und laut","Streng"], a: 0 }
      ],
      rf: [
        { s: "Jessica vergibt Termine.", a: true },
        { s: "Jessica macht keine Blutentnahmen.", a: false, x: "Sie macht «des prises de sang»." },
        { s: "Jessica hilft gern Menschen.", a: true }
      ],
      offen: [{ q: "Was heisst «le cabinet» in diesem Text?", l: "die Arztpraxis" }] },
    2: { vor: "Welche Aufgaben in einer Arztpraxis sind medizinisch, welche administrativ?",
      text: "Le métier d'assistante médicale est très varié. Je fais trois types de travail. D'abord, l'administration : je m'occupe de l'agenda, j'accueille les patients, je prépare les factures pour les assurances maladie. Ensuite, le laboratoire : j'analyse le sang et l'urine. Et enfin, les soins : je fais des pansements, des injections et des radiographies.\nAu début, j'avais peur des prises de sang. La première fois, mes mains tremblaient et j'ai dû piquer deux fois. Heureusement, le patient était très patient ! Aujourd'hui, j'en fais plus de dix par jour.\nCe qui est difficile, c'est le secret médical. Je connais les maladies de beaucoup de gens de ma ville, mais je ne peux en parler à personne, même pas à ma famille. Une fois, une voisine m'a demandé pourquoi son mari venait si souvent chez le médecin. J'ai répondu : « Je ne peux pas vous le dire, il faut lui demander. »\nL'apprentissage dure trois ans et après, on peut se spécialiser, par exemple dans la radiologie.",
      wort: [["varié","abwechslungsreich"],["accueillir","empfangen"],["la facture","die Rechnung"],["l'assurance maladie","die Krankenkasse"],["le pansement","der Verband"],["piquer","stechen"],["le secret médical","die ärztliche Schweigepflicht"]],
      mc: [
        { q: "Welche drei Arbeitsbereiche nennt Jessica?", o: ["Verwaltung, Labor, Behandlungen","Putzen, Kochen, Telefonieren","Operationen, Verwaltung, Verkauf","Labor, Apotheke, Empfang"], a: 0 },
        { q: "Was ist bei Jessicas erster Blutentnahme passiert?", o: ["Der Patient ist ohnmächtig geworden","Sie musste zweimal stechen","Sie hat es nicht geschafft","Alles ging perfekt"], a: 1 },
        { q: "Wie viele Blutentnahmen macht Jessica heute pro Tag?", o: ["Etwa zwei","Mehr als zehn","Keine","Fünfzig"], a: 1 },
        { q: "Was antwortete Jessica der Nachbarin?", o: ["Sie erzählte alles","Sie könne es nicht sagen, sie solle ihren Mann fragen","Sie rief den Arzt","Sie lachte"], a: 1 }
      ],
      rf: [
        { s: "Jessica erstellt Rechnungen für die Krankenkassen.", a: true },
        { s: "Jessica macht auch Röntgenbilder.", a: true },
        { s: "Jessica darf mit ihrer Familie über die Patienten sprechen.", a: false, x: "Wegen der Schweigepflicht nicht einmal mit der Familie." },
        { s: "Die Lehre dauert vier Jahre.", a: false, x: "Drei Jahre." }
      ],
      offen: [{ q: "Was ist «le secret médical»? Erkläre auf Deutsch.", l: "Die ärztliche Schweigepflicht: Man darf mit niemandem über die Krankheiten der Patienten sprechen." },
        { q: "Nenne zwei Behandlungen, die Jessica macht, auf Französisch.", l: "des pansements, des injections, des radiographies (prises de sang)" }] },
    3: { vor: "Was tut man in einer Praxis, wenn ein Notfall eintrifft?",
      text: "Mardi matin, il y avait beaucoup de monde dans la salle d'attente. Vers dix heures, un homme d'environ soixante ans est entré. Il était très pâle, il transpirait et il se tenait la poitrine. Il a dit qu'il avait une forte douleur qui allait jusque dans le bras gauche.\nPendant ma formation, nous avons appris que ces signes peuvent indiquer un infarctus. Je n'ai pas attendu : je l'ai fait asseoir tout de suite dans une salle de traitement et j'ai appelé le médecin, qui était avec un autre patient. Pendant ce temps, ma collègue a fait un électrocardiogramme. Le résultat a confirmé nos craintes. Le médecin a donné un médicament et a demandé d'appeler le cent quarante-quatre.\nL'ambulance est arrivée en huit minutes. Pendant l'attente, je suis restée à côté du patient. Il avait très peur et il voulait appeler sa femme. Je l'ai fait pour lui, avec des mots calmes pour ne pas l'inquiéter trop.\nEnsuite, il a fallu continuer comme si de rien n'était : la salle d'attente était pleine, et certains patients étaient fâchés à cause du retard. Ce n'était pas facile de rester aimable.\nDeux semaines plus tard, le patient est revenu au cabinet avec une boîte de chocolats. Il nous a dit que les médecins de l'hôpital lui avaient expliqué que chaque minute avait compté. Ce jour-là, j'ai compris pourquoi notre formation est si importante.",
      wort: [["la salle d'attente","das Wartezimmer"],["pâle","bleich"],["transpirer","schwitzen"],["la poitrine","die Brust"],["l'infarctus","der Herzinfarkt"],["l'électrocardiogramme (ECG)","das EKG"],["les craintes","die Befürchtungen"],["comme si de rien n'était","als ob nichts gewesen wäre"]],
      mc: [
        { q: "Welche Anzeichen hatte der Mann?", o: ["Fieber und Husten","Bleich, schwitzend, Schmerzen in der Brust bis in den linken Arm","Kopfweh und Schwindel","Bauchschmerzen"], a: 1 },
        { q: "Was hat Jessica zuerst gemacht?", o: ["Den Mann warten lassen","Den Mann sofort in einen Behandlungsraum gebracht und den Arzt gerufen","Seine Frau angerufen","Ein Röntgenbild gemacht"], a: 1 },
        { q: "Wie schnell kam der Krankenwagen?", o: ["In 3 Minuten","In 8 Minuten","In 18 Minuten","In einer halben Stunde"], a: 1 },
        { q: "Was war danach schwierig für Jessica?", o: ["Freundlich zu bleiben, obwohl Patienten wegen der Verspätung wütend waren","Die Rechnung zu schreiben","Den Arzt zu finden","Nach Hause zu gehen"], a: 0 }
      ],
      rf: [
        { s: "Der Mann war etwa 60 Jahre alt.", a: true },
        { s: "Das EKG hat die Befürchtungen bestätigt.", a: true },
        { s: "Jessica liess den Patienten allein, um weiterzuarbeiten.", a: false, x: "Sie blieb während des Wartens bei ihm." },
        { s: "Der Patient kam später mit Blumen zurück.", a: false, x: "Mit einer Schachtel Pralinen." }
      ],
      offen: [{ q: "Warum war es richtig, dass Jessica nicht gewartet hat? Antworte auf Deutsch.", l: "Bei einem Herzinfarkt zählt jede Minute; schnelles Handeln kann Leben retten." },
        { q: "Wie hat Jessica dem Patienten geholfen, ausser medizinisch?", l: "Sie blieb bei ihm, beruhigte ihn und rief für ihn seine Frau an, mit ruhigen Worten." },
        { q: "Écris en français : En cas d'urgence, on appelle le …", l: "En cas d'urgence, on appelle le 144 (cent quarante-quatre)." }] }
  });

  F("mt-logistique", "ftravail", "audio", "Logisticien", "Dario arbeitet im Lager eines Onlineshops.", {
    1: { vor: "Was passiert mit einem Paket, bevor es zu dir nach Hause kommt?",
      text: "Salut, je m'appelle Dario. Je suis apprenti logisticien dans un grand entrepôt près de Lausanne. Ici, il y a des milliers de produits. Je reçois les marchandises. Je contrôle les colis. Je range les produits sur les étagères. Je conduis aussi un chariot élévateur. C'est un travail physique, mais j'aime bouger.",
      wort: [["le logisticien","der Logistiker"],["l'entrepôt","das Lager"],["la marchandise","die Ware"],["ranger","einräumen"],["l'étagère","das Regal"],["le chariot élévateur","der Gabelstapler"]],
      mc: [
        { q: "Wo arbeitet Dario?", o: ["In einem grossen Lager","In einem Laden","In einem Büro"], a: 0 },
        { q: "Was fährt Dario?", o: ["Einen Lastwagen","Einen Gabelstapler","Einen Bus"], a: 1 },
        { q: "Wie ist die Arbeit?", o: ["Körperlich","Sehr ruhig","Nur am Computer"], a: 0 }
      ],
      rf: [
        { s: "Im Lager gibt es Tausende von Produkten.", a: true },
        { s: "Dario kontrolliert die Pakete.", a: true },
        { s: "Dario bewegt sich nicht gern.", a: false, x: "«J'aime bouger.»" }
      ],
      offen: [{ q: "Was heisst «l'entrepôt»?", l: "das Lager" }] },
    2: { vor: "Wie funktioniert ein grosses Lager für einen Onlineshop?",
      text: "Je travaille dans l'entrepôt d'un magasin en ligne qui vend des articles de sport. Chaque jour, des camions arrivent avec des palettes. Ma première tâche, c'est la réception : je compare la livraison avec le bon de commande et je scanne chaque carton. S'il manque quelque chose ou si un carton est abîmé, je le note dans le système.\nEnsuite, je range les produits. Chaque place sur les étagères a un code, et l'ordinateur me dit où mettre chaque article. L'après-midi, je prépare les commandes des clients : avec un scanner à la main, je vais chercher les articles dans l'entrepôt. En une journée, je marche parfois quinze kilomètres !\nPour conduire le chariot élévateur, il faut un permis spécial. Je l'ai passé l'année dernière, à dix-sept ans. J'en suis fier. La période la plus stressante, c'est avant Noël et pendant le « Black Friday » : nous préparons trois fois plus de commandes que d'habitude.",
      wort: [["la palette","die Palette"],["la réception","der Wareneingang"],["le bon de commande","der Bestellschein"],["abîmé","beschädigt"],["préparer les commandes","Bestellungen rüsten"],["le permis","der Ausweis, die Bewilligung"],["être fier","stolz sein"]],
      mc: [
        { q: "Was verkauft der Onlineshop?", o: ["Kleider","Sportartikel","Elektronik","Lebensmittel"], a: 1 },
        { q: "Was macht Dario beim Wareneingang?", o: ["Er vergleicht die Lieferung mit dem Bestellschein und scannt jeden Karton","Er packt Geschenke ein","Er fährt Lastwagen","Er schreibt Rechnungen"], a: 0 },
        { q: "Wie viele Kilometer läuft Dario manchmal an einem Tag?", o: ["5","10","15","25"], a: 2 },
        { q: "Wann ist es am stressigsten?", o: ["Im Sommer","Vor Weihnachten und am Black Friday","Am Montag","In den Ferien"], a: 1 }
      ],
      rf: [
        { s: "Jeder Platz im Regal hat einen Code.", a: true },
        { s: "Beschädigte Kartons wirft Dario einfach weg.", a: false, x: "Er notiert es im System." },
        { s: "Für den Gabelstapler braucht man einen speziellen Ausweis.", a: true },
        { s: "Vor Weihnachten gibt es doppelt so viele Bestellungen.", a: false, x: "Dreimal so viele." }
      ],
      offen: [{ q: "Was zeigt der Computer Dario beim Einräumen? Antworte auf Deutsch.", l: "Wo er jeden Artikel hinlegen soll (welcher Regalplatz)." },
        { q: "Worauf ist Dario stolz?", l: "Dass er letztes Jahr mit 17 den Gabelstaplerausweis bestanden hat." }] },
    3: { vor: "Werden Roboter in Zukunft die Arbeit im Lager übernehmen?",
      text: "L'année dernière, notre entrepôt a beaucoup changé : la direction a installé un système automatique. Maintenant, des petits robots transportent les étagères jusqu'à nous. Nous ne devons plus marcher dans tout l'entrepôt pour chercher les articles : nous restons à un poste fixe, et l'article arrive devant nous. Une lumière indique quel produit prendre et dans quelle boîte le mettre.\nAu début, beaucoup de collègues avaient peur de perdre leur travail. Certains disaient : « Bientôt, les robots feront tout et on n'aura plus besoin de nous. » En réalité, personne n'a été licencié. Par contre, notre travail a changé. Nous faisons moins de travail physique, mais plus de contrôle et de surveillance. Quand un robot tombe en panne ou qu'un article est mal placé, c'est nous qui intervenons. Il faut comprendre les écrans, les messages d'erreur et parfois communiquer avec les techniciens en anglais.\nPour moi, c'est positif. Je marche moins, j'ai moins mal au dos, et j'apprends des choses nouvelles. Mais il y a aussi des inconvénients : le rythme est imposé par la machine, et parfois on a l'impression d'être une partie de la machine. Après quatre heures au même poste, c'est monotone.\nMon formateur me conseille de continuer à me former. Avec un brevet fédéral de spécialiste en logistique, je pourrais un jour gérer une équipe ou planifier les flux de marchandises. La logistique ne disparaîtra pas : elle devient simplement plus technique.",
      wort: [["le poste fixe","der feste Arbeitsplatz"],["indiquer","anzeigen"],["licencier","entlassen"],["la surveillance","die Überwachung"],["intervenir","eingreifen"],["le message d'erreur","die Fehlermeldung"],["imposé","vorgegeben"],["monotone","eintönig"],["les flux de marchandises","die Warenflüsse"]],
      mc: [
        { q: "Was machen die kleinen Roboter?", o: ["Sie fahren Lastwagen","Sie bringen die Regale zu den Mitarbeitenden","Sie verpacken Geschenke","Sie putzen das Lager"], a: 1 },
        { q: "Was befürchteten viele Kollegen?", o: ["Mehr Arbeit","Ihre Stelle zu verlieren","Unfälle","Weniger Lohn"], a: 1 },
        { q: "Wie hat sich die Arbeit verändert?", o: ["Mehr körperliche Arbeit","Weniger körperliche Arbeit, mehr Kontrolle und Überwachung","Gar nicht","Nur noch Büroarbeit"], a: 1 },
        { q: "Welcher Nachteil wird genannt?", o: ["Der Lohn ist tiefer","Das Tempo bestimmt die Maschine, die Arbeit wird eintönig","Es ist zu laut","Die Roboter sind gefährlich"], a: 1 }
      ],
      rf: [
        { s: "Wegen der Roboter wurde niemand entlassen.", a: true },
        { s: "Manchmal muss Dario mit Technikern Englisch sprechen.", a: true },
        { s: "Dario hat seit den Robotern mehr Rückenschmerzen.", a: false, x: "Er hat weniger Rückenschmerzen." },
        { s: "Laut Dario wird die Logistik verschwinden.", a: false, x: "Sie wird nur technischer." }
      ],
      offen: [{ q: "Nenne zwei Vorteile und einen Nachteil des neuen Systems für Dario.", l: "Vorteile: weniger laufen, weniger Rückenschmerzen, Neues lernen. Nachteil: Tempo von der Maschine vorgegeben, eintönig, man fühlt sich wie ein Teil der Maschine." },
        { q: "Welche Weiterbildung empfiehlt der Berufsbildner und wozu?", l: "Den eidgenössischen Fachausweis als Logistikfachmann: damit kann man ein Team leiten oder Warenflüsse planen." },
        { q: "Écris ton avis en français : Les robots au travail, c'est bien ou pas ? (deux phrases)", l: "Zum Beispiel: C'est bien, parce que le travail est moins dur. Mais c'est parfois monotone." }] }
  });

  F("mt-entretien", "ftravail", "audio", "L'entretien d'embauche", "Ein Vorstellungsgespräch für eine Lehrstelle als Kauffrau.", {
    1: { vor: "Welche Fragen stellt man in einem Vorstellungsgespräch?",
      text: "Madame Blanc : Bonjour, Alina. Asseyez-vous. Vous avez quel âge ?\nAlina : J'ai quinze ans.\nMadame Blanc : Pourquoi voulez-vous être employée de commerce ?\nAlina : J'aime travailler avec l'ordinateur et j'aime le contact avec les gens.\nMadame Blanc : Quelles langues parlez-vous ?\nAlina : Je parle allemand, albanais et un peu français et anglais.\nMadame Blanc : Très bien. Quelles sont vos qualités ?\nAlina : Je suis ponctuelle et organisée.\nMadame Blanc : Merci, Alina. Nous vous appelons la semaine prochaine.",
      wort: [["Asseyez-vous.","Setzen Sie sich."],["l'employée de commerce","die Kauffrau"],["les langues","die Sprachen"],["les qualités","die Stärken"],["ponctuel(le)","pünktlich"]],
      mc: [
        { q: "Wie alt ist Alina?", o: ["14","15","16"], a: 1 },
        { q: "Welche Lehre möchte Alina machen?", o: ["Kauffrau","Coiffeuse","Köchin"], a: 0 },
        { q: "Was sind Alinas Stärken?", o: ["Pünktlich und organisiert","Lustig und laut","Sportlich"], a: 0 }
      ],
      rf: [
        { s: "Alina spricht Albanisch.", a: true },
        { s: "Alina arbeitet nicht gern am Computer.", a: false, x: "Sie arbeitet gern mit dem Computer." },
        { s: "Frau Blanc ruft nächste Woche an.", a: true }
      ],
      offen: [{ q: "Wie sagst du auf Französisch «Ich bin pünktlich»?", l: "Je suis ponctuel(le)." }] },
    2: { vor: "Wie bereitest du dich auf ein Vorstellungsgespräch vor?",
      text: "Monsieur Rey : Bonjour, mademoiselle Krasniqi. Merci d'être venue. Vous avez trouvé facilement ?\nAlina : Oui, merci. J'ai pris le bus et je suis arrivée un peu en avance.\nMonsieur Rey : Parfait. Racontez-moi un peu : pourquoi est-ce que vous avez choisi notre entreprise ?\nAlina : J'ai visité votre site Internet. Vous travaillez avec des clients en Suisse et en France, et j'aime les langues. En plus, j'ai fait un stage de trois jours dans une banque, et le travail de bureau m'a beaucoup plu.\nMonsieur Rey : Qu'est-ce qui vous a plu exactement ?\nAlina : J'ai aidé à répondre aux e-mails des clients et à organiser des documents. J'aime quand tout est bien rangé.\nMonsieur Rey : Et vos points faibles ?\nAlina : Parfois, je suis trop perfectionniste. Je vérifie tout deux fois, alors je suis un peu lente.\nMonsieur Rey : Ce n'est pas si mal dans notre métier ! Vous avez des questions ?\nAlina : Oui. Combien d'apprentis travaillent ici, et est-ce que je pourrais changer de service pendant l'apprentissage ?\nMonsieur Rey : Nous avons quatre apprentis, et chaque année, vous travaillez dans un autre service.",
      wort: [["en avance","zu früh, vor der Zeit"],["l'entreprise","die Firma"],["le travail de bureau","die Büroarbeit"],["bien rangé","ordentlich aufgeräumt"],["le point faible","die Schwäche"],["vérifier","kontrollieren"],["le service","die Abteilung"]],
      mc: [
        { q: "Wie ist Alina zum Gespräch gekommen?", o: ["Mit dem Velo","Mit dem Bus, etwas zu früh","Mit dem Auto ihrer Mutter","Zu Fuss, zu spät"], a: 1 },
        { q: "Warum hat Alina diese Firma gewählt?", o: ["Weil sie nahe ist","Weil die Firma Kunden in der Schweiz und Frankreich hat und sie Sprachen mag","Weil ihr Vater dort arbeitet","Weil der Lohn hoch ist"], a: 1 },
        { q: "Wo hat Alina geschnuppert?", o: ["In einer Bank","In einer Versicherung","In einem Hotel","In einer Schule"], a: 0 },
        { q: "Was nennt Alina als Schwäche?", o: ["Sie ist oft zu spät","Sie ist zu perfektionistisch und darum etwas langsam","Sie spricht kein Englisch","Sie ist unordentlich"], a: 1 }
      ],
      rf: [
        { s: "Die Schnupperlehre dauerte drei Tage.", a: true },
        { s: "Alina hat keine Fragen an Herrn Rey.", a: false, x: "Sie stellt zwei Fragen." },
        { s: "In der Firma gibt es vier Lernende.", a: true },
        { s: "Während der Lehre bleibt man immer in derselben Abteilung.", a: false, x: "Jedes Jahr arbeitet man in einer anderen Abteilung." }
      ],
      offen: [{ q: "Warum ist es gut, am Ende selbst Fragen zu stellen? Antworte auf Deutsch.", l: "Man zeigt Interesse an der Firma und an der Lehrstelle und bekommt wichtige Informationen." },
        { q: "Wie sagt Alina auf Französisch, dass sie zu perfektionistisch ist?", l: "Parfois, je suis trop perfectionniste." }] },
    3: { vor: "Was kann man tun, wenn ein Gespräch nicht gut läuft oder man eine Absage bekommt?",
      text: "Voici le témoignage d'Alina, publié dans le journal de l'école.\n« J'ai envoyé vingt-trois candidatures pour une place d'apprentissage d'employée de commerce. J'ai reçu dix-huit réponses négatives, souvent sans explication. Au bout d'un moment, j'ai commencé à douter de moi. Est-ce que c'était à cause de mes notes ? De mon nom étranger ?\nMa conseillère en orientation m'a aidée à analyser la situation. Elle m'a dit d'appeler les entreprises pour demander pourquoi elles avaient refusé. J'avais peur, mais je l'ai fait. Deux entreprises m'ont répondu honnêtement : ma lettre de motivation était trop générale. J'avais écrit la même lettre pour tout le monde, et ça se voyait.\nAlors j'ai changé de stratégie. Pour chaque entreprise, j'ai écrit une lettre personnelle, avec des informations sur leurs produits et une raison précise pour laquelle je voulais travailler chez eux. J'ai aussi demandé un stage avant d'envoyer ma candidature, pour que l'entreprise puisse me connaître.\nLors de mon dernier entretien, j'étais beaucoup plus détendue. Quand le responsable m'a demandé ce que je savais de l'entreprise, j'ai pu répondre en détail. Une semaine plus tard, il m'a appelée pour m'offrir la place. J'ai pleuré de joie !\nMon conseil : ne prenez pas les refus personnellement. Demandez des retours, améliorez votre dossier, et surtout, n'abandonnez pas. »",
      wort: [["le témoignage","der Erfahrungsbericht"],["la candidature","die Bewerbung"],["douter de soi","an sich zweifeln"],["la conseillère en orientation","die Berufsberaterin"],["honnêtement","ehrlich"],["ça se voyait","das sah man"],["détendu","entspannt"],["le refus","die Absage"],["le retour","die Rückmeldung"]],
      mc: [
        { q: "Wie viele Bewerbungen hat Alina geschickt?", o: ["13","18","23","32"], a: 2 },
        { q: "Was hat die Berufsberaterin vorgeschlagen?", o: ["Einen anderen Beruf wählen","Bei den Firmen nachfragen, warum sie abgesagt haben","Bessere Noten machen","Ein Jahr warten"], a: 1 },
        { q: "Was war das Problem mit ihrem Motivationsschreiben?", o: ["Es war zu lang","Es war zu allgemein, für alle gleich","Es hatte viele Fehler","Es war auf Deutsch"], a: 1 },
        { q: "Was hat Alina zusätzlich gemacht, bevor sie sich bewarb?", o: ["Einen Sprachkurs","Eine Schnupperlehre angefragt","Ein Video gedreht","Ihre Noten verbessert"], a: 1 }
      ],
      rf: [
        { s: "Alina hat 18 Absagen bekommen.", a: true },
        { s: "Alle Firmen haben ihre Absage erklärt.", a: false, x: "Oft ohne Erklärung; nur zwei Firmen antworteten ehrlich auf ihre Nachfrage." },
        { s: "Im letzten Gespräch war Alina entspannter.", a: true },
        { s: "Alina hat die Stelle am Ende nicht bekommen.", a: false, x: "Sie bekam die Stelle angeboten." }
      ],
      offen: [{ q: "Was hat Alina an ihrer Strategie geändert? Nenne zwei Punkte auf Deutsch.", l: "Für jede Firma ein persönliches Motivationsschreiben mit Infos zur Firma und einem konkreten Grund; vor der Bewerbung eine Schnupperlehre anfragen." },
        { q: "Erkläre Alinas Rat am Schluss in eigenen Worten.", l: "Absagen nicht persönlich nehmen, Rückmeldungen einholen, die Bewerbung verbessern und nicht aufgeben." },
        { q: "Écris en français une phrase pour ta lettre de motivation : Je voudrais faire mon apprentissage chez vous parce que …", l: "Zum Beispiel: Je voudrais faire mon apprentissage chez vous parce que j'aime le contact avec les clients." }] }
  });

  F("mt-garage", "ftravail", "audio", "Au garage", "Mehdi lernt Automobil-Fachmann in einer Garage.", {
    1: { vor: "Welche Teile eines Autos kennst du?",
      text: "Je m'appelle Mehdi. Je suis apprenti dans un garage à Yverdon. Mon métier, c'est mécanicien en maintenance d'automobiles. Je change les pneus et l'huile. Je contrôle les freins et les phares. En automne, il y a beaucoup de travail, parce que les clients veulent leurs pneus d'hiver. Mes mains sont souvent sales, mais j'adore les voitures !",
      wort: [["le garage","die Garage"],["les pneus","die Reifen"],["l'huile","das Öl"],["les freins","die Bremsen"],["les phares","die Scheinwerfer"],["sale","schmutzig"]],
      mc: [
        { q: "Wo arbeitet Mehdi?", o: ["In einer Garage in Yverdon","In einer Fabrik","In einem Velogeschäft"], a: 0 },
        { q: "Was wechselt Mehdi?", o: ["Reifen und Öl","Fenster","Sitze"], a: 0 },
        { q: "Wann gibt es viel Arbeit?", o: ["Im Herbst","Im Frühling","Im Sommer"], a: 0 }
      ],
      rf: [
        { s: "Mehdi kontrolliert die Bremsen.", a: true },
        { s: "Mehdis Hände sind immer sauber.", a: false, x: "Sie sind oft schmutzig." },
        { s: "Mehdi liebt Autos.", a: true }
      ],
      offen: [{ q: "Wie heissen «die Reifen» auf Französisch?", l: "les pneus" }] },
    2: { vor: "Elektroautos: Was ändert sich für eine Garage?",
      text: "Mon apprentissage de mécanicien en maintenance d'automobiles dure trois ans. Après, je veux peut-être faire une formation de mécatronicien, qui dure quatre ans. Les mécatroniciens s'occupent surtout de l'électronique des voitures.\nAujourd'hui, une voiture moderne est presque un ordinateur sur roues. Quand un client arrive avec une lampe orange sur le tableau de bord, je branche d'abord un appareil de diagnostic. L'appareil lit les codes d'erreur et me dit où est le problème.\nAvec les voitures électriques, notre travail change aussi. Il n'y a plus de vidange d'huile, mais il faut contrôler la batterie et les câbles à haute tension. Attention : on ne peut pas travailler sur ces voitures sans formation spéciale, c'est dangereux ! Dans notre garage, seulement deux mécaniciens ont le droit de le faire. J'aimerais beaucoup suivre cette formation l'année prochaine.",
      wort: [["sur roues","auf Rädern"],["le tableau de bord","das Armaturenbrett"],["brancher","anschliessen"],["le code d'erreur","der Fehlercode"],["la vidange","der Ölwechsel"],["la haute tension","die Hochspannung"],["avoir le droit de","dürfen"]],
      mc: [
        { q: "Wie lange dauert Mehdis Lehre?", o: ["Zwei Jahre","Drei Jahre","Vier Jahre","Fünf Jahre"], a: 1 },
        { q: "Womit beschäftigen sich Mechatroniker vor allem?", o: ["Mit Karosserie","Mit der Elektronik der Autos","Mit dem Verkauf","Mit Reifen"], a: 1 },
        { q: "Was macht Mehdi bei einer orangen Warnlampe zuerst?", o: ["Er wechselt das Öl","Er schliesst ein Diagnosegerät an","Er ruft den Hersteller an","Er macht eine Probefahrt"], a: 1 },
        { q: "Was fällt bei Elektroautos weg?", o: ["Die Bremsen","Der Ölwechsel","Die Reifen","Die Lichter"], a: 1 }
      ],
      rf: [
        { s: "Ein modernes Auto ist fast ein Computer auf Rädern.", a: true },
        { s: "An Elektroautos darf jeder Mechaniker arbeiten.", a: false, x: "Nur mit spezieller Ausbildung; in der Garage dürfen es nur zwei." },
        { s: "Die Mechatroniker-Ausbildung dauert vier Jahre.", a: true },
        { s: "Mehdi will diese Spezialausbildung nicht machen.", a: false, x: "Er möchte sie nächstes Jahr machen." }
      ],
      offen: [{ q: "Warum ist die Arbeit an Elektroautos gefährlich? Antworte auf Deutsch.", l: "Wegen der Batterie und der Kabel mit Hochspannung." },
        { q: "Was liest das Diagnosegerät?", l: "Die Fehlercodes (les codes d'erreur)." }] },
    3: { vor: "Wie wichtig ist Ehrlichkeit gegenüber der Kundschaft in einem Handwerksberuf?",
      text: "La semaine dernière, une cliente âgée est venue au garage avec sa vieille voiture. Elle a dit : « Elle fait un bruit bizarre quand je freine. Un autre garage m'a dit qu'il faut changer tout le système de freins, ça coûte mille deux cents francs. Je voudrais un deuxième avis. »\nMon formateur m'a demandé de faire le diagnostic avec lui. Nous avons démonté les roues et contrôlé les disques et les plaquettes. Les plaquettes avant étaient usées, c'est vrai, mais les disques étaient encore en bon état. Il suffisait de changer les plaquettes. Prix total : deux cent quatre-vingts francs.\nLa cliente était très surprise et très reconnaissante. Elle a dit qu'elle allait recommander notre garage à toutes ses amies. Après son départ, j'ai demandé à mon formateur : « Pourquoi est-ce que l'autre garage a proposé de tout changer ? » Il a répondu qu'il ne voulait pas juger ses collègues. Parfois, un mécanicien est simplement très prudent. Mais il a ajouté une phrase que je n'oublierai pas : « Un client trompé ne revient jamais. Un client bien conseillé revient toute sa vie. »\nDans notre métier, les clients ne peuvent souvent pas contrôler ce que nous faisons. Ils doivent nous faire confiance. Pour moi, c'est une grande responsabilité, mais c'est aussi ce qui rend ce travail intéressant : on aide vraiment les gens.",
      wort: [["le bruit bizarre","das komische Geräusch"],["freiner","bremsen"],["le deuxième avis","die Zweitmeinung"],["démonter","demontieren"],["les plaquettes de frein","die Bremsbeläge"],["usé","abgenutzt"],["reconnaissant","dankbar"],["tromper","betrügen, täuschen"],["faire confiance","vertrauen"]],
      mc: [
        { q: "Warum kam die Kundin in Mehdis Garage?", o: ["Für einen Ölwechsel","Für eine Zweitmeinung zu den Bremsen","Um ein Auto zu kaufen","Wegen eines Unfalls"], a: 1 },
        { q: "Was haben Mehdi und sein Berufsbildner festgestellt?", o: ["Alles musste ersetzt werden","Nur die vorderen Bremsbeläge waren abgenutzt","Es war kein Problem","Die Reifen waren kaputt"], a: 1 },
        { q: "Wie viel kostete die Reparatur?", o: ["120 Franken","280 Franken","1200 Franken","820 Franken"], a: 1 },
        { q: "Was sagte der Berufsbildner über die andere Garage?", o: ["Sie sind Betrüger","Er wollte die Kollegen nicht verurteilen","Sie sind sehr gut","Er kennt sie nicht"], a: 1 }
      ],
      rf: [
        { s: "Die Kundin war älter.", a: true },
        { s: "Die Bremsscheiben waren noch in gutem Zustand.", a: true },
        { s: "Die Kundin war enttäuscht.", a: false, x: "Sie war überrascht und dankbar." },
        { s: "Laut Mehdi müssen Kunden ihrem Mechaniker oft vertrauen.", a: true }
      ],
      offen: [{ q: "Erkläre den Satz des Berufsbildners auf Deutsch: «Un client trompé ne revient jamais. Un client bien conseillé revient toute sa vie.»", l: "Ein betrogener Kunde kommt nie wieder; ein gut beratener Kunde kommt sein ganzes Leben lang wieder." },
        { q: "Warum ist Ehrlichkeit in diesem Beruf besonders wichtig?", l: "Die Kundschaft kann die Arbeit oft nicht selbst kontrollieren und muss dem Mechaniker vertrauen." },
        { q: "Écris en français : Ma voiture fait un bruit bizarre. Vous pouvez la contrôler ?", l: "Ma voiture fait un bruit bizarre. Vous pouvez la contrôler ?" }] }
  });

  F("mt-assc", "ftravail", "audio", "Dans un home pour personnes âgées", "Fatima macht eine Lehre als Fachfrau Gesundheit (ASSC).", {
    1: { vor: "Was braucht ein alter Mensch im Alltag?",
      text: "Bonjour, je m'appelle Fatima. Je suis apprentie assistante en soins et santé communautaire. On dit aussi ASSC. Je travaille dans un home pour personnes âgées à Fribourg. Le matin, j'aide les résidents à se laver et à s'habiller. Je sers le petit-déjeuner. Je prends la tension. L'après-midi, je joue aux cartes avec eux. Ils me racontent des histoires de leur vie.",
      wort: [["les personnes âgées","die älteren Menschen"],["le home","das Alters- und Pflegeheim"],["le résident","der Bewohner"],["se laver","sich waschen"],["la tension","der Blutdruck"]],
      mc: [
        { q: "Wo arbeitet Fatima?", o: ["In einem Altersheim","In einer Schule","In einer Apotheke"], a: 0 },
        { q: "Was misst Fatima?", o: ["Den Blutdruck","Die Grösse","Das Gewicht"], a: 0 },
        { q: "Was macht Fatima am Nachmittag?", o: ["Karten spielen","Kochen","Einkaufen"], a: 0 }
      ],
      rf: [
        { s: "Fatima hilft den Bewohnern beim Waschen.", a: true },
        { s: "Das Heim ist in Lausanne.", a: false, x: "In Freiburg." },
        { s: "Die Bewohner erzählen Geschichten aus ihrem Leben.", a: true }
      ],
      offen: [{ q: "Was heisst «les personnes âgées»?", l: "die älteren Menschen" }] },
    2: { vor: "Was ist schön und was ist schwierig, wenn man mit alten Menschen arbeitet?",
      text: "Je suis en deuxième année d'apprentissage d'ASSC. L'apprentissage dure trois ans. J'ai choisi ce métier parce que j'ai vécu avec ma grand-mère quand j'étais petite et j'ai aimé m'occuper d'elle.\nMa journée commence à sept heures. Avec l'équipe, nous faisons d'abord le « rapport » : l'infirmière nous explique comment s'est passée la nuit. Ensuite, chacun s'occupe de quatre ou cinq résidents. Je les aide pour la toilette, je prépare les médicaments sous le contrôle de l'infirmière et je note tout dans le dossier informatique.\nCe que j'aime le plus, ce sont les relations humaines. Monsieur Jordan, par exemple, a quatre-vingt-quatorze ans. Il a été pilote et il me raconte ses voyages. Ce qui est difficile, c'est quand un résident décède. La première fois, j'ai beaucoup pleuré. Mon équipe m'a soutenue et nous en avons parlé ensemble. Maintenant, je comprends que la fin de vie fait aussi partie de notre travail.",
      wort: [["vivre avec","zusammenleben mit"],["le rapport","der Rapport, die Übergabe"],["la toilette","die Körperpflege"],["sous le contrôle de","unter Aufsicht von"],["les relations humaines","die menschlichen Beziehungen"],["décéder","sterben"],["soutenir","unterstützen"]],
      mc: [
        { q: "Warum hat Fatima diesen Beruf gewählt?", o: ["Weil der Lohn gut ist","Weil sie als Kind mit ihrer Grossmutter lebte und sie gern betreute","Weil ihre Mutter Ärztin ist","Weil es nahe ist"], a: 1 },
        { q: "Was passiert beim Rapport am Morgen?", o: ["Die Pflegefachfrau erzählt, wie die Nacht war","Man frühstückt zusammen","Man putzt die Zimmer","Man plant die Ferien"], a: 0 },
        { q: "Um wie viele Bewohner kümmert sich jede Person?", o: ["Um ein bis zwei","Um vier oder fünf","Um zehn","Um zwanzig"], a: 1 },
        { q: "Was war Monsieur Jordan von Beruf?", o: ["Arzt","Pilot","Lehrer","Koch"], a: 1 }
      ],
      rf: [
        { s: "Die ASSC-Lehre dauert drei Jahre.", a: true },
        { s: "Fatima bereitet die Medikamente allein und ohne Kontrolle vor.", a: false, x: "Unter Kontrolle der Pflegefachfrau." },
        { s: "Monsieur Jordan ist 94 Jahre alt.", a: true },
        { s: "Beim ersten Todesfall hat das Team Fatima allein gelassen.", a: false, x: "Das Team hat sie unterstützt." }
      ],
      offen: [{ q: "Was gefällt Fatima am meisten an ihrem Beruf?", l: "Die menschlichen Beziehungen (der Kontakt mit den Bewohnern)." },
        { q: "Was hat Fatima über das Lebensende gelernt? Antworte auf Deutsch.", l: "Dass das Lebensende auch zu ihrer Arbeit gehört." }] },
    3: { vor: "In der Pflege fehlt Personal. Was könnte man tun, damit mehr junge Leute diesen Beruf wählen?",
      text: "On entend souvent à la radio que la Suisse manque de personnel soignant. Je le vois tous les jours dans notre home. Quand une collègue est malade, il est difficile de la remplacer, et les autres doivent travailler plus. Parfois, je n'ai que dix minutes pour aider un résident à se lever et à s'habiller, alors qu'il en faudrait vingt. Ça me frustre, parce que je n'ai pas le temps de discuter avec lui.\nPourtant, je ne regrette pas mon choix. Ce métier offre beaucoup de possibilités. Après mon CFC d'ASSC, je pourrai travailler dans un hôpital, dans les soins à domicile ou dans une clinique. Je peux aussi continuer mes études et devenir infirmière dans une école supérieure. Et on trouve du travail partout, même dans d'autres pays.\nRécemment, notre direction a pris plusieurs mesures pour garder le personnel : des horaires plus flexibles pour les parents, une crèche pour les enfants des employés et plus de temps pour la formation des apprentis. Le peuple suisse a aussi accepté une initiative pour de meilleurs soins en 2021, et les cantons investissent maintenant dans la formation.\nMais pour moi, la vraie raison de rester, ce sont les moments simples : quand Madame Rossier, qui a la maladie d'Alzheimer et ne reconnaît plus sa propre fille, me sourit et chante avec moi une chanson de son enfance. Ces moments, aucun salaire ne peut les payer.",
      wort: [["le personnel soignant","das Pflegepersonal"],["remplacer","ersetzen"],["frustrer","frustrieren"],["regretter","bereuen"],["les soins à domicile","die Spitex"],["l'école supérieure","die höhere Fachschule"],["la crèche","die Kita"],["investir","investieren"],["reconnaître","erkennen"]],
      mc: [
        { q: "Welches Problem beschreibt Fatima?", o: ["Zu viele Lernende","Es fehlt Pflegepersonal","Die Bewohner sind unfreundlich","Das Heim ist zu gross"], a: 1 },
        { q: "Was frustriert Fatima?", o: ["Der Lohn","Dass sie oft keine Zeit hat, mit den Bewohnern zu reden","Die frühen Arbeitszeiten","Die Berufsschule"], a: 1 },
        { q: "Welche Massnahme hat die Heimleitung ergriffen?", o: ["Höhere Löhne für alle","Flexiblere Arbeitszeiten für Eltern und eine Kita","Weniger Bewohner","Längere Ferien"], a: 1 },
        { q: "Was hat das Schweizer Volk 2021 angenommen?", o: ["Eine Initiative für eine bessere Pflege","Ein Gesetz gegen Pflegeheime","Höhere Krankenkassenprämien","Eine neue Spitalfinanzierung"], a: 0 }
      ],
      rf: [
        { s: "Fatima bereut ihre Berufswahl.", a: false, x: "«je ne regrette pas mon choix»." },
        { s: "Nach dem Abschluss kann Fatima auch bei der Spitex arbeiten.", a: true },
        { s: "Mit einer Weiterbildung kann sie Pflegefachfrau werden.", a: true },
        { s: "Madame Rossier erkennt ihre Tochter nicht mehr.", a: true }
      ],
      offen: [{ q: "Nenne zwei Möglichkeiten nach dem Abschluss als ASSC (auf Deutsch).", l: "Arbeit im Spital, bei der Spitex oder in einer Klinik; Weiterbildung zur Pflegefachfrau an einer höheren Fachschule; Arbeit auch im Ausland." },
        { q: "Was meint Fatima mit «Ces moments, aucun salaire ne peut les payer»?", l: "Die schönen menschlichen Momente sind wertvoller als Geld; sie sind der eigentliche Grund, warum sie im Beruf bleibt." },
        { q: "Écris en français : Je voudrais / Je ne voudrais pas travailler dans les soins parce que …", l: "Zum Beispiel: Je voudrais travailler dans les soins parce que j'aime aider les gens." }] }
  });

  F("mt-paysagiste", "ftravail", "audio", "Horticulteur-paysagiste", "Nora arbeitet als Gärtnerin, Fachrichtung Garten- und Landschaftsbau.", {
    1: { vor: "Was macht eine Landschaftsgärtnerin?",
      text: "Salut ! Je m'appelle Nora. Je fais un apprentissage d'horticultrice, orientation paysagisme. Je travaille dehors, dans des jardins. Je plante des arbres et des fleurs. Je construis des murs en pierre et des chemins. En été, il fait chaud. En hiver, il fait froid. Mais j'aime la nature et le travail physique. À la fin de la journée, je vois le résultat !",
      wort: [["l'horticultrice","die Gärtnerin"],["le paysagisme","der Garten- und Landschaftsbau"],["dehors","draussen"],["planter","pflanzen"],["le mur en pierre","die Steinmauer"],["le chemin","der Weg"]],
      mc: [
        { q: "Wo arbeitet Nora?", o: ["Draussen, in Gärten","In einem Büro","In einem Blumenladen"], a: 0 },
        { q: "Was baut Nora?", o: ["Steinmauern und Wege","Häuser","Strassen"], a: 0 },
        { q: "Was gefällt Nora am Ende des Tages?", o: ["Sie sieht das Resultat","Sie kann schlafen","Sie bekommt Geld"], a: 0 }
      ],
      rf: [
        { s: "Nora pflanzt Bäume und Blumen.", a: true },
        { s: "Nora mag körperliche Arbeit nicht.", a: false, x: "Sie mag die Natur und die körperliche Arbeit." },
        { s: "Im Winter ist es kalt bei der Arbeit.", a: true }
      ],
      offen: [{ q: "Wie heisst «draussen» auf Französisch?", l: "dehors" }] },
    2: { vor: "Welche Maschinen und Materialien braucht man im Gartenbau?",
      text: "Mon apprentissage d'horticultrice paysagiste dure trois ans. Notre entreprise crée et entretient des jardins pour des particuliers, mais aussi des parcs pour la commune.\nCe mois-ci, nous construisons un nouveau jardin pour une famille à Morges. D'abord, nous avons regardé le plan avec l'architecte paysagiste. Ensuite, avec une petite pelleteuse, nous avons préparé le terrain. J'ai le droit de conduire la pelleteuse depuis cet hiver, sous la surveillance de mon chef d'équipe. Maintenant, nous posons des dalles pour une terrasse et nous construisons un petit étang.\nÀ l'école professionnelle, nous apprenons les noms des plantes, en français et en latin. Il faut en connaître des centaines ! C'est la partie la plus difficile pour moi. Mais je fais des fiches avec des photos, et ça m'aide.\nLe printemps est la saison la plus chargée : tout le monde veut un beau jardin pour l'été.",
      wort: [["entretenir","pflegen, unterhalten"],["le particulier","die Privatperson"],["la commune","die Gemeinde"],["la pelleteuse","der Bagger"],["les dalles","die Platten"],["l'étang","der Teich"],["la fiche","die Lernkarte"],["chargé","voll, streng"]],
      mc: [
        { q: "Für wen arbeitet Noras Firma?", o: ["Nur für Privatpersonen","Für Privatpersonen und für die Gemeinde","Nur für Bauern","Nur für Hotels"], a: 1 },
        { q: "Was haben sie zuerst mit der Landschaftsarchitektin gemacht?", o: ["Pflanzen gekauft","Den Plan angeschaut","Den Teich gebaut","Bäume gefällt"], a: 1 },
        { q: "Was findet Nora in der Berufsschule am schwierigsten?", o: ["Mathematik","Die Namen der Pflanzen auf Französisch und Latein","Das Zeichnen","Den Sport"], a: 1 },
        { q: "Welche Jahreszeit ist am strengsten?", o: ["Der Winter","Der Frühling","Der Sommer","Der Herbst"], a: 1 }
      ],
      rf: [
        { s: "Nora darf seit diesem Winter den Bagger fahren.", a: true },
        { s: "Nora fährt den Bagger ganz ohne Aufsicht.", a: false, x: "Unter Aufsicht ihres Teamchefs." },
        { s: "Sie bauen eine Terrasse und einen kleinen Teich.", a: true },
        { s: "Nora lernt mit Lernkarten mit Fotos.", a: true }
      ],
      offen: [{ q: "Wie lernt Nora die Pflanzennamen? Antworte auf Deutsch.", l: "Mit Lernkarten mit Fotos." },
        { q: "Was heisst «la pelleteuse»?", l: "der Bagger" }] },
    3: { vor: "Wie können Gärten der Natur helfen, zum Beispiel Insekten und Vögeln?",
      text: "Quand j'ai commencé mon apprentissage, je pensais qu'un beau jardin, c'était une pelouse parfaitement verte, des haies bien coupées et des fleurs exotiques. Aujourd'hui, je vois les choses autrement.\nDans notre entreprise, nous proposons de plus en plus de « jardins naturels ». Au lieu d'une grande pelouse, nous semons une prairie fleurie, qu'on ne tond que deux fois par an. Nous plantons des arbustes indigènes, comme le noisetier ou le sureau, parce que les oiseaux et les insectes les connaissent et s'en nourrissent. Avec les pierres qui restent après un chantier, nous construisons des murs de pierres sèches. Les lézards et les abeilles sauvages y trouvent un abri.\nAu début, certains clients sont sceptiques. Une cliente m'a dit : « Ça a l'air un peu sauvage, non ? » C'est vrai, un jardin naturel est moins « propre ». Mais il demande moins d'eau, moins de travail et pas de produits chimiques. Au bout d'un an, la même cliente m'a envoyé des photos de papillons et d'un hérisson dans son jardin. Elle était ravie.\nLa biodiversité recule en Suisse, et les jardins privés représentent une grande surface. Si chaque propriétaire laissait un coin sauvage, cela ferait une vraie différence. Pour moi, c'est la plus belle partie de mon métier : je ne crée pas seulement de beaux jardins, je crée aussi des espaces de vie pour les animaux.",
      wort: [["la pelouse","der Rasen"],["la haie","die Hecke"],["semer","säen"],["la prairie fleurie","die Blumenwiese"],["tondre","mähen"],["indigène","einheimisch"],["le mur de pierres sèches","die Trockensteinmauer"],["le hérisson","der Igel"],["la biodiversité","die Artenvielfalt"]],
      mc: [
        { q: "Wie stellte sich Nora früher einen schönen Garten vor?", o: ["Wild und natürlich","Perfekter Rasen, geschnittene Hecken, exotische Blumen","Nur Gemüse","Nur Steine"], a: 1 },
        { q: "Wie oft wird eine Blumenwiese gemäht?", o: ["Jede Woche","Zweimal pro Jahr","Jeden Monat","Nie"], a: 1 },
        { q: "Warum pflanzt man einheimische Sträucher?", o: ["Sie sind billiger","Vögel und Insekten kennen sie und ernähren sich davon","Sie wachsen schneller","Sie brauchen keine Erde"], a: 1 },
        { q: "Was schickte die skeptische Kundin nach einem Jahr?", o: ["Eine Beschwerde","Fotos von Schmetterlingen und einem Igel","Eine Rechnung","Blumen"], a: 1 }
      ],
      rf: [
        { s: "Trockensteinmauern bieten Eidechsen und Wildbienen Unterschlupf.", a: true },
        { s: "Ein Naturgarten braucht mehr Wasser.", a: false, x: "Er braucht weniger Wasser, weniger Arbeit und keine Chemie." },
        { s: "Laut Text nimmt die Artenvielfalt in der Schweiz ab.", a: true },
        { s: "Alle Kundinnen und Kunden sind sofort begeistert.", a: false, x: "Einige sind am Anfang skeptisch." }
      ],
      offen: [{ q: "Nenne drei Elemente eines Naturgartens auf Deutsch.", l: "Blumenwiese statt Rasen, einheimische Sträucher (Haselnuss, Holunder), Trockensteinmauern." },
        { q: "Warum können private Gärten laut Nora «einen echten Unterschied» machen?", l: "Private Gärten bedecken zusammen eine grosse Fläche; wenn jeder eine wilde Ecke lässt, hilft das der Artenvielfalt." },
        { q: "Écris en français : Dans mon jardin idéal, il y a …", l: "Zum Beispiel: Dans mon jardin idéal, il y a des fleurs, un arbre et un petit étang." }] }
  });

  F("mt-stage", "ftravail", "audio", "Conseils pour le stage", "Tipps für die Schnupperlehre: eine Berufsberaterin erklärt.", {
    1: { vor: "Was ist wichtig in einer Schnupperlehre?",
      text: "Bonjour à tous ! Je suis conseillère en orientation. Voici mes conseils pour votre stage. Un : soyez à l'heure. Deux : dites bonjour à tout le monde. Trois : posez des questions. Quatre : laissez votre téléphone dans votre sac. Cinq : notez ce que vous faites chaque jour. Et le plus important : soyez motivés ! Bonne chance !",
      wort: [["le conseil","der Rat, der Tipp"],["être à l'heure","pünktlich sein"],["tout le monde","alle"],["poser des questions","Fragen stellen"],["noter","aufschreiben"]],
      mc: [
        { q: "Wer spricht?", o: ["Eine Berufsberaterin","Eine Lehrerin","Eine Chefin"], a: 0 },
        { q: "Wohin soll das Handy?", o: ["In die Tasche","Auf den Tisch","In die Hand"], a: 0 },
        { q: "Was ist am wichtigsten?", o: ["Motiviert sein","Schön angezogen sein","Viel reden"], a: 0 }
      ],
      rf: [
        { s: "Man soll pünktlich sein.", a: true },
        { s: "Man soll keine Fragen stellen.", a: false, x: "«Posez des questions» – Fragen stellen." },
        { s: "Man soll jeden Tag aufschreiben, was man macht.", a: true }
      ],
      offen: [{ q: "Wie heisst «pünktlich sein» auf Französisch?", l: "être à l'heure" }] },
    2: { vor: "Was kann in einer Schnupperlehre schiefgehen?",
      text: "Pendant le stage, vous découvrez un métier, mais l'entreprise vous découvre aussi. Souvent, les entreprises choisissent leurs futurs apprentis parmi les jeunes qui ont fait un stage chez eux. Le stage, c'est donc un peu un examen.\nPréparez-vous bien. La veille, regardez le trajet et calculez le temps. Le premier jour, arrivez dix minutes en avance. Prenez de quoi écrire et, si on vous le demande, des vêtements adaptés : des chaussures de sécurité pour un chantier, par exemple.\nPendant la journée, montrez de l'intérêt. Si vous n'avez rien à faire, ne restez pas sur votre téléphone : demandez « Est-ce que je peux vous aider ? ». Si vous ne comprenez pas quelque chose, demandez une deuxième fois. C'est mieux que de faire une erreur.\nÀ la fin du stage, remerciez votre formateur. Et demandez-lui un retour : qu'est-ce que vous avez bien fait ? Qu'est-ce que vous pouvez améliorer ? Beaucoup d'entreprises remplissent aussi une évaluation. Gardez-la pour votre dossier de candidature !",
      wort: [["découvrir","entdecken, kennenlernen"],["parmi","unter (von mehreren)"],["la veille","am Vortag"],["de quoi écrire","etwas zum Schreiben"],["adapté","passend"],["l'intérêt","das Interesse"],["remercier","danken"],["l'évaluation","die Beurteilung"]],
      mc: [
        { q: "Warum ist die Schnupperlehre «ein bisschen eine Prüfung»?", o: ["Weil es Noten gibt","Weil Firmen ihre Lernenden oft unter den Schnupperlernenden auswählen","Weil man eine Prüfung schreiben muss","Weil die Schule es verlangt"], a: 1 },
        { q: "Was soll man am Vortag machen?", o: ["Früh schlafen","Den Weg anschauen und die Zeit berechnen","Neue Kleider kaufen","Den Chef anrufen"], a: 1 },
        { q: "Was soll man tun, wenn man nichts zu tun hat?", o: ["Am Handy warten","Fragen, ob man helfen kann","Nach Hause gehen","Eine Pause machen"], a: 1 },
        { q: "Was soll man am Ende der Schnupperlehre verlangen?", o: ["Geld","Eine Rückmeldung","Ein Geschenk","Einen Lehrvertrag"], a: 1 }
      ],
      rf: [
        { s: "Man soll am ersten Tag zehn Minuten zu früh kommen.", a: true },
        { s: "Auf einer Baustelle braucht man vielleicht Sicherheitsschuhe.", a: true },
        { s: "Wenn man etwas nicht versteht, soll man nicht nochmals fragen.", a: false, x: "Lieber nochmals fragen als einen Fehler machen." },
        { s: "Die Beurteilung soll man für die Bewerbung aufbewahren.", a: true }
      ],
      offen: [{ q: "Wie fragst du auf Französisch, ob du helfen kannst?", l: "Est-ce que je peux vous aider ?" },
        { q: "Warum ist die Beurteilung nützlich? Antworte auf Deutsch.", l: "Man kann sie den Bewerbungsunterlagen beilegen." }] },
    3: { vor: "Was sagt eine Schnupperlehre über dich aus, auch wenn der Beruf nicht passt?",
      text: "Dans cette émission, nous écoutons trois jeunes qui racontent leur stage.\nYasmine, quinze ans : « J'ai fait un stage de laborantine. Je pensais que c'était mon métier de rêve, mais j'ai vite compris que ce n'était pas pour moi : on reste seul devant des machines pendant des heures, et moi, j'ai besoin de parler avec les gens. Au début, j'étais déçue. Mais ma conseillère m'a dit qu'un stage négatif est aussi utile : maintenant je sais ce que je ne veux pas. Mon prochain stage sera dans une pharmacie. »\nLeandro, seize ans : « Mon stage de menuisier a été génial. Le troisième jour, le patron m'a laissé construire un petit tabouret tout seul. À la fin de la semaine, il m'a dit que je pouvais postuler pour la place d'apprentissage. J'ai envoyé mon dossier le soir même ! »\nJulie, quinze ans : « Moi, j'ai fait une erreur. Pendant mon stage dans un bureau, je suis arrivée en retard deux jours sur cinq, parce que j'avais mal calculé les horaires de bus. Je n'ai pas prévenu, et la responsable était fâchée. Dans l'évaluation, elle a écrit que j'étais peu fiable. J'ai eu honte. Pour mon stage suivant, j'ai pris un bus plus tôt, et j'ai appelé tout de suite le jour où il y avait un problème de train. Cette fois, l'évaluation était excellente. »\nLa conseillère en orientation résume : « Chaque stage vous apprend quelque chose, sur le métier, mais aussi sur vous-mêmes. »",
      wort: [["la laborantine","die Laborantin"],["déçu(e)","enttäuscht"],["le menuisier","der Schreiner"],["le tabouret","der Hocker"],["postuler","sich bewerben"],["prévenir","Bescheid geben"],["fiable","zuverlässig"],["avoir honte","sich schämen"]],
      mc: [
        { q: "Warum passt der Beruf Laborantin nicht zu Yasmine?", o: ["Er ist zu schmutzig","Man ist stundenlang allein an Maschinen, sie braucht Kontakt","Der Lohn ist zu tief","Sie mag keine Chemie"], a: 1 },
        { q: "Wo wird Yasmine als Nächstes schnuppern?", o: ["In einem Labor","In einer Apotheke","In einer Bäckerei","In einem Spital"], a: 1 },
        { q: "Was durfte Leandro am dritten Tag machen?", o: ["Allein einen kleinen Hocker bauen","Den Chef vertreten","Mit Kunden sprechen","Früher nach Hause gehen"], a: 0 },
        { q: "Was war Julies Fehler?", o: ["Sie war unfreundlich","Sie kam zweimal zu spät, ohne Bescheid zu geben","Sie hat etwas kaputt gemacht","Sie hat ihr Handy benutzt"], a: 1 }
      ],
      rf: [
        { s: "Laut der Beraterin ist auch eine negative Schnupperlehre nützlich.", a: true },
        { s: "Leandro hat seine Bewerbung erst eine Woche später geschickt.", a: false, x: "Er schickte sie noch am selben Abend." },
        { s: "In Julies erster Beurteilung stand, dass sie wenig zuverlässig sei.", a: true },
        { s: "Julies zweite Schnupperlehre wurde schlecht beurteilt.", a: false, x: "Die Beurteilung war ausgezeichnet." }
      ],
      offen: [{ q: "Was hat Julie in ihrer zweiten Schnupperlehre anders gemacht? Antworte auf Deutsch.", l: "Sie nahm einen früheren Bus und rief sofort an, als es ein Zugproblem gab." },
        { q: "Erkläre den letzten Satz der Beraterin mit einem Beispiel aus dem Text.", l: "Jede Schnupperlehre zeigt etwas über den Beruf und über sich selbst, z. B. merkte Yasmine, dass sie Kontakt mit Menschen braucht; Julie lernte, zuverlässig zu sein." },
        { q: "Écris en français : Pendant mon stage, j'ai appris que …", l: "Zum Beispiel: Pendant mon stage, j'ai appris que j'aime travailler en équipe." }] }
  });
  // ======================= LESEN · DÉCOUVERTES (Sachtexte) =======================
  F("ld-quebec", "decouvertes", "text", "Le Québec", "Französisch spricht man auch in Kanada: Entdecke den Québec.", {
    1: { vor: "Wo auf der Welt spricht man Französisch?",
      text: "Le Québec est une province du Canada. Là-bas, on parle français ! Environ neuf millions de personnes habitent au Québec. La plus grande ville s'appelle Montréal.\n\nEn hiver, il fait très froid : souvent moins vingt degrés. Il y a beaucoup de neige. Les enfants font du hockey sur les lacs gelés.\n\nLe Québec est célèbre pour le sirop d'érable. On le mange avec des crêpes. Un plat typique, c'est la poutine : des frites avec du fromage et une sauce brune.",
      wort: [["la province","die Provinz"],["environ","ungefähr"],["gelé","gefroren"],["célèbre","berühmt"],["le sirop d'érable","der Ahornsirup"],["le plat","das Gericht"]],
      mc: [
        { q: "In welchem Land liegt der Québec?", o: ["In Kanada","In Frankreich","In den USA"], a: 0 },
        { q: "Wie heisst die grösste Stadt?", o: ["Québec","Montréal","Toronto"], a: 1 },
        { q: "Was ist Poutine?", o: ["Pommes frites mit Käse und brauner Sauce","Ein Kuchen","Eine Suppe"], a: 0 }
      ],
      rf: [
        { s: "Im Québec spricht man Französisch.", a: true },
        { s: "Im Winter ist es oft minus 20 Grad.", a: true },
        { s: "Ahornsirup isst man mit Fisch.", a: false, x: "Mit Crêpes." }
      ],
      offen: [{ q: "Wie viele Menschen leben ungefähr im Québec?", l: "Etwa neun Millionen." }] },
    2: { vor: "Warum spricht man in Kanada Französisch? Hast du eine Idee?",
      text: "Le Québec se trouve dans l'est du Canada. C'est la seule province où le français est la seule langue officielle. Pourquoi ? Au 17e siècle, des colons français sont arrivés en Amérique du Nord et ont fondé la Nouvelle-France. En 1763, après une guerre, la région est devenue britannique. Mais les habitants ont gardé leur langue et leur culture.\n\nAujourd'hui, environ neuf millions de personnes vivent au Québec. Le français du Québec est un peu différent du français de France ou de Suisse. Par exemple, on dit « magasiner » pour faire du shopping, et « bienvenue » pour répondre à « merci ». Le week-end s'appelle la « fin de semaine ».\n\nLe Québec est célèbre pour sa nature : forêts immenses, milliers de lacs et animaux sauvages comme l'orignal et l'ours noir. Plus de soixante-dix pour cent du sirop d'érable du monde vient d'ici. Au printemps, les familles vont à la « cabane à sucre » pour manger des plats traditionnels avec du sirop.",
      wort: [["la langue officielle","die Amtssprache"],["le colon","der Siedler"],["fonder","gründen"],["garder","behalten"],["magasiner","einkaufen (Québec)"],["l'orignal","der Elch"],["l'ours","der Bär"],["la cabane à sucre","die Zuckerhütte"]],
      mc: [
        { q: "Was ist besonders am Québec?", o: ["Es ist die einzige Provinz mit Französisch als einziger Amtssprache","Es ist die grösste Stadt Kanadas","Man spricht nur Englisch","Es gehört zu Frankreich"], a: 0 },
        { q: "Was geschah 1763?", o: ["Die Franzosen kamen an","Die Region wurde britisch","Der Québec wurde unabhängig","Montréal wurde gegründet"], a: 1 },
        { q: "Was bedeutet «magasiner» im Québec?", o: ["Einkaufen","Kochen","Arbeiten","Lesen"], a: 0 },
        { q: "Wie viel des weltweiten Ahornsirups kommt aus dem Québec?", o: ["Etwa 7 %","Über 70 %","Etwa 30 %","100 %"], a: 1 }
      ],
      rf: [
        { s: "Französische Siedler kamen im 17. Jahrhundert nach Nordamerika.", a: true },
        { s: "Nach 1763 haben die Bewohner ihre Sprache aufgegeben.", a: false, x: "Sie haben ihre Sprache und Kultur behalten." },
        { s: "Im Québec sagt man «fin de semaine» für Wochenende.", a: true },
        { s: "Im Herbst gehen Familien in die «cabane à sucre».", a: false, x: "Im Frühling." }
      ],
      offen: [{ q: "Nenne zwei Wörter aus dem Québec-Französisch und ihre Bedeutung.", l: "magasiner = einkaufen; fin de semaine = Wochenende; bienvenue = bitte (als Antwort auf merci)" },
        { q: "Warum spricht man im Québec Französisch? Erkläre kurz auf Deutsch.", l: "Im 17. Jahrhundert kamen französische Siedler (Nouvelle-France); auch nach 1763 unter britischer Herrschaft behielten die Leute ihre Sprache." }] },
    3: { vor: "Was bedeutet es für eine Minderheit, ihre Sprache zu schützen? Gibt es Beispiele in der Schweiz?",
      text: "Au Québec, la langue française n'est pas seulement un moyen de communication : c'est une question d'identité. Sur un continent où plus de trois cent cinquante millions de personnes parlent anglais, les quelque huit millions de francophones québécois se sentent parfois comme une petite île.\n\nPour protéger le français, le Québec a adopté en 1977 une loi célèbre, la « loi 101 ». Elle oblige les entreprises à travailler en français et les panneaux publicitaires à être d'abord en français. Les enfants d'immigrants doivent aller à l'école francophone. Un organisme officiel, l'Office québécois de la langue française, invente même des mots français pour remplacer les mots anglais : au Québec, on n'envoie pas un « e-mail », mais un « courriel », et on ne parle pas de « chat », mais de « clavardage ».\n\nCes règles provoquent des débats. Certains anglophones de Montréal trouvent qu'elles limitent leur liberté. D'autres pensent qu'elles sont indispensables : sans elles, disent-ils, le français aurait peut-être disparu, comme dans d'autres régions d'Amérique du Nord, par exemple en Louisiane.\n\nLa situation rappelle un peu celle du romanche en Suisse. Lui aussi est une petite langue entourée de langues plus grandes, et le canton des Grisons fait des efforts pour le protéger, avec des écoles, une radio et une télévision en romanche. La question est la même : comment une petite langue peut-elle survivre dans un monde dominé par les grandes ?",
      wort: [["l'identité","die Identität"],["le continent","der Kontinent"],["adopter une loi","ein Gesetz verabschieden"],["obliger","verpflichten"],["le panneau publicitaire","das Werbeplakat"],["le courriel","die E-Mail (Québec)"],["indispensable","unverzichtbar"],["disparaître","verschwinden"],["entouré de","umgeben von"]],
      mc: [
        { q: "Warum fühlen sich die Québécois manchmal wie «eine kleine Insel»?", o: ["Weil der Québec eine Insel ist","Weil sie als Französischsprachige von über 350 Millionen Englischsprachigen umgeben sind","Weil sie wenig reisen","Weil es viele Seen gibt"], a: 1 },
        { q: "Was verlangt das Gesetz 101 unter anderem?", o: ["Kinder von Einwanderern besuchen die französischsprachige Schule","Alle müssen Englisch lernen","Werbung nur auf Englisch","Französisch nur zu Hause"], a: 0 },
        { q: "Wofür ist das «Office québécois de la langue française» bekannt?", o: ["Es organisiert Reisen","Es erfindet französische Wörter für englische Begriffe","Es übersetzt Filme","Es führt Schulen"], a: 1 },
        { q: "Welchen Vergleich macht der Text mit der Schweiz?", o: ["Mit dem Rätoromanischen in Graubünden","Mit dem Deutschen in Zürich","Mit dem Italienischen im Tessin","Mit dem Französischen in Genf"], a: 0 }
      ],
      rf: [
        { s: "Das Gesetz 101 stammt aus dem Jahr 1977.", a: true },
        { s: "Im Québec sagt man «courriel» statt «e-mail».", a: true },
        { s: "Alle Englischsprachigen in Montréal finden das Gesetz gut.", a: false, x: "Manche finden, es schränke ihre Freiheit ein." },
        { s: "In Louisiana ist das Französisch laut Text sehr lebendig.", a: false, x: "Es wird als Beispiel genannt, wo das Französisch fast verschwunden ist." }
      ],
      offen: [{ q: "Nenne ein Argument für und eines gegen das Gesetz 101 (auf Deutsch).", l: "Dafür: Ohne Schutz könnte das Französisch verschwinden. Dagegen: Es schränkt die Freiheit der Englischsprachigen ein." },
        { q: "Was haben der Québec und Graubünden gemeinsam?", l: "Beide schützen eine kleine Sprache (Französisch bzw. Rätoromanisch), die von grösseren Sprachen umgeben ist." },
        { q: "Écris en français ton avis : Est-ce qu'il faut protéger les petites langues ? Pourquoi ?", l: "Zum Beispiel: Oui, il faut les protéger, parce qu'une langue fait partie de la culture." }] }
  });

  F("ld-chocolat", "decouvertes", "text", "Le chocolat suisse", "Wie die Schweiz zum Schokoladenland wurde.", {
    1: { vor: "Welche Schweizer Schokoladenmarken kennst du?",
      text: "La Suisse est le pays du chocolat. Les Suisses mangent environ onze kilos de chocolat par an et par personne. C'est beaucoup !\n\nLe chocolat est fait avec du cacao. Le cacao ne pousse pas en Suisse. Il vient d'Afrique ou d'Amérique du Sud.\n\nLe chocolat au lait est une invention suisse. Daniel Peter l'a inventé à Vevey, il y a environ 150 ans. Aujourd'hui, on trouve du chocolat noir, au lait, blanc, avec des noisettes…\n\nEt toi, quel chocolat est-ce que tu préfères ?",
      wort: [["par an","pro Jahr"],["le cacao","der Kakao"],["pousser","wachsen"],["le chocolat au lait","die Milchschokolade"],["inventer","erfinden"],["la noisette","die Haselnuss"]],
      mc: [
        { q: "Wie viel Schokolade isst eine Person in der Schweiz pro Jahr?", o: ["Etwa 1 Kilo","Etwa 11 Kilo","Etwa 50 Kilo"], a: 1 },
        { q: "Woher kommt der Kakao?", o: ["Aus der Schweiz","Aus Afrika oder Südamerika","Aus Asien"], a: 1 },
        { q: "Wo wurde die Milchschokolade erfunden?", o: ["In Vevey","In Zürich","In Bern"], a: 0 }
      ],
      rf: [
        { s: "Kakao wächst in der Schweiz.", a: false, x: "«Le cacao ne pousse pas en Suisse.»" },
        { s: "Daniel Peter hat die Milchschokolade erfunden.", a: true },
        { s: "Es gibt auch weisse Schokolade.", a: true }
      ],
      offen: [{ q: "Welche Schokolade magst du? Antworte auf Französisch.", l: "Zum Beispiel: Je préfère le chocolat au lait." }] },
    2: { vor: "Wie wird aus einer Kakaobohne eine Schokoladentafel?",
      text: "Comment est-ce que la Suisse, un pays sans plantations de cacao, est devenue célèbre pour son chocolat ? Grâce à quelques inventeurs.\n\nEn 1819, François-Louis Cailler ouvre la première fabrique de chocolat suisse, près de Vevey. À cette époque, le chocolat est dur et un peu amer. En 1875, Daniel Peter a une idée : il mélange le cacao avec du lait en poudre. Le chocolat au lait est né ! Quelques années plus tard, en 1879, Rodolphe Lindt invente à Berne la « conche » : une machine qui mélange le chocolat pendant des heures. Le chocolat devient alors doux et fondant.\n\nAujourd'hui, l'industrie suisse du chocolat exporte plus de la moitié de sa production à l'étranger. Mais il y a aussi un côté sombre : beaucoup de fèves de cacao viennent de Côte d'Ivoire et du Ghana, où des enfants travaillent parfois dans les plantations. C'est pourquoi certains consommateurs choisissent du chocolat avec un label de commerce équitable.",
      wort: [["grâce à","dank"],["la fabrique","die Fabrik"],["amer","bitter"],["mélanger","mischen"],["le lait en poudre","das Milchpulver"],["fondant","schmelzend"],["exporter","exportieren"],["la fève","die Bohne"],["le commerce équitable","der faire Handel"]],
      mc: [
        { q: "Wer eröffnete 1819 die erste Schweizer Schokoladenfabrik?", o: ["Daniel Peter","François-Louis Cailler","Rodolphe Lindt","Henri Nestlé"], a: 1 },
        { q: "Wie war die Schokolade damals?", o: ["Weich und süss","Hart und etwas bitter","Flüssig","Weiss"], a: 1 },
        { q: "Was macht die «Conche»?", o: ["Sie röstet die Bohnen","Sie mischt die Schokolade stundenlang","Sie verpackt die Tafeln","Sie kühlt die Schokolade"], a: 1 },
        { q: "Warum kaufen manche Leute Schokolade mit Fair-Trade-Label?", o: ["Weil sie billiger ist","Wegen Kinderarbeit auf manchen Plantagen","Weil sie süsser ist","Weil sie aus der Schweiz kommt"], a: 1 }
      ],
      rf: [
        { s: "Daniel Peter mischte Kakao mit Milchpulver.", a: true },
        { s: "Rodolphe Lindt erfand die Conche in Zürich.", a: false, x: "In Bern." },
        { s: "Mehr als die Hälfte der Schokolade wird exportiert.", a: true },
        { s: "Viele Kakaobohnen kommen aus Ghana und der Elfenbeinküste.", a: true }
      ],
      offen: [{ q: "Bringe die Erfindungen in die richtige Reihenfolge und nenne die Jahre.", l: "1819 erste Fabrik (Cailler), 1875 Milchschokolade (Peter), 1879 Conche (Lindt)." },
        { q: "Was ist die «dunkle Seite» der Schokolade? Antworte auf Deutsch.", l: "Auf manchen Kakaoplantagen in Westafrika arbeiten Kinder." }] },
    3: { vor: "Wer verdient wie viel an einer Tafel Schokolade?",
      text: "Quand vous achetez une tablette de chocolat à trois francs dans un supermarché suisse, savez-vous qui gagne quoi ? Selon plusieurs études, le producteur de cacao en Afrique de l'Ouest ne reçoit souvent que six à huit pour cent du prix final. Le reste va aux commerçants, aux fabricants, aux transporteurs, aux supermarchés et à l'État.\n\nLa Côte d'Ivoire et le Ghana produisent ensemble environ deux tiers du cacao mondial. La plupart des producteurs sont de petits paysans qui cultivent quelques hectares. Beaucoup vivent sous le seuil de pauvreté. Comme leurs revenus sont faibles, certaines familles font travailler leurs enfants dans les plantations au lieu de les envoyer à l'école. Les organisations humanitaires estiment que plus d'un million d'enfants travaillent dans les plantations de cacao de ces deux pays.\n\nLes grandes entreprises de chocolat, y compris des entreprises suisses, ont promis depuis des années de résoudre ce problème. Elles ont créé des programmes pour construire des écoles et contrôler les plantations. Mais les progrès sont lents, et les critiques disent que le vrai problème, ce sont les prix trop bas.\n\nEn tant que consommateur, on peut faire quelque chose : acheter du chocolat avec un label de commerce équitable, qui garantit un prix minimum aux producteurs, ou choisir des marques qui publient d'où vient leur cacao. Le chocolat est alors un peu plus cher. La question est : sommes-nous prêts à payer cinquante centimes de plus pour une tablette produite dans de meilleures conditions ?",
      wort: [["le producteur","der Produzent"],["le prix final","der Endpreis"],["le fabricant","der Hersteller"],["les deux tiers","zwei Drittel"],["le seuil de pauvreté","die Armutsgrenze"],["les revenus","das Einkommen"],["estimer","schätzen"],["résoudre","lösen"],["garantir","garantieren"]],
      mc: [
        { q: "Wie viel vom Endpreis erhält ein Kakaobauer oft?", o: ["6 bis 8 Prozent","30 Prozent","Die Hälfte","Fast alles"], a: 0 },
        { q: "Wie viel des weltweiten Kakaos produzieren die Elfenbeinküste und Ghana zusammen?", o: ["Etwa ein Zehntel","Etwa zwei Drittel","Etwa die Hälfte","Fast alles"], a: 1 },
        { q: "Was ist laut den Kritikern das eigentliche Problem?", o: ["Zu wenig Schulen","Die zu tiefen Preise","Das Klima","Zu viele Plantagen"], a: 1 },
        { q: "Was garantiert ein Fair-Trade-Label?", o: ["Einen Mindestpreis für die Produzenten","Eine bessere Qualität","Schokolade ohne Zucker","Schweizer Kakao"], a: 0 }
      ],
      rf: [
        { s: "Die meisten Kakaoproduzenten sind grosse Firmen.", a: false, x: "Es sind meist kleine Bauern mit wenigen Hektaren." },
        { s: "Laut Hilfsorganisationen arbeiten über eine Million Kinder auf Kakaoplantagen in diesen zwei Ländern.", a: true },
        { s: "Die Schokoladenfirmen haben das Problem schon vollständig gelöst.", a: false, x: "Die Fortschritte sind langsam." },
        { s: "Fair gehandelte Schokolade ist etwas teurer.", a: true }
      ],
      offen: [{ q: "Erkläre auf Deutsch den Zusammenhang zwischen tiefen Preisen und Kinderarbeit.", l: "Die Bauern verdienen zu wenig, um Arbeitskräfte zu bezahlen oder die Kinder in die Schule zu schicken; darum müssen Kinder mitarbeiten." },
        { q: "Was können Konsumentinnen und Konsumenten tun? Nenne zwei Möglichkeiten.", l: "Fair-Trade-Schokolade kaufen; Marken wählen, die offenlegen, woher ihr Kakao kommt." },
        { q: "Réponds en français à la question finale du texte : Es-tu prêt(e) à payer plus ? Pourquoi ?", l: "Zum Beispiel: Oui, je suis prêt à payer plus, parce que les enfants doivent aller à l'école." }] }
  });

  F("ld-glaciers", "decouvertes", "text", "Les glaciers fondent", "Die Gletscher in den Alpen schmelzen schnell.", {
    1: { vor: "Hast du schon einmal einen Gletscher gesehen?",
      text: "Dans les Alpes suisses, il y a beaucoup de glaciers. Un glacier, c'est une grande masse de glace. Le plus grand glacier des Alpes s'appelle le glacier d'Aletsch. Il est en Valais et il mesure environ vingt kilomètres.\n\nMais les glaciers fondent. Pourquoi ? Parce qu'il fait de plus en plus chaud. Chaque année, ils deviennent plus petits.\n\nLes glaciers sont importants. Ils donnent de l'eau aux rivières en été. Sans glaciers, il y a moins d'eau.",
      wort: [["le glacier","der Gletscher"],["la glace","das Eis"],["mesurer","messen, lang sein"],["fondre","schmelzen"],["de plus en plus","immer mehr"],["la rivière","der Fluss"]],
      mc: [
        { q: "Wie heisst der grösste Gletscher der Alpen?", o: ["Aletschgletscher","Rhonegletscher","Morteratsch"], a: 0 },
        { q: "Wie lang ist er ungefähr?", o: ["2 km","20 km","200 km"], a: 1 },
        { q: "Warum schmelzen die Gletscher?", o: ["Weil es immer wärmer wird","Wegen der Touristen","Wegen des Regens"], a: 0 }
      ],
      rf: [
        { s: "Der Aletschgletscher liegt im Wallis.", a: true },
        { s: "Die Gletscher werden jedes Jahr grösser.", a: false, x: "Sie werden kleiner." },
        { s: "Gletscher geben den Flüssen im Sommer Wasser.", a: true }
      ],
      offen: [{ q: "Was heisst «fondre»?", l: "schmelzen" }] },
    2: { vor: "Wie hat sich die Landschaft in den Bergen in den letzten Jahrzehnten verändert?",
      text: "La Suisse compte environ mille quatre cents glaciers. Mais ils disparaissent à une vitesse impressionnante. Les années 2022 et 2023 ont été catastrophiques : en deux ans seulement, les glaciers suisses ont perdu environ dix pour cent de leur volume. C'est autant qu'entre 1960 et 1990 !\n\nLa cause principale est le réchauffement climatique. Les étés sont plus chauds, et en hiver, il tombe moins de neige. Or, la neige protège la glace du soleil.\n\nLa fonte des glaciers a des conséquences. Les montagnes deviennent instables : des rochers peuvent tomber. En été, les rivières reçoivent moins d'eau, ce qui pose des problèmes pour l'agriculture et pour les centrales hydroélectriques. Et bien sûr, le paysage change : là où il y avait de la glace blanche, on voit maintenant des pierres grises.\n\nCertaines stations de ski couvrent même leurs glaciers avec de grandes bâches blanches en été pour ralentir la fonte.",
      wort: [["disparaître","verschwinden"],["la vitesse","die Geschwindigkeit"],["le volume","das Volumen"],["le réchauffement climatique","die Klimaerwärmung"],["la fonte","das Schmelzen"],["instable","instabil"],["la centrale hydroélectrique","das Wasserkraftwerk"],["la bâche","die Plane"]],
      mc: [
        { q: "Wie viele Gletscher gibt es ungefähr in der Schweiz?", o: ["Etwa 140","Etwa 1400","Etwa 14 000","Etwa 400"], a: 1 },
        { q: "Wie viel Volumen verloren die Schweizer Gletscher 2022 und 2023?", o: ["Etwa 1 %","Etwa 10 %","Etwa 50 %","Nichts"], a: 1 },
        { q: "Warum ist Schnee wichtig für die Gletscher?", o: ["Er macht sie schwerer","Er schützt das Eis vor der Sonne","Er ist kälter als Eis","Er bringt Wasser"], a: 1 },
        { q: "Was machen gewisse Skigebiete im Sommer?", o: ["Sie decken Gletscher mit weissen Planen ab","Sie machen künstlichen Schnee","Sie schliessen die Gletscher","Sie bauen Mauern"], a: 0 }
      ],
      rf: [
        { s: "In zwei Jahren schmolz so viel wie zwischen 1960 und 1990.", a: true },
        { s: "Im Winter fällt heute mehr Schnee.", a: false, x: "Es fällt weniger Schnee." },
        { s: "Durch das Schmelzen können Felsen herunterfallen.", a: true },
        { s: "Weniger Wasser im Sommer ist ein Problem für die Landwirtschaft.", a: true }
      ],
      offen: [{ q: "Nenne zwei Folgen der Gletscherschmelze auf Deutsch.", l: "Instabile Berge (Steinschlag), weniger Wasser im Sommer (Landwirtschaft, Wasserkraftwerke), veränderte Landschaft." },
        { q: "Was bedeutet «le réchauffement climatique»?", l: "die Klimaerwärmung" }] },
    3: { vor: "Was kann man gegen die Gletscherschmelze tun, lokal und global?",
      text: "En septembre 2019, une cérémonie inhabituelle a eu lieu sur le Pizol, dans le canton de Saint-Gall. Environ deux cent cinquante personnes, habillées en noir, sont montées jusqu'au glacier du Pizol pour lui dire adieu. Le glacier avait tellement fondu que les scientifiques ne le considéraient plus comme un glacier. C'était une sorte d'enterrement, symbolique mais émouvant.\n\nDepuis, d'autres petits glaciers ont disparu. Selon les glaciologues, même si le monde réussit à limiter le réchauffement, environ deux tiers du volume des glaciers alpins pourraient disparaître d'ici la fin du siècle. Si les émissions de gaz à effet de serre ne diminuent pas, ce sera presque la totalité.\n\nLes conséquences dépassent les Alpes. Le Rhône et le Rhin, qui naissent en Suisse, traversent plusieurs pays européens. Pendant les étés secs, l'eau des glaciers est essentielle pour la navigation, pour refroidir les centrales et pour l'agriculture jusqu'aux Pays-Bas.\n\nQue peut-on faire ? Localement, couvrir les glaciers avec des bâches ralentit un peu la fonte, mais cela coûte cher et ne protège que de petites surfaces. Les scientifiques sont clairs : la seule vraie solution est de réduire fortement les émissions de CO2 dans le monde entier. En 2023, le peuple suisse a accepté une loi sur le climat qui vise zéro émission nette d'ici 2050. Mais la Suisse seule ne peut pas sauver les glaciers ; il faut une action internationale.",
      wort: [["inhabituel","ungewöhnlich"],["dire adieu","Abschied nehmen"],["l'enterrement","die Beerdigung"],["émouvant","berührend"],["le glaciologue","der Gletscherforscher"],["les gaz à effet de serre","die Treibhausgase"],["dépasser","überschreiten"],["refroidir","kühlen"],["viser","anstreben"]],
      mc: [
        { q: "Was geschah im September 2019 am Pizol?", o: ["Ein Skirennen","Eine Abschiedsfeier für den Gletscher","Ein Bergsturz","Eine Rettungsaktion"], a: 1 },
        { q: "Wie viel des Gletschervolumens könnte bis Ende Jahrhundert verschwinden, wenn die Erwärmung begrenzt wird?", o: ["Etwa ein Zehntel","Etwa zwei Drittel","Nichts","Etwa ein Viertel"], a: 1 },
        { q: "Warum betrifft die Gletscherschmelze auch andere Länder?", o: ["Rhone und Rhein fliessen durch mehrere Länder","Die Touristen bleiben weg","Das Eis wird exportiert","Andere Länder haben keine Flüsse"], a: 0 },
        { q: "Was ist laut Wissenschaft die einzige echte Lösung?", o: ["Gletscher abdecken","Die CO2-Emissionen weltweit stark senken","Künstlichen Schnee machen","Mehr Staudämme bauen"], a: 1 }
      ],
      rf: [
        { s: "Etwa 250 Menschen in Schwarz stiegen zum Pizolgletscher.", a: true },
        { s: "Der Pizolgletscher gilt heute noch als grosser Gletscher.", a: false, x: "Er galt nicht mehr als Gletscher." },
        { s: "Das Gletscherwasser ist bis in die Niederlande wichtig.", a: true },
        { s: "Laut Text kann die Schweiz die Gletscher allein retten.", a: false, x: "Es braucht internationales Handeln." }
      ],
      offen: [{ q: "Warum ist das Abdecken der Gletscher keine echte Lösung? Antworte auf Deutsch.", l: "Es ist teuer und schützt nur kleine Flächen; es verlangsamt das Schmelzen nur etwas." },
        { q: "Welches Ziel hat das Klimagesetz, das die Schweiz 2023 angenommen hat?", l: "Netto null Emissionen bis 2050." },
        { q: "Écris en français une chose que tu peux faire pour le climat.", l: "Zum Beispiel: Je prends le vélo au lieu de la voiture." }] }
  });

  F("ld-escalade", "decouvertes", "text", "L'Escalade à Genève", "Ein Fest mit Suppentopf und Schokolade.", {
    1: { vor: "Welche Feste feiert man in deiner Gemeinde?",
      text: "Chaque année, en décembre, les Genevois fêtent l'Escalade. C'est une fête historique.\n\nIl y a plus de quatre cents ans, en 1602, des soldats de Savoie ont attaqué Genève pendant la nuit. Une femme, la Mère Royaume, a jeté une marmite de soupe chaude sur un soldat. Les Genevois ont gagné la bataille.\n\nAujourd'hui, les enfants se déguisent. On mange une marmite en chocolat. Le plus jeune et le plus vieux cassent la marmite ensemble. Il y a aussi une grande course à pied dans la vieille ville.",
      wort: [["fêter","feiern"],["le soldat","der Soldat"],["attaquer","angreifen"],["la marmite","der Kochtopf"],["se déguiser","sich verkleiden"],["casser","zerschlagen"],["la course à pied","der Lauf"]],
      mc: [
        { q: "Wann feiert man die Escalade?", o: ["Im Dezember","Im August","Im Mai"], a: 0 },
        { q: "Was warf die Mère Royaume auf einen Soldaten?", o: ["Einen Stein","Einen Topf heisse Suppe","Einen Stuhl"], a: 1 },
        { q: "Was isst man heute?", o: ["Einen Topf aus Schokolade","Fondue","Raclette"], a: 0 }
      ],
      rf: [
        { s: "Die Soldaten kamen aus Savoyen.", a: true },
        { s: "Die Genfer haben den Kampf verloren.", a: false, x: "Sie haben gewonnen." },
        { s: "Der Jüngste und der Älteste zerschlagen zusammen den Schokoladentopf.", a: true }
      ],
      offen: [{ q: "Was heisst «la marmite»?", l: "der Kochtopf" }] },
    2: { vor: "Kennst du Geschichten, in denen gewöhnliche Menschen zu Helden wurden?",
      text: "Dans la nuit du 11 au 12 décembre 1602, il fait très froid. Le duc de Savoie veut conquérir Genève, une petite république protestante. Ses soldats arrivent en secret et posent des échelles contre les murs de la ville. Ils veulent « escalader » les remparts : c'est de là que vient le nom de la fête.\n\nMais un garde les remarque et donne l'alarme. Les Genevois se réveillent et se battent dans les rues. Selon la légende, Catherine Cheynel, qu'on appelle la Mère Royaume, jette sa marmite de soupe aux légumes par la fenêtre sur la tête d'un soldat. Les Savoyards s'enfuient, et Genève reste libre.\n\nAujourd'hui, l'Escalade est la fête la plus populaire de Genève. Le week-end le plus proche du 12 décembre, un grand cortège historique traverse la vieille ville avec des centaines de personnes en costumes d'époque, à pied et à cheval. Les écoliers chantent « Cé qu'è lainô », un chant en patois genevois qui a soixante-huit couplets ! Heureusement, on n'en chante que quelques-uns.",
      wort: [["le duc","der Herzog"],["conquérir","erobern"],["l'échelle","die Leiter"],["escalader","erklettern"],["les remparts","die Stadtmauern"],["s'enfuir","fliehen"],["le cortège","der Umzug"],["le patois","der Dialekt"],["le couplet","die Strophe"]],
      mc: [
        { q: "Woher kommt der Name «Escalade»?", o: ["Vom Erklettern der Stadtmauern mit Leitern","Von einem Tanz","Von der Suppe","Von einem Berg"], a: 0 },
        { q: "Wer bemerkte die Soldaten?", o: ["Die Mère Royaume","Ein Wächter","Ein Kind","Der Herzog"], a: 1 },
        { q: "Was gibt es am Wochenende um den 12. Dezember?", o: ["Ein Feuerwerk","Einen historischen Umzug in der Altstadt","Ein Skirennen","Einen Markt"], a: 1 },
        { q: "Wie viele Strophen hat das Lied «Cé qu'è lainô»?", o: ["8","16","68","100"], a: 2 }
      ],
      rf: [
        { s: "Der Angriff fand in einer kalten Dezembernacht statt.", a: true },
        { s: "Die Mère Royaume hiess eigentlich Catherine Cheynel.", a: true },
        { s: "Genf war damals katholisch.", a: false, x: "Genf war eine protestantische Republik." },
        { s: "Die Schulkinder singen alle Strophen.", a: false, x: "Man singt nur einige." }
      ],
      offen: [{ q: "Warum wollte der Herzog von Savoyen Genf angreifen? Antworte auf Deutsch.", l: "Er wollte die kleine protestantische Republik Genf erobern." },
        { q: "Was bedeutet «Genève reste libre»?", l: "Genf bleibt frei (unabhängig)." }] },
    3: { vor: "Warum feiern Menschen bis heute Ereignisse, die Hunderte von Jahren zurückliegen?",
      text: "Pourquoi une bataille de 1602 est-elle encore si importante pour les Genevois d'aujourd'hui ? Pour le comprendre, il faut connaître la situation de la ville à l'époque. Genève était une petite république indépendante, entourée de territoires catholiques, notamment la Savoie. Depuis la Réforme, au 16e siècle, la ville était un centre du protestantisme, et le duc de Savoie considérait qu'elle lui appartenait. La victoire de l'Escalade a permis à Genève de rester indépendante : un an plus tard, en 1603, le traité de Saint-Julien a établi la paix.\n\nL'Escalade est donc à la fois une fête de la liberté et un récit fondateur : une histoire qui explique « qui nous sommes ». La figure de la Mère Royaume est particulièrement intéressante. Une simple femme, une immigrée venue de Lyon, devient une héroïne avec un objet du quotidien. Ce n'est pas un hasard si la marmite est devenue le symbole de la fête : elle montre que chacun, même sans arme, peut défendre sa ville.\n\nAvec le temps, la fête a changé. Le côté religieux a presque disparu, et aujourd'hui, tout le monde participe, quelle que soit sa religion ou son origine. La Course de l'Escalade, créée en 1978, attire chaque année plus de quarante mille coureurs, ce qui en fait une des plus grandes courses populaires de Suisse. Les confiseurs vendent des milliers de marmites en chocolat, remplies de légumes en massepain.\n\nCertains historiens rappellent qu'il faut regarder la légende avec un peu de distance : on ne sait pas exactement si la Mère Royaume a vraiment tué un soldat. Mais pour la mémoire collective, ce n'est pas l'essentiel. Ce qui compte, c'est le message.",
      wort: [["la Réforme","die Reformation"],["appartenir","gehören"],["le traité","der Vertrag"],["le récit fondateur","der Gründungsmythos"],["l'immigrée","die Einwanderin"],["un objet du quotidien","ein Alltagsgegenstand"],["ce n'est pas un hasard","das ist kein Zufall"],["le massepain","das Marzipan"],["la mémoire collective","das kollektive Gedächtnis"]],
      mc: [
        { q: "Was brachte der Vertrag von Saint-Julien 1603?", o: ["Krieg","Frieden","Die Eroberung Genfs","Die Reformation"], a: 1 },
        { q: "Was ist ein «récit fondateur»?", o: ["Eine Geschichte, die erklärt, wer eine Gemeinschaft ist","Ein Gesetz","Ein Kochrezept","Ein Lied"], a: 0 },
        { q: "Warum ist der Kochtopf ein passendes Symbol?", o: ["Er zeigt, dass jeder auch ohne Waffe seine Stadt verteidigen kann","Weil die Genfer gern Suppe essen","Weil er teuer war","Weil er aus Gold war"], a: 0 },
        { q: "Was sagen manche Historiker?", o: ["Man soll die Legende mit etwas Distanz betrachten","Die Escalade hat nie stattgefunden","Die Mère Royaume war Soldatin","Die Feier soll abgeschafft werden"], a: 0 }
      ],
      rf: [
        { s: "Die Mère Royaume war eine Einwanderin aus Lyon.", a: true },
        { s: "Heute hat die Escalade vor allem eine religiöse Bedeutung.", a: false, x: "Der religiöse Aspekt ist fast verschwunden." },
        { s: "Am Escalade-Lauf nehmen jedes Jahr über 40 000 Personen teil.", a: true },
        { s: "Man weiss sicher, dass die Mère Royaume einen Soldaten getötet hat.", a: false, x: "Man weiss es nicht genau." }
      ],
      offen: [{ q: "Erkläre auf Deutsch, warum die Escalade «eine Feier der Freiheit» ist.", l: "Der Sieg 1602 ermöglichte es Genf, unabhängig zu bleiben; 1603 folgte der Frieden mit Savoyen." },
        { q: "Was meint der letzte Satz: «Ce qui compte, c'est le message»?", l: "Ob die Geschichte genau so passiert ist, ist weniger wichtig als die Botschaft: Mut und Zusammenhalt, jeder kann seine Stadt verteidigen." },
        { q: "Écris en français : Dans ma ville / mon village, on fête … en …", l: "Zum Beispiel: Dans mon village, on fête le carnaval en février." }] }
  });

  F("ld-cern", "decouvertes", "text", "Le CERN", "Das grösste Labor der Welt für Teilchenphysik steht bei Genf.", {
    1: { vor: "Was ist ein Labor? Was machen Forscherinnen und Forscher dort?",
      text: "Près de Genève, il y a un laboratoire très spécial : le CERN. Ici, des scientifiques du monde entier étudient les plus petites parties de la matière.\n\nSous la terre, à cent mètres de profondeur, il y a une machine géante. Elle s'appelle le LHC. C'est un tunnel en forme de cercle. Il mesure vingt-sept kilomètres !\n\nLe CERN est aussi célèbre pour une autre chose : le Web est né ici, en 1989.",
      wort: [["le laboratoire","das Labor"],["le scientifique","der Wissenschaftler"],["la matière","die Materie, der Stoff"],["la profondeur","die Tiefe"],["géant","riesig"],["le cercle","der Kreis"]],
      mc: [
        { q: "Wo liegt das CERN?", o: ["Bei Genf","Bei Zürich","Bei Paris"], a: 0 },
        { q: "Wie lang ist der Tunnel des LHC?", o: ["2,7 km","27 km","270 km"], a: 1 },
        { q: "Was wurde 1989 am CERN erfunden?", o: ["Das Handy","Das Web","Der Computer"], a: 1 }
      ],
      rf: [
        { s: "Die Maschine liegt 100 Meter unter der Erde.", a: true },
        { s: "Am CERN arbeiten nur Schweizer.", a: false, x: "Wissenschaftler aus der ganzen Welt." },
        { s: "Der Tunnel hat die Form eines Kreises.", a: true }
      ],
      offen: [{ q: "Was heisst «sous la terre»?", l: "unter der Erde" }] },
    2: { vor: "Woraus besteht eigentlich alles um uns herum?",
      text: "Le CERN, l'Organisation européenne pour la recherche nucléaire, a été fondé en 1954. Ses bâtiments se trouvent à la frontière entre la Suisse et la France, près de Genève. Aujourd'hui, plus de dix mille scientifiques de plus de cent pays y travaillent ou y participent à des expériences.\n\nLa machine la plus connue du CERN est le Grand collisionneur de hadrons, le LHC. Dans ce tunnel circulaire de vingt-sept kilomètres, de très petites particules tournent presque à la vitesse de la lumière. Puis, elles se rencontrent et se cassent. Des détecteurs énormes, grands comme des immeubles, photographient ce qui se passe.\n\nEn 2012, les scientifiques du CERN ont découvert le boson de Higgs, une particule que les physiciens cherchaient depuis près de cinquante ans. C'était une découverte historique.\n\nEt un informaticien du CERN, Tim Berners-Lee, a inventé le World Wide Web en 1989, pour que les chercheurs puissent partager leurs informations plus facilement.",
      wort: [["la recherche","die Forschung"],["la frontière","die Grenze"],["l'expérience","das Experiment"],["la particule","das Teilchen"],["la vitesse de la lumière","die Lichtgeschwindigkeit"],["le détecteur","der Detektor"],["la découverte","die Entdeckung"],["partager","teilen"]],
      mc: [
        { q: "Wann wurde das CERN gegründet?", o: ["1954","1989","2012","1854"], a: 0 },
        { q: "Wie viele Wissenschaftler arbeiten am CERN oder nehmen an Experimenten teil?", o: ["Etwa 100","Über 1000","Über 10 000","Über 1 Million"], a: 2 },
        { q: "Was geschieht im LHC?", o: ["Teilchen rasen fast mit Lichtgeschwindigkeit und prallen zusammen","Man baut Raketen","Man produziert Strom","Man testet Autos"], a: 0 },
        { q: "Warum erfand Tim Berners-Lee das Web?", o: ["Um Spiele zu spielen","Damit Forschende Informationen leichter teilen können","Um Geld zu verdienen","Für E-Mails"], a: 1 }
      ],
      rf: [
        { s: "Das CERN liegt an der Grenze zwischen der Schweiz und Frankreich.", a: true },
        { s: "Die Detektoren sind so klein wie ein Handy.", a: false, x: "Sie sind riesig, so gross wie Gebäude." },
        { s: "Das Higgs-Boson wurde 2012 entdeckt.", a: true },
        { s: "Man suchte das Higgs-Boson nur ein Jahr lang.", a: false, x: "Fast 50 Jahre lang." }
      ],
      offen: [{ q: "Nenne zwei berühmte Entdeckungen oder Erfindungen des CERN.", l: "Das World Wide Web (1989) und das Higgs-Boson (2012)." },
        { q: "Was bedeutet «la frontière»?", l: "die Grenze" }] },
    3: { vor: "Lohnt es sich, Milliarden für Grundlagenforschung auszugeben, wenn man nicht weiss, wofür sie später nützt?",
      text: "Le CERN coûte cher : son budget annuel dépasse un milliard de francs, payé par vingt-trois États membres, dont la Suisse. Le nouveau projet du laboratoire, un collisionneur encore plus grand avec un tunnel d'environ quatre-vingt-dix kilomètres sous la région genevoise, pourrait coûter plus de quinze milliards. Beaucoup de gens se demandent : à quoi ça sert ?\n\nLes physiciens répondent qu'ils font de la recherche fondamentale. Ils veulent comprendre comment l'univers fonctionne, de quoi est faite la matière, et pourquoi elle existe. Ce savoir n'a pas forcément d'utilité immédiate. Mais l'histoire montre que la recherche fondamentale a souvent produit des applications inattendues. Le Web en est le meilleur exemple : il a été inventé pour les scientifiques et a transformé le monde entier. Les techniques développées au CERN servent aussi en médecine, par exemple pour l'imagerie médicale ou pour soigner certains cancers avec des faisceaux de particules.\n\nLes critiques, elles, posent d'autres questions. Avec la même somme, on pourrait financer la recherche sur le climat ou la santé, dont les résultats sont plus directement utiles. Et le grand chantier aurait des conséquences pour la région : terres agricoles, trafic de camions, énergie. Le CERN consomme déjà autant d'électricité qu'une ville moyenne.\n\nLa décision sur le nouveau collisionneur doit être prise dans les prochaines années par les pays membres. C'est finalement une question politique : combien une société veut-elle investir pour satisfaire sa curiosité scientifique ?",
      wort: [["le budget annuel","das Jahresbudget"],["l'État membre","der Mitgliedstaat"],["la recherche fondamentale","die Grundlagenforschung"],["l'utilité","der Nutzen"],["inattendu","unerwartet"],["l'imagerie médicale","die medizinische Bildgebung"],["le faisceau","der Strahl"],["consommer","verbrauchen"],["la curiosité","die Neugier"]],
      mc: [
        { q: "Wie hoch ist das Jahresbudget des CERN?", o: ["Etwa 1 Million Franken","Über 1 Milliarde Franken","15 Milliarden Franken","100 000 Franken"], a: 1 },
        { q: "Was ist Grundlagenforschung?", o: ["Forschung, die verstehen will, wie die Welt funktioniert, ohne sofortigen Nutzen","Forschung für neue Handys","Forschung nur für Firmen","Forschung über Häuser"], a: 0 },
        { q: "Wo nützen Techniken des CERN in der Medizin?", o: ["Bei Impfungen","Bei Bildgebung und bei der Behandlung gewisser Krebsarten","Bei Zahnspangen","Bei Brillen"], a: 1 },
        { q: "Was kritisieren Gegner des neuen Projekts?", o: ["Es ist zu klein","Das Geld könnte direkter nützliche Forschung finanzieren; Folgen für die Region","Es ist zu schnell fertig","Es braucht zu wenig Strom"], a: 1 }
      ],
      rf: [
        { s: "Das CERN hat 23 Mitgliedstaaten.", a: true },
        { s: "Der geplante neue Tunnel wäre etwa 90 Kilometer lang.", a: true },
        { s: "Das CERN verbraucht kaum Strom.", a: false, x: "So viel wie eine mittelgrosse Stadt." },
        { s: "Über den neuen Beschleuniger ist schon definitiv entschieden.", a: false, x: "Die Entscheidung fällt in den nächsten Jahren." }
      ],
      offen: [{ q: "Wie zeigt das Beispiel des Webs, dass Grundlagenforschung nützlich sein kann? Antworte auf Deutsch.", l: "Das Web wurde für Wissenschaftler erfunden, hat aber später die ganze Welt verändert: ein unerwarteter Nutzen." },
        { q: "Fasse die Argumente der Kritiker in zwei Punkten zusammen.", l: "Das Geld könnte für direkt nützliche Forschung (Klima, Gesundheit) verwendet werden; die Baustelle hätte Folgen für die Region (Landwirtschaft, Verkehr, Energie)." },
        { q: "Écris ton avis en français : Faut-il construire le nouveau collisionneur ? (deux phrases)", l: "Zum Beispiel: Oui, parce que la recherche est importante. Mais c'est très cher." }] }
  });

  F("ld-tgv", "decouvertes", "text", "Le TGV", "Mit dem Hochgeschwindigkeitszug durch Frankreich.", {
    1: { vor: "Bist du schon einmal mit einem sehr schnellen Zug gefahren?",
      text: "Le TGV est un train très rapide. TGV veut dire « train à grande vitesse ». Il roule jusqu'à trois cent vingt kilomètres à l'heure !\n\nLe premier TGV a roulé en 1981, entre Paris et Lyon. Aujourd'hui, il y a des TGV dans toute la France.\n\nDepuis la Suisse, on peut prendre le TGV Lyria. De Genève à Paris, il faut environ trois heures. C'est plus rapide que la voiture !",
      wort: [["rapide","schnell"],["la vitesse","die Geschwindigkeit"],["rouler","fahren"],["à l'heure","pro Stunde"],["il faut","man braucht"]],
      mc: [
        { q: "Was bedeutet TGV?", o: ["Zug mit hoher Geschwindigkeit","Zug für Touristen","Grosser Güterzug"], a: 0 },
        { q: "Wann fuhr der erste TGV?", o: ["1961","1981","2001"], a: 1 },
        { q: "Wie lange dauert die Fahrt Genf–Paris?", o: ["Etwa 1 Stunde","Etwa 3 Stunden","Etwa 8 Stunden"], a: 1 }
      ],
      rf: [
        { s: "Der TGV fährt bis 320 km/h.", a: true },
        { s: "Der erste TGV fuhr zwischen Paris und Marseille.", a: false, x: "Zwischen Paris und Lyon." },
        { s: "Der TGV ist schneller als das Auto.", a: true }
      ],
      offen: [{ q: "Wie heisst der TGV, der in die Schweiz fährt?", l: "TGV Lyria" }] },
    2: { vor: "Zug oder Flugzeug: Was nimmst du für eine Reise nach Paris?",
      text: "Quand le premier TGV a commencé à rouler entre Paris et Lyon en 1981, c'était une révolution. Le trajet, qui durait avant presque quatre heures, ne prenait plus que deux heures quarante. Aujourd'hui, il dure moins de deux heures.\n\nLe TGV roule sur des lignes spéciales, construites seulement pour lui, avec peu de virages. Sur ces lignes, il atteint trois cent vingt kilomètres à l'heure. En 2007, un TGV spécialement préparé a même battu le record du monde de vitesse sur rails : cinq cent soixante-quatorze virgule huit kilomètres à l'heure !\n\nPour les voyageurs suisses, le TGV Lyria relie Genève, Lausanne, Bâle et Zurich à Paris. Beaucoup de gens le préfèrent à l'avion : on arrive directement au centre-ville, on n'attend pas longtemps à l'aéroport et le train pollue beaucoup moins. Pendant le voyage, on peut lire, travailler ou dormir.",
      wort: [["la révolution","die Revolution"],["le trajet","die Fahrt, die Strecke"],["le virage","die Kurve"],["atteindre","erreichen"],["battre un record","einen Rekord brechen"],["relier","verbinden"],["polluer","verschmutzen"]],
      mc: [
        { q: "Wie lange dauerte die Fahrt Paris–Lyon vor dem TGV?", o: ["Fast 4 Stunden","2 Stunden","8 Stunden","1 Stunde"], a: 0 },
        { q: "Warum kann der TGV so schnell fahren?", o: ["Er fährt auf speziellen Strecken mit wenigen Kurven","Er hat Flügel","Er hält nie an","Er fährt nachts"], a: 0 },
        { q: "Welchen Rekord stellte ein TGV 2007 auf?", o: ["320 km/h","574,8 km/h","1000 km/h","250 km/h"], a: 1 },
        { q: "Welchen Vorteil hat der Zug laut Text gegenüber dem Flugzeug?", o: ["Er ist immer billiger","Man kommt direkt ins Stadtzentrum und er verschmutzt weniger","Er ist schneller","Es gibt gratis Essen"], a: 1 }
      ],
      rf: [
        { s: "Heute dauert die Fahrt Paris–Lyon weniger als zwei Stunden.", a: true },
        { s: "Der TGV Lyria fährt auch ab Zürich und Basel.", a: true },
        { s: "Der Rekord wurde mit einem normalen Passagierzug aufgestellt.", a: false, x: "Mit einem speziell vorbereiteten TGV." },
        { s: "Im Zug kann man nicht arbeiten.", a: false, x: "Man kann lesen, arbeiten oder schlafen." }
      ],
      offen: [{ q: "Nenne zwei Vorteile des Zugs gegenüber dem Flugzeug (auf Deutsch).", l: "Ankunft direkt im Zentrum, kein langes Warten am Flughafen, viel weniger Umweltverschmutzung, man kann die Zeit nutzen." },
        { q: "Was bedeutet «relier»?", l: "verbinden" }] },
    3: { vor: "Kurze Flüge verbieten, wenn es eine gute Zugverbindung gibt: gute Idee?",
      text: "En 2023, la France a pris une décision qui a fait parler toute l'Europe : elle a interdit certains vols intérieurs courts lorsqu'il existe une alternative en train de moins de deux heures et demie. Les vols entre Paris-Orly et Bordeaux, Nantes ou Lyon ont ainsi été supprimés. L'objectif est de réduire les émissions de CO2, car un trajet en TGV produit environ cinquante fois moins de gaz à effet de serre qu'un vol sur la même distance.\n\nLes défenseurs de la mesure disent qu'elle montre la voie : le train est souvent aussi rapide que l'avion si l'on compte le temps pour aller à l'aéroport, passer les contrôles et attendre ses bagages. Ils demandent que d'autres pays suivent l'exemple.\n\nLes critiques trouvent la mesure surtout symbolique. Seuls quelques vols sont concernés, et ces lignes représentent une très petite partie des émissions du transport aérien. Les vols qui permettent une correspondance vers l'étranger restent autorisés, ce qui affaiblit l'effet. De plus, les billets de TGV sont parfois plus chers que les billets d'avion à bas prix, ce qui semble injuste pour les familles.\n\nEn Suisse, la question se pose aussi. Le trajet Zurich–Genève en avion existe toujours, alors que le train met moins de trois heures. Faut-il l'interdire ? Pour beaucoup, la meilleure solution serait de rendre le train plus attractif : des prix plus bas, plus de trains de nuit et des correspondances internationales plus simples. Interdire ou convaincre : c'est tout le débat.",
      wort: [["le vol intérieur","der Inlandflug"],["supprimer","streichen"],["les défenseurs","die Befürworter"],["montrer la voie","den Weg zeigen"],["concerné","betroffen"],["la correspondance","der Anschluss(flug)"],["affaiblir","schwächen"],["à bas prix","Billig-"],["convaincre","überzeugen"]],
      mc: [
        { q: "Welche Flüge hat Frankreich 2023 verboten?", o: ["Alle Inlandflüge","Kurze Inlandflüge, wenn es eine Zugalternative unter 2½ Stunden gibt","Alle Flüge nach Paris","Nachtflüge"], a: 1 },
        { q: "Wie viel weniger Treibhausgase verursacht der TGV etwa im Vergleich zum Flugzeug?", o: ["Halb so viel","Etwa 50-mal weniger","Gleich viel","Zehnmal mehr"], a: 1 },
        { q: "Warum halten Kritiker die Massnahme für symbolisch?", o: ["Nur wenige Flüge sind betroffen","Sie gilt nur am Wochenende","Die Züge sind langsam","Niemand fliegt in Frankreich"], a: 0 },
        { q: "Was wäre laut vielen in der Schweiz die beste Lösung?", o: ["Alle Flüge verbieten","Den Zug attraktiver machen","Mehr Flughäfen bauen","Nichts tun"], a: 1 }
      ],
      rf: [
        { s: "Der Flug Paris-Orly–Bordeaux wurde gestrichen.", a: true },
        { s: "Flüge mit Anschluss ins Ausland sind ebenfalls verboten.", a: false, x: "Sie bleiben erlaubt; das schwächt die Wirkung." },
        { s: "TGV-Billette sind manchmal teurer als Billigflüge.", a: true },
        { s: "Der Zug von Zürich nach Genf braucht mehr als vier Stunden.", a: false, x: "Weniger als drei Stunden." }
      ],
      offen: [{ q: "Fasse das Argument der Befürworter zur Reisezeit auf Deutsch zusammen.", l: "Wenn man die Zeit für den Weg zum Flughafen, Kontrollen und Gepäck mitzählt, ist der Zug oft gleich schnell wie das Flugzeug." },
        { q: "Was bedeutet der letzte Satz «Interdire ou convaincre : c'est tout le débat»?", l: "Die Frage ist, ob man Flüge verbieten oder die Leute durch einen attraktiveren Zug überzeugen soll." },
        { q: "Écris ton avis en français : Pour aller à Paris, je prends le train ou l'avion ? Pourquoi ?", l: "Zum Beispiel: Je prends le train, parce que c'est plus écologique et on arrive au centre." }] }
  });

  F("ld-abeilles", "decouvertes", "text", "Les abeilles en danger", "Warum Bienen so wichtig sind und was sie bedroht.", {
    1: { vor: "Was weisst du über Bienen?",
      text: "Les abeilles sont de petits insectes. Elles vivent dans une ruche. Elles font du miel.\n\nMais les abeilles font aussi un travail très important : elles transportent le pollen d'une fleur à l'autre. Comme ça, les plantes peuvent faire des fruits. Sans abeilles, il y a moins de pommes, de cerises et de fraises.\n\nAujourd'hui, les abeilles sont en danger. Les pesticides et les maladies les tuent. On peut les aider : on plante des fleurs dans son jardin ou sur son balcon.",
      wort: [["l'abeille","die Biene"],["la ruche","der Bienenstock"],["le miel","der Honig"],["la fleur","die Blume"],["en danger","in Gefahr"],["tuer","töten"]],
      mc: [
        { q: "Wo leben Bienen?", o: ["In einem Bienenstock","In der Erde","Im Wasser"], a: 0 },
        { q: "Was transportieren Bienen von Blume zu Blume?", o: ["Wasser","Pollen","Honig"], a: 1 },
        { q: "Wie kann man Bienen helfen?", o: ["Blumen pflanzen","Pestizide benutzen","Honig essen"], a: 0 }
      ],
      rf: [
        { s: "Ohne Bienen gibt es weniger Früchte.", a: true },
        { s: "Bienen sind heute nicht in Gefahr.", a: false, x: "«Les abeilles sont en danger.»" },
        { s: "Pestizide können Bienen töten.", a: true }
      ],
      offen: [{ q: "Wie heisst «der Honig» auf Französisch?", l: "le miel" }] },
    2: { vor: "Honigbienen und Wildbienen: Kennst du den Unterschied?",
      text: "Quand on parle d'abeilles, on pense souvent à l'abeille à miel, qui vit avec des milliers d'autres dans une ruche gérée par un apiculteur. Mais en Suisse, il existe environ six cents espèces d'abeilles sauvages ! La plupart vivent seules. Elles font leur nid dans le sol, dans du bois mort ou dans des tiges de plantes.\n\nToutes ces abeilles sont essentielles, parce qu'elles pollinisent les plantes. Environ un tiers de notre nourriture dépend des insectes pollinisateurs : fruits, légumes, noix, et même le café et le chocolat.\n\nMalheureusement, presque la moitié des espèces d'abeilles sauvages en Suisse sont menacées. Les causes sont connues : il y a moins de fleurs sauvages dans les champs, on utilise des pesticides, et beaucoup de terrains sont construits ou couverts de béton. Les abeilles à miel, elles, souffrent surtout d'un petit parasite, le varroa.\n\nChacun peut aider : laisser un coin de jardin sauvage, planter des fleurs indigènes ou installer un « hôtel à insectes ».",
      wort: [["l'apiculteur","der Imker"],["l'espèce","die Art"],["sauvage","wild"],["le nid","das Nest"],["le bois mort","das Totholz"],["polliniser","bestäuben"],["menacé","bedroht"],["le béton","der Beton"]],
      mc: [
        { q: "Wie viele Wildbienenarten gibt es etwa in der Schweiz?", o: ["Etwa 6","Etwa 60","Etwa 600","Etwa 6000"], a: 2 },
        { q: "Wie leben die meisten Wildbienen?", o: ["In grossen Völkern","Allein","Beim Imker","In Städten"], a: 1 },
        { q: "Wie viel unserer Nahrung hängt von Bestäubern ab?", o: ["Etwa ein Drittel","Fast nichts","Alles","Etwa ein Zehntel"], a: 0 },
        { q: "Woran leiden die Honigbienen vor allem?", o: ["An der Kälte","An einem Parasiten, der Varroa-Milbe","An zu viel Honig","An Vögeln"], a: 1 }
      ],
      rf: [
        { s: "Wildbienen bauen ihre Nester auch im Boden oder in Totholz.", a: true },
        { s: "Auch Kaffee und Schokolade hängen von Bestäubern ab.", a: true },
        { s: "Nur wenige Wildbienenarten sind bedroht.", a: false, x: "Fast die Hälfte ist bedroht." },
        { s: "Ein «Insektenhotel» kann helfen.", a: true }
      ],
      offen: [{ q: "Nenne drei Gründe, warum Wildbienen bedroht sind (auf Deutsch).", l: "Weniger Wildblumen auf den Feldern, Pestizide, viel überbautes/betoniertes Land." },
        { q: "Was bedeutet «polliniser»?", l: "bestäuben" }] },
    3: { vor: "Brauchen wir mehr Bienenvölker in den Städten, oder ist das sogar ein Problem?",
      text: "Depuis quelques années, l'apiculture urbaine est à la mode. Sur les toits des hôtels, des banques et des écoles, on installe des ruches. Les entreprises aiment communiquer sur leur « miel du toit » : c'est sympathique et cela donne une image écologique. Dans les grandes villes suisses, le nombre de ruches a fortement augmenté.\n\nPourtant, plusieurs scientifiques mettent en garde. Selon eux, installer des ruches ne protège pas la biodiversité, et peut même la menacer. L'abeille à miel n'est pas en danger d'extinction : elle est élevée par l'homme, comme une vache ou une poule. Les vraies victimes, ce sont les abeilles sauvages. Or, une colonie d'abeilles à miel compte jusqu'à cinquante mille individus qui récoltent énormément de nectar et de pollen. Quand il y a trop de ruches dans un quartier, il ne reste plus assez de nourriture pour les espèces sauvages, qui sont souvent plus spécialisées et ne butinent que quelques plantes.\n\nUne étude réalisée à Zurich a montré que dans certains quartiers, le nombre de colonies dépasse ce que les fleurs disponibles peuvent nourrir. Les chercheurs recommandent donc de limiter le nombre de ruches et, surtout, d'augmenter les surfaces fleuries : prairies, toits végétalisés, bords de routes non tondus.\n\nLa leçon est intéressante : une action qui semble bonne pour la nature ne l'est pas toujours. Pour protéger les abeilles, il ne suffit pas d'en ajouter ; il faut d'abord leur donner un environnement où elles peuvent vivre.",
      wort: [["l'apiculture urbaine","die Stadtimkerei"],["à la mode","in Mode"],["mettre en garde","warnen"],["l'extinction","das Aussterben"],["élever","züchten, halten"],["la colonie","das Bienenvolk"],["récolter","sammeln"],["butiner","Nektar sammeln"],["le toit végétalisé","das begrünte Dach"]],
      mc: [
        { q: "Warum stellen Firmen gern Bienenstöcke auf ihre Dächer?", o: ["Sie verdienen viel Geld mit Honig","Es ist sympathisch und gibt ein ökologisches Image","Das Gesetz verlangt es","Es kühlt das Gebäude"], a: 1 },
        { q: "Warum ist die Honigbiene laut Forschenden nicht vom Aussterben bedroht?", o: ["Sie wird vom Menschen gehalten, wie ein Nutztier","Sie lebt sehr lange","Sie hat keine Feinde","Sie braucht keine Blumen"], a: 0 },
        { q: "Wie können zu viele Bienenstöcke den Wildbienen schaden?", o: ["Honigbienen stechen Wildbienen","Honigbienen sammeln so viel Nahrung, dass für Wildbienen zu wenig bleibt","Honigbienen zerstören Nester","Gar nicht"], a: 1 },
        { q: "Was empfehlen die Forschenden?", o: ["Mehr Bienenstöcke aufstellen","Die Zahl der Bienenstöcke begrenzen und mehr Blühflächen schaffen","Alle Bienenstöcke entfernen","Pestizide benutzen"], a: 1 }
      ],
      rf: [
        { s: "In grossen Schweizer Städten gibt es heute viel mehr Bienenstöcke als früher.", a: true },
        { s: "Ein Bienenvolk hat bis zu 50 000 Tiere.", a: true },
        { s: "Wildbienen sammeln oft nur auf wenigen Pflanzenarten.", a: true },
        { s: "Laut der Studie in Zürich gibt es überall genug Blumen für alle Bienen.", a: false, x: "In gewissen Quartieren gibt es mehr Völker, als die Blumen ernähren können." }
      ],
      offen: [{ q: "Erkläre auf Deutsch die «Lektion» am Ende des Textes.", l: "Eine Aktion, die gut für die Natur scheint (mehr Bienenstöcke), ist es nicht immer; wichtiger ist es, Lebensräume und Nahrung (Blumen) zu schaffen." },
        { q: "Nenne drei Beispiele für mehr Blühflächen aus dem Text.", l: "Blumenwiesen, begrünte Dächer, nicht gemähte Strassenränder." },
        { q: "Écris en français une idée pour aider les abeilles sauvages dans ton école.", l: "Zum Beispiel: On peut planter des fleurs indigènes devant l'école." }] }
  });

  F("ld-jo", "decouvertes", "text", "Les Jeux olympiques de Paris", "Die Olympischen Spiele 2024 in Paris.", {
    1: { vor: "Welche olympischen Sportarten magst du?",
      text: "En été 2024, Paris a accueilli les Jeux olympiques. Plus de dix mille athlètes du monde entier sont venus.\n\nLa cérémonie d'ouverture était spéciale : elle n'était pas dans un stade, mais sur la Seine ! Les athlètes ont défilé sur des bateaux.\n\nIl y avait des sports classiques, comme la natation et l'athlétisme. Il y avait aussi un nouveau sport : le breakdance. Le nageur français Léon Marchand a gagné quatre médailles d'or. Il est devenu une star en France.",
      wort: [["accueillir","empfangen, Gastgeber sein"],["l'athlète","der Athlet"],["la cérémonie d'ouverture","die Eröffnungsfeier"],["défiler","vorbeiziehen"],["la natation","das Schwimmen"],["la médaille d'or","die Goldmedaille"]],
      mc: [
        { q: "Wann fanden die Olympischen Spiele in Paris statt?", o: ["Im Sommer 2024","Im Winter 2024","Im Sommer 2020"], a: 0 },
        { q: "Wo war die Eröffnungsfeier?", o: ["Im Stadion","Auf der Seine","Beim Eiffelturm"], a: 1 },
        { q: "Welche Sportart war neu?", o: ["Breakdance","Schwimmen","Leichtathletik"], a: 0 }
      ],
      rf: [
        { s: "Mehr als 10 000 Athletinnen und Athleten nahmen teil.", a: true },
        { s: "Die Athleten zogen auf Booten vorbei.", a: true },
        { s: "Léon Marchand gewann zwei Goldmedaillen.", a: false, x: "Vier Goldmedaillen." }
      ],
      offen: [{ q: "Was heisst «la médaille d'or»?", l: "die Goldmedaille" }] },
    2: { vor: "Was braucht eine Stadt, um Olympische Spiele zu organisieren?",
      text: "Du 26 juillet au 11 août 2024, Paris a organisé les Jeux olympiques d'été, cent ans après les derniers Jeux dans la capitale française, en 1924.\n\nLes organisateurs ont voulu des Jeux différents. Plutôt que de construire beaucoup de nouveaux stades, ils ont utilisé des lieux célèbres : le beach-volley devant la tour Eiffel, l'escrime au Grand Palais, l'équitation au château de Versailles. Quatre-vingt-quinze pour cent des sites existaient déjà ou étaient temporaires.\n\nLa cérémonie d'ouverture a eu lieu sur la Seine, avec des athlètes sur une centaine de bateaux, malgré une pluie forte toute la soirée. Les épreuves de natation en eau libre et de triathlon ont aussi eu lieu dans la Seine, après des années de travaux pour nettoyer le fleuve. Mais certains entraînements ont dû être annulés, parce que l'eau était trop sale après les orages.\n\nPour les Français, le héros des Jeux s'appelle Léon Marchand : quatre médailles d'or en natation. La Suisse a gagné huit médailles, dont une en or, au tir.",
      wort: [["la capitale","die Hauptstadt"],["plutôt que de","anstatt"],["l'escrime","das Fechten"],["l'équitation","das Reiten"],["temporaire","vorübergehend"],["malgré","trotz"],["l'épreuve","der Wettkampf"],["le fleuve","der Fluss"],["annuler","absagen"]],
      mc: [
        { q: "Wann hatte Paris vorher zuletzt Olympische Sommerspiele?", o: ["1924","1964","2000","1900"], a: 0 },
        { q: "Was war besonders an den Austragungsorten?", o: ["Alles war neu gebaut","Man nutzte berühmte Orte; 95 % der Anlagen bestanden schon oder waren temporär","Alles war ausserhalb von Paris","Alle Wettkämpfe waren im gleichen Stadion"], a: 1 },
        { q: "Wo fand das Reiten statt?", o: ["Beim Eiffelturm","Im Schloss Versailles","Im Grand Palais","Auf der Seine"], a: 1 },
        { q: "Warum wurden einige Trainings in der Seine abgesagt?", o: ["Das Wasser war zu kalt","Das Wasser war nach Gewittern zu schmutzig","Es gab zu viele Boote","Die Athleten wollten nicht"], a: 1 }
      ],
      rf: [
        { s: "Die Spiele dauerten vom 26. Juli bis zum 11. August 2024.", a: true },
        { s: "Bei der Eröffnungsfeier war das Wetter schön.", a: false, x: "Es regnete den ganzen Abend stark." },
        { s: "Die Seine wurde jahrelang gereinigt.", a: true },
        { s: "Die Schweiz gewann acht Medaillen, eine davon in Gold.", a: true }
      ],
      offen: [{ q: "Nenne zwei berühmte Orte und die Sportart, die dort stattfand.", l: "Beachvolleyball vor dem Eiffelturm, Fechten im Grand Palais, Reiten in Versailles." },
        { q: "Was bedeutet «malgré une pluie forte»?", l: "trotz starkem Regen" }] },
    3: { vor: "Sind Olympische Spiele für eine Stadt ein Gewinn oder eine Last?",
      text: "Organiser les Jeux olympiques est devenu un pari risqué pour les villes. Plusieurs éditions récentes ont laissé des dettes énormes et des stades abandonnés, comme à Athènes en 2004 ou à Rio en 2016. Pour cette raison, de nombreuses villes, notamment en Europe, ont renoncé à se porter candidates. En Suisse, plusieurs projets de Jeux d'hiver ont été refusés par le peuple, par exemple aux Grisons et en Valais.\n\nParis voulait prouver que des Jeux pouvaient être plus sobres. Les organisateurs ont promis de diviser par deux les émissions de CO2 par rapport aux Jeux précédents, en utilisant surtout des sites existants, en limitant la viande dans les cantines et en encourageant le vélo et les transports publics. Le village olympique a été construit de manière à être transformé ensuite en logements et en bureaux pour la population de Seine-Saint-Denis, un département pauvre au nord de Paris.\n\nLe bilan est contrasté. Sur le plan sportif et populaire, les Jeux ont été un grand succès : les stades étaient pleins, l'ambiance était exceptionnelle et beaucoup de Parisiens sceptiques ont changé d'avis. Mais le coût total pour les finances publiques a été plus élevé que prévu, et certaines associations ont critiqué l'évacuation de personnes sans-abri et de migrants des quartiers olympiques avant l'événement. Quant aux émissions, elles ont été réduites, mais les vols des spectateurs venus du monde entier restent un problème difficile à résoudre.\n\nParis a-t-il réinventé les Jeux ? La réponse dépendra aussi de ce que deviendront les nouveaux quartiers dans dix ans.",
      wort: [["le pari","die Wette, das Wagnis"],["les dettes","die Schulden"],["renoncer à","verzichten auf"],["se porter candidat","sich bewerben"],["sobre","massvoll, bescheiden"],["diviser par deux","halbieren"],["le bilan","die Bilanz"],["contrasté","gemischt"],["l'évacuation","die Räumung"]],
      mc: [
        { q: "Warum verzichten viele Städte auf eine Kandidatur?", o: ["Frühere Spiele hinterliessen Schulden und leere Stadien","Es gibt zu wenig Sportarten","Das IOC will keine europäischen Städte","Das Wetter ist zu schlecht"], a: 0 },
        { q: "Was hatte Paris beim CO2 versprochen?", o: ["Die Emissionen zu verdoppeln","Die Emissionen im Vergleich zu früheren Spielen zu halbieren","Gar keine Emissionen","Nichts"], a: 1 },
        { q: "Was geschieht mit dem olympischen Dorf?", o: ["Es wird abgerissen","Es wird zu Wohnungen und Büros für die Bevölkerung von Seine-Saint-Denis","Es wird ein Museum","Es bleibt leer"], a: 1 },
        { q: "Was haben Organisationen kritisiert?", o: ["Die schlechte Stimmung","Die Räumung von Obdachlosen und Migranten aus den olympischen Quartieren","Die zu tiefen Preise","Die vielen Velos"], a: 1 }
      ],
      rf: [
        { s: "In der Schweiz wurden mehrere Projekte für Winterspiele vom Volk abgelehnt.", a: true },
        { s: "In Paris waren die Stadien oft leer.", a: false, x: "Die Stadien waren voll, die Stimmung aussergewöhnlich." },
        { s: "Die Kosten für die öffentlichen Finanzen waren höher als geplant.", a: true },
        { s: "Die Flüge der Zuschauer sind laut Text kein Problem mehr.", a: false, x: "Sie bleiben ein schwer lösbares Problem." }
      ],
      offen: [{ q: "Nenne zwei positive und zwei negative Punkte der Bilanz (auf Deutsch).", l: "Positiv: sportlicher und populärer Erfolg, volle Stadien, Skeptiker überzeugt, weniger Emissionen, Dorf wird zu Wohnungen. Negativ: höhere Kosten als geplant, Räumung von Obdachlosen/Migranten, Flüge der Zuschauer." },
        { q: "Erkläre den letzten Satz: Warum kann man die Frage erst in zehn Jahren beantworten?", l: "Erst dann sieht man, ob die neuen Quartiere (olympisches Dorf) der Bevölkerung wirklich nützen." },
        { q: "Écris ton avis en français : La Suisse devrait-elle organiser des Jeux olympiques ? (deux phrases)", l: "Zum Beispiel: Non, parce que ça coûte trop cher. Mais ce serait une belle fête." }] }
  });
  // ======================= LESEN · HISTOIRES =======================
  F("lh-stage", "histoires", "text", "Le premier jour de stage", "Maëlle schnuppert in einer Gärtnerei.", {
    1: { vor: "Wie fühlst du dich am ersten Tag an einem neuen Ort?",
      text: "Lundi matin, Maëlle commence son stage dans une jardinerie. Elle est un peu nerveuse.\n\nLe chef s'appelle monsieur Bovet. Il est gentil. Il donne à Maëlle des gants et un tablier vert.\n\nLe matin, Maëlle arrose les plantes. Après, elle aide une cliente à choisir des fleurs pour son balcon. L'après-midi, elle met des tomates dans des pots.\n\nLe soir, elle est fatiguée, mais contente. Elle dit à sa mère : « C'était super ! »",
      wort: [["la jardinerie","die Gärtnerei"],["nerveux, nerveuse","nervös"],["le tablier","die Schürze"],["arroser","giessen"],["choisir","auswählen"],["fatigué","müde"]],
      mc: [
        { q: "Wo macht Maëlle ihre Schnupperlehre?", o: ["In einer Gärtnerei","In einem Restaurant","In einer Schule"], a: 0 },
        { q: "Was bekommt Maëlle vom Chef?", o: ["Handschuhe und eine Schürze","Ein Handy","Ein Buch"], a: 0 },
        { q: "Was macht Maëlle am Nachmittag?", o: ["Sie pflanzt Tomaten in Töpfe","Sie giesst","Sie putzt"], a: 0 }
      ],
      rf: [
        { s: "Maëlle ist am Morgen ein bisschen nervös.", a: true },
        { s: "Der Chef ist unfreundlich.", a: false, x: "«Il est gentil.»" },
        { s: "Am Abend ist Maëlle zufrieden.", a: true }
      ],
      offen: [{ q: "Was sagt Maëlle am Abend zu ihrer Mutter?", l: "« C'était super ! »" }] },
    2: { vor: "Was machst du, wenn dir bei der Arbeit ein Fehler passiert?",
      text: "Le premier jour de son stage à la jardinerie, Maëlle était très motivée. Monsieur Bovet, le chef, lui a montré les serres et lui a expliqué son travail : arroser les plantes, ranger les pots et aider les clients.\n\nVers dix heures, une dame âgée est arrivée. Elle cherchait une plante pour sa cuisine, « quelque chose qui n'a pas besoin de beaucoup de soleil ». Maëlle lui a proposé un cactus. La dame l'a acheté et elle est partie.\n\nPlus tard, monsieur Bovet a demandé : « Qu'est-ce que tu as vendu à madame Rey ? » Maëlle a répondu fièrement : « Un cactus ! » Le chef a souri : « Un cactus a besoin de beaucoup de soleil… »\n\nMaëlle est devenue toute rouge. Mais monsieur Bovet a dit : « Pas grave, tout le monde fait des erreurs. Madame Rey revient demain, tu pourras l'échanger contre une fougère. » Le lendemain, Maëlle a tout expliqué à la cliente, qui a trouvé l'histoire très drôle.",
      wort: [["la serre","das Gewächshaus"],["ranger","aufräumen, einräumen"],["proposer","vorschlagen"],["fièrement","stolz"],["sourire","lächeln"],["devenir rouge","rot werden"],["la fougère","der Farn"],["le lendemain","am nächsten Tag"]],
      mc: [
        { q: "Was suchte die ältere Dame?", o: ["Eine Pflanze für die Küche, die wenig Sonne braucht","Einen Baum","Gemüse","Ein Geschenk"], a: 0 },
        { q: "Was hat Maëlle verkauft?", o: ["Einen Farn","Einen Kaktus","Eine Rose","Eine Tomate"], a: 1 },
        { q: "Warum war das ein Fehler?", o: ["Ein Kaktus braucht viel Sonne","Ein Kaktus ist zu teuer","Ein Kaktus ist giftig","Ein Kaktus ist zu gross"], a: 0 },
        { q: "Wie reagierte der Chef?", o: ["Er war wütend","Er sagte, Fehler passieren allen","Er schickte Maëlle nach Hause","Er rief die Eltern an"], a: 1 }
      ],
      rf: [
        { s: "Monsieur Bovet zeigte Maëlle die Gewächshäuser.", a: true },
        { s: "Maëlle wurde rot, als sie den Fehler bemerkte.", a: true },
        { s: "Die Kundin war am nächsten Tag wütend.", a: false, x: "Sie fand die Geschichte sehr lustig." },
        { s: "Maëlle konnte den Kaktus gegen einen Farn tauschen.", a: true }
      ],
      offen: [{ q: "Was hat Maëlle aus dieser Geschichte gelernt? Antworte auf Deutsch.", l: "Dass Fehler passieren dürfen und man sie ehrlich erklären und korrigieren kann (und dass ein Kaktus viel Sonne braucht)." },
        { q: "Was bedeutet «Pas grave»?", l: "Nicht schlimm." }] },
    3: { vor: "Wie viel Verantwortung darf man Schnupperlernenden geben?",
      text: "Le troisième jour de son stage, Maëlle a reçu une mission inattendue. Monsieur Bovet devait partir en urgence chez le dentiste, et l'autre employée était malade. « Tu restes une heure seule au magasin, a-t-il dit. Si quelqu'un a une question difficile, note son numéro, je rappellerai. »\n\nMaëlle avait le cœur qui battait fort. Les vingt premières minutes, tout s'est bien passé : elle a vendu des bulbes de tulipes et un sac de terreau. Puis un homme pressé est entré. Il voulait un arbre fruitier pour son fils qui venait de naître, une tradition dans sa famille. Il voulait l'acheter tout de suite et l'emporter.\n\nMaëlle connaissait les prix, mais elle ne savait pas quel arbre convenait à son jardin, situé en altitude. Plutôt que de deviner, elle a posé des questions : à quelle altitude ? Beaucoup de vent ? Elle a noté les réponses et appelé monsieur Bovet, même s'il était chez le dentiste. Il a répondu par message : « Pommier, variété Boskoop, au fond à gauche. »\n\nL'homme était si content qu'il a laissé un pourboire de dix francs pour « la jeune vendeuse ». Quand monsieur Bovet est revenu, il a dit : « Tu as fait exactement ce qu'il fallait. Savoir qu'on ne sait pas, c'est la première compétence d'un bon professionnel. » À la fin de la semaine, il lui a proposé de postuler pour la place d'apprentissage.",
      wort: [["la mission","der Auftrag"],["en urgence","notfallmässig"],["le cœur battait fort","das Herz klopfte stark"],["le bulbe","die Blumenzwiebel"],["le terreau","die Blumenerde"],["pressé","in Eile"],["convenir","passen"],["deviner","raten"],["le pourboire","das Trinkgeld"]],
      mc: [
        { q: "Warum war Maëlle allein im Laden?", o: ["Der Chef musste notfallmässig zum Zahnarzt und die Kollegin war krank","Es war Mittagspause","Der Chef war in den Ferien","Es war ein Test"], a: 0 },
        { q: "Was wollte der eilige Mann?", o: ["Blumenzwiebeln","Einen Obstbaum für seinen neugeborenen Sohn","Erde","Einen Kaktus"], a: 1 },
        { q: "Was tat Maëlle, als sie nicht weiter wusste?", o: ["Sie riet einfach","Sie stellte Fragen, notierte die Antworten und rief den Chef an","Sie schickte den Mann weg","Sie gab ihm den teuersten Baum"], a: 1 },
        { q: "Was hält Monsieur Bovet für die erste Kompetenz eines Profis?", o: ["Schnell sein","Wissen, dass man etwas nicht weiss","Gut verkaufen","Viel wissen"], a: 1 }
      ],
      rf: [
        { s: "Maëlle sollte eine Stunde allein bleiben.", a: true },
        { s: "Der Garten des Mannes liegt in der Höhe.", a: true },
        { s: "Der Chef antwortete per Telefonanruf.", a: false, x: "Er antwortete mit einer Nachricht." },
        { s: "Am Ende der Woche bekam Maëlle das Angebot, sich für die Lehrstelle zu bewerben.", a: true }
      ],
      offen: [{ q: "Warum war es klug, dass Maëlle nicht geraten hat? Antworte auf Deutsch.", l: "Ein falscher Baum hätte in diesem Garten (Höhe, Wind) vielleicht nicht überlebt; der Kunde wäre unzufrieden gewesen. Durch Fragen und Nachfragen fand sie die richtige Lösung." },
        { q: "Erkläre den Satz «Savoir qu'on ne sait pas, c'est la première compétence d'un bon professionnel.»", l: "Wer merkt, dass er etwas nicht weiss, und dann nachfragt, macht weniger Fehler; das ist professionell." },
        { q: "Écris en français : Si je ne sais pas, je …", l: "Zum Beispiel: Si je ne sais pas, je pose une question." }] }
  });

  F("lh-chat", "histoires", "text", "Le chat de Madame Dubois", "Ein Nachbarschaftsabenteuer mit einer verschwundenen Katze.", {
    1: { vor: "Hast du schon einmal ein Tier gesucht?",
      text: "Madame Dubois habite à côté de chez Tom. Elle a un chat gris. Il s'appelle Pacha.\n\nUn matin, Madame Dubois sonne à la porte. Elle pleure. « Pacha a disparu ! » dit-elle.\n\nTom et sa sœur cherchent le chat dans le quartier. Ils regardent dans les jardins et sous les voitures. Rien !\n\nLe soir, Tom entend un petit « miaou ». Le chat est dans le garage de ses parents ! Madame Dubois est très heureuse. Elle donne un gâteau aux enfants.",
      wort: [["à côté de","neben"],["sonner","klingeln"],["pleurer","weinen"],["disparaître","verschwinden"],["chercher","suchen"],["heureux, heureuse","glücklich"]],
      mc: [
        { q: "Welche Farbe hat Pacha?", o: ["Grau","Schwarz","Weiss"], a: 0 },
        { q: "Wer sucht die Katze?", o: ["Tom und seine Schwester","Die Polizei","Madame Dubois allein"], a: 0 },
        { q: "Wo ist die Katze?", o: ["In der Garage von Toms Eltern","Auf einem Baum","In der Schule"], a: 0 }
      ],
      rf: [
        { s: "Madame Dubois wohnt neben Tom.", a: true },
        { s: "Die Kinder finden die Katze am Morgen.", a: false, x: "Am Abend." },
        { s: "Madame Dubois schenkt den Kindern einen Kuchen.", a: true }
      ],
      offen: [{ q: "Was heisst «chercher»?", l: "suchen" }] },
    2: { vor: "Wie hilft man sich in deiner Nachbarschaft?",
      text: "Depuis trois jours, Pacha, le chat de Madame Dubois, avait disparu. La vieille dame était désespérée : son chat ne partait jamais longtemps. Tom, qui habite dans l'immeuble d'à côté, a décidé de l'aider.\n\nAvec son téléphone, il a pris une photo d'une ancienne image de Pacha et il a créé une affiche : « Chat perdu, gris, très gentil, s'appelle Pacha. Récompense ! » Il a imprimé vingt affiches et les a collées dans le quartier. Il a aussi publié l'annonce dans le groupe WhatsApp des voisins.\n\nLe lendemain, une jeune femme a écrit : « Je crois que j'ai vu un chat gris près de la boulangerie, il avait l'air blessé. » Tom y est allé tout de suite avec Madame Dubois. Sous une camionnette, ils ont trouvé Pacha, une patte un peu blessée et très affamé.\n\nAprès une visite chez le vétérinaire, Pacha allait mieux. Madame Dubois voulait donner cinquante francs à Tom, mais il a refusé. « Alors, viens manger des crêpes chez moi chaque mercredi », a-t-elle répondu. Depuis, Tom et Madame Dubois sont devenus de vrais amis.",
      wort: [["désespéré","verzweifelt"],["l'affiche","das Plakat"],["la récompense","die Belohnung"],["imprimer","drucken"],["coller","aufkleben"],["blessé","verletzt"],["la camionnette","der Lieferwagen"],["affamé","ausgehungert"],["refuser","ablehnen"]],
      mc: [
        { q: "Seit wann war Pacha verschwunden?", o: ["Seit einem Tag","Seit drei Tagen","Seit einer Woche","Seit einem Monat"], a: 1 },
        { q: "Was hat Tom gemacht?", o: ["Die Polizei angerufen","Plakate gemacht und im Nachbarschaftschat gepostet","Eine neue Katze gekauft","Nichts"], a: 1 },
        { q: "Wo fanden sie Pacha?", o: ["Unter einem Lieferwagen bei der Bäckerei","Im Park","Auf dem Dach","Im Keller"], a: 0 },
        { q: "Was bekommt Tom statt Geld?", o: ["Ein Buch","Jeden Mittwoch Crêpes bei Madame Dubois","Eine Katze","Kinotickets"], a: 1 }
      ],
      rf: [
        { s: "Pacha ging normalerweise nie lange weg.", a: true },
        { s: "Tom druckte zwanzig Plakate.", a: true },
        { s: "Pacha war gesund und gut ernährt.", a: false, x: "Eine Pfote war verletzt und er war ausgehungert." },
        { s: "Tom hat die 50 Franken angenommen.", a: false, x: "Er hat abgelehnt." }
      ],
      offen: [{ q: "Wie hat die Nachbarschaft geholfen, Pacha zu finden? Antworte auf Deutsch.", l: "Eine junge Frau sah die Nachricht im Nachbarschafts-Chat und meldete, dass sie eine graue Katze bei der Bäckerei gesehen hatte." },
        { q: "Was steht auf Toms Plakat? Schreibe es auf Französisch.", l: "Chat perdu, gris, très gentil, s'appelle Pacha. Récompense !" }] },
    3: { vor: "Einsamkeit im Alter: Wie könnten Jugendliche und ältere Menschen voneinander profitieren?",
      text: "Tom n'avait jamais vraiment parlé à Madame Dubois avant la disparition de son chat. Pour lui, c'était « la vieille dame du deuxième », celle qui se plaignait parfois du bruit de son ballon dans la cour. Mais depuis l'histoire de Pacha, il passe chez elle tous les mercredis après-midi.\n\nAu début, il venait surtout pour les crêpes. Puis il a découvert une femme étonnante. Madame Dubois a quatre-vingt-trois ans. Dans sa jeunesse, elle était photographe pour un journal de Lausanne et elle a voyagé dans le monde entier. Ses albums sont pleins de photos d'Afrique, du Japon et de manifestations des années soixante-dix. Elle lui raconte comment c'était de développer des photos dans une chambre noire, sans téléphone ni ordinateur.\n\nEn échange, Tom lui apprend à utiliser une tablette. Elle a maintenant un compte pour faire des appels vidéo avec sa petite-fille qui vit au Canada. La première fois qu'elle a vu sa petite-fille à l'écran, elle a pleuré de joie.\n\nUn jour, Tom lui a demandé pourquoi elle se plaignait autrefois du bruit. Elle a réfléchi et a répondu : « Tu sais, quand on vit seul, on n'a parfois que le bruit des autres pour se sentir moins seul… et on se plaint, parce que personne ne vient parler. » Tom n'a pas su quoi répondre. Mais le mercredi suivant, il est venu avec deux copains de sa classe, et Madame Dubois a dû faire une double portion de crêpes.",
      wort: [["se plaindre","sich beschweren"],["la cour","der Hof"],["étonnant","erstaunlich"],["la manifestation","die Demonstration"],["développer des photos","Fotos entwickeln"],["la chambre noire","die Dunkelkammer"],["en échange","im Gegenzug"],["l'écran","der Bildschirm"],["autrefois","früher"]],
      mc: [
        { q: "Wie sah Tom Madame Dubois früher?", o: ["Als gute Freundin","Als ältere Nachbarin, die sich manchmal über Lärm beschwerte","Als seine Lehrerin","Er kannte sie nicht"], a: 1 },
        { q: "Was war Madame Dubois früher von Beruf?", o: ["Lehrerin","Fotografin für eine Zeitung","Ärztin","Köchin"], a: 1 },
        { q: "Was bringt Tom ihr bei?", o: ["Kochen","Ein Tablet zu benutzen","Englisch","Fotografieren"], a: 1 },
        { q: "Was erklärt Madame Dubois über ihre Beschwerden wegen Lärm?", o: ["Sie hasste Kinder","Sie war allein, und niemand kam mit ihr reden","Sie war krank","Sie wollte umziehen"], a: 1 }
      ],
      rf: [
        { s: "Madame Dubois ist 83 Jahre alt.", a: true },
        { s: "Ihre Enkelin lebt in Kanada.", a: true },
        { s: "Tom kam von Anfang an nur, weil er sich für Fotografie interessierte.", a: false, x: "Am Anfang kam er vor allem wegen der Crêpes." },
        { s: "Am nächsten Mittwoch kam Tom mit zwei Kollegen.", a: true }
      ],
      offen: [{ q: "Was profitieren Tom und Madame Dubois voneinander? Antworte auf Deutsch.", l: "Tom hört spannende Geschichten und bekommt Crêpes; Madame Dubois lernt das Tablet zu benutzen, kann mit ihrer Enkelin videotelefonieren und ist weniger einsam." },
        { q: "Was zeigt das Ende der Geschichte über Tom?", l: "Er hat verstanden, dass Madame Dubois einsam ist, und bringt Freunde mit, um ihr Gesellschaft zu leisten." },
        { q: "Écris en français : Qu'est-ce que tu pourrais apprendre à une personne âgée ?", l: "Zum Beispiel: Je pourrais lui apprendre à utiliser un téléphone." }] }
  });

  F("lh-pizza", "histoires", "text", "La soirée pizza", "Ein Kochabend unter Freunden geht schief, und endet trotzdem gut.", {
    1: { vor: "Kochst du manchmal mit Freunden?",
      text: "Samedi soir, Yasmine invite ses amis. Ils veulent faire des pizzas.\n\nIls préparent la pâte. Ils mettent de la sauce tomate, du fromage et du jambon. Puis ils mettent les pizzas dans le four.\n\nMais ils regardent un film et ils oublient les pizzas ! Après trente minutes, ça sent le brûlé. Les pizzas sont noires !\n\nAlors, ils commandent des pizzas par téléphone. Ils rigolent beaucoup. C'est une super soirée !",
      wort: [["inviter","einladen"],["la pâte","der Teig"],["le four","der Backofen"],["oublier","vergessen"],["ça sent le brûlé","es riecht angebrannt"],["commander","bestellen"],["rigoler","lachen"]],
      mc: [
        { q: "Was wollen die Freunde machen?", o: ["Pizzas","Crêpes","Fondue"], a: 0 },
        { q: "Warum verbrennen die Pizzas?", o: ["Sie schauen einen Film und vergessen sie","Der Ofen ist kaputt","Sie gehen weg"], a: 0 },
        { q: "Was machen sie am Ende?", o: ["Sie bestellen Pizzas","Sie gehen ins Bett","Sie kochen Spaghetti"], a: 0 }
      ],
      rf: [
        { s: "Die Pizzas haben Schinken.", a: true },
        { s: "Nach dreissig Minuten sind die Pizzas schwarz.", a: true },
        { s: "Der Abend ist schrecklich.", a: false, x: "Sie lachen viel, es ist ein super Abend." }
      ],
      offen: [{ q: "Was heisst «le four»?", l: "der Backofen" }] },
    2: { vor: "Was kann beim Kochen alles schiefgehen?",
      text: "Pour l'anniversaire de sa mère, Yasmine a voulu organiser une surprise : un repas fait maison avec son frère Karim. Le menu était simple : une pizza maison et une salade de fruits.\n\nIls ont trouvé une recette sur Internet. Le problème, c'est qu'ils ne l'ont pas lue jusqu'au bout. Après avoir préparé la pâte, ils ont découvert qu'elle devait reposer deux heures ! Il était déjà dix-huit heures, et leur mère rentrait à dix-neuf heures trente.\n\nKarim a eu une idée : utiliser des tortillas comme fond de pizza. Ils ont mis la sauce, le fromage et des légumes, et après dix minutes au four, les « pizzas tortillas » étaient prêtes. Pendant ce temps, Yasmine a coupé les fruits, mais elle a mis du sel au lieu du sucre dans la salade !\n\nQuand leur mère est arrivée, elle a goûté la salade de fruits et a fait une drôle de tête. Puis tout le monde a éclaté de rire. Elle a dit que c'était le plus bel anniversaire depuis longtemps, « surtout grâce à la salade salée ».",
      wort: [["fait maison","hausgemacht"],["la recette","das Rezept"],["jusqu'au bout","bis zum Schluss"],["reposer","ruhen"],["le fond","der Boden"],["au lieu de","anstatt"],["goûter","probieren"],["faire une drôle de tête","ein komisches Gesicht machen"],["éclater de rire","in Lachen ausbrechen"]],
      mc: [
        { q: "Für wen kochten Yasmine und Karim?", o: ["Für ihre Mutter","Für ihre Freunde","Für ihren Vater","Für die Grossmutter"], a: 0 },
        { q: "Welches Problem hatten sie mit dem Teig?", o: ["Er musste zwei Stunden ruhen","Er war zu salzig","Er fiel auf den Boden","Es gab kein Mehl"], a: 0 },
        { q: "Was war Karims Idee?", o: ["Pizza bestellen","Tortillas als Pizzaboden nehmen","Spaghetti kochen","Das Essen verschieben"], a: 1 },
        { q: "Was machte Yasmine falsch?", o: ["Sie vergass die Früchte","Sie tat Salz statt Zucker in den Fruchtsalat","Sie verbrannte die Pizza","Sie kam zu spät"], a: 1 }
      ],
      rf: [
        { s: "Sie haben das Rezept nicht bis zum Ende gelesen.", a: true },
        { s: "Die Mutter kam um 18 Uhr nach Hause.", a: false, x: "Um 19.30 Uhr." },
        { s: "Die Tortilla-Pizzas brauchten zehn Minuten im Ofen.", a: true },
        { s: "Die Mutter war wütend wegen des Salats.", a: false, x: "Alle lachten; sie fand es den schönsten Geburtstag." }
      ],
      offen: [{ q: "Welchen Tipp gibt die Geschichte fürs Kochen? Antworte auf Deutsch.", l: "Das Rezept zuerst ganz lesen, bevor man beginnt." },
        { q: "Was bedeutet «au lieu du sucre»?", l: "anstatt des Zuckers" }] },
    3: { vor: "Lebensmittelverschwendung: Wie viel Essen wirft deine Familie weg?",
      text: "Pour un projet d'école sur le gaspillage alimentaire, la classe de Yasmine a reçu un défi : organiser un repas pour vingt personnes uniquement avec des aliments qui allaient être jetés. Au début, tout le monde trouvait l'idée bizarre, même un peu dégoûtante.\n\nLes élèves ont contacté une boulangerie, un supermarché et un marchand de légumes du quartier. Le soir, la boulangerie leur a donné le pain de la veille. Le supermarché a offert des yaourts dont la date limite était le jour même, et le marchand des tomates trop mûres, des courgettes tordues et des pommes avec de petites taches.\n\nAvec ces produits, ils ont préparé une soupe de légumes, des pizzas sur pain grillé, du pain perdu et une compote. Yasmine était responsable des pizzas. Elle a appris qu'une tomate trop mûre est parfaite pour une sauce, et que la date « à consommer de préférence avant » ne veut pas dire que l'aliment est dangereux après.\n\nLe repas a été un grand succès. Les parents invités n'ont pas remarqué que tout venait de la poubelle, ou presque. L'enseignante a ensuite présenté les chiffres : en Suisse, environ un tiers des aliments produits est perdu ou gaspillé, et une grande partie de ce gaspillage a lieu dans les ménages. Chaque personne jette en moyenne plus de cent kilos de nourriture par an.\n\nDepuis ce projet, Yasmine regarde le frigo de sa famille autrement. Avant de faire les courses, elle vérifie ce qui reste, et le dimanche soir, c'est elle qui invente un « repas des restes ».",
      wort: [["le gaspillage alimentaire","die Lebensmittelverschwendung"],["le défi","die Herausforderung"],["dégoûtant","eklig"],["la date limite","das Ablaufdatum"],["trop mûr","überreif"],["tordu","krumm"],["le pain perdu","Fotzelschnitten"],["à consommer de préférence avant","mindestens haltbar bis"],["le ménage","der Haushalt"],["les restes","die Resten"]],
      mc: [
        { q: "Was war die Herausforderung für die Klasse?", o: ["Für 20 Personen nur mit Lebensmitteln kochen, die weggeworfen worden wären","Ein Restaurant eröffnen","Möglichst billig einkaufen","Nur vegetarisch kochen"], a: 0 },
        { q: "Was gab der Supermarkt?", o: ["Brot vom Vortag","Joghurts, die am selben Tag abliefen","Überreife Tomaten","Geld"], a: 1 },
        { q: "Was lernte Yasmine über «mindestens haltbar bis»?", o: ["Nach dem Datum ist das Lebensmittel gefährlich","Nach dem Datum ist es nicht automatisch gefährlich","Man muss es sofort wegwerfen","Es gilt nur für Brot"], a: 1 },
        { q: "Wie viel Essen wirft eine Person in der Schweiz durchschnittlich pro Jahr weg?", o: ["Etwa 10 Kilo","Über 100 Kilo","Etwa 1 Tonne","Fast nichts"], a: 1 }
      ],
      rf: [
        { s: "Am Anfang fanden alle die Idee super.", a: false, x: "Sie fanden sie seltsam, sogar etwas eklig." },
        { s: "Aus dem alten Brot machten sie unter anderem Fotzelschnitten.", a: true },
        { s: "Etwa ein Drittel der produzierten Lebensmittel in der Schweiz geht verloren oder wird verschwendet.", a: true },
        { s: "Yasmine kocht jetzt am Sonntagabend ein Resten-Essen.", a: true }
      ],
      offen: [{ q: "Nenne zwei Dinge, die Yasmine seit dem Projekt anders macht (auf Deutsch).", l: "Sie prüft vor dem Einkaufen, was noch im Kühlschrank ist; sie erfindet am Sonntagabend ein Essen aus Resten." },
        { q: "Erkläre den Unterschied zwischen «mindestens haltbar bis» und «zu verbrauchen bis».", l: "«Mindestens haltbar bis» (à consommer de préférence avant): danach oft noch gut, prüfen. «Zu verbrauchen bis» (à consommer jusqu'au): danach nicht mehr essen (Gesundheitsrisiko)." },
        { q: "Écris en français une recette simple avec des restes.", l: "Zum Beispiel: Avec du vieux pain, des œufs et du lait, on fait du pain perdu." }] }
  });

  F("lh-match", "histoires", "text", "Le match décisif", "Ein wichtiges Fussballspiel und eine schwierige Entscheidung.", {
    1: { vor: "Spielst du in einem Team? Wie fühlst du dich vor einem wichtigen Spiel?",
      text: "Aujourd'hui, c'est la finale du tournoi. L'équipe de Marco joue contre l'équipe de Morges.\n\nÀ la mi-temps, le score est de zéro à zéro. Les joueurs sont fatigués. Il fait très chaud.\n\nÀ la dernière minute, Marco reçoit le ballon. Il court, il tire… et il marque ! L'équipe gagne un à zéro.\n\nTout le monde crie et saute de joie. Marco est le héros du match !",
      wort: [["la finale","der Final"],["le tournoi","das Turnier"],["la mi-temps","die Halbzeit"],["tirer","schiessen"],["marquer","ein Tor schiessen"],["sauter","springen"]],
      mc: [
        { q: "Gegen wen spielt Marcos Team?", o: ["Gegen Morges","Gegen Genf","Gegen Bern"], a: 0 },
        { q: "Wie steht es in der Halbzeit?", o: ["0:0","1:0","2:1"], a: 0 },
        { q: "Wann schiesst Marco das Tor?", o: ["In der letzten Minute","Am Anfang","In der Halbzeit"], a: 0 }
      ],
      rf: [
        { s: "Es ist sehr heiss.", a: true },
        { s: "Marcos Team verliert.", a: false, x: "Es gewinnt 1:0." },
        { s: "Marco ist der Held des Spiels.", a: true }
      ],
      offen: [{ q: "Was bedeutet «marquer» im Fussball?", l: "ein Tor schiessen" }] },
    2: { vor: "Was bedeutet Fairplay für dich?",
      text: "C'était la finale du championnat régional des juniors. Il restait cinq minutes et le score était de un à un. Marco a reçu le ballon près de la surface de réparation. Un défenseur de l'autre équipe a essayé de le bloquer. Marco est tombé.\n\nL'arbitre a sifflé : penalty ! Les supporters de l'équipe de Marco ont crié de joie. Mais Marco savait la vérité : le défenseur ne l'avait pas touché. Il avait trébuché tout seul.\n\nPendant quelques secondes, Marco a hésité. S'il ne disait rien, son équipe pouvait gagner la coupe. Mais il ne se sentait pas bien. Il est allé voir l'arbitre et lui a dit : « Il ne m'a pas touché, c'est ma faute. » L'arbitre l'a regardé, surpris, puis il a annulé le penalty.\n\nCertains coéquipiers étaient fâchés. Le match s'est terminé par des tirs au but, et l'équipe de Marco a perdu. Mais à la fin, l'entraîneur de l'équipe adverse est venu lui serrer la main. Et la semaine suivante, Marco a reçu le prix du fair-play de l'association cantonale de football.",
      wort: [["le championnat","die Meisterschaft"],["la surface de réparation","der Strafraum"],["l'arbitre","der Schiedsrichter"],["siffler","pfeifen"],["trébucher","stolpern"],["hésiter","zögern"],["annuler","annullieren"],["les tirs au but","das Penaltyschiessen"],["serrer la main","die Hand schütteln"]],
      mc: [
        { q: "Wie stand es fünf Minuten vor Schluss?", o: ["0:0","1:1","2:1","1:0"], a: 1 },
        { q: "Warum war der Penalty falsch?", o: ["Der Verteidiger hatte Marco nicht berührt","Es war ausserhalb des Strafraums","Marco war im Offside","Die Zeit war vorbei"], a: 0 },
        { q: "Was tat Marco?", o: ["Er schoss den Penalty","Er sagte dem Schiedsrichter die Wahrheit","Er schwieg","Er verliess das Feld"], a: 1 },
        { q: "Welchen Preis bekam Marco?", o: ["Den Preis als bester Spieler","Den Fairplay-Preis","Einen Pokal für das Team","Keinen"], a: 1 }
      ],
      rf: [
        { s: "Marco ist allein gestolpert.", a: true },
        { s: "Marco hat keine Sekunde gezögert.", a: false, x: "Er zögerte einige Sekunden." },
        { s: "Alle Teamkollegen waren stolz auf ihn.", a: false, x: "Einige waren wütend." },
        { s: "Der gegnerische Trainer schüttelte Marco die Hand.", a: true }
      ],
      offen: [{ q: "Warum hat Marco die Wahrheit gesagt? Antworte auf Deutsch.", l: "Er fühlte sich nicht gut dabei, mit einer Lüge zu gewinnen; Fairness war ihm wichtiger als der Sieg." },
        { q: "Wie sagt Marco auf Französisch, dass es seine Schuld war?", l: "« Il ne m'a pas touché, c'est ma faute. »" }] },
    3: { vor: "Gewinnen um jeden Preis: Welche Rolle spielen Druck von Eltern und Trainern im Jugendsport?",
      text: "Depuis qu'il a été repéré par le centre de formation d'un club de Super League, Marco vit sous pression. Il s'entraîne cinq fois par semaine, et chaque match est observé par des recruteurs. Son père, qui rêvait lui-même de devenir footballeur professionnel, assiste à toutes les rencontres et crie des instructions depuis le bord du terrain.\n\nLors d'un match important, Marco a raté une occasion facile. Depuis les tribunes, on a entendu la voix de son père : « Qu'est-ce que tu fais ? Concentre-toi ! » Marco a senti ses jambes devenir lourdes. Pendant le reste du match, il n'a plus osé prendre de risques.\n\nAprès le match, son entraîneur l'a pris à part. Il lui a expliqué que beaucoup de jeunes talents abandonnent le football vers quinze ou seize ans, non pas parce qu'ils ne sont pas assez bons, mais parce qu'ils ne prennent plus de plaisir. Le stress, la peur de l'échec et les attentes des adultes finissent par écraser la passion. L'entraîneur lui a aussi rappelé une réalité : parmi les jeunes des centres de formation, seule une très petite minorité devient professionnelle.\n\nMarco a eu le courage de parler à son père. Ce n'était pas facile. Au début, son père s'est défendu : « Je veux seulement t'aider. » Puis, après un long silence, il a avoué qu'il projetait peut-être ses propres rêves sur son fils. Ensemble, ils ont trouvé un accord : le père continue à venir aux matchs, mais sans crier. Et Marco commence en parallèle un apprentissage d'employé de commerce dans un club sportif, pour garder un pied dans le monde du sport, quoi qu'il arrive.",
      wort: [["être repéré","entdeckt werden"],["le centre de formation","das Nachwuchszentrum"],["le recruteur","der Scout"],["rater une occasion","eine Chance verpassen"],["oser","wagen"],["prendre à part","zur Seite nehmen"],["l'échec","das Scheitern"],["écraser","erdrücken"],["projeter ses rêves sur","seine Träume übertragen auf"],["quoi qu'il arrive","was auch immer passiert"]],
      mc: [
        { q: "Warum steht Marco unter Druck?", o: ["Er ist im Nachwuchszentrum eines Super-League-Clubs, Scouts beobachten ihn, der Vater schreit","Er hat schlechte Noten","Er ist verletzt","Er hat keinen Club"], a: 0 },
        { q: "Was passierte, nachdem der Vater geschrien hatte?", o: ["Marco schoss drei Tore","Marco wagte keine Risiken mehr","Marco verliess das Feld","Der Schiedsrichter stoppte das Spiel"], a: 1 },
        { q: "Warum hören laut Trainer viele junge Talente auf?", o: ["Sie sind nicht gut genug","Sie haben keine Freude mehr wegen Stress und Erwartungen","Sie werden verletzt","Sie verdienen zu wenig"], a: 1 },
        { q: "Welche Abmachung treffen Vater und Sohn?", o: ["Der Vater kommt nicht mehr","Der Vater kommt weiter, aber schreit nicht; Marco beginnt eine Lehre","Marco hört mit Fussball auf","Marco wechselt den Club"], a: 1 }
      ],
      rf: [
        { s: "Marco trainiert fünfmal pro Woche.", a: true },
        { s: "Laut Trainer werden die meisten Jugendlichen aus Nachwuchszentren Profis.", a: false, x: "Nur eine sehr kleine Minderheit." },
        { s: "Der Vater gab zu, dass er vielleicht seine eigenen Träume auf den Sohn überträgt.", a: true },
        { s: "Marcos Lehre hat nichts mit Sport zu tun.", a: false, x: "KV-Lehre in einem Sportclub." }
      ],
      offen: [{ q: "Was bedeutet es, «seine Träume auf ein Kind zu übertragen»? Erkläre mit dem Beispiel des Vaters.", l: "Der Vater wollte selbst Profi werden und erwartet nun, dass sein Sohn diesen Traum erfüllt; dadurch setzt er ihn unter Druck." },
        { q: "Warum ist die Lehre für Marco eine gute Lösung?", l: "Er hat einen Plan B und bleibt trotzdem in der Welt des Sports, egal ob es mit der Profikarriere klappt." },
        { q: "Écris en français un conseil pour les parents de jeunes sportifs.", l: "Zum Beispiel: Encouragez votre enfant, mais ne criez pas pendant le match." }] }
  });

  F("lh-anniversaire", "histoires", "text", "L'anniversaire surprise", "Eine Überraschungsparty, die fast verraten wird.", {
    1: { vor: "Hast du schon einmal eine Überraschung organisiert?",
      text: "Dimanche, c'est l'anniversaire de Léa. Elle a quinze ans. Ses amis préparent une fête surprise.\n\nIls décorent la salle avec des ballons. Ils font un gâteau au chocolat. Ils cachent les cadeaux sous la table.\n\nÀ six heures, Léa arrive. Tout le monde crie : « Surprise ! Joyeux anniversaire ! » Léa est très surprise. Elle rit et elle pleure en même temps.\n\nC'est le plus bel anniversaire de sa vie !",
      wort: [["l'anniversaire","der Geburtstag"],["décorer","dekorieren"],["le ballon","der Ballon"],["cacher","verstecken"],["le cadeau","das Geschenk"],["Joyeux anniversaire !","Alles Gute zum Geburtstag!"]],
      mc: [
        { q: "Wie alt wird Léa?", o: ["14","15","16"], a: 1 },
        { q: "Was für einen Kuchen machen die Freunde?", o: ["Schokoladenkuchen","Erdbeerkuchen","Käsekuchen"], a: 0 },
        { q: "Wo verstecken sie die Geschenke?", o: ["Unter dem Tisch","Im Schrank","Im Garten"], a: 0 }
      ],
      rf: [
        { s: "Die Party ist eine Überraschung.", a: true },
        { s: "Léa kommt um acht Uhr.", a: false, x: "Um sechs Uhr." },
        { s: "Léa lacht und weint gleichzeitig.", a: true }
      ],
      offen: [{ q: "Wie sagt man «Alles Gute zum Geburtstag!» auf Französisch?", l: "Joyeux anniversaire !" }] },
    2: { vor: "Wie schwierig ist es, ein Geheimnis zu bewahren?",
      text: "Pour les seize ans de Léa, ses amis ont organisé une fête surprise dans le local des jeunes du quartier. Tout était prévu depuis trois semaines : la musique, la décoration, un gâteau en forme de guitare, parce que Léa adore jouer de la guitare.\n\nLe problème, c'était Noé. Noé est très gentil, mais il ne sait pas garder un secret. Deux jours avant la fête, il a écrit dans le groupe de classe : « N'oubliez pas samedi, 18 h, pour la surprise de Léa ! » Le seul problème : Léa faisait aussi partie de ce groupe !\n\nPanique totale. Sami a eu une idée : il a vite écrit un autre message : « Pardon, Noé parle de la surprise pour notre prof, qui part à la retraite ! » Léa a répondu : « Ah cool, je peux aider ? » Tout le monde a respiré.\n\nLe samedi, Léa est arrivée au local en croyant qu'on préparait la fête pour le prof. Quand elle a vu le gâteau-guitare avec son nom, elle a compris. « Vous m'avez bien eue ! » a-t-elle dit en riant. Et Noé ? Il a promis de ne plus jamais écrire dans le groupe de classe.",
      wort: [["le local des jeunes","der Jugendtreff"],["prévu","geplant"],["garder un secret","ein Geheimnis bewahren"],["faire partie de","dazugehören"],["partir à la retraite","in Pension gehen"],["respirer","atmen"],["en croyant que","im Glauben, dass"],["Vous m'avez bien eue !","Ihr habt mich reingelegt!"]],
      mc: [
        { q: "Wo fand die Party statt?", o: ["Im Jugendtreff des Quartiers","Bei Léa zu Hause","In der Schule","Im Restaurant"], a: 0 },
        { q: "Warum hatte der Kuchen die Form einer Gitarre?", o: ["Léa spielt gern Gitarre","Es war billiger","Der Bäcker wollte es","Zufall"], a: 0 },
        { q: "Welchen Fehler machte Noé?", o: ["Er verlor das Geschenk","Er schrieb über die Überraschung im Klassenchat, in dem auch Léa war","Er kam zu spät","Er ass den Kuchen"], a: 1 },
        { q: "Wie rettete Sami die Situation?", o: ["Er löschte den Chat","Er behauptete, es gehe um eine Überraschung für den pensionierten Lehrer","Er rief Léa an","Er sagte die Party ab"], a: 1 }
      ],
      rf: [
        { s: "Die Party war seit drei Wochen geplant.", a: true },
        { s: "Léa merkte sofort, dass die Party für sie war.", a: false, x: "Sie glaubte, es sei für den Lehrer, bis sie den Kuchen sah." },
        { s: "Léa wollte bei der Party für den Lehrer helfen.", a: true },
        { s: "Noé versprach, nie mehr im Klassenchat zu schreiben.", a: true }
      ],
      offen: [{ q: "Warum musste Sami schnell reagieren? Antworte auf Deutsch.", l: "Weil Léa auch im Klassenchat war und die Überraschung sonst verraten gewesen wäre." },
        { q: "Was bedeutet «garder un secret»?", l: "ein Geheimnis bewahren" }] },
    3: { vor: "Ist es in Ordnung, für eine Überraschung zu lügen?",
      text: "Une semaine après sa fête surprise, Léa est venue voir Sami avec une question qui le préoccupait depuis. « Tu sais, j'ai adoré la fête. Mais j'ai repensé à ton message dans le groupe. Tu as inventé l'histoire du prof en deux secondes, et j'y ai cru complètement. Ça me fait un peu peur : si tu mens si bien, comment je peux savoir quand tu dis la vérité ? »\n\nSami ne s'attendait pas à cette question. Il a d'abord ri, puis il a vu que Léa était sérieuse. Il a réfléchi. « Je crois qu'il y a une différence entre un mensonge pour faire plaisir à quelqu'un et un mensonge pour lui faire du mal ou pour en profiter. Mon mensonge, c'était pour te protéger d'une déception. »\n\nLéa n'était pas totalement convaincue. « D'accord, mais les gens qui mentent pour en profiter se disent aussi qu'ils ont une bonne raison. » Ils en ont discuté longtemps, sur le chemin de l'école. Ils ont parlé des « petits mensonges » de tous les jours : dire qu'on aime un cadeau qu'on trouve moche, inventer une excuse pour ne pas aller à une soirée, cacher une mauvaise note à ses parents.\n\nÀ la fin, ils sont arrivés à une règle commune : un mensonge est acceptable seulement s'il est temporaire, s'il ne fait de mal à personne et si on peut l'expliquer ensuite. La surprise de Léa respectait ces trois critères : le soir même, tout le monde lui avait dit la vérité. « Et si un jour je te mens pour une autre raison, a dit Sami en souriant, tu as le droit de ne plus me croire. »",
      wort: [["préoccuper","beschäftigen"],["mentir / le mensonge","lügen / die Lüge"],["faire plaisir","Freude machen"],["en profiter","davon profitieren"],["la déception","die Enttäuschung"],["convaincu","überzeugt"],["moche","hässlich"],["temporaire","vorübergehend"],["le critère","das Kriterium"]],
      mc: [
        { q: "Was beschäftigt Léa?", o: ["Dass Sami so gut lügen kann","Dass die Party zu teuer war","Dass Noé den Chat benutzt","Dass der Lehrer in Pension geht"], a: 0 },
        { q: "Welchen Unterschied macht Sami zwischen Lügen?", o: ["Lügen, um jemandem Freude zu machen, oder um zu schaden/zu profitieren","Kleine und grosse Lügen","Lügen in der Schule und zu Hause","Es gibt keinen Unterschied"], a: 0 },
        { q: "Welchen Einwand bringt Léa?", o: ["Auch wer zum eigenen Vorteil lügt, glaubt einen guten Grund zu haben","Lügen ist immer erlaubt","Sami lügt nie","Überraschungen sind dumm"], a: 0 },
        { q: "Welche Regel finden sie gemeinsam?", o: ["Nie lügen","Eine Lüge ist okay, wenn sie vorübergehend ist, niemandem schadet und später erklärt wird","Nur Erwachsene dürfen lügen","Lügen nur im Chat"], a: 1 }
      ],
      rf: [
        { s: "Léa hat die Party nicht gefallen.", a: false, x: "Sie hat die Party geliebt." },
        { s: "Sami lachte zuerst über die Frage.", a: true },
        { s: "Sie sprachen auch über Alltagslügen wie eine schlechte Note verstecken.", a: true },
        { s: "Bei Léas Überraschung wurde die Wahrheit noch am selben Abend gesagt.", a: true }
      ],
      offen: [{ q: "Nenne die drei Kriterien der gemeinsamen Regel auf Deutsch.", l: "Die Lüge ist vorübergehend, schadet niemandem und kann danach erklärt werden." },
        { q: "Bist du mit der Regel einverstanden? Begründe kurz auf Deutsch.", l: "Individuelle Antwort, z. B.: Ja, weil … / Nein, weil auch solche Lügen Vertrauen zerstören können." },
        { q: "Écris en français un exemple de « petit mensonge » du texte.", l: "Zum Beispiel: dire qu'on aime un cadeau qu'on trouve moche." }] }
  });

  F("lh-montagne", "histoires", "text", "Perdus en montagne", "Eine Wanderung im Nebel wird gefährlich.", {
    1: { vor: "Was nimmst du mit, wenn du wandern gehst?",
      text: "Samedi, Lucas et son ami Ethan font une randonnée dans les Alpes. Il fait beau. Ils marchent pendant trois heures. En haut, ils mangent un pique-nique.\n\nMais l'après-midi, le brouillard arrive. Ils ne voient plus le chemin ! Ils ont peur.\n\nLucas prend son téléphone. Il appelle les secours. Une heure plus tard, un sauveteur arrive. Il les aide à descendre. Ouf ! Maintenant, ils regardent toujours la météo avant une randonnée.",
      wort: [["la randonnée","die Wanderung"],["en haut","oben"],["le brouillard","der Nebel"],["le chemin","der Weg"],["les secours","die Rettung"],["le sauveteur","der Retter"]],
      mc: [
        { q: "Wo wandern Lucas und Ethan?", o: ["In den Alpen","Am See","In der Stadt"], a: 0 },
        { q: "Was kommt am Nachmittag?", o: ["Nebel","Schnee","Sonne"], a: 0 },
        { q: "Wen ruft Lucas an?", o: ["Die Rettung","Seine Mutter","Einen Freund"], a: 0 }
      ],
      rf: [
        { s: "Sie wandern drei Stunden.", a: true },
        { s: "Im Nebel sehen sie den Weg gut.", a: false, x: "Sie sehen den Weg nicht mehr." },
        { s: "Jetzt schauen sie immer zuerst den Wetterbericht an.", a: true }
      ],
      offen: [{ q: "Was heisst «la randonnée»?", l: "die Wanderung" }] },
    2: { vor: "Was muss man bei einer Bergwanderung beachten?",
      text: "Lucas et Ethan avaient prévu une randonnée de cinq heures dans le Jura vaudois. Le matin, le ciel était bleu, et ils sont partis en t-shirt, avec seulement une bouteille d'eau chacun et quelques biscuits.\n\nVers quatorze heures, au sommet, le temps a changé brusquement. Des nuages noirs sont arrivés, la température a baissé et il a commencé à pleuvoir. Pour aller plus vite, Ethan a proposé de prendre un raccourci à travers la forêt. Mauvaise idée : après une demi-heure, ils ne trouvaient plus le sentier.\n\nIls avaient froid et leur téléphone n'avait presque plus de batterie. Lucas s'est rappelé un conseil de son père : quand on est perdu, il ne faut pas continuer à marcher au hasard. Ils se sont abrités sous un grand sapin et ils ont appelé le cent quarante-quatre. L'opératrice leur a demandé d'envoyer leur position par message.\n\nUne heure plus tard, une équipe de secours les a retrouvés. Ils étaient trempés, mais pas blessés. Le sauveteur leur a dit : « Vous avez fait deux erreurs et une bonne chose. » Les erreurs : l'équipement et le raccourci. La bonne chose : s'arrêter et appeler.",
      wort: [["prévoir","planen"],["le sommet","der Gipfel"],["brusquement","plötzlich"],["le raccourci","die Abkürzung"],["le sentier","der Wanderweg"],["au hasard","aufs Geratewohl"],["s'abriter","sich unterstellen"],["le sapin","die Tanne"],["trempé","durchnässt"]],
      mc: [
        { q: "Was war das Problem mit der Ausrüstung?", o: ["Zu schwer","Nur T-Shirt, wenig Wasser und ein paar Biskuits","Falsche Schuhe","Keine Karte"], a: 1 },
        { q: "Was schlug Ethan vor?", o: ["Umkehren","Eine Abkürzung durch den Wald","Warten","Die Eltern anrufen"], a: 1 },
        { q: "Was taten sie, als sie verloren waren?", o: ["Weiterlaufen","Sie stellten sich unter eine Tanne und riefen 144 an","Sie schliefen","Sie trennten sich"], a: 1 },
        { q: "Was verlangte die Telefonistin?", o: ["Ihren Namen","Ihren Standort per Nachricht","Ihre Adresse","Ein Foto"], a: 1 }
      ],
      rf: [
        { s: "Die Wanderung war im Waadtländer Jura.", a: true },
        { s: "Das Wetter änderte sich gegen 14 Uhr.", a: true },
        { s: "Die beiden waren verletzt.", a: false, x: "Sie waren durchnässt, aber nicht verletzt." },
        { s: "Laut Retter war es richtig, anzuhalten und anzurufen.", a: true }
      ],
      offen: [{ q: "Welche zwei Fehler und welche richtige Entscheidung nennt der Retter? Antworte auf Deutsch.", l: "Fehler: schlechte Ausrüstung und die Abkürzung. Richtig: anhalten und die Rettung anrufen." },
        { q: "Was bedeutet «il ne faut pas continuer à marcher au hasard»?", l: "Man soll nicht einfach planlos weiterlaufen." }] },
    3: { vor: "Wer soll bezahlen, wenn Leute aus Leichtsinn gerettet werden müssen?",
      text: "Trois semaines après leur aventure dans le Jura, Lucas a trouvé une lettre dans la boîte aux lettres. C'était la facture du sauvetage : neuf cent quatre-vingts francs pour l'intervention de l'équipe au sol. Heureusement, il n'y avait pas eu d'hélicoptère, sinon la somme aurait pu dépasser cinq mille francs.\n\nLes parents de Lucas n'étaient pas contents. Mais ils ont découvert que leur assurance maladie couvrait une partie des frais de sauvetage. Le reste, Lucas a décidé de le payer lui-même avec l'argent qu'il gagne en distribuant des journaux.\n\nCette histoire a lancé un débat en classe. Chaque été, les secouristes suisses interviennent des milliers de fois en montagne, et beaucoup d'accidents sont dus à un mauvais équipement ou à une mauvaise préparation. Certains élèves pensaient que les personnes imprudentes devraient payer tous les frais : « Si tu pars en t-shirt sans regarder la météo, c'est ta responsabilité. » D'autres n'étaient pas d'accord : si les secours coûtent trop cher, les gens risquent d'hésiter avant d'appeler, et c'est encore plus dangereux. Les sauveteurs eux-mêmes le répètent : il vaut mieux appeler trop tôt que trop tard.\n\nLucas, lui, a tiré sa propre conclusion. Il s'est inscrit à un cours de randonnée organisé par le Club alpin suisse pour les jeunes. Il y a appris à lire une carte, à utiliser une application de randonnée hors ligne et à préparer un sac avec tout le nécessaire : vêtements de pluie, couche chaude, nourriture, lampe frontale et batterie externe. « La montagne, dit-il maintenant, ce n'est pas un parc d'attractions. »",
      wort: [["la facture","die Rechnung"],["l'intervention","der Einsatz"],["au sol","am Boden"],["couvrir les frais","die Kosten übernehmen"],["imprudent","leichtsinnig"],["hésiter","zögern"],["s'inscrire","sich anmelden"],["hors ligne","offline"],["la lampe frontale","die Stirnlampe"]],
      mc: [
        { q: "Wie viel kostete die Rettung?", o: ["98 Franken","980 Franken","5000 Franken","9800 Franken"], a: 1 },
        { q: "Warum war es nicht noch teurer?", o: ["Es gab keinen Helikopter","Die Retter arbeiteten gratis","Es war Sonntag","Lucas war versichert"], a: 0 },
        { q: "Wie bezahlt Lucas den Rest?", o: ["Seine Eltern bezahlen alles","Mit Geld vom Zeitungsverteilen","Die Schule bezahlt","Gar nicht"], a: 1 },
        { q: "Welches Argument spricht dagegen, dass Leichtsinnige alles bezahlen?", o: ["Die Retter verdienen genug","Leute könnten zögern, anzurufen, was gefährlicher ist","Rettungen sind immer gratis","Niemand ist leichtsinnig"], a: 1 }
      ],
      rf: [
        { s: "Die Krankenkasse übernahm einen Teil der Kosten.", a: true },
        { s: "Viele Bergunfälle passieren wegen schlechter Ausrüstung oder Vorbereitung.", a: true },
        { s: "Die Retter sagen, man solle lieber zu spät als zu früh anrufen.", a: false, x: "Lieber zu früh als zu spät." },
        { s: "Lucas hat sich für einen Wanderkurs des SAC angemeldet.", a: true }
      ],
      offen: [{ q: "Nenne vier Dinge, die laut Kurs in einen Wanderrucksack gehören (Deutsch oder Französisch).", l: "Regenkleidung, warme Schicht, Essen, Stirnlampe, Powerbank (vêtements de pluie, couche chaude, nourriture, lampe frontale, batterie externe)." },
        { q: "Was meint Lucas mit «La montagne, ce n'est pas un parc d'attractions»?", l: "Die Berge sind kein ungefährlicher Freizeitpark; man muss sich gut vorbereiten und die Gefahren ernst nehmen." },
        { q: "Écris ton avis en français : Qui doit payer le sauvetage ? (deux phrases)", l: "Zum Beispiel: Je pense que l'assurance doit payer une partie. Mais les personnes imprudentes doivent aussi payer." }] }
  });

  F("lh-voisin", "histoires", "text", "Le nouveau voisin", "Ein neuer Nachbar aus der Ukraine zieht ein.", {
    1: { vor: "Wie begrüsst man neue Nachbarn?",
      text: "Dans l'immeuble de Nina, il y a une nouvelle famille. Le garçon s'appelle Artem. Il a quatorze ans. Il vient d'Ukraine.\n\nArtem ne parle pas encore bien français. Il est un peu timide. Nina veut l'aider. Elle lui montre l'école, la piscine et le parc.\n\nArtem aime le basket, comme Nina ! Le mercredi, ils jouent ensemble au parc. Artem apprend vite. Il dit : « Merci, Nina. Tu es une vraie amie. »",
      wort: [["l'immeuble","das Mehrfamilienhaus"],["le voisin","der Nachbar"],["timide","schüchtern"],["montrer","zeigen"],["apprendre","lernen"],["vrai","echt"]],
      mc: [
        { q: "Woher kommt Artem?", o: ["Aus der Ukraine","Aus Italien","Aus Spanien"], a: 0 },
        { q: "Was zeigt Nina Artem?", o: ["Die Schule, das Schwimmbad und den Park","Ihr Zimmer","Den Bahnhof"], a: 0 },
        { q: "Welchen Sport mögen beide?", o: ["Basketball","Fussball","Tennis"], a: 0 }
      ],
      rf: [
        { s: "Artem spricht schon sehr gut Französisch.", a: false, x: "Noch nicht gut." },
        { s: "Sie spielen am Mittwoch zusammen.", a: true },
        { s: "Artem lernt schnell.", a: true }
      ],
      offen: [{ q: "Was sagt Artem am Ende zu Nina?", l: "« Merci, Nina. Tu es une vraie amie. »" }] },
    2: { vor: "Wie fühlt es sich an, in einem neuen Land in eine neue Schule zu kommen?",
      text: "Quand Artem est arrivé dans la classe de Nina en septembre, il ne connaissait que quelques mots de français : « bonjour », « merci » et « je ne comprends pas ». Sa famille avait quitté Kharkiv à cause de la guerre et vivait maintenant à Lausanne.\n\nLes premières semaines étaient difficiles. Pendant les cours, Artem utilisait une application de traduction sur son téléphone. À la récréation, il restait souvent seul. Nina a remarqué qu'il dessinait très bien, surtout des voitures et des personnages de mangas.\n\nUn jour, elle lui a demandé de dessiner l'affiche pour le tournoi de basket de l'école. Artem a accepté. Son affiche était si belle que tout le monde a voulu savoir qui l'avait faite. Grâce à elle, plusieurs élèves sont venus lui parler.\n\nAprès six mois, Artem parlait déjà assez bien pour faire un exposé devant la classe. Il a présenté sa ville, Kharkiv, avec des photos d'avant la guerre. À la fin, il a dit : « Ici, j'ai trouvé des amis. Mais j'espère un jour montrer ma ville à Nina. »",
      wort: [["quitter","verlassen"],["la guerre","der Krieg"],["la traduction","die Übersetzung"],["la récréation","die Pause"],["dessiner","zeichnen"],["l'affiche","das Plakat"],["accepter","annehmen"],["l'exposé","der Vortrag"],["espérer","hoffen"]],
      mc: [
        { q: "Warum hat Artems Familie Kharkiv verlassen?", o: ["Wegen der Arbeit","Wegen des Krieges","Für die Ferien","Wegen der Schule"], a: 1 },
        { q: "Was half Artem im Unterricht?", o: ["Eine Übersetzungs-App","Ein Wörterbuch aus Papier","Sein Bruder","Die Lehrerin auf Ukrainisch"], a: 0 },
        { q: "Was konnte Artem besonders gut?", o: ["Singen","Zeichnen","Kochen","Rechnen"], a: 1 },
        { q: "Worüber hielt Artem nach sechs Monaten einen Vortrag?", o: ["Über Basketball","Über seine Stadt Kharkiv","Über Mangas","Über Lausanne"], a: 1 }
      ],
      rf: [
        { s: "Artem kam im September in die Klasse.", a: true },
        { s: "In der Pause spielte Artem von Anfang an mit allen.", a: false, x: "Er war oft allein." },
        { s: "Dank des Plakats sprachen mehrere Schüler mit Artem.", a: true },
        { s: "Artem möchte Nina eines Tages seine Stadt zeigen.", a: true }
      ],
      offen: [{ q: "Wie hat Nina Artem geholfen, Freunde zu finden? Antworte auf Deutsch.", l: "Sie bat ihn, das Plakat für das Basketballturnier zu zeichnen; das schöne Plakat machte die anderen neugierig." },
        { q: "Welche drei französischen Ausdrücke kannte Artem am Anfang?", l: "bonjour, merci, je ne comprends pas" }] },
    3: { vor: "Mehrsprachigkeit: Ist es ein Vorteil, mehrere Sprachen zu sprechen, auch wenn eine davon in der Schule keine Rolle spielt?",
      text: "Un an après son arrivée, Artem a été invité à parler devant les parents de l'école lors d'une soirée sur le thème « vivre avec plusieurs langues ». Nina l'a aidé à préparer son discours.\n\n« Quand je suis arrivé, a-t-il commencé, j'avais l'impression d'avoir perdu ma voix. En Ukraine, j'étais un élève qui parlait beaucoup, qui faisait des blagues. Ici, je ne pouvais rien dire. Les gens pensaient peut-être que j'étais timide ou pas très intelligent. C'était la chose la plus difficile : ne pas pouvoir montrer qui je suis. »\n\nIl a expliqué qu'à la maison, il parle ukrainien avec ses parents, mais souvent russe avec sa grand-mère, qui vient de l'est du pays. À l'école, il parle français, apprend l'allemand et l'anglais. « Au début, je pensais que mes langues ne servaient à rien ici. Puis un jour, une nouvelle élève est arrivée d'Ukraine, et c'est moi qui l'ai aidée. J'ai traduit pour elle et pour ses parents à la réunion avec l'enseignante. Là, j'ai compris que mes langues étaient une force. »\n\nIl a terminé avec un conseil pour les parents : « Parlez votre langue avec vos enfants. Ne pensez pas que ça les empêche d'apprendre le français. Les enfants peuvent avoir plusieurs langues dans la tête, comme on a plusieurs applications sur un téléphone. »\n\nLa salle a applaudi longtemps. Après la soirée, une maman portugaise est venue le remercier : elle avait arrêté de parler portugais avec sa fille, par peur de la gêner à l'école. « Je vais recommencer », a-t-elle dit.",
      wort: [["le discours","die Rede"],["perdre sa voix","seine Stimme verlieren"],["la blague","der Witz"],["servir à rien","zu nichts nützen"],["traduire","übersetzen"],["la réunion","die Besprechung"],["la force","die Stärke"],["empêcher","hindern"],["gêner","behindern, stören"]],
      mc: [
        { q: "Was war für Artem am Anfang am schwierigsten?", o: ["Das Essen","Nicht zeigen zu können, wer er ist","Das Wetter","Der Schulweg"], a: 1 },
        { q: "Welche Sprache spricht Artem mit seiner Grossmutter?", o: ["Ukrainisch","Oft Russisch","Französisch","Deutsch"], a: 1 },
        { q: "Wann merkte Artem, dass seine Sprachen eine Stärke sind?", o: ["Als er eine neue ukrainische Schülerin und ihre Eltern unterstützte","Als er eine gute Note bekam","Als er Deutsch lernte","Im Basketball"], a: 0 },
        { q: "Welchen Rat gibt Artem den Eltern?", o: ["Nur Französisch sprechen","Die eigene Sprache mit den Kindern sprechen","Keine Sprachen mischen","Englisch lernen"], a: 1 }
      ],
      rf: [
        { s: "In der Ukraine war Artem ein Schüler, der viel redete und Witze machte.", a: true },
        { s: "Artem lernt in der Schule Deutsch und Englisch.", a: true },
        { s: "Artem glaubt, dass die Muttersprache das Französischlernen verhindert.", a: false, x: "Er sagt das Gegenteil." },
        { s: "Eine portugiesische Mutter will wieder Portugiesisch mit ihrer Tochter sprechen.", a: true }
      ],
      offen: [{ q: "Erkläre Artems Vergleich mit den Apps auf einem Telefon.", l: "So wie ein Telefon mehrere Apps hat, kann ein Kind mehrere Sprachen im Kopf haben, ohne dass sie sich stören." },
        { q: "Warum dachten manche Leute am Anfang vielleicht, Artem sei schüchtern? Antworte auf Deutsch.", l: "Weil er wegen der Sprache nichts sagen konnte und sich nicht ausdrücken konnte." },
        { q: "Écris en français : Quelles langues est-ce que tu parles ? Avec qui ?", l: "Zum Beispiel: Je parle albanais avec mes parents et allemand à l'école." }] }
  });

  F("lh-concert", "histoires", "text", "Le concert", "Die Tickets für das grosse Konzert sind weg.", {
    1: { vor: "Warst du schon einmal an einem Konzert?",
      text: "Clara et Inès ont des billets pour le concert de leur chanteuse préférée. Le concert est samedi à Genève.\n\nSamedi matin, Clara cherche les billets. Ils ne sont pas dans son sac ! Elle cherche partout : dans sa chambre, dans la cuisine, dans la voiture. Rien !\n\nClara est triste. Puis Inès téléphone : « Les billets sont dans ton e-mail ! Ce sont des billets électroniques ! » Clara rit. Le soir, elles dansent et chantent au concert.",
      wort: [["le billet","das Ticket"],["le chanteur, la chanteuse","der Sänger, die Sängerin"],["partout","überall"],["triste","traurig"],["électronique","elektronisch"],["danser","tanzen"]],
      mc: [
        { q: "Wo ist das Konzert?", o: ["In Genf","In Zürich","In Paris"], a: 0 },
        { q: "Was sucht Clara?", o: ["Die Tickets","Ihr Handy","Ihren Schlüssel"], a: 0 },
        { q: "Wo sind die Tickets?", o: ["In ihrer E-Mail","Im Auto","In der Küche"], a: 0 }
      ],
      rf: [
        { s: "Das Konzert ist am Samstag.", a: true },
        { s: "Clara findet die Tickets in ihrer Tasche.", a: false, x: "Sie sind elektronisch, in der E-Mail." },
        { s: "Am Abend tanzen die beiden am Konzert.", a: true }
      ],
      offen: [{ q: "Was heisst «partout»?", l: "überall" }] },
    2: { vor: "Tickets im Internet kaufen: Worauf muss man aufpassen?",
      text: "Quand la chanteuse préférée de Clara a annoncé un concert à Zurich, les billets ont été vendus en douze minutes. Clara était en cours de maths à ce moment-là et elle n'a rien pu acheter. Elle était très déçue.\n\nLe soir, elle a trouvé une annonce sur un réseau social : « Vends deux billets pour le concert, 90 francs les deux, cause maladie. » C'était même moins cher que le prix officiel ! Clara a écrit au vendeur, qui a demandé un paiement immédiat par une application, avant d'envoyer les billets.\n\nHeureusement, Clara en a parlé à son grand frère, Malik. Il a regardé le profil du vendeur : il avait été créé trois jours plus tôt et n'avait aucune photo personnelle. « C'est sûrement une arnaque », a dit Malik. Il lui a montré un article : chaque année, beaucoup de fans perdent de l'argent avec de faux billets.\n\nClara n'a pas payé. Deux semaines plus tard, la chanteuse a annoncé une deuxième date. Cette fois, Clara a mis un réveil, s'est connectée sur le site officiel à l'heure exacte, et elle a eu ses billets.",
      wort: [["annoncer","ankündigen"],["déçu","enttäuscht"],["l'annonce","das Inserat"],["le réseau social","das soziale Netzwerk"],["le paiement","die Zahlung"],["immédiat","sofort"],["l'arnaque","der Betrug"],["faux","falsch, gefälscht"],["le réveil","der Wecker"]],
      mc: [
        { q: "Wie schnell waren die Tickets ausverkauft?", o: ["In 12 Minuten","In 12 Stunden","In 2 Tagen","In einer Woche"], a: 0 },
        { q: "Was war verdächtig am Inserat?", o: ["Billiger als der offizielle Preis und Zahlung sofort vor dem Versand","Es war auf Englisch","Es war zu teuer","Es hatte ein Foto"], a: 0 },
        { q: "Was fiel Malik am Profil des Verkäufers auf?", o: ["Es war drei Tage alt, ohne persönliche Fotos","Es hatte viele Freunde","Es war von einer Firma","Nichts"], a: 0 },
        { q: "Wie bekam Clara am Ende Tickets?", o: ["Über eine Freundin","Auf der offiziellen Website beim zweiten Konzert","Über das Inserat","Gar nicht"], a: 1 }
      ],
      rf: [
        { s: "Clara war im Matheunterricht, als der Verkauf begann.", a: true },
        { s: "Clara hat dem Verkäufer Geld geschickt.", a: false, x: "Sie hat nicht bezahlt." },
        { s: "Jedes Jahr verlieren viele Fans Geld mit gefälschten Tickets.", a: true },
        { s: "Für das zweite Konzert stellte Clara einen Wecker.", a: true }
      ],
      offen: [{ q: "Nenne zwei Warnzeichen für einen Betrug aus dem Text (auf Deutsch).", l: "Preis tiefer als offiziell; sofortige Zahlung vor dem Versand; Profil sehr neu und ohne persönliche Fotos." },
        { q: "Was bedeutet «une arnaque»?", l: "ein Betrug" }] },
    3: { vor: "Warum sind Konzerttickets so teuer geworden? Wer verdient daran?",
      text: "Pour beaucoup de jeunes, assister au concert d'une star internationale est devenu un luxe. Il y a dix ans, un billet pour un grand concert coûtait souvent entre soixante et cent francs. Aujourd'hui, les meilleures places peuvent dépasser trois cents francs, et certains billets revendus atteignent même plus de mille francs.\n\nPlusieurs raisons expliquent cette hausse. Depuis que les musiciens gagnent très peu avec le streaming, les concerts sont devenus leur principale source de revenus. Les tournées coûtent aussi beaucoup plus cher qu'avant : énormes écrans, effets spéciaux, centaines de techniciens. Enfin, certaines plateformes de vente utilisent des « prix dynamiques » : comme pour les billets d'avion, le prix monte automatiquement quand la demande est forte.\n\nLe marché de la revente pose un autre problème. Des personnes, et même des robots informatiques, achètent des centaines de billets dès l'ouverture de la vente, uniquement pour les revendre plus cher. Les vrais fans, eux, n'ont aucune chance.\n\nCertains artistes réagissent. Ils vendent des billets nominatifs, avec le nom de l'acheteur, et interdisent la revente au-dessus du prix officiel. D'autres réservent une partie des places à des prix bas pour les jeunes. En Suisse, des politiciens ont proposé de mieux contrôler la revente.\n\nClara, elle, a fait ses calculs. Avec le prix du billet, le train et un t-shirt, son concert lui a coûté presque deux cents francs, l'équivalent de deux mois d'argent de poche. « C'était magique, dit-elle, mais je ne pourrai pas le faire souvent. Pour moi, ce sont maintenant les petits concerts dans les salles de ma région qui comptent le plus. »",
      wort: [["assister à","teilnehmen an, besuchen"],["le luxe","der Luxus"],["revendre","weiterverkaufen"],["la hausse","der Anstieg"],["la source de revenus","die Einnahmequelle"],["la tournée","die Tournee"],["les prix dynamiques","die dynamischen Preise"],["nominatif","personalisiert"],["l'argent de poche","das Taschengeld"]],
      mc: [
        { q: "Warum sind Konzerte für Musiker wichtiger geworden?", o: ["Weil sie mit Streaming wenig verdienen","Weil sie gern reisen","Weil CDs teurer sind","Weil Radios sie nicht spielen"], a: 0 },
        { q: "Was sind «dynamische Preise»?", o: ["Der Preis steigt automatisch bei grosser Nachfrage","Der Preis ist immer gleich","Studenten zahlen weniger","Man bezahlt nach dem Konzert"], a: 0 },
        { q: "Was machen manche Leute und Roboter beim Verkaufsstart?", o: ["Sie kaufen Hunderte Tickets, um sie teurer weiterzuverkaufen","Sie verschenken Tickets","Sie blockieren die Website","Sie kaufen nur ein Ticket"], a: 0 },
        { q: "Was kostete Clara das Konzert insgesamt?", o: ["Etwa 50 Franken","Fast 200 Franken","Über 1000 Franken","Etwa 90 Franken"], a: 1 }
      ],
      rf: [
        { s: "Vor zehn Jahren kostete ein grosses Konzert oft 60 bis 100 Franken.", a: true },
        { s: "Tourneen sind heute billiger als früher.", a: false, x: "Sie kosten viel mehr (Bildschirme, Effekte, Techniker)." },
        { s: "Manche Künstler verkaufen personalisierte Tickets.", a: true },
        { s: "Clara will jetzt nur noch grosse Stadionkonzerte besuchen.", a: false, x: "Für sie zählen jetzt die kleinen Konzerte in der Region am meisten." }
      ],
      offen: [{ q: "Nenne drei Gründe für die höheren Ticketpreise (auf Deutsch).", l: "Musiker verdienen wenig mit Streaming; teure Tourneen; dynamische Preise; Weiterverkauf zu überhöhten Preisen." },
        { q: "Welche Massnahmen ergreifen manche Künstler gegen den Weiterverkauf?", l: "Personalisierte Tickets, Verbot des Weiterverkaufs über dem offiziellen Preis, günstige Plätze für Jugendliche." },
        { q: "Écris en français : Quel concert est-ce que tu voudrais voir ? Combien est-ce que tu paierais ?", l: "Zum Beispiel: Je voudrais voir … Je paierais cinquante francs au maximum." }] }
  });
  // ======================= LESEN · TEXTES PRATIQUES (Alltagstexte) =======================
  F("tp-messages", "fpratique", "text", "Des messages entre amis", "Ein Chat: Abmachen für den Samstag.", {
    1: { vor: "Wie machst du mit Freunden etwas ab?",
      text: "Léo : Salut ! On va au cinéma samedi ? 🎬\nZoé : Oui, super ! Quel film ?\nLéo : Le nouveau film de super-héros. Il commence à 15 h.\nZoé : OK. On se retrouve où ?\nLéo : Devant le cinéma à 14 h 45.\nZoé : Parfait. J'invite Sami aussi ?\nLéo : Oui, bonne idée ! À samedi !",
      wort: [["on va","wir gehen"],["se retrouver","sich treffen"],["devant","vor"],["inviter","einladen"],["bonne idée","gute Idee"]],
      mc: [
        { q: "Wohin wollen Léo und Zoé gehen?", o: ["Ins Kino","Ins Schwimmbad","In den Park"], a: 0 },
        { q: "Wann beginnt der Film?", o: ["14.45 Uhr","15.00 Uhr","16.00 Uhr"], a: 1 },
        { q: "Wen will Zoé einladen?", o: ["Sami","Léa","Noah"], a: 0 }
      ],
      rf: [
        { s: "Sie treffen sich vor dem Kino.", a: true },
        { s: "Der Film ist ein Liebesfilm.", a: false, x: "Ein Superheldenfilm." },
        { s: "Léo findet die Idee mit Sami gut.", a: true }
      ],
      offen: [{ q: "Schreibe auf Französisch: «Wo treffen wir uns?»", l: "On se retrouve où ?" }] },
    2: { vor: "Was passiert, wenn sich Pläne kurzfristig ändern?",
      text: "Groupe « Sortie samedi » 👥\nZoé : Hello ! Alors, toujours d'accord pour le lac samedi ?\nSami : Oui ! J'apporte mon ballon de volley 🏐\nLéo : Moi aussi je viens, mais pas avant 13 h, j'ai entraînement le matin.\nZoé : Pas de problème. On prend le train de 12 h 34 à la gare ?\nInès : Désolée, je dois garder ma petite sœur jusqu'à 14 h 😕\nSami : Elle peut venir avec nous, non ?\nInès : Je demande à ma mère…\nInès : Ma mère dit OK, si je fais attention à elle !\nZoé : Super ! Attention : la météo dit qu'il va pleuvoir à partir de 17 h ☔\nLéo : Alors on rentre vers 16 h 30. Je vous rejoins directement à la plage à 13 h 30.\nZoé : Parfait. N'oubliez pas la crème solaire !",
      wort: [["toujours d'accord","immer noch einverstanden"],["apporter","mitbringen"],["garder","hüten, aufpassen auf"],["faire attention à","aufpassen auf"],["à partir de","ab"],["rejoindre","nachkommen, treffen"],["la crème solaire","die Sonnencreme"]],
      mc: [
        { q: "Wohin geht die Gruppe am Samstag?", o: ["An den See","Ins Kino","In die Berge","Ins Einkaufszentrum"], a: 0 },
        { q: "Warum kommt Léo später?", o: ["Er hat am Morgen Training","Er muss arbeiten","Er schläft lange","Er hütet seine Schwester"], a: 0 },
        { q: "Was ist Inès' Problem?", o: ["Sie ist krank","Sie muss bis 14 Uhr auf ihre kleine Schwester aufpassen","Sie hat kein Geld","Sie hat keine Lust"], a: 1 },
        { q: "Wann wollen sie zurückfahren?", o: ["Um 13.30 Uhr","Gegen 16.30 Uhr","Um 17 Uhr","Am Abend"], a: 1 }
      ],
      rf: [
        { s: "Sami bringt einen Volleyball mit.", a: true },
        { s: "Inès darf ihre Schwester mitnehmen.", a: true },
        { s: "Laut Wetterbericht regnet es ab 15 Uhr.", a: false, x: "Ab 17 Uhr." },
        { s: "Léo trifft die anderen direkt am Strand.", a: true }
      ],
      offen: [{ q: "Welchen Zug nehmen die anderen? Antworte mit der Uhrzeit.", l: "Den Zug um 12.34 Uhr." },
        { q: "Was bedeutet «N'oubliez pas la crème solaire !»?", l: "Vergesst die Sonnencreme nicht!" }] },
    3: { vor: "Gruppenchats: Was kann schiefgehen, wenn man Nachrichten falsch versteht?",
      text: "Groupe « Projet d'histoire 9e » 📚\nMila (lundi, 19 h 02) : Rappel : on doit rendre l'exposé sur la Révolution française vendredi. On se répartit le travail ?\nNoé (19 h 15) : Je fais l'introduction et les causes de la révolution.\nMila (19 h 16) : Ok. Moi, je fais la prise de la Bastille.\nYanis (21 h 47) : Désolé, je viens de voir. Je peux faire Napoléon ?\nMila (21 h 50) : Napoléon, c'est après la révolution, ce n'est pas notre sujet 😅 Tu pourrais faire la Déclaration des droits de l'homme ?\nYanis (21 h 52) : Ok 👍\nMila (mercredi, 18 h 30) : Vous avez fini vos parties ? Il faut tout mettre ensemble demain soir au plus tard.\nNoé (18 h 41) : Presque fini. J'ai un problème : ma source dit 1789, une autre 1792 pour la fin de la monarchie. C'est quoi le bon ?\nMila (18 h 45) : La révolution commence en 1789, mais la monarchie est abolie en 1792. Les deux sont justes, mais pour des événements différents !\nYanis (23 h 10) : Euh… j'ai fait Napoléon finalement, j'avais déjà commencé 😬\nMila (23 h 12) : Yanis !!! On en a parlé lundi 😤\nNoé (23 h 20) : Calme. On peut garder deux diapositives de Napoléon comme conclusion : « Ce qui vient après ». Yanis, tu fais quand même la Déclaration demain ?\nYanis (23 h 21) : Oui, promis. Désolé, je n'avais pas bien lu.",
      wort: [["le rappel","die Erinnerung"],["rendre","abgeben"],["se répartir le travail","die Arbeit aufteilen"],["la prise de la Bastille","der Sturm auf die Bastille"],["mettre ensemble","zusammenfügen"],["au plus tard","spätestens"],["abolir","abschaffen"],["la diapositive","die Folie"],["promis","versprochen"]],
      mc: [
        { q: "Worum geht es im Projekt?", o: ["Um die Französische Revolution","Um Napoleon","Um die Schweiz","Um den Ersten Weltkrieg"], a: 0 },
        { q: "Welches Thema sollte Yanis übernehmen?", o: ["Napoleon","Die Erklärung der Menschenrechte","Die Einleitung","Den Sturm auf die Bastille"], a: 1 },
        { q: "Wie löst Mila Noés Problem mit den Jahreszahlen?", o: ["Eine Quelle ist falsch","1789 Beginn der Revolution, 1792 Abschaffung der Monarchie: beides stimmt","Man nimmt den Durchschnitt","Man fragt die Lehrerin"], a: 1 },
        { q: "Welchen Kompromiss schlägt Noé vor?", o: ["Yanis wird aus der Gruppe genommen","Zwei Folien über Napoleon als Schluss, und Yanis macht trotzdem die Erklärung","Napoleon ersetzt die Bastille","Sie geben später ab"], a: 1 }
      ],
      rf: [
        { s: "Die Präsentation muss am Freitag abgegeben werden.", a: true },
        { s: "Yanis hat die Nachrichten sofort gelesen.", a: false, x: "Er hat sie erst spät gesehen («je viens de voir»)." },
        { s: "Mila hat sich über Yanis geärgert.", a: true },
        { s: "Yanis gibt zu, dass er nicht gut gelesen hat.", a: true }
      ],
      offen: [{ q: "Was ist das eigentliche Problem in der Gruppe? Antworte auf Deutsch.", l: "Yanis hat die Abmachung nicht richtig gelesen bzw. ignoriert und ein anderes Thema bearbeitet; die Kommunikation im Chat war nicht klar genug." },
        { q: "Wie reagiert Noé auf den Streit? Was zeigt das über ihn?", l: "Er beruhigt die Gruppe und schlägt einen Kompromiss vor; er ist ausgleichend und lösungsorientiert." },
        { q: "Écris un message en français pour répartir le travail dans un groupe.", l: "Zum Beispiel: Je fais l'introduction. Qui fait la conclusion ?" }] }
  });

  F("tp-annonces", "fpratique", "text", "Petites annonces", "Inserate lesen: Was wird verkauft, gesucht, angeboten?", {
    1: { vor: "Hast du schon einmal etwas im Internet verkauft oder gekauft?",
      text: "À VENDRE : vélo rouge pour enfant, 6–9 ans. Très bon état. 80 francs. Tél. 079 123 45 67\n\nCHERCHE : chat perdu, noir avec une tache blanche. Il s'appelle Félix. Récompense ! Tél. 078 765 43 21\n\nCOURS DE GUITARE : jeune musicien donne des cours pour débutants. 20 francs l'heure. Le mercredi après-midi. E-mail : max.guitare@mail.ch",
      wort: [["à vendre","zu verkaufen"],["l'état","der Zustand"],["chercher","suchen"],["la tache","der Fleck"],["la récompense","die Belohnung"],["le débutant","der Anfänger"]],
      mc: [
        { q: "Was kostet das Velo?", o: ["20 Franken","80 Franken","100 Franken"], a: 1 },
        { q: "Wie sieht die Katze aus?", o: ["Schwarz mit einem weissen Fleck","Weiss","Grau"], a: 0 },
        { q: "Wann gibt es Gitarrenstunden?", o: ["Am Mittwochnachmittag","Am Samstag","Jeden Tag"], a: 0 }
      ],
      rf: [
        { s: "Das Velo ist für Kinder von 6 bis 9 Jahren.", a: true },
        { s: "Wer die Katze findet, bekommt eine Belohnung.", a: true },
        { s: "Die Gitarrenstunden sind für Fortgeschrittene.", a: false, x: "Für Anfänger («débutants»)." }
      ],
      offen: [{ q: "Was heisst «à vendre»?", l: "zu verkaufen" }] },
    2: { vor: "Worauf achtest du, wenn du ein Inserat liest?",
      text: "JOB D'ÉTÉ – Le camping du Lac à Estavayer cherche des jeunes (dès 16 ans) pour juillet et août : accueil des clients, nettoyage, petit snack. 20 h par semaine, 18 francs de l'heure. Français et allemand souhaités. Candidature avec CV à : jobs@camping-lac.ch avant le 31 mai.\n\nÀ DONNER : canapé gris, 3 places, un peu usé mais propre. À venir chercher à Bulle (2e étage sans ascenseur !). Premier arrivé, premier servi.\n\nCOLOCATION – Étudiante (21 ans) cherche colocataire pour appartement de 3 pièces à Fribourg, près de la gare. Chambre meublée de 14 m², 550 francs par mois, charges comprises. Non-fumeur, pas d'animaux. Libre dès le 1er septembre.\n\nBABY-SITTING – Famille avec deux enfants (4 et 7 ans) cherche baby-sitter sérieux/se pour 2 soirs par mois à Payerne. Cours de baby-sitting de la Croix-Rouge souhaité.",
      wort: [["le job d'été","der Sommerjob"],["dès 16 ans","ab 16 Jahren"],["souhaité","erwünscht"],["à donner","zu verschenken"],["usé","abgenutzt"],["l'ascenseur","der Lift"],["la colocation","die Wohngemeinschaft"],["meublé","möbliert"],["charges comprises","inklusive Nebenkosten"]],
      mc: [
        { q: "Ab welchem Alter kann man sich für den Sommerjob bewerben?", o: ["Ab 14","Ab 16","Ab 18","Ab 20"], a: 1 },
        { q: "Wie viel verdient man pro Stunde auf dem Camping?", o: ["16 Franken","18 Franken","20 Franken","22 Franken"], a: 1 },
        { q: "Was ist beim Sofa zu beachten?", o: ["Es ist im 2. Stock ohne Lift","Es ist neu","Es kostet 50 Franken","Es wird geliefert"], a: 0 },
        { q: "Was ist im WG-Zimmer NICHT erlaubt?", o: ["Rauchen und Haustiere","Besuch","Kochen","Musik"], a: 0 }
      ],
      rf: [
        { s: "Für den Sommerjob sind Französisch und Deutsch erwünscht.", a: true },
        { s: "Das Sofa ist gratis.", a: true },
        { s: "Das WG-Zimmer kostet 550 Franken plus Nebenkosten.", a: false, x: "Nebenkosten inbegriffen («charges comprises»)." },
        { s: "Für das Babysitting ist ein Kurs vom Roten Kreuz erwünscht.", a: true }
      ],
      offen: [{ q: "Bis wann muss man sich für den Sommerjob bewerben?", l: "Bis am 31. Mai." },
        { q: "Was bedeutet «Premier arrivé, premier servi»?", l: "Wer zuerst kommt, mahlt zuerst." }] },
    3: { vor: "Wie erkennt man unseriöse oder betrügerische Angebote?",
      text: "Lisez ces trois annonces trouvées sur Internet.\n\nANNONCE A – Gagnez 3000 francs par mois depuis chez vous ! Travail simple sur téléphone, 2 heures par jour. Aucune expérience nécessaire. Pour commencer, payez seulement 99 francs de frais d'inscription. Places limitées, répondez vite !\n\nANNONCE B – La boulangerie Clément à Morat cherche un/e apprenti/e boulanger-pâtissier-confiseur CFC pour août. Nous offrons une formation complète dans une petite équipe motivée. Horaires : début à 4 h, 5 jours par semaine, deux week-ends libres par mois. Stage de 2 jours obligatoire avant la candidature. Contact : Madame Clément, 026 670 12 34.\n\nANNONCE C – iPhone dernière génération, neuf, encore emballé, 250 francs seulement (prix en magasin : 1200 francs). Je suis à l'étranger, je vous l'envoie par la poste après paiement. Pas de rencontre possible.\n\nLes experts en sécurité donnent quelques conseils pour reconnaître une arnaque : une offre beaucoup trop belle pour être vraie ; on vous demande de payer avant de recevoir quelque chose ; on vous met sous pression (« vite », « places limitées ») ; le vendeur refuse une rencontre ou reste flou sur son identité. Une annonce sérieuse, au contraire, donne des informations précises, un nom, une adresse ou un numéro fixe, et elle mentionne aussi les aspects moins agréables, comme des horaires difficiles.",
      wort: [["les frais d'inscription","die Anmeldegebühr"],["places limitées","beschränkte Plätze"],["la formation complète","die vollständige Ausbildung"],["obligatoire","obligatorisch"],["emballé","verpackt"],["à l'étranger","im Ausland"],["trop beau pour être vrai","zu schön, um wahr zu sein"],["flou","unklar"],["mentionner","erwähnen"]],
      mc: [
        { q: "Welche Anzeige ist seriös?", o: ["Anzeige A","Anzeige B","Anzeige C","Keine"], a: 1 },
        { q: "Welches Warnzeichen hat Anzeige A?", o: ["Man muss zuerst 99 Franken bezahlen","Sie nennt eine Adresse","Sie erwähnt schwierige Arbeitszeiten","Sie verlangt eine Schnupperlehre"], a: 0 },
        { q: "Was ist bei Anzeige C verdächtig?", o: ["Der Preis ist viel zu tief und der Verkäufer will kein Treffen","Das Handy ist gebraucht","Der Preis ist zu hoch","Es ist ein altes Modell"], a: 0 },
        { q: "Woran erkennt man eine seriöse Anzeige laut Text auch?", o: ["Sie erwähnt auch unangenehme Seiten, z. B. schwierige Arbeitszeiten","Sie verspricht viel Geld","Sie drängt zur Eile","Sie hat viele Emojis"], a: 0 }
      ],
      rf: [
        { s: "In der Bäckerei beginnt die Arbeit um 4 Uhr.", a: true },
        { s: "Bei der Bäckerei ist eine zweitägige Schnupperlehre vor der Bewerbung obligatorisch.", a: true },
        { s: "Der Verkäufer des iPhones möchte sich gern persönlich treffen.", a: false, x: "«Pas de rencontre possible.»" },
        { s: "Zeitdruck («vite») ist laut Experten ein gutes Zeichen.", a: false, x: "Es ist ein Warnzeichen." }
      ],
      offen: [{ q: "Nenne drei Warnzeichen für Betrug aus dem Text (auf Deutsch).", l: "Angebot zu schön, um wahr zu sein; zuerst bezahlen müssen; Zeitdruck; Verkäufer will kein Treffen oder bleibt unklar." },
        { q: "Warum wirkt Anzeige B vertrauenswürdig? Nenne zwei Gründe.", l: "Name, Ort und Telefonnummer sind angegeben; genaue Infos zur Ausbildung; auch die schwierigen Arbeitszeiten werden erwähnt." },
        { q: "Écris une petite annonce en français pour vendre quelque chose.", l: "Zum Beispiel: À vendre : vélo bleu, bon état, 100 francs. Tél. …" }] }
  });

  F("tp-menu", "fpratique", "text", "Le menu du restaurant", "Eine Speisekarte lesen und auswählen.", {
    1: { vor: "Was isst du gern im Restaurant?",
      text: "Restaurant Le Petit Lac – Menu\n\nEntrées\nSalade verte : 7.50\nSoupe de légumes : 8.–\n\nPlats\nSpaghetti bolognaise : 18.–\nPoulet avec frites : 22.–\nRisotto aux champignons (végétarien) : 20.–\n\nDesserts\nGlace (2 boules) : 6.–\nMousse au chocolat : 8.50\n\nBoissons\nEau minérale : 4.–\nJus de pomme : 4.50",
      wort: [["l'entrée","die Vorspeise"],["le plat","das Hauptgericht"],["le poulet","das Poulet"],["les champignons","die Pilze"],["la boule","die Kugel"],["la boisson","das Getränk"]],
      mc: [
        { q: "Welches Hauptgericht ist vegetarisch?", o: ["Risotto mit Pilzen","Spaghetti bolognaise","Poulet mit Pommes"], a: 0 },
        { q: "Was kostet die Gemüsesuppe?", o: ["7.50","8.–","18.–"], a: 1 },
        { q: "Was ist das teuerste Hauptgericht?", o: ["Poulet mit Pommes","Risotto","Spaghetti"], a: 0 }
      ],
      rf: [
        { s: "Ein Glacé hat zwei Kugeln.", a: true },
        { s: "Der Apfelsaft kostet 4 Franken.", a: false, x: "4.50 Franken." },
        { s: "Es gibt eine Schokoladenmousse.", a: true }
      ],
      offen: [{ q: "Du bestellst Spaghetti und Mineralwasser. Wie viel bezahlst du?", l: "18 + 4 = 22 Franken." }] },
    2: { vor: "Was bedeuten Begriffe wie «menu du jour» oder «fait maison»?",
      text: "Café-Restaurant de la Gare – Bulle\n\nMENU DU JOUR (lundi–vendredi, 11 h 30–14 h) : 19.50\nPotage du jour + plat du jour + café\nLundi : émincé de porc, rösti\nMardi : filet de poisson, riz, légumes\nMercredi : lasagnes maison\nJeudi : poulet au curry, riz basmati\nVendredi : fondue moitié-moitié (supplément 6.–)\n\nÀ LA CARTE\nCroûte au fromage, œuf, salade : 21.–\nBurger du chef (bœuf suisse), frites maison : 24.–\nBurger végétarien (galette de pois chiches) : 22.–\nAssiette d'enfant (jusqu'à 12 ans) : 12.–\n\nPour les apprentis et étudiants : 10 % de réduction sur présentation de la carte (sauf menu du jour).\nTous nos plats peuvent contenir des allergènes. Demandez à notre personnel !\nFermé le dimanche.",
      wort: [["le menu du jour","das Tagesmenü"],["le potage","die Suppe"],["l'émincé","das Geschnetzelte"],["fait maison / maison","hausgemacht"],["le supplément","der Zuschlag"],["la galette de pois chiches","das Kichererbsen-Plätzchen"],["sur présentation de","gegen Vorweisen von"],["l'allergène","das Allergen"]],
      mc: [
        { q: "Was gehört zum Tagesmenü?", o: ["Suppe, Tagesgericht und Kaffee","Nur das Hauptgericht","Vorspeise und Dessert","Getränk und Dessert"], a: 0 },
        { q: "Was gibt es am Mittwoch?", o: ["Fisch","Hausgemachte Lasagne","Fondue","Poulet Curry"], a: 1 },
        { q: "Wie viel kostet das Tagesmenü am Freitag mit Fondue?", o: ["19.50","25.50","21.–","24.–"], a: 1 },
        { q: "Wer bekommt 10 % Rabatt?", o: ["Kinder","Lernende und Studierende mit Ausweis","Alle am Montag","Senioren"], a: 1 }
      ],
      rf: [
        { s: "Das Tagesmenü gibt es auch am Samstag.", a: false, x: "Nur Montag bis Freitag." },
        { s: "Der Burger des Chefs ist aus Schweizer Rindfleisch.", a: true },
        { s: "Der Rabatt gilt auch für das Tagesmenü.", a: false, x: "«sauf menu du jour» – ausser Tagesmenü." },
        { s: "Das Restaurant ist am Sonntag geschlossen.", a: true }
      ],
      offen: [{ q: "Du bist Lernende/r und bestellst den vegetarischen Burger. Wie viel bezahlst du mit Rabatt?", l: "22 Franken minus 10 % = 19.80 Franken." },
        { q: "Was soll man tun, wenn man eine Allergie hat? Antworte auf Deutsch.", l: "Das Personal fragen, denn alle Gerichte können Allergene enthalten." }] },
    3: { vor: "Was sagen Speisekarten über Herkunft, Saison und Nachhaltigkeit aus?",
      text: "AUBERGE DU JURA – Saignelégier\n« Cuisine du terroir, produits locaux et de saison »\n\nNotre philosophie : 80 % de nos produits viennent de moins de 50 km. Notre viande provient de fermes de la région, notre fromage de la fromagerie du village. Nous travaillons « du museau à la queue » : nous utilisons toutes les parties de l'animal.\n\nENTRÉES\nTête de moine AOP en rosettes, pain de seigle : 14.–\nVelouté de courge, graines torréfiées (selon saison) : 12.–\n\nPLATS\nSaucisse d'Ajoie IGP, lentilles vertes, sauce au vin rouge : 28.–\nTruite du Doubs, beurre aux herbes, pommes vapeur : 34.–\nCôte de cheval du Jura (élevage à 8 km), légumes du marché : 39.–\nGâteau aux pommes de terre et aux poireaux, salade (végétarien) : 25.–\n\nDESSERTS\nDamassine sorbet (liqueur de prune régionale, contient de l'alcool) : 9.–\nMeringues de la Gruyère, double crème : 12.–\n\nNous ne servons ni tomates ni fraises en hiver. Le pain non consommé est transformé en croûtons ou donné le lendemain à une association. Les restes peuvent être emportés dans une boîte consignée (2 francs, remboursés au retour).",
      wort: [["la cuisine du terroir","die regionale Küche"],["provenir de","stammen aus"],["du museau à la queue","von der Schnauze bis zum Schwanz"],["AOP / IGP","geschützte Ursprungsbezeichnung / geschützte geografische Angabe"],["le velouté","die Cremesuppe"],["la truite","die Forelle"],["l'élevage","die Zucht"],["la boîte consignée","die Mehrwegbox mit Depot"]],
      mc: [
        { q: "Woher stammen 80 % der Produkte?", o: ["Aus der ganzen Schweiz","Aus weniger als 50 km Entfernung","Aus Frankreich","Aus dem eigenen Garten"], a: 1 },
        { q: "Was bedeutet «du museau à la queue»?", o: ["Man verwendet alle Teile des Tieres","Man isst nur Fisch","Man kocht nur Desserts","Man serviert schnell"], a: 0 },
        { q: "Welches Dessert ist für Jugendliche nicht geeignet?", o: ["Das Damassine-Sorbet, weil es Alkohol enthält","Die Meringues","Beide","Keines"], a: 0 },
        { q: "Was passiert mit nicht gegessenem Brot?", o: ["Es wird weggeworfen","Es wird zu Croûtons oder am nächsten Tag einem Verein gegeben","Es wird verkauft","Es wird den Tieren gefüttert"], a: 1 }
      ],
      rf: [
        { s: "Das Pferdefleisch stammt aus einer Zucht 8 km entfernt.", a: true },
        { s: "Im Winter serviert das Restaurant Erdbeeren.", a: false, x: "Keine Tomaten und Erdbeeren im Winter." },
        { s: "Das vegetarische Gericht ist der Kartoffel-Lauch-Kuchen.", a: true },
        { s: "Für die Mehrwegbox bezahlt man 2 Franken, die man zurückbekommt.", a: true }
      ],
      offen: [{ q: "Nenne drei Massnahmen des Restaurants für Nachhaltigkeit (auf Deutsch).", l: "Regionale und saisonale Produkte (80 % aus <50 km), ganze Tiere verwerten, kein Wintergemüse wie Tomaten/Erdbeeren, Brot weiterverwerten oder spenden, Mehrwegboxen für Resten." },
        { q: "Du bestellst die Saucisse d'Ajoie und die Meringues. Wie viel bezahlst du?", l: "28 + 12 = 40 Franken." },
        { q: "Écris en français ta commande : une entrée et un plat.", l: "Zum Beispiel: Je voudrais le velouté de courge et la truite, s'il vous plaît." }] }
  });

  F("tp-horaire", "fpratique", "text", "L'horaire du train", "Einen Fahrplan lesen und die richtige Verbindung finden.", {
    1: { vor: "Wie liest du einen Fahrplan?",
      text: "Lausanne → Genève\n\nDépart 08:15 – Arrivée 08:57 – voie 3 – direct\nDépart 08:45 – Arrivée 09:35 – voie 5 – arrêts à Morges, Nyon\nDépart 09:15 – Arrivée 09:57 – voie 3 – direct\n\nAttention : le train de 08:45 a 5 minutes de retard aujourd'hui.",
      wort: [["le départ","die Abfahrt"],["l'arrivée","die Ankunft"],["la voie","das Gleis"],["direct","direkt, ohne Halt"],["l'arrêt","der Halt"],["le retard","die Verspätung"]],
      mc: [
        { q: "Wann kommt der Zug von 08:15 in Genf an?", o: ["08:57","09:35","09:15"], a: 0 },
        { q: "Welcher Zug hält in Morges und Nyon?", o: ["Der Zug um 08:45","Der Zug um 08:15","Der Zug um 09:15"], a: 0 },
        { q: "Welcher Zug hat heute Verspätung?", o: ["08:45","08:15","09:15"], a: 0 }
      ],
      rf: [
        { s: "Der Zug von 08:15 fährt direkt.", a: true },
        { s: "Der Zug von 09:15 fährt auf Gleis 5.", a: false, x: "Auf Gleis 3." },
        { s: "Die Verspätung beträgt 5 Minuten.", a: true }
      ],
      offen: [{ q: "Du musst um 09:30 in Genf sein. Welchen Zug nimmst du?", l: "Den Zug um 08:15 (Ankunft 08:57)." }] },
    2: { vor: "Wie planst du eine Reise mit Umsteigen?",
      text: "Votre voyage : Fribourg → Montreux, samedi\n\nOption 1\nFribourg dép. 09:04 (voie 2) → Lausanne arr. 09:47\nLausanne dép. 09:54 (voie 6) → Montreux arr. 10:14\nDurée : 1 h 10 – 1 changement\n\nOption 2\nFribourg dép. 09:34 (voie 1) → Palézieux arr. 10:01\nPalézieux dép. 10:08 → Montreux arr. 10:46 (train régional, toutes les gares)\nDurée : 1 h 12 – 1 changement\n\nOption 3\nFribourg dép. 10:04 (voie 2) → Lausanne arr. 10:47\nLausanne dép. 10:54 (voie 6) → Montreux arr. 11:14\nDurée : 1 h 10 – 1 changement\n\nPrix : billet simple 2e classe 31.20 fr. / demi-tarif 15.60 fr.\nInfo : travaux entre Lausanne et Vevey le samedi soir, bus de remplacement dès 21 h.",
      wort: [["dép. / arr.","Abfahrt / Ankunft"],["la durée","die Dauer"],["le changement","das Umsteigen"],["toutes les gares","alle Bahnhöfe (Halt überall)"],["le billet simple","das einfache Billett"],["les travaux","die Bauarbeiten"],["le bus de remplacement","der Ersatzbus"]],
      mc: [
        { q: "Wo steigt man bei Option 1 um?", o: ["In Lausanne","In Palézieux","In Vevey","In Bulle"], a: 0 },
        { q: "Wie viel Zeit hat man bei Option 1 zum Umsteigen?", o: ["3 Minuten","7 Minuten","10 Minuten","17 Minuten"], a: 1 },
        { q: "Was ist besonders am Zug ab Palézieux?", o: ["Er ist direkt","Er hält an allen Bahnhöfen","Er ist ein TGV","Er fährt nur am Sonntag"], a: 1 },
        { q: "Was kostet ein einfaches Billett mit Halbtax?", o: ["31.20 Franken","15.60 Franken","10.– Franken","20.80 Franken"], a: 1 }
      ],
      rf: [
        { s: "Alle drei Optionen haben einen Umstieg.", a: true },
        { s: "Option 2 ist die schnellste.", a: false, x: "Option 2 dauert 1 h 12, die anderen 1 h 10." },
        { s: "Am Samstagabend fährt zwischen Lausanne und Vevey ab 21 Uhr ein Ersatzbus.", a: true },
        { s: "Bei Option 3 kommt man um 11:14 in Montreux an.", a: true }
      ],
      offen: [{ q: "Du willst spätestens um 10:30 in Montreux sein. Welche Option nimmst du und warum?", l: "Option 1 (Ankunft 10:14); Option 2 kommt erst um 10:46 an." },
        { q: "Was bedeutet «bus de remplacement»?", l: "Ersatzbus" }] },
    3: { vor: "Was machst du, wenn eine Verbindung ausfällt und du einen wichtigen Termin hast?",
      text: "Message de la compagnie (application, mardi 07:12) :\n« Perturbation : en raison d'une panne de signalisation entre Yverdon-les-Bains et Neuchâtel, le trafic est interrompu jusqu'à 10 h environ. Des bus de remplacement circulent entre Yverdon et Grandson. Prévoyez 45 minutes de plus. Les billets restent valables sur les autres itinéraires. »\n\nTa situation : tu habites à Yverdon. Tu as un entretien d'embauche à Neuchâtel à 9 h 30. Normalement, tu prends le train direct de 08:32 (arrivée 08:52).\n\nAlternatives proposées par l'application :\nA) Bus de remplacement Yverdon dép. 07:50 → Grandson arr. 08:05, puis train Grandson dép. 08:21 → Neuchâtel arr. 09:04. Attention : places limitées dans les bus, forte affluence.\nB) Train Yverdon dép. 07:42 → Lausanne arr. 08:05 ; Lausanne dép. 08:20 → Bienne arr. 09:20 ; Bienne dép. 09:34 → Neuchâtel arr. 09:49.\nC) Bus postal Yverdon dép. 08:10 → Neuchâtel (par la route du Val-de-Travers) arr. 09:25. Pas de réservation possible.\n\nConseil de la compagnie : en cas de rendez-vous important, prévenez votre interlocuteur le plus tôt possible.",
      wort: [["la perturbation","die Störung"],["la panne de signalisation","die Signalstörung"],["interrompu","unterbrochen"],["prévoir","einplanen"],["valable","gültig"],["l'itinéraire","die Route"],["l'affluence","der Andrang"],["l'interlocuteur","der Gesprächspartner"]],
      mc: [
        { q: "Was ist der Grund für die Störung?", o: ["Ein Unfall","Eine Signalstörung zwischen Yverdon und Neuchâtel","Schnee","Ein Streik"], a: 1 },
        { q: "Welche Alternative kommt zu spät für das Gespräch um 9.30 Uhr?", o: ["A","B","C","Keine"], a: 1 },
        { q: "Welches Risiko hat Alternative A?", o: ["Die Busse haben wenig Platz und es hat viele Leute","Sie ist teurer","Sie fährt über Lausanne","Man braucht eine Reservation"], a: 0 },
        { q: "Was rät die Bahngesellschaft bei wichtigen Terminen?", o: ["Zu Hause bleiben","Die Gesprächsperson so früh wie möglich informieren","Ein Taxi nehmen","Nichts sagen"], a: 1 }
      ],
      rf: [
        { s: "Die Störung dauert ungefähr bis 10 Uhr.", a: true },
        { s: "Die Billette gelten auch auf anderen Routen.", a: true },
        { s: "Mit Alternative C kommt man um 9.25 Uhr an, also knapp vor dem Gespräch.", a: true },
        { s: "Für das Postauto kann man einen Platz reservieren.", a: false, x: "«Pas de réservation possible.»" }
      ],
      offen: [{ q: "Welche Alternative würdest du wählen? Begründe auf Deutsch (Zeit, Risiko).", l: "Am sichersten Alternative A (Ankunft 09:04, genug Reserve), aber früh an den Bus gehen wegen des Andrangs; C ist sehr knapp (09:25), B zu spät (09:49)." },
        { q: "Schreibe auf Französisch eine kurze SMS an die Firma, dass du vielleicht etwas zu spät kommst.", l: "Zum Beispiel: Bonjour Madame, à cause d'une panne de train, j'arriverai peut-être avec un peu de retard. Je suis désolé(e). [Name]" },
        { q: "Was bedeutet «Prévoyez 45 minutes de plus»?", l: "Rechnen Sie mit 45 Minuten mehr Reisezeit." }] }
  });

  F("tp-recette", "fpratique", "text", "La recette des crêpes", "Ein Rezept lesen und verstehen.", {
    1: { vor: "Welche Zutaten braucht man für Crêpes?",
      text: "Crêpes (pour 4 personnes)\n\nIngrédients :\n250 g de farine\n4 œufs\n½ litre de lait\n1 pincée de sel\n50 g de beurre fondu\n\nPréparation :\n1. Mettez la farine dans un bol.\n2. Ajoutez les œufs et le sel.\n3. Versez le lait petit à petit et mélangez.\n4. Ajoutez le beurre.\n5. Faites cuire les crêpes dans une poêle chaude.\n\nBon appétit !",
      wort: [["la farine","das Mehl"],["l'œuf, les œufs","das Ei, die Eier"],["la pincée","die Prise"],["fondu","geschmolzen"],["verser","giessen"],["mélanger","mischen"],["la poêle","die Bratpfanne"]],
      mc: [
        { q: "Für wie viele Personen ist das Rezept?", o: ["2","4","6"], a: 1 },
        { q: "Wie viele Eier braucht man?", o: ["2","4","6"], a: 1 },
        { q: "Was gibt man zuerst in die Schüssel?", o: ["Das Mehl","Die Milch","Die Butter"], a: 0 }
      ],
      rf: [
        { s: "Man braucht einen halben Liter Milch.", a: true },
        { s: "Man giesst die ganze Milch auf einmal hinein.", a: false, x: "Nach und nach («petit à petit»)." },
        { s: "Man backt die Crêpes in einer heissen Pfanne.", a: true }
      ],
      offen: [{ q: "Was heisst «la farine»?", l: "das Mehl" }] },
    2: { vor: "Warum sollte man ein Rezept vor dem Kochen ganz lesen?",
      text: "Crêpes bretonnes (environ 15 crêpes)\nTemps de préparation : 15 min – Repos : 1 h – Cuisson : 2 min par crêpe\n\nIngrédients\n250 g de farine\n4 œufs\n50 cl de lait\n20 cl d'eau\n1 cuillère à soupe de sucre\n1 pincée de sel\n50 g de beurre fondu (+ un peu pour la poêle)\n\nPréparation\n1. Dans un grand saladier, mélangez la farine, le sucre et le sel.\n2. Faites un « puits » au centre et cassez-y les œufs.\n3. Mélangez avec un fouet en ajoutant petit à petit le lait et l'eau. La pâte doit être lisse, sans grumeaux.\n4. Ajoutez le beurre fondu.\n5. Laissez reposer la pâte une heure au frigo.\n6. Chauffez une poêle avec un peu de beurre. Versez une petite louche de pâte et tournez la poêle pour bien répartir.\n7. Après une minute, retournez la crêpe.\n\nAstuce : Si la pâte est trop épaisse, ajoutez un peu de lait. Garnitures : sucre et citron, confiture, chocolat… ou jambon et fromage pour une version salée !",
      wort: [["le repos","die Ruhezeit"],["la cuisson","das Backen, Garen"],["la cuillère à soupe","der Esslöffel"],["le saladier","die Schüssel"],["le puits","der Brunnen, die Mulde"],["le fouet","der Schwingbesen"],["les grumeaux","die Klümpchen"],["la louche","die Schöpfkelle"],["épais","dick"],["salé","salzig, pikant"]],
      mc: [
        { q: "Wie lange muss der Teig ruhen?", o: ["15 Minuten","1 Stunde","2 Minuten","Gar nicht"], a: 1 },
        { q: "Was macht man in Schritt 2?", o: ["Man macht eine Mulde in der Mitte und schlägt die Eier hinein","Man backt die Crêpe","Man gibt Zucker dazu","Man stellt den Teig in den Kühlschrank"], a: 0 },
        { q: "Was tut man, wenn der Teig zu dick ist?", o: ["Mehr Mehl dazugeben","Etwas Milch dazugeben","Länger warten","Ein Ei dazugeben"], a: 1 },
        { q: "Wann wendet man die Crêpe?", o: ["Nach einer Minute","Nach fünf Minuten","Sofort","Nie"], a: 0 }
      ],
      rf: [
        { s: "Man bekommt ungefähr 15 Crêpes.", a: true },
        { s: "Neben Milch braucht man auch Wasser.", a: true },
        { s: "Der Teig soll Klümpchen haben.", a: false, x: "Er soll glatt sein, ohne Klümpchen." },
        { s: "Man kann Crêpes auch pikant mit Schinken und Käse essen.", a: true }
      ],
      offen: [{ q: "Wie viel Zeit brauchst du insgesamt mindestens, bevor die erste Crêpe fertig ist?", l: "15 Minuten Zubereitung + 1 Stunde Ruhezeit + etwa 2 Minuten Backen = etwa 1 Stunde 17 Minuten." },
        { q: "Nenne zwei süsse Füllungen auf Französisch.", l: "sucre et citron, confiture, chocolat" }] },
    3: { vor: "Rezepte anpassen: Wie rechnet man ein Rezept für mehr Personen um?",
      text: "Projet de classe : stand de crêpes à la fête de l'école\n\nObjectif : vendre environ 120 crêpes en 3 heures. Prix : 3 francs la crêpe sucrée, 5 francs la crêpe salée.\n\nRecette de base (pour 15 crêpes) : 250 g de farine, 4 œufs, 50 cl de lait, 20 cl d'eau, 1 c. à soupe de sucre, 1 pincée de sel, 50 g de beurre.\n\nListe de courses pour 120 crêpes (× 8) :\n– 2 kg de farine\n– 32 œufs\n– 4 litres de lait\n– 1,6 litre d'eau\n– 8 c. à soupe de sucre\n– sel\n– 400 g de beurre\n+ garnitures : 2 pots de pâte à tartiner, 1 kg de sucre, 6 citrons, 1 kg de jambon, 1 kg de fromage râpé\n\nCoûts estimés : ingrédients de base 38 fr. ; garnitures 62 fr. ; location de deux crêpières électriques 40 fr. Total : 140 fr.\n\nRègles d'hygiène (selon le règlement de la commune) :\n– se laver les mains avant de commencer et après chaque pause ;\n– les cheveux longs doivent être attachés ;\n– les œufs et le jambon doivent rester au frigo ou dans une glacière jusqu'à l'utilisation ;\n– une personne s'occupe uniquement de l'argent et ne touche pas la nourriture.\n\nRépartition des rôles : 2 élèves à la pâte, 2 aux crêpières, 1 aux garnitures, 1 à la caisse. Rotation toutes les 45 minutes.\n\nBénéfice prévu : il servira à financer une partie de la course d'école.",
      wort: [["le stand","der Stand"],["la recette de base","das Grundrezept"],["la liste de courses","die Einkaufsliste"],["la pâte à tartiner","der Brotaufstrich"],["la location","die Miete"],["la crêpière","das Crêpes-Gerät"],["attaché","zusammengebunden"],["la glacière","die Kühlbox"],["la rotation","der Wechsel"],["le bénéfice","der Gewinn"]],
      mc: [
        { q: "Mit welchem Faktor wurde das Grundrezept multipliziert?", o: ["× 4","× 8","× 12","× 15"], a: 1 },
        { q: "Wie viel kosten alle Ausgaben zusammen?", o: ["38 Franken","100 Franken","140 Franken","62 Franken"], a: 2 },
        { q: "Welche Hygieneregel gilt für die Person an der Kasse?", o: ["Sie trägt Handschuhe","Sie berührt das Essen nicht","Sie wäscht das Geschirr","Sie bindet die Haare nicht"], a: 1 },
        { q: "Wofür ist der Gewinn bestimmt?", o: ["Für eine Party","Für einen Teil der Schulreise","Für neue Crêpes-Geräte","Für die Gemeinde"], a: 1 }
      ],
      rf: [
        { s: "Für 120 Crêpes braucht man 32 Eier.", a: true },
        { s: "Eine pikante Crêpe kostet 3 Franken.", a: false, x: "Pikant 5 Franken, süss 3 Franken." },
        { s: "Eier und Schinken müssen gekühlt bleiben.", a: true },
        { s: "Die Schüler wechseln die Aufgaben alle 45 Minuten.", a: true }
      ],
      offen: [{ q: "Rechne: Wenn die Klasse 90 süsse und 30 pikante Crêpes verkauft, wie viel Gewinn macht sie?", l: "90 × 3 = 270 Fr.; 30 × 5 = 150 Fr.; Einnahmen 420 Fr. − Kosten 140 Fr. = 280 Fr. Gewinn." },
        { q: "Warum soll die Person an der Kasse das Essen nicht berühren? Antworte auf Deutsch.", l: "Geld ist schmutzig und kann Bakterien übertragen; aus Hygienegründen trennt man Geld und Lebensmittel." },
        { q: "Écris en français la quantité de farine pour 30 crêpes.", l: "Pour 30 crêpes, il faut 500 g de farine." }] }
  });

  F("tp-invitation", "fpratique", "text", "Une invitation", "Eine Einladung lesen: wer, wann, wo, was mitbringen?", {
    1: { vor: "Was steht auf einer Einladung?",
      text: "Invitation 🎉\n\nSalut !\nJ'ai 14 ans le 12 mai ! Je t'invite à ma fête.\nQuand ? Le samedi 13 mai, de 15 h à 19 h.\nOù ? Chez moi, chemin des Fleurs 8, Morges.\nIl y a des pizzas et un gâteau au chocolat.\nApporte ton maillot de bain : on va à la piscine !\nRéponds-moi avant le 8 mai, s'il te plaît.\n\nÀ bientôt !\nCamille – 079 555 12 34",
      wort: [["inviter","einladen"],["la fête","das Fest"],["chez moi","bei mir"],["apporter","mitbringen"],["le maillot de bain","das Badekleid"],["répondre","antworten"]],
      mc: [
        { q: "Wann ist das Fest?", o: ["Am Samstag, 13. Mai","Am 12. Mai","Am 8. Mai"], a: 0 },
        { q: "Was soll man mitbringen?", o: ["Das Badekleid","Einen Kuchen","Pizza"], a: 0 },
        { q: "Bis wann soll man antworten?", o: ["Bis am 8. Mai","Bis am 13. Mai","Bis am 12. Mai"], a: 0 }
      ],
      rf: [
        { s: "Camille wird 14 Jahre alt.", a: true },
        { s: "Das Fest dauert bis 21 Uhr.", a: false, x: "Bis 19 Uhr." },
        { s: "Es gibt einen Schokoladenkuchen.", a: true }
      ],
      offen: [{ q: "Wo findet das Fest statt?", l: "Bei Camille zu Hause, chemin des Fleurs 8 in Morges." }] },
    2: { vor: "Wie antwortet man höflich auf eine Einladung?",
      text: "Chers élèves de 3e année,\n\nPour fêter la fin de l'école obligatoire, nous vous invitons à la SOIRÉE DE FIN D'ANNÉE !\n\n📅 Vendredi 27 juin, de 18 h 30 à 23 h\n📍 Salle polyvalente de l'école, Avenue du Collège 3\n\nProgramme :\n18 h 30 : apéritif sans alcool offert par la commune\n19 h 15 : buffet canadien (chaque élève apporte un plat salé OU sucré pour 6 personnes)\n20 h 30 : remise des certificats et petits discours\n21 h 15 : disco avec DJ Max\n\nTenue : élégante ou originale – le thème est « Les années 80 » !\nLes parents sont invités entre 18 h 30 et 21 h.\nAttention : sortie de la salle interdite après 21 h sans adulte. Les élèves qui rentrent à pied après 22 h doivent être accompagnés.\n\nInscription obligatoire jusqu'au 13 juin sur la liste dans la salle 12 (indiquez votre plat).\n\nVos enseignants",
      wort: [["l'école obligatoire","die obligatorische Schulzeit"],["la salle polyvalente","die Mehrzweckhalle"],["offert par","offeriert von"],["le buffet canadien","das Buffet, zu dem alle etwas mitbringen"],["la remise des certificats","die Zeugnisübergabe"],["la tenue","die Kleidung"],["accompagné","begleitet"],["l'inscription","die Anmeldung"]],
      mc: [
        { q: "Was wird gefeiert?", o: ["Das Ende der obligatorischen Schulzeit","Ein Geburtstag","Weihnachten","Ein Sportfest"], a: 0 },
        { q: "Was muss jede Schülerin und jeder Schüler mitbringen?", o: ["Ein Getränk","Ein salziges oder süsses Gericht für 6 Personen","Ein Geschenk","Geld für den DJ"], a: 1 },
        { q: "Was ist das Thema der Kleidung?", o: ["Die 80er-Jahre","Sport","Schwarz-Weiss","Märchen"], a: 0 },
        { q: "Wie meldet man sich an?", o: ["Per E-Mail","Auf der Liste im Zimmer 12","Per Telefon","Gar nicht"], a: 1 }
      ],
      rf: [
        { s: "Der Apéro ist alkoholfrei.", a: true },
        { s: "Die Eltern dürfen bis 23 Uhr bleiben.", a: false, x: "Bis 21 Uhr." },
        { s: "Die Zeugnisse werden um 20.30 Uhr übergeben.", a: true },
        { s: "Wer nach 22 Uhr zu Fuss nach Hause geht, muss begleitet werden.", a: true }
      ],
      offen: [{ q: "Bis wann muss man sich anmelden und was schreibt man auf die Liste?", l: "Bis am 13. Juni; man schreibt sein Gericht auf." },
        { q: "Was bedeutet «sortie de la salle interdite après 21 h sans adulte»?", l: "Nach 21 Uhr darf man den Saal ohne Erwachsene nicht verlassen." }] },
    3: { vor: "Einladungen im Beruf: Was unterscheidet sie von privaten Einladungen?",
      text: "Entreprise Gétaz Bois SA – Menuiserie et charpente, Romont\n\nMadame, Monsieur,\nChers futurs apprentis,\n\nÀ l'occasion de nos 75 ans, nous avons le plaisir de vous inviter à notre JOURNÉE DÉCOUVERTE DES MÉTIERS DU BOIS, le mercredi 15 octobre, de 13 h 30 à 17 h.\n\nCet après-midi s'adresse aux jeunes de 13 à 16 ans qui s'intéressent aux professions de menuisier/ère CFC, charpentier/ère CFC et ébéniste CFC (formations de 4 ans). Vous pourrez :\n– visiter l'atelier et la scierie ;\n– fabriquer vous-même un petit objet en bois (que vous pourrez emporter) ;\n– discuter avec nos apprentis actuels de leur quotidien ;\n– poser vos questions sur le stage et la candidature.\n\nPour des raisons de sécurité, les participants doivent porter des chaussures fermées et des vêtements longs. Les lunettes et les protections auditives sont fournies. Les bijoux et les cheveux longs non attachés sont interdits dans l'atelier.\n\nLe nombre de places est limité à 20. Merci de vous inscrire jusqu'au 1er octobre par e-mail (formation@getaz-bois.ch) en indiquant votre nom, votre âge, votre école et le métier qui vous intéresse le plus. Une confirmation vous sera envoyée.\n\nUn goûter sera servi à 16 h. Les parents sont les bienvenus à partir de 16 h pour une présentation de l'entreprise.\n\nNous nous réjouissons de votre visite.\nAvec nos meilleures salutations,\nSophie Gétaz, responsable de la formation",
      wort: [["à l'occasion de","anlässlich"],["la menuiserie","die Schreinerei"],["la charpente","die Zimmerei"],["l'ébéniste","der Möbelschreiner"],["la scierie","die Sägerei"],["fourni","zur Verfügung gestellt"],["les protections auditives","der Gehörschutz"],["le goûter","das Zvieri"],["la responsable de la formation","die Ausbildungsverantwortliche"]],
      mc: [
        { q: "Warum organisiert die Firma diesen Tag?", o: ["Zum 75-jährigen Jubiläum, um Holzberufe vorzustellen","Weil sie schliesst","Für ein Fussballturnier","Für Kunden"], a: 0 },
        { q: "Wie lange dauern die vorgestellten Lehren?", o: ["2 Jahre","3 Jahre","4 Jahre","5 Jahre"], a: 2 },
        { q: "Was muss man selbst mitbringen bzw. tragen?", o: ["Geschlossene Schuhe und lange Kleidung","Schutzbrille","Gehörschutz","Eigenes Werkzeug"], a: 0 },
        { q: "Welche Angaben braucht es für die Anmeldung NICHT?", o: ["Name","Alter","Schule","Zeugnisnoten"], a: 3 }
      ],
      rf: [
        { s: "Die Teilnehmenden dürfen den selbst gemachten Holzgegenstand mitnehmen.", a: true },
        { s: "Es gibt unbeschränkt viele Plätze.", a: false, x: "Maximal 20 Plätze." },
        { s: "Schmuck ist in der Werkstatt verboten.", a: true },
        { s: "Die Eltern sind ab 13.30 Uhr eingeladen.", a: false, x: "Ab 16 Uhr." }
      ],
      offen: [{ q: "Warum gibt es so strenge Sicherheitsregeln? Antworte auf Deutsch.", l: "In der Werkstatt und Sägerei gibt es Maschinen; Schmuck, offene Haare oder kurze Kleidung können eingezogen werden; Lärm und Späne gefährden Ohren und Augen." },
        { q: "Schreibe auf Französisch eine kurze Anmelde-E-Mail mit den verlangten Angaben.", l: "Zum Beispiel: Madame Gétaz, je m'inscris à la journée découverte du 15 octobre. Je m'appelle …, j'ai 14 ans, je vais à l'école de … Le métier de charpentier m'intéresse le plus. Meilleures salutations, …" },
        { q: "Was ist der Unterschied zwischen menuisier und charpentier? Erkläre mit Hilfe des Wortschatzes.", l: "Der menuisier ist Schreiner (Möbel, Fenster, Innenausbau), der charpentier ist Zimmermann (Dachstühle, Holzbauten)." }] }
  });

  F("tp-piscine", "fpratique", "text", "Le règlement de la piscine", "Regeln verstehen: Was ist erlaubt, was verboten?", {
    1: { vor: "Welche Regeln gibt es im Schwimmbad?",
      text: "PISCINE MUNICIPALE – RÈGLEMENT\n\nOuverte tous les jours de 9 h à 20 h.\n\nIl est obligatoire de :\n– prendre une douche avant de nager ;\n– porter un maillot de bain.\n\nIl est interdit de :\n– courir autour du bassin ;\n– sauter dans le petit bassin ;\n– manger au bord de l'eau.\n\nLes enfants de moins de 10 ans doivent être accompagnés d'un adulte.",
      wort: [["obligatoire","obligatorisch"],["la douche","die Dusche"],["nager","schwimmen"],["interdit","verboten"],["courir","rennen"],["le bassin","das Becken"],["sauter","springen"]],
      mc: [
        { q: "Was muss man vor dem Schwimmen machen?", o: ["Duschen","Essen","Rennen"], a: 0 },
        { q: "Was ist verboten?", o: ["Um das Becken rennen","Duschen","Ein Badekleid tragen"], a: 0 },
        { q: "Wer braucht eine erwachsene Begleitung?", o: ["Kinder unter 10 Jahren","Alle Jugendlichen","Niemand"], a: 0 }
      ],
      rf: [
        { s: "Das Schwimmbad ist jeden Tag geöffnet.", a: true },
        { s: "Man darf ins kleine Becken springen.", a: false, x: "Es ist verboten." },
        { s: "Man darf am Beckenrand essen.", a: false, x: "Es ist verboten." }
      ],
      offen: [{ q: "Was heisst «il est interdit de»?", l: "es ist verboten zu …" }] },
    2: { vor: "Warum gibt es in öffentlichen Bädern so viele Regeln?",
      text: "CENTRE AQUATIQUE LES VERNETS – Informations et règlement\n\nHoraires : lu–ve 7 h–21 h 30 ; sa–di 9 h–19 h. Fermeture des caisses 45 minutes avant.\nTarifs : adultes 8 fr. ; jeunes (6–16 ans) et apprentis 4 fr. ; enfants de moins de 6 ans gratuit. Abonnement 10 entrées : 70 fr. (adultes), 35 fr. (jeunes).\n\nRègles de sécurité\n– Le plongeoir de 3 mètres est ouvert seulement quand un surveillant est présent. Un seul plongeur à la fois.\n– Le grand bassin (profondeur 3,8 m) est réservé aux bons nageurs.\n– Le toboggan est interdit aux enfants de moins de 8 ans et aux personnes avec des bijoux.\n\nHygiène\n– Douche obligatoire sans maillot avant d'entrer dans l'eau.\n– Les shorts de bain longs et les vêtements de rue sont interdits dans l'eau.\n– Les cheveux longs doivent être attachés ou couverts d'un bonnet.\n\nComportement\n– Les photos et vidéos sont interdites dans les vestiaires et autour des bassins.\n– Les surveillants peuvent exclure une personne qui ne respecte pas le règlement, sans remboursement.\n\nObjets perdus : à la caisse pendant 30 jours.",
      wort: [["la fermeture des caisses","Kassenschluss"],["le tarif","der Preis"],["l'abonnement","das Abonnement"],["le plongeoir","das Sprungbrett"],["le surveillant","der Bademeister"],["la profondeur","die Tiefe"],["le toboggan","die Rutschbahn"],["le vestiaire","die Garderobe"],["exclure","ausschliessen, wegweisen"],["le remboursement","die Rückerstattung"]],
      mc: [
        { q: "Bis wann kann man am Samstag ein Billett kaufen?", o: ["Bis 19 Uhr","Bis 18.15 Uhr","Bis 21.30 Uhr","Bis 20.45 Uhr"], a: 1 },
        { q: "Was zahlt eine 15-jährige Person für ein Eintritt?", o: ["Gratis","4 Franken","8 Franken","35 Franken"], a: 1 },
        { q: "Wann ist das 3-Meter-Brett offen?", o: ["Immer","Nur wenn ein Bademeister anwesend ist","Nur am Wochenende","Nur am Morgen"], a: 1 },
        { q: "Was ist in der Garderobe verboten?", o: ["Sich umziehen","Fotos und Videos","Duschen","Haare föhnen"], a: 1 }
      ],
      rf: [
        { s: "Lernende bezahlen den gleichen Preis wie Jugendliche.", a: true },
        { s: "Das grosse Becken ist für alle Kinder.", a: false, x: "Nur für gute Schwimmer." },
        { s: "Lange Badeshorts sind im Wasser verboten.", a: true },
        { s: "Wer weggewiesen wird, bekommt das Geld zurück.", a: false, x: "«sans remboursement»." }
      ],
      offen: [{ q: "Lohnt sich das 10er-Abo für Jugendliche? Rechne.", l: "10 Einzeleintritte = 40 Fr., Abo = 35 Fr. → 5 Franken günstiger." },
        { q: "Wie lange werden Fundsachen aufbewahrt?", l: "30 Tage an der Kasse." }] },
    3: { vor: "Regeln und Verantwortung: Wer ist schuld, wenn etwas passiert?",
      text: "Article paru dans le journal local\n\n« Piscine de Bulle : le règlement change après plusieurs incidents »\n\nAprès un été agité, la commune de Bulle a modifié le règlement de sa piscine en plein air. L'été dernier, les surveillants ont dû intervenir plus de 40 fois : des jeunes ont sauté depuis le plongeoir sur d'autres nageurs, et deux enfants ont été légèrement blessés sur le toboggan.\n\n« Le problème, ce n'est pas la majorité des jeunes, qui se comportent très bien », explique Marc Rossier, chef des bains. « Mais quelques groupes filmaient des sauts dangereux pour les réseaux sociaux. »\n\nNouvelles règles dès le 1er juin :\n1. Les téléphones portables sont interdits dans la zone des bassins. Des casiers gratuits sont à disposition.\n2. Les jeunes de moins de 14 ans non accompagnés doivent quitter la piscine à 18 h.\n3. En cas de non-respect, la personne reçoit un avertissement. Au deuxième, elle est exclue pour la journée ; au troisième, pour toute la saison.\n4. Deux surveillants supplémentaires seront engagés les week-ends.\n\nLes avis sont partagés. Lina, 15 ans : « C'est injuste pour tout le monde à cause de quelques personnes. Et j'utilise mon téléphone pour écouter de la musique. » Le père d'une fillette blessée trouve au contraire que « la sécurité des enfants passe avant les vidéos ». Le Conseil des jeunes de la commune propose une alternative : une « heure des plongeons » surveillée chaque après-midi, où les sauts acrobatiques seraient autorisés.\n\nLa commune promet de faire un bilan à la fin de la saison.",
      wort: [["agité","unruhig"],["modifier","ändern"],["intervenir","eingreifen"],["blessé","verletzt"],["le casier","das Schliessfach"],["l'avertissement","die Verwarnung"],["engager","anstellen"],["les avis sont partagés","die Meinungen sind geteilt"],["injuste","ungerecht"],["le bilan","die Bilanz"]],
      mc: [
        { q: "Warum wurde das Reglement geändert?", o: ["Wegen mehrerer Zwischenfälle, u. a. gefährlicher Sprünge für soziale Medien","Weil das Bad renoviert wurde","Wegen zu wenig Besuchern","Wegen Wassermangels"], a: 0 },
        { q: "Was geschieht beim dritten Regelverstoss?", o: ["Eine Verwarnung","Ausschluss für einen Tag","Ausschluss für die ganze Saison","Eine Busse"], a: 2 },
        { q: "Warum findet Lina die neue Regel ungerecht?", o: ["Alle werden wegen weniger Personen bestraft, und sie hört mit dem Handy Musik","Sie darf nicht mehr rutschen","Der Eintritt wird teurer","Sie muss um 18 Uhr gehen"], a: 0 },
        { q: "Was schlägt der Jugendrat vor?", o: ["Das Handyverbot abzuschaffen","Eine überwachte «Sprungstunde» jeden Nachmittag","Mehr Schliessfächer","Das Bad zu schliessen"], a: 1 }
      ],
      rf: [
        { s: "Laut dem Badmeister benehmen sich die meisten Jugendlichen gut.", a: true },
        { s: "Die Schliessfächer kosten 2 Franken.", a: false, x: "Sie sind gratis." },
        { s: "Unbegleitete Kinder unter 14 Jahren müssen um 18 Uhr gehen.", a: true },
        { s: "Am Wochenende werden zwei zusätzliche Bademeister angestellt.", a: true }
      ],
      offen: [{ q: "Fasse die Argumente für und gegen das Handyverbot auf Deutsch zusammen.", l: "Dafür: Sicherheit der Kinder, keine gefährlichen Videos für soziale Medien. Dagegen: Alle werden wegen weniger bestraft; Handy wird auch für Musik genutzt." },
        { q: "Was hältst du vom Vorschlag des Jugendrats? Begründe in 2–3 Sätzen (Deutsch oder Französisch).", l: "Individuelle Antwort, z. B.: Gute Idee, weil Jugendliche spektakuläre Sprünge machen können, aber unter Aufsicht und ohne andere zu gefährden." },
        { q: "Was bedeutet «la sécurité des enfants passe avant les vidéos»?", l: "Die Sicherheit der Kinder ist wichtiger als die Videos." }] }
  });

  F("tp-portes", "fpratique", "text", "Journée portes ouvertes", "Ein Plakat zum Tag der offenen Tür einer Berufsfachschule lesen.", {
    1: { vor: "Was kann man an einem Tag der offenen Tür machen?",
      text: "JOURNÉE PORTES OUVERTES\nÉcole professionnelle de Fribourg\n\nSamedi 8 mars, de 9 h à 15 h\nEntrée libre !\n\nVenez découvrir nos métiers :\n🔧 mécanicien/ne\n💇 coiffeur/euse\n👩‍🍳 cuisinier/ère\n💻 informaticien/ne\n\nAtelier « Fais ton CV » à 10 h et à 13 h.\nCafétéria ouverte.\nAccès : bus 1, arrêt « École professionnelle ».",
      wort: [["portes ouvertes","Tag der offenen Tür"],["l'école professionnelle","die Berufsfachschule"],["l'entrée libre","Eintritt frei"],["découvrir","entdecken"],["le métier","der Beruf"],["l'arrêt","die Haltestelle"]],
      mc: [
        { q: "Wann ist der Tag der offenen Tür?", o: ["Samstag, 8. März","Sonntag, 8. März","Samstag, 15. März"], a: 0 },
        { q: "Was kostet der Eintritt?", o: ["Nichts","5 Franken","10 Franken"], a: 0 },
        { q: "Wann gibt es den Workshop zum Lebenslauf?", o: ["Um 10 und 13 Uhr","Um 9 Uhr","Um 15 Uhr"], a: 0 }
      ],
      rf: [
        { s: "Man kann den Beruf Coiffeur/Coiffeuse entdecken.", a: true },
        { s: "Die Cafeteria ist geschlossen.", a: false, x: "Sie ist geöffnet." },
        { s: "Man fährt mit dem Bus 1.", a: true }
      ],
      offen: [{ q: "Was bedeutet «Fais ton CV»?", l: "Mach deinen Lebenslauf." }] },
    2: { vor: "Wie bereitest du einen Besuch an einer Berufsmesse vor?",
      text: "SALON DES MÉTIERS ET DE LA FORMATION – Lausanne\nDu mardi 25 au dimanche 30 novembre\nBeaulieu Lausanne – Halles 7 à 9\n\nHoraires : ma–ve 8 h 30–17 h (réservé aux classes le matin) ; sa–di 10 h–18 h.\nEntrée gratuite. Accès : métro m2, arrêt « Riponne », puis 10 minutes à pied.\n\nPlus de 200 métiers présentés par des apprentis et des professionnels.\n\nÀ ne pas manquer :\n– « Essaie un métier » : 30 ateliers pratiques (souder, maquiller, programmer un robot, poser un carrelage…). Inscription sur place, 20 minutes par atelier.\n– Espace « Bilan » : des conseillers et conseillères en orientation répondent à vos questions, sans rendez-vous.\n– Mini-conférence « Réussir son stage » : chaque jour à 14 h, salle Léman.\n– Concours : répondez à 5 questions sur les métiers et gagnez un abonnement de bus pour une année.\n\nConseils pour votre visite : préparez trois métiers à découvrir ; notez vos questions ; prenez un sac pour les brochures. Les visiteurs avec un plan de visite trouvent plus vite les stands qui les intéressent.",
      wort: [["le salon","die Messe"],["réservé à","reserviert für"],["à ne pas manquer","nicht verpassen"],["souder","schweissen"],["poser un carrelage","Plättli verlegen"],["sur place","vor Ort"],["le conseiller en orientation","der Berufsberater"],["sans rendez-vous","ohne Termin"],["le concours","der Wettbewerb"]],
      mc: [
        { q: "Wer kann unter der Woche am Morgen die Messe besuchen?", o: ["Alle","Nur Schulklassen","Nur Eltern","Nur Lehrbetriebe"], a: 1 },
        { q: "Wie lange dauert ein Workshop «Essaie un métier»?", o: ["10 Minuten","20 Minuten","30 Minuten","1 Stunde"], a: 1 },
        { q: "Was kann man beim Wettbewerb gewinnen?", o: ["Eine Lehrstelle","Ein Busabonnement für ein Jahr","Ein Handy","Einen Gutschein"], a: 1 },
        { q: "Welchen Tipp gibt das Plakat NICHT?", o: ["Drei Berufe vorbereiten","Fragen notieren","Eine Tasche für Broschüren mitnehmen","Den Lebenslauf ausdrucken"], a: 3 }
      ],
      rf: [
        { s: "Die Messe dauert sechs Tage.", a: true },
        { s: "Für die Berufsberatung braucht man einen Termin.", a: false, x: "Ohne Termin («sans rendez-vous»)." },
        { s: "Der Vortrag zum Praktikum findet jeden Tag um 14 Uhr statt.", a: true },
        { s: "Von der Metrostation geht man 30 Minuten zu Fuss.", a: false, x: "10 Minuten." }
      ],
      offen: [{ q: "Nenne zwei praktische Workshops auf Deutsch.", l: "Schweissen, Schminken, einen Roboter programmieren, Plättli verlegen." },
        { q: "An welchen Tagen kannst du mit deiner Familie am Nachmittag bis 18 Uhr hingehen?", l: "Am Samstag und Sonntag (29./30. November)." }] },
    3: { vor: "Allgemeinbildende Schule oder Berufslehre: Wie entscheidet man?",
      text: "Brochure – Journée portes ouvertes du Centre professionnel du Nord vaudois (CPNV), Yverdon-les-Bains\n\nLe système suisse de formation est perméable : aucun choix n'est définitif. Après l'école obligatoire, environ deux jeunes sur trois choisissent une formation professionnelle initiale. Celle-ci combine la pratique en entreprise (3 à 4 jours par semaine) et les cours à l'école professionnelle (1 à 2 jours).\n\nTrois niveaux de formation :\n– L'AFP (attestation fédérale de formation professionnelle) dure 2 ans. Elle s'adresse aux jeunes qui ont un profil plus pratique. Après l'AFP, il est possible de continuer vers un CFC, souvent en entrant directement en 2e année.\n– Le CFC (certificat fédéral de capacité) dure 3 ou 4 ans selon le métier. Exemple : assistant/e socio-éducatif/ve 3 ans, électronicien/ne 4 ans.\n– La maturité professionnelle (MP) peut se faire pendant le CFC (MP 1) ou après (MP 2, en un an à plein temps). Elle ouvre l'accès aux hautes écoles spécialisées (HES) ; avec un examen complémentaire « passerelle », aussi à l'université.\n\nProgramme de la journée (samedi 22 novembre, 9 h–14 h)\nBâtiment A : métiers techniques (automaticien, polymécanicien, électronicien)\nBâtiment B : métiers de la santé et du social (ASSC, ASE)\nBâtiment C : commerce et informatique ; stand « Maturité professionnelle »\nToutes les heures : visite guidée de 30 minutes, départ à l'accueil.\n11 h, aula : témoignages d'anciens apprentis devenus ingénieurs, infirmières et chefs d'entreprise.\n\n« J'avais de mauvaises notes en maths à l'école. Pendant mon apprentissage de polymécanicien, j'ai compris à quoi servaient les maths. Aujourd'hui, je suis ingénieur HES. » – Kevin, 29 ans",
      wort: [["perméable","durchlässig"],["définitif","endgültig"],["la formation professionnelle initiale","die berufliche Grundbildung"],["AFP","EBA (eidg. Berufsattest)"],["CFC","EFZ (eidg. Fähigkeitszeugnis)"],["la maturité professionnelle","die Berufsmaturität"],["la haute école spécialisée (HES)","die Fachhochschule (FH)"],["la passerelle","die Passerelle (Ergänzungsprüfung)"],["le témoignage","der Erfahrungsbericht"]],
      mc: [
        { q: "Was bedeutet, dass das Schweizer Bildungssystem «perméable» ist?", o: ["Kein Entscheid ist endgültig, man kann weitere Wege einschlagen","Es ist teuer","Es gibt nur einen Weg","Man muss ans Gymnasium"], a: 0 },
        { q: "Wie lange dauert eine Lehre mit EBA (AFP)?", o: ["1 Jahr","2 Jahre","3 Jahre","4 Jahre"], a: 1 },
        { q: "Wozu berechtigt die Berufsmaturität direkt?", o: ["Zum Studium an einer Fachhochschule","Zum Universitätsstudium ohne Prüfung","Zum Gymnasium","Zu nichts"], a: 0 },
        { q: "Wo findet man Informationen zur Berufsmaturität?", o: ["Gebäude A","Gebäude B","Gebäude C","In der Aula"], a: 2 }
      ],
      rf: [
        { s: "Etwa zwei von drei Jugendlichen wählen nach der obligatorischen Schule eine Berufslehre.", a: true },
        { s: "Die Lehre als Elektroniker/in EFZ dauert 3 Jahre.", a: false, x: "4 Jahre." },
        { s: "Nach dem EBA kann man oft direkt ins 2. Lehrjahr der EFZ-Lehre einsteigen.", a: true },
        { s: "Kevin hatte in der Schule immer gute Noten in Mathematik.", a: false, x: "Er hatte schlechte Mathenoten." }
      ],
      offen: [{ q: "Erkläre auf Deutsch den Unterschied zwischen BM 1 und BM 2.", l: "BM 1 macht man während der EFZ-Lehre, BM 2 nach der Lehre (ein Jahr Vollzeit)." },
        { q: "Was zeigt das Beispiel von Kevin? Antworte in 1–2 Sätzen.", l: "Mit einer Lehre stehen viele Wege offen; durch die Praxis kann man den Sinn von Schulstoff verstehen und sich bis zur Fachhochschule weiterbilden." },
        { q: "Écris en français : «Nach meiner Lehre möchte ich die Berufsmaturität machen.»", l: "Après mon apprentissage, je voudrais faire la maturité professionnelle." }] }
  });
  window.FRANZ2_UNITS = UNITS;
})();
