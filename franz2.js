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
  window.FRANZ2_UNITS = UNITS;
})();
