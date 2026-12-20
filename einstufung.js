/* Einstufungstest Französisch (Hören / Lesen) · adaptiv nach dem Rasch-Modell
   Jede Aufgabe hat eine Schwierigkeit b (Logits). Nach jeder Antwort wird die Fähigkeit θ neu geschätzt (EAP),
   die nächste Aufgabe liegt nahe bei θ. Skala: 500 + 100·θ (200–800). */
(function () {
  const E = (id, text, qs) => ({ id, text, qs: qs.map(([b, q, o]) => ({ b, q, o })) });
  // ======================= LESEN · Aufgabenpool (b = Schwierigkeit in Logits; korrekte Antwort jeweils zuerst, wird gemischt)
  const LESEN = [
    // --- A1.1
    E("l01", "FERMÉ LE DIMANCHE", [[-3.0, "Was bedeutet das Schild?", ["Am Sonntag geschlossen", "Am Sonntag geöffnet", "Jeden Tag geschlossen", "Am Montag geschlossen"]]]),
    E("l02", "ENTRÉE INTERDITE", [[-2.9, "Was bedeutet das Schild?", ["Eintritt verboten", "Eingang hier", "Eintritt gratis", "Ausgang hier"]]]),
    E("l03", "Je m'appelle Lina. J'ai treize ans. J'habite à Lausanne.", [[-2.7, "Wie alt ist Lina?", ["13 Jahre", "30 Jahre", "3 Jahre", "16 Jahre"]]]),
    E("l04", "Cantine de l'école\nAujourd'hui : soupe aux légumes et pain", [[-2.6, "Was gibt es heute in der Mensa?", ["Gemüsesuppe und Brot", "Fischsuppe und Brot", "Gemüsesalat und Reis", "Käsesuppe und Brot"]]]),
    E("l05", "Aujourd'hui, il fait froid et il neige.", [[-2.5, "Wie ist das Wetter heute?", ["Kalt, es schneit", "Warm und sonnig", "Kalt, es regnet", "Windig und warm"]]]),
    E("l06", "Bon anniversaire, Papa !\nJe t'aime.\nLéa", [[-2.4, "Warum schreibt Léa diese Karte?", ["Ihr Vater hat Geburtstag", "Es ist Weihnachten", "Sie entschuldigt sich", "Sie lädt ihn zum Essen ein"]]]),
    E("l07", "Le cours de piano est le mercredi à 16 heures.", [[-2.3, "Wann ist die Klavierstunde?", ["Am Mittwoch um 16 Uhr", "Am Montag um 16 Uhr", "Am Mittwoch um 6 Uhr", "Am Samstag um 15 Uhr"]]]),
    E("l08", "Mon frère aime le football, mais il déteste le tennis.", [[-2.2, "Was mag der Bruder nicht?", ["Tennis", "Fussball", "Basketball", "Schwimmen"]]]),
    E("l09", "La boulangerie est à côté de la poste.", [[-2.05, "Wo ist die Bäckerei?", ["Neben der Post", "Gegenüber der Post", "In der Post", "Weit weg von der Post"]]]),
    E("l10", "ATTENTION ! PEINTURE FRAÎCHE", [[-1.95, "Was bedeutet das Schild?", ["Frisch gestrichen", "Achtung, Glatteis", "Frische Früchte", "Bilder-Ausstellung"]]]),
    // --- A1.2
    E("l11", "Salut Tom, je suis malade. Je ne viens pas à l'école aujourd'hui. Tu peux me donner les devoirs ? Merci ! Noah", [[-1.85, "Was möchte Noah von Tom?", ["Die Hausaufgaben", "Einen Besuch", "Medikamente", "Ein Fussballspiel"]]]),
    E("l12", "Cherche baby-sitter pour deux enfants, le samedi soir. 15 francs par heure. Tél. 079 412 63 80", [[-1.75, "Wann braucht die Familie einen Babysitter?", ["Am Samstagabend", "Jeden Abend", "Am Sonntagmorgen", "Am Samstagmorgen"]]]),
    E("l13", "Chère Mamie,\nIci, à la mer, il fait beau. Le matin, je nage et l'après-midi, je joue au volley sur la plage.\nBisous, Emma", [[-1.65, "Was macht Emma am Nachmittag?", ["Sie spielt Volleyball am Strand", "Sie schwimmt im Meer", "Sie schläft im Hotel", "Sie schreibt Postkarten"]]]),
    E("l14", "Piscine municipale\nLundi à vendredi : 10 h – 20 h\nSamedi et dimanche : 9 h – 18 h", [[-1.55, "Kann man am Sonntag um 19 Uhr schwimmen?", ["Nein, am Sonntag schliesst das Bad um 18 Uhr", "Ja, das Bad ist bis 20 Uhr offen", "Ja, das Bad ist immer offen", "Nein, am Sonntag ist das Bad ganz zu"]]]),
    E("l15", "Salade de fruits : coupez deux pommes, une banane et une orange. Ajoutez un peu de sucre.", [[-1.45, "Welche Frucht braucht man für dieses Rezept NICHT?", ["Erdbeeren", "Äpfel", "Eine Banane", "Eine Orange"]]]),
    E("l16", "Le match de basket de jeudi est annulé parce que la salle de gym est fermée. On joue lundi prochain.", [[-1.35, "Warum fällt das Basketballspiel aus?", ["Die Turnhalle ist geschlossen", "Der Trainer ist krank", "Es hat zu wenig Spieler", "Das Wetter ist schlecht"]]]),
    E("l17", "Je cherche mon chat. Il est petit et gris, avec des yeux verts. Il s'appelle Pixel.", [[-1.3, "Wie sieht die Katze aus?", ["Klein und grau mit grünen Augen", "Gross und grau mit blauen Augen", "Klein und schwarz mit grünen Augen", "Klein und weiss mit grauen Augen"]]]),
    E("l18", "Chers parents,\nLa course d'école a lieu le 12 juin. Les élèves doivent apporter un pique-nique et de bonnes chaussures. Départ à 8 h devant l'école.", [[-1.2, "Was müssen die Kinder mitbringen?", ["Ein Picknick und gute Schuhe", "Geld und eine Regenjacke", "Ein Badetuch und Badekleider", "Ein Velo und einen Helm"]]]),
    E("l19", "Bonjour Madame Roux,\nJe suis désolé, demain j'arrive en retard parce que j'ai un rendez-vous chez le dentiste à 8 h.\nCordialement, Luca", [[-1.1, "Warum kommt Luca morgen zu spät?", ["Er hat einen Termin beim Zahnarzt", "Er hat den Bus verpasst", "Er ist seit gestern krank", "Er muss seiner Mutter helfen"]]]),
    E("l20", "Au marché, Sara achète un kilo de tomates et deux salades. Elle n'achète pas de carottes, parce qu'elle en a encore à la maison.", [[-1.0, "Warum kauft Sara keine Karotten?", ["Sie hat noch welche zu Hause", "Sie mag keine Karotten", "Es gibt keine mehr", "Die Karotten sind zu teuer"]]]),
    // --- A2.1
    E("l21", "Salut ! Je m'appelle Jonas, j'ai 15 ans et j'habite à Bienne. Je parle allemand et français, parce que mon père est de Fribourg et ma mère de Berne. Après l'école, je vais souvent au skatepark avec mes amis. Le week-end, je travaille un peu dans le restaurant de mon oncle : je débarrasse les tables. Plus tard, je voudrais devenir cuisinier.", [
      [-0.9, "Warum spricht Jonas zwei Sprachen?", ["Seine Eltern kommen aus verschiedenen Sprachregionen", "Er hat ein Jahr in Frankreich gelebt", "Er lernt beide Sprachen in der Schule", "Sein Onkel spricht nur Französisch"]],
      [-0.6, "Was macht Jonas am Wochenende?", ["Er räumt im Restaurant seines Onkels Tische ab", "Er kocht im Restaurant seines Onkels", "Er fährt mit Freunden Skateboard", "Er hilft seinem Vater in Freiburg"]]]),
    E("l22", "Bibliothèque municipale – nouveaux horaires dès le 1er mars\nMardi à vendredi : 14 h – 18 h 30\nSamedi : 9 h – 12 h\nFermée le dimanche et le lundi.\nVous pouvez emprunter 10 livres pour 4 semaines. DVD : maximum 3, pour une semaine.", [
      [-0.8, "Wann kann man am Samstag Bücher ausleihen?", ["Am Vormittag", "Am Nachmittag", "Den ganzen Tag", "Gar nicht"]],
      [-0.4, "Wie lange darf man eine DVD behalten?", ["Eine Woche", "Vier Wochen", "Drei Tage", "Zwei Wochen"]]]),
    E("l23", "Hier, Maxime a raté son bus. Il a couru, mais le bus est parti juste devant lui. Le prochain bus passait seulement trente minutes plus tard. Alors il a appelé sa sœur, qui l'a emmené à l'école en voiture. Il est arrivé à l'heure, mais il a oublié son sac de sport dans la voiture.", [
      [-0.5, "Wie ist Maxime zur Schule gekommen?", ["Seine Schwester hat ihn gefahren", "Er hat den nächsten Bus genommen", "Er ist den ganzen Weg gerannt", "Er ist mit dem Velo gefahren"]],
      [-0.2, "Welches Problem hatte Maxime am Ende?", ["Seine Sporttasche lag noch im Auto", "Er kam zu spät in die Schule", "Er hatte sein Handy verloren", "Er hatte die Hausaufgaben vergessen"]]]),
    E("l24", "Salut Chloé !\nSamedi, on fait une soirée crêpes chez moi pour fêter la fin des examens. Mes parents ne sont pas là, mais mon grand frère est d'accord. Tu peux venir à 18 h ? Apporte quelque chose pour les crêpes : du jambon, du fromage ou du chocolat. Ne viens pas trop tard : on regarde un film à 20 h.\nInès", [
      [-0.7, "Warum macht Inès ein Fest?", ["Die Prüfungen sind vorbei", "Sie hat Geburtstag", "Ihre Eltern sind in den Ferien", "Ihr Bruder zieht aus"]],
      [-0.1, "Was soll Chloé mitbringen?", ["Etwas für die Füllung der Crêpes", "Einen Film für den Abend", "Mehl und Eier für den Teig", "Ein Geschenk für den Bruder"]]]),
    E("l25", "Le 1er août est la fête nationale suisse. Ce jour-là, beaucoup de gens ne travaillent pas. Le soir, on allume des feux et on regarde des feux d'artifice. Dans les villages, il y a souvent un repas en plein air et un discours.", [
      [-0.65, "Was macht man am Abend des 1. August?", ["Feuer anzünden und Feuerwerk anschauen", "Ein grosses Konzert besuchen", "Länger arbeiten als sonst", "Zusammen ins Kino gehen"]],
      [-0.3, "Was gibt es in den Dörfern oft?", ["Ein Essen im Freien und eine Rede", "Einen Umzug mit Pferden", "Einen Markt mit Kleidern", "Ein Fussballturnier"]]]),
    // --- A2.2
    E("l26", "Le supermarché Frais&Bon à Yverdon cherche des jeunes de 15 à 18 ans pour remplir les rayons le samedi matin (7 h – 12 h). Salaire : 17 francs de l'heure. Tu dois être ponctuel et aimer le travail en équipe. Pas besoin d'expérience : nous te formons le premier jour. Envoie un court message avec ton âge et tes disponibilités à jobs@fraisbon.ch.", [
      [0.1, "Was steht im Inserat über Erfahrung?", ["Man braucht keine, die Einführung ist am ersten Tag", "Man braucht ein Jahr Erfahrung im Verkauf", "Man muss vorher einen Kurs besuchen", "Man braucht Erfahrung in der Teamarbeit"]],
      [0.4, "Was soll man in der Nachricht angeben?", ["Das Alter und wann man arbeiten kann", "Das Alter und die Schulnoten", "Den Namen und einen Lebenslauf", "Die Adresse und die Telefonnummer"]]]),
    E("l27", "Depuis trois mois, je n'utilise plus mon portable le soir après 21 h. Au début, c'était difficile : j'avais peur de rater des messages importants. Mais maintenant, je dors mieux et je lis à nouveau des livres. Mes amis savent qu'ils doivent m'écrire avant 21 h. Le seul problème : ma mère m'envoie parfois des messages à 22 h pour me demander si je dors !", [
      [0.2, "Wovor hatte die Person am Anfang Angst?", ["Wichtige Nachrichten zu verpassen", "Nicht mehr gut zu schlafen", "Ihre Freunde zu verlieren", "Keine Zeit mehr für Bücher zu haben"]],
      [0.7, "Was ist an der Situation mit der Mutter lustig?", ["Sie schreibt spät, um zu fragen, ob die Person schläft", "Sie liest heimlich die Nachrichten der Person", "Sie benutzt selber nie ein Handy", "Sie geht immer vor 21 Uhr ins Bett"]]]),
    E("l28", "Camp de ski – informations importantes\nLes portables sont autorisés seulement pendant la pause de midi et le soir de 19 h à 20 h 30. Les élèves qui ne skient pas (blessure, maladie) restent au chalet avec Mme Perret. Si tu as des allergies, informe ton enseignant avant le départ. Les sorties au village sont possibles le mercredi après-midi, par groupes de trois au minimum.", [
      [0.3, "Was geschieht mit Schülerinnen und Schülern, die verletzt sind?", ["Sie bleiben mit Frau Perret im Chalet", "Sie fahren sofort nach Hause", "Sie gehen allein ins Dorf", "Sie bleiben im Spital"]],
      [0.8, "Unter welcher Bedingung darf man ins Dorf?", ["Am Mittwochnachmittag in Gruppen von mindestens drei", "Jeden Abend nach 19 Uhr auch allein", "Am Mittwochnachmittag nur mit der Lehrperson", "In der Mittagspause in Gruppen von zwei"]]]),
    E("l29", "Une élève de Neuchâtel, Léa Fontaine (14 ans), a gagné un concours national de sciences. Elle a inventé un petit appareil qui mesure la qualité de l'air dans les salles de classe. Quand l'air est mauvais, une lampe devient rouge et les élèves savent qu'ils doivent ouvrir les fenêtres. Son école veut maintenant installer l'appareil dans toutes les classes.", [
      [0.0, "Was macht das Gerät?", ["Es misst die Luftqualität im Schulzimmer", "Es öffnet die Fenster automatisch", "Es misst die Temperatur im Schulzimmer", "Es zählt die Personen im Raum"]],
      [0.5, "Was plant die Schule?", ["Das Gerät in allen Klassen einzubauen", "Léa einen eigenen Preis zu geben", "In allen Zimmern neue Fenster einzubauen", "Selbst einen Wettbewerb zu organisieren"]]]),
    E("l30", "Madame, Monsieur,\nJ'ai commandé un sweat-shirt bleu, taille M, sur votre site le 3 avril. J'ai reçu le paquet hier, mais le sweat-shirt est vert et en taille L. Je voudrais l'échanger contre le bon modèle. Est-ce que je dois payer les frais d'envoi ? Merci de votre réponse rapide.\nSamir Haddad", [
      [0.45, "Was ist das Problem?", ["Farbe und Grösse stimmen nicht", "Das Paket ist nie angekommen", "Der Pullover ist beschädigt", "Der Preis war zu hoch"]],
      [0.9, "Was möchte Samir wissen?", ["Ob er den Versand bezahlen muss", "Wann das Paket ankommt", "Ob er das Geld zurückbekommt", "Ob es den Pullover in Grün gibt"]]]),
    // --- B1.1
    E("l31", "Suite aux travaux, l'entrée principale est fermée jusqu'à nouvel avis. Les visiteurs sont priés d'utiliser l'entrée située à l'arrière du bâtiment. Les personnes à mobilité réduite peuvent sonner à l'entrée principale : un collaborateur viendra leur ouvrir.", [
      [1.0, "Was können Personen im Rollstuhl tun?", ["Am Haupteingang klingeln, dann öffnet jemand", "Den Eingang hinter dem Gebäude benützen", "Erst nach den Bauarbeiten wiederkommen", "Vorher anrufen und einen Termin abmachen"]]]),
    E("l32", "En Suisse, environ deux jeunes sur trois choisissent un apprentissage après l'école obligatoire. Pourtant, beaucoup d'entreprises ne trouvent pas assez d'apprentis, surtout dans la construction et la restauration. Selon les patrons, les jeunes connaissent mal ces métiers et pensent que les horaires sont trop durs. Pour changer cette image, certaines entreprises invitent des classes entières à venir travailler une journée avec elles. « Après une journée sur un chantier, plusieurs élèves m'ont demandé un stage », raconte un chef d'entreprise de Sion.", [
      [1.1, "Welches Problem beschreibt der Text?", ["Manche Branchen finden zu wenig Lernende", "Zu viele Jugendliche wollen eine Lehre machen", "Es gibt in der Schweiz immer weniger Lehrstellen", "Viele Jugendliche finden keine Lehrstelle"]],
      [1.45, "Warum wählen laut den Chefs wenige Jugendliche diese Berufe?", ["Sie kennen sie schlecht und finden die Arbeitszeiten hart", "Der Lohn ist in diesen Berufen zu tief", "Die Schule rät von diesen Berufen ab", "Die Arbeit ist zu gefährlich"]],
      [1.85, "Was zeigt das Zitat des Chefs aus Sion?", ["Ein Tag im Betrieb kann Interesse wecken", "Schüler arbeiten nicht gern auf der Baustelle", "Praktika auf Baustellen sind verboten", "Er sucht keine weiteren Lernenden mehr"]]]),
    E("l33", "Faut-il interdire les devoirs ? Pour Mathis (15 ans), oui : « Après huit heures d'école, j'ai besoin de faire du sport et de voir mes amis. » Zoé (14 ans) n'est pas d'accord : « Les devoirs m'aident à vérifier si j'ai vraiment compris. Mais il faudrait moins de devoirs, et pas pour le lendemain. » Leur enseignant propose une solution : une heure de devoirs surveillés à l'école, deux fois par semaine.", [
      [1.2, "Was ist Zoés Meinung?", ["Hausaufgaben nützen, aber es sollten weniger sein", "Hausaufgaben sollten verboten werden", "Hausaufgaben sollte es nur am Wochenende geben", "Es braucht mehr Hausaufgaben als heute"]],
      [1.6, "Was schlägt der Lehrer vor?", ["Zweimal pro Woche eine betreute Aufgabenstunde in der Schule", "Keine Hausaufgaben mehr auf den nächsten Tag", "Hausaufgaben nur noch in Mathematik", "Mehr Sport anstelle von Hausaufgaben"]]]),
    E("l34", "Comment créer ton compte ? Télécharge l'application et choisis « Nouvel utilisateur ». Entre ton adresse e-mail : tu recevras un code à six chiffres. Attention, ce code n'est valable que dix minutes. Si tu ne le reçois pas, vérifie d'abord le dossier des courriers indésirables avant de demander un nouveau code. Les moins de 16 ans ont besoin de l'accord d'un parent pour activer le compte.", [
      [1.3, "Was soll man tun, wenn der Code nicht ankommt?", ["Zuerst im Spam-Ordner nachschauen", "Sofort einen neuen Code verlangen", "Die App neu herunterladen", "Die Eltern um Hilfe bitten"]],
      [1.7, "Was gilt für Jugendliche unter 16 Jahren?", ["Ein Elternteil muss zustimmen", "Sie dürfen die App nicht benutzen", "Sie brauchen eine Schul-E-Mail-Adresse", "Sie bekommen einen längeren Code"]]]),
    E("l35", "Quand Hugo est entré dans la cuisine, tout le monde s'est tu. Sur la table, il y avait un gâteau, mais personne ne souriait. Sa mère a posé une lettre devant lui : « C'est arrivé ce matin. » Hugo a reconnu le logo de l'entreprise où il avait fait son stage. Il a ouvert l'enveloppe lentement… Puis son père a éclaté de rire : « Allez, lis ! On sait déjà ce qu'il y a dedans, on n'a pas pu attendre ! »", [
      [1.5, "Warum sagt am Anfang niemand etwas?", ["Die Familie will Hugo überraschen", "Die Familie hat schlechte Nachrichten", "Hugo ist zu spät nach Hause gekommen", "Die Eltern haben gestritten"]],
      [1.9, "Was steht vermutlich im Brief?", ["Eine Zusage für eine Lehrstelle", "Eine Rechnung der Firma", "Eine Absage für die Lehrstelle", "Eine Einladung zu einem Fest"]]]),
    // --- B1.2
    E("l36", "Environ un tiers des aliments produits pour la Suisse ne sont jamais mangés. Les ménages ne sont pas les seuls responsables : on perd aussi de la nourriture dans les champs, dans l'industrie et dans les magasins. Depuis quelques années, des applications permettent aux boulangeries et aux restaurants de vendre leurs invendus à prix réduit en fin de journée. Les utilisateurs sont contents : ils mangent bien pour peu d'argent. Mais certains experts restent prudents. Selon eux, ces applications soulagent la conscience des commerçants sans régler le vrai problème : on produit tout simplement trop. « Le meilleur aliment gaspillé, c'est celui qu'on n'a pas produit », résume une chercheuse.", [
      [2.0, "Was ermöglichen diese Apps?", ["Geschäfte verkaufen übrig gebliebenes Essen am Abend günstiger", "Man kann Essen bequem nach Hause bestellen", "Man findet Rezepte, um Resten zu verwerten", "Bauern verkaufen ihr Gemüse direkt an Kunden"]],
      [2.4, "Was kritisieren manche Fachleute?", ["Die Apps lösen das Grundproblem der Überproduktion nicht", "Die Apps sind für die Kundschaft zu teuer", "Das Essen aus den Apps ist oft verdorben", "Die Apps nehmen den Bauern Arbeit weg"]],
      [2.8, "Was meint die Forscherin mit ihrem Satz?", ["Am besten produziert man gar nicht erst zu viel", "Weggeworfenes Essen ist oft das beste", "Man sollte nur selbst angebautes Essen essen", "Man sollte Resten immer verschenken"]]]),
    E("l37", "Ma grand-mère n'a jamais voulu de téléphone portable. « Si quelqu'un veut me parler, il sait où j'habite », disait-elle. Pendant des années, nous avons trouvé cela un peu ridicule. Puis, l'été dernier, j'ai passé deux semaines chez elle, dans son village sans réseau. Les premiers jours, je vérifiais mon écran toutes les cinq minutes, par habitude. Ensuite, j'ai commencé à remarquer des choses : le bruit de la fontaine, les voisins qui s'arrêtaient pour discuter, le temps qui semblait plus long. En rentrant en ville, j'ai rallumé mon portable. Quarante-trois messages. Aucun n'était vraiment urgent.", [
      [2.1, "Was hielt die Familie lange von der Haltung der Grossmutter?", ["Sie fand sie etwas lächerlich", "Sie fand sie mutig und vorbildlich", "Sie fand sie gefährlich", "Sie war ihr gleichgültig"]],
      [2.5, "Warum schaute die Erzählerin anfangs ständig auf ihr Handy?", ["Aus Gewohnheit, obwohl es kein Netz gab", "Weil sie auf eine wichtige Nachricht wartete", "Weil ihre Eltern ihr oft schrieben", "Weil sie viele Fotos machen wollte"]],
      [2.9, "Was drücken die letzten beiden Sätze aus?", ["Ohne Handy verpasst man weniger, als man denkt", "Die Freunde hatten sich grosse Sorgen gemacht", "Sie bekommt zu viel unwichtige Werbung", "Sie will nie wieder ein Handy benutzen"]]]),
    E("l38", "Utilisation des trottinettes électriques\nLes trottinettes électriques peuvent être conduites dès 14 ans avec un permis de cyclomoteur, et dès 16 ans sans permis. Elles doivent circuler sur les pistes cyclables ; s'il n'y en a pas, sur la route. Les trottoirs sont interdits, sauf si un panneau l'autorise expressément. Le port du casque est recommandé, mais pas obligatoire.", [
      [2.2, "Wer darf ein E-Trottinett ohne Ausweis fahren?", ["Jugendliche ab 16 Jahren", "Alle ab 14 Jahren", "Nur Erwachsene ab 18 Jahren", "Niemand"]],
      [2.3, "Was gilt für den Helm?", ["Er wird empfohlen, ist aber nicht obligatorisch", "Er ist ab 16 Jahren obligatorisch", "Er ist nur auf der Strasse obligatorisch", "Er ist für alle obligatorisch"]],
      [2.65, "Wann darf man auf dem Trottoir fahren?", ["Nur wenn ein Schild es ausdrücklich erlaubt", "Wenn es keinen Velostreifen gibt", "Wenn man einen Helm trägt", "Nie, ohne Ausnahme"]]]),
    E("l39", "Contrairement à ce que l'on croit souvent, ce ne sont pas les élèves les plus doués qui réussissent le mieux à long terme, mais ceux qui persévèrent quand c'est difficile.", [
      [2.7, "Was behauptet dieser Satz?", ["Durchhalten ist auf Dauer wichtiger als Begabung", "Begabte Schüler haben auf Dauer am meisten Erfolg", "Schwierige Aufgaben sollte man eher meiden", "Die meisten Schüler geben schnell auf"]]])
  ];
  // ======================= HÖREN · Aufgabenpool (Vorlesestimme; «Name : Text» = Sprecherwechsel)
  const HOEREN = [
    // --- A1.1
    E("h01", "Bonjour ! Je m'appelle Marie. J'ai quatorze ans.", [[-3.0, "Wie alt ist Marie?", ["14 Jahre", "4 Jahre", "40 Jahre", "13 Jahre"]]]),
    E("h02", "Le train pour Genève part de la voie sept.", [[-2.8, "Auf welchem Gleis fährt der Zug nach Genf ab?", ["Gleis 7", "Gleis 17", "Gleis 2", "Gleis 11"]]]),
    E("h03", "Vendeuse : Bonjour, vous désirez ?\nClient : Un croissant et un pain au chocolat, s'il vous plaît.", [[-2.7, "Was kauft der Kunde?", ["Ein Gipfeli und ein Schoggibrötli", "Zwei Gipfeli", "Ein Brot und Käse", "Ein Sandwich und einen Kaffee"]]]),
    E("h04", "Aujourd'hui, il pleut. Prends ton parapluie !", [[-2.55, "Wie ist das Wetter heute?", ["Es regnet", "Es schneit", "Es ist sonnig", "Es ist windig"]]]),
    E("h05", "Léo : Tu aimes le chocolat ?\nNina : Non, je n'aime pas le chocolat. J'adore les fraises !", [[-2.4, "Was isst Nina sehr gern?", ["Erdbeeren", "Schokolade", "Bananen", "Glace"]]]),
    E("h06", "Ma sœur s'appelle Julie. Elle a les cheveux longs et blonds.", [[-2.3, "Wie sind Julies Haare?", ["Lang und blond", "Kurz und blond", "Lang und braun", "Kurz und schwarz"]]]),
    E("h07", "Le cours de natation commence à dix heures et quart.", [[-2.2, "Wann beginnt der Schwimmkurs?", ["Um 10.15 Uhr", "Um 10.45 Uhr", "Um 11.15 Uhr", "Um 9.45 Uhr"]]]),
    E("h08", "Lucas : Maman, où est mon portable ?\nMaman : Il est sur la table, dans la cuisine.", [[-2.1, "Wo ist das Handy?", ["Auf dem Tisch in der Küche", "Unter dem Tisch in der Küche", "Auf dem Bett im Zimmer", "Im Schulsack"]]]),
    E("h09", "Client : Ça coûte combien ?\nVendeur : Douze francs cinquante.", [[-2.0, "Was kostet es?", ["12.50 Franken", "2.50 Franken", "15.20 Franken", "20.50 Franken"]]]),
    E("h10", "Je vais à l'école à vélo. Mais quand il neige, je prends le bus.", [[-1.95, "Wie kommt die Person bei Schnee zur Schule?", ["Mit dem Bus", "Mit dem Velo", "Zu Fuss", "Mit dem Auto"]]]),
    // --- A1.2
    E("h11", "Salut Emma, c'est Paul. On se retrouve demain devant le cinéma à quatorze heures trente, d'accord ? À demain !", [[-1.85, "Wann und wo treffen sich Emma und Paul?", ["Morgen um 14.30 Uhr vor dem Kino", "Heute um 14.30 Uhr vor dem Kino", "Morgen um 13.30 Uhr im Kino", "Morgen um 14.30 Uhr am Bahnhof"]]]),
    E("h12", "Vendeur : Vous voulez ce t-shirt en rouge ou en bleu ?\nCliente : En bleu, s'il vous plaît. Vous l'avez en taille S ?\nVendeur : Désolé, en bleu, il reste seulement la taille M.", [[-1.75, "Welches Problem gibt es?", ["Das blaue T-Shirt gibt es nur noch in M", "Das T-Shirt gibt es nicht in Blau", "Das rote T-Shirt ist zu teuer", "Die Kundin mag die Farbe Blau nicht"]]]),
    E("h13", "Attention, s'il vous plaît. Aujourd'hui, le cours de gym n'a pas lieu à la salle de sport, mais dehors, sur le terrain de foot.", [[-1.65, "Wo findet die Turnstunde heute statt?", ["Draussen auf dem Fussballplatz", "Wie immer in der Turnhalle", "Im Hallenbad", "Sie fällt heute aus"]]]),
    E("h14", "Noé : Qu'est-ce que tu fais ce week-end ?\nSara : Samedi, je travaille au magasin de mes parents. Mais dimanche, je suis libre.\nNoé : Super ! On va à la piscine dimanche ?", [[-1.55, "Wann hat Sara Zeit?", ["Am Sonntag", "Am Samstag", "Am ganzen Wochenende", "Gar nicht"]]]),
    E("h15", "Médecin : Bonjour. Qu'est-ce qui ne va pas ?\nPatient : J'ai mal à la gorge et j'ai de la fièvre depuis hier.", [[-1.45, "Welche Beschwerden hat der Patient?", ["Halsweh und Fieber seit gestern", "Kopfweh und Fieber seit gestern", "Halsweh seit einer Woche", "Bauchweh und Husten"]]]),
    E("h16", "Mesdames et messieurs, le train de neuf heures douze pour Lausanne a environ dix minutes de retard. Nous vous prions de nous excuser.", [[-1.35, "Was ist mit dem Zug nach Lausanne los?", ["Er hat etwa 10 Minuten Verspätung", "Er fällt heute aus", "Er fährt auf einem anderen Gleis", "Er fährt 10 Minuten früher"]]]),
    E("h17", "Mia : Pour mon anniversaire, je fais une fête samedi. Tu viens ?\nTom : Samedi ? Ah non, je ne peux pas. Je vais chez mes grands-parents à Sion.", [[-1.3, "Warum kommt Tom nicht an Mias Fest?", ["Er besucht seine Grosseltern", "Er hat ein Fussballspiel", "Er ist krank", "Er muss arbeiten"]]]),
    E("h18", "Serveur : Et comme boisson ?\nCliente : Une eau minérale, s'il vous plaît. Ah, et pour mon fils, un jus d'orange.", [[-1.2, "Was bestellt die Frau für ihren Sohn?", ["Einen Orangensaft", "Ein Mineralwasser", "Einen Apfelsaft", "Eine Cola"]]]),
    E("h19", "Je m'appelle Karim. Le matin, je me lève à six heures et demie, parce que l'école commence à sept heures et demie et j'ai quarante minutes de bus.", [[-1.1, "Warum steht Karim so früh auf?", ["Er hat eine lange Busfahrt", "Er trainiert vor der Schule", "Er macht das Frühstück für alle", "Die Schule beginnt um 6.30 Uhr"]]]),
    E("h20", "Touriste : Pardon, madame, où est la pharmacie ?\nPassante : C'est facile. Vous allez tout droit jusqu'au feu, puis vous tournez à gauche. La pharmacie est à côté de la banque.", [[-1.0, "Wo ist die Apotheke?", ["Nach der Ampel links, neben der Bank", "Nach der Ampel rechts, neben der Bank", "Geradeaus, gegenüber der Bank", "Nach der Ampel links, neben der Post"]]]),
    // --- A2.1
    E("h21", "Mme Blanc : Cabinet du docteur Meyer, bonjour.\nLuca : Bonjour, je voudrais un rendez-vous, s'il vous plaît. J'ai mal au genou depuis mon match de foot.\nMme Blanc : Le docteur est complet aujourd'hui. Demain à seize heures, ça vous va ?\nLuca : Demain, j'ai école jusqu'à seize heures trente. Vous avez quelque chose plus tard ?\nMme Blanc : Alors jeudi à dix-sept heures quinze.\nLuca : Parfait, merci !", [
      [-0.9, "Warum braucht Luca einen Termin?", ["Er hat seit dem Fussballspiel Knieschmerzen", "Er hat sich beim Fussball am Arm verletzt", "Er braucht ein Arztzeugnis für die Schule", "Er hat seit gestern hohes Fieber"]],
      [-0.4, "Wann ist Lucas Termin?", ["Am Donnerstag um 17.15 Uhr", "Morgen um 16 Uhr", "Morgen um 16.30 Uhr", "Am Donnerstag um 16 Uhr"]]]),
    E("h22", "Voici la météo pour demain. Le matin, il y aura du brouillard sur le Plateau, mais il fera beau en montagne. L'après-midi, le soleil arrivera partout. Les températures seront entre huit et douze degrés. Attention : dimanche, il pleuvra et il fera plus froid.", [
      [-0.8, "Wie ist das Wetter morgen früh im Mittelland?", ["Neblig", "Sonnig", "Regnerisch", "Verschneit"]],
      [-0.3, "Was wird für den Sonntag angekündigt?", ["Regen und kälter", "Sonne und wärmer", "Nebel in den Bergen", "Schnee bis ins Tal"]]]),
    E("h23", "Inès : Tu viens au concert vendredi ?\nMax : J'aimerais bien, mais les billets coûtent quarante-cinq francs. C'est trop cher pour moi.\nInès : Mon cousin travaille là-bas. Il peut avoir des billets à moitié prix.\nMax : Vraiment ? Alors d'accord ! Mais je dois rentrer avant minuit, sinon mes parents vont être fâchés.", [
      [-0.6, "Warum zögert Max zuerst?", ["Die Billette sind ihm zu teuer", "Er mag die Band nicht", "Er muss am Freitag arbeiten", "Seine Eltern erlauben es nicht"]],
      [-0.1, "Wie viel kostet ein Billett mit Hilfe des Cousins?", ["22.50 Franken", "45 Franken", "15 Franken", "25 Franken"]]]),
    E("h24", "Bonjour à tous. Voici une information pour les élèves de neuvième année. La visite au salon des métiers a lieu mardi prochain. Le car part à huit heures quinze devant l'école. N'oubliez pas votre carte d'identité et un pique-nique. Le retour est prévu vers seize heures.", [
      [-0.7, "Für wen ist diese Information?", ["Für die Schüler der 9. Klasse", "Für alle Eltern", "Für die Lehrpersonen", "Für die Schüler der 7. Klasse"]],
      [-0.2, "Was muss man mitnehmen?", ["Die Identitätskarte und ein Picknick", "Geld und die Identitätskarte", "Ein Bewerbungsdossier und ein Picknick", "Nur ein Picknick"]]]),
    E("h25", "Client : Bonjour, j'ai acheté ces écouteurs la semaine passée, mais ils ne marchent plus.\nVendeuse : Vous avez le ticket de caisse ?\nClient : Oui, le voilà.\nVendeuse : D'accord. Je ne peux pas vous rembourser, mais je peux vous donner de nouveaux écouteurs.\nClient : Très bien, merci.", [
      [-0.5, "Was ist das Problem des Kunden?", ["Die Kopfhörer funktionieren nicht mehr", "Die Kopfhörer waren zu teuer", "Er hat den Kassenzettel verloren", "Er hat die falsche Farbe bekommen"]],
      [0.0, "Wie löst die Verkäuferin das Problem?", ["Er bekommt neue Kopfhörer", "Er bekommt sein Geld zurück", "Er bekommt einen Gutschein", "Die Kopfhörer werden repariert"]]]),
    // --- A2.2
    E("h26", "Bonjour Elena, c'est Nathalie Rochat, de la menuiserie Rochat. Vous avez envoyé une candidature pour un stage chez nous. Nous aimerions vous proposer trois jours de stage, du douze au quatorze mars. Vous commencez à sept heures. Prenez de vieux vêtements et des chaussures solides. Les chaussures de sécurité, nous vous les prêtons. Merci de me rappeler avant vendredi. Au revoir !", [
      [0.1, "Warum ruft Frau Rochat an?", ["Sie bietet eine Schnupperlehre an", "Sie sagt eine Schnupperlehre ab", "Sie lädt zu einem Vorstellungsgespräch ein", "Sie braucht noch ein Zeugnis"]],
      [0.6, "Was bekommt Elena vom Betrieb?", ["Sicherheitsschuhe", "Arbeitskleider", "Ein Mittagessen", "Eigenes Werkzeug"]]]),
    E("h27", "Journaliste : Julien, tu as seize ans et tu es déjà champion suisse junior de VTT. Comment tu t'entraînes ?\nJulien : Je roule environ dix heures par semaine. En hiver, c'est difficile, alors je fais du ski de fond et de la musculation.\nJournaliste : Et l'école ?\nJulien : Je suis en apprentissage de mécanicien vélo. Mon patron est très compréhensif : quand j'ai une course, je peux partir plus tôt le vendredi.", [
      [0.2, "Was macht Julien im Winter?", ["Langlauf und Krafttraining", "Mountainbike in einer Halle", "Skirennen in den Bergen", "Eine Pause vom Sport"]],
      [0.7, "Warum ist sein Chef wichtig für ihn?", ["Vor Rennen darf er am Freitag früher gehen", "Der Chef bezahlt ihm das Mountainbike", "Der Chef trainiert ihn jeden Tag", "Im Winter gibt ihm der Chef frei"]]]),
    E("h28", "Mesdames et messieurs, en raison d'un dérangement technique, le train InterRegio de quatorze heures cinq pour Neuchâtel ne circule pas aujourd'hui. Les voyageurs pour Neuchâtel sont priés de prendre le train de quatorze heures trente-cinq, voie quatre. Les voyageurs pour Yverdon peuvent prendre le train régional de quatorze heures dix, voie deux.", [
      [0.3, "Was ist mit dem Zug von 14.05 Uhr?", ["Er fällt heute aus", "Er hat Verspätung", "Er fährt auf Gleis 4", "Er fährt nur bis Yverdon"]],
      [0.8, "Welchen Zug nehmen Reisende nach Neuchâtel?", ["14.35 Uhr, Gleis 4", "14.10 Uhr, Gleis 2", "14.35 Uhr, Gleis 2", "14.10 Uhr, Gleis 4"]]]),
    E("h29", "Père : Cet été, on pourrait aller en Italie, au bord de la mer.\nLéa : Encore la mer ? On y va chaque année ! Moi, je voudrais faire du camping en montagne.\nMère : Le camping, d'accord, mais ton frère a peur des orages.\nLéa : Alors on loue un chalet ! Comme ça, tout le monde est content.\nPère : Bonne idée. Je regarde ce soir sur Internet.", [
      [0.0, "Warum möchte Léa nicht ans Meer?", ["Die Familie geht jedes Jahr ans Meer", "Sie hat Angst vor dem Wasser", "Es ist ihr in Italien zu heiss", "Ihr Bruder mag das Meer nicht"]],
      [0.5, "Welche Lösung schlägt Léa am Schluss vor?", ["Ein Chalet mieten", "Am Meer zelten", "Zu Hause bleiben", "Ein Hotel in Italien buchen"]]]),
    E("h30", "Bonne nouvelle pour les jeunes de la région : dès le mois prochain, la piscine couverte sera ouverte le vendredi soir jusqu'à vingt-deux heures, seulement pour les douze à dix-huit ans. Il y aura de la musique et un DJ. L'entrée coûte trois francs, mais elle est gratuite si vous venez avec votre carte d'élève avant dix-neuf heures.", [
      [0.4, "Für wen ist das Angebot?", ["Nur für Jugendliche von 12 bis 18 Jahren", "Für Familien mit Kindern", "Für alle Schulklassen", "Für junge Erwachsene ab 18 Jahren"]],
      [0.9, "Wann ist der Eintritt gratis?", ["Mit Schülerausweis vor 19 Uhr", "Immer mit Schülerausweis", "Am ersten Freitag im Monat", "Für alle vor 22 Uhr"]]]),
    // --- B1.1
    E("h31", "Coucou Elias, c'est Maman. Je finis plus tard ce soir, il y a une réunion imprévue. Tu peux sortir les lasagnes du congélateur et les mettre au four à dix-huit heures trente ? Pas avant, sinon elles seront trop cuites quand j'arrive. Bisous !", [
      [1.0, "Warum soll Elias die Lasagne nicht früher in den Ofen schieben?", ["Sonst ist sie zu lange gebacken, wenn die Mutter kommt", "Sonst ist sie innen noch gefroren", "Der Ofen ist vorher noch besetzt", "Die Mutter will sie selber zubereiten"]]]),
    E("h32", "Vous avez entre quinze et vingt ans et vous voulez gagner un peu d'argent cet été ? L'office du tourisme de Montreux cherche des jeunes pour accueillir les visiteurs du festival. Conditions : parler au moins deux langues et être disponible au minimum cinq jours. Inscription en ligne jusqu'au trente avril.", [
      [1.4, "Welche Bedingung muss man erfüllen?", ["Mindestens zwei Sprachen sprechen", "Mindestens 18 Jahre alt sein", "Den ganzen Sommer Zeit haben", "In Montreux wohnen"]]]),
    E("h33", "Animatrice : Aujourd'hui, nous parlons du premier jour d'apprentissage. Ana, tu as commencé ton apprentissage de logisticienne il y a un an. Comment s'est passé ton premier jour ?\nAna : Honnêtement, j'étais super stressée. Je ne connaissais personne et l'entrepôt était immense. Mais mon formateur m'a présentée à toute l'équipe et m'a donné un plan des lieux. Le plus dur, c'était de me lever à cinq heures et demie !\nAnimatrice : Un conseil pour les futurs apprentis ?\nAna : Posez des questions. Au début, j'avais peur de paraître bête. Mais en fait, les collègues préfèrent qu'on demande plutôt qu'on fasse des erreurs.", [
      [1.1, "Was hat Ana am ersten Tag geholfen?", ["Der Berufsbildner stellte sie dem Team vor und gab ihr einen Plan", "Eine Kollegin aus ihrer Klasse arbeitete auch dort", "Sie durfte erst am Nachmittag beginnen", "Sie kannte das Lager von der Schnupperlehre"]],
      [1.5, "Was war für Ana am schwierigsten?", ["Das frühe Aufstehen", "Die schwere Arbeit", "Die vielen Kollegen", "Der lange Arbeitsweg"]],
      [1.9, "Warum soll man laut Ana Fragen stellen?", ["Die Kollegen hören lieber Fragen, als Fehler zu sehen", "So macht man beim Chef einen guten Eindruck", "Sonst bekommt man keine Lehrstelle", "Dann geht der Arbeitstag schneller vorbei"]]]),
    E("h34", "Prof : Le conseil des élèves propose d'interdire les portables pendant toute la journée, même à la pause. Qu'en pensez-vous ?\nYanis : Je suis contre. À la pause, on a le droit de se détendre. Et parfois, mes parents doivent pouvoir me joindre.\nClara : Moi, je trouve que c'est une bonne idée. À la pause, plus personne ne se parle, tout le monde regarde son écran.\nYanis : D'accord, mais alors il faut proposer autre chose : des jeux, une table de ping-pong…\nProf : Voilà une proposition intéressante. On pourrait faire un essai d'un mois.", [
      [1.2, "Welches Argument nennt Clara?", ["In der Pause redet niemand mehr miteinander", "Handys stören im Unterricht", "In der Schule werden oft Handys gestohlen", "Die Eltern wollen keine Handys in der Schule"]],
      [1.6, "Was verlangt Yanis, falls das Verbot kommt?", ["Andere Beschäftigungen für die Pause", "Eine Ausnahme für die Mittagspause", "Dass die Eltern in der Schule anrufen dürfen", "Eine Abstimmung unter allen Schülern"]],
      [1.8, "Was schlägt die Lehrperson vor?", ["Einen Versuch während eines Monats", "Das Verbot sofort einzuführen", "Den Vorschlag abzulehnen", "Die Eltern entscheiden zu lassen"]]]),
    E("h35", "Bienvenue au Musée d'histoire naturelle. La salle des dinosaures est fermée pour rénovation jusqu'à la fin du mois. En compensation, l'entrée de l'exposition temporaire sur les insectes est offerte aujourd'hui à tous les visiteurs. Une visite guidée en français part toutes les heures depuis l'accueil. Une visite en allemand est prévue à quinze heures. Attention : ce soir, le musée ferme exceptionnellement à seize heures trente.", [
      [1.3, "Was erhalten die Besucher als Entschädigung?", ["Gratis Eintritt in die Insektenausstellung", "Einen Gutschein für einen späteren Besuch", "Eine kostenlose Führung auf Deutsch", "Ermässigten Eintritt ins ganze Museum"]],
      [1.7, "Was ist heute anders als sonst?", ["Das Museum schliesst früher", "Das Museum öffnet später", "Es gibt keine Führungen", "Die Insektenausstellung ist geschlossen"]]]),
    // --- B1.2
    E("h36", "Reporter : Dans ce village valaisan, l'école allait fermer : il ne restait que onze élèves. Mais depuis deux ans, des familles venues de la ville s'installent ici. La raison ? Le télétravail. Grâce à une connexion internet rapide, les parents peuvent travailler depuis la montagne. Madame Zufferey, la présidente de la commune, est ravie, mais elle reste lucide.\nMme Zufferey : Nous avons gagné des habitants, c'est vrai. Mais les prix des logements ont augmenté, et certains jeunes d'ici ne peuvent plus se payer un appartement dans leur propre village.", [
      [2.0, "Warum hatte die Dorfschule Probleme?", ["Es gab nur noch elf Schüler", "Es fehlten Lehrpersonen", "Das Schulhaus war zu alt", "Die Gemeinde hatte kein Geld"]],
      [2.4, "Warum ziehen Familien ins Dorf?", ["Dank schnellem Internet arbeiten die Eltern von dort aus", "Die Wohnungen sind dort billiger als in der Stadt", "Die Gemeinde zahlt ihnen eine Prämie", "Die Schule hat einen besonders guten Ruf"]],
      [2.8, "Welche Schattenseite nennt die Gemeindepräsidentin?", ["Junge Einheimische können sich kaum noch eine Wohnung leisten", "Die Neuzuzüger sprechen kein Französisch", "Das Internet ist überlastet", "Das Schulhaus ist jetzt zu klein"]]]),
    E("h37", "Journaliste : Docteure Martin, on dit souvent que les ados sont paresseux le matin. C'est vrai ?\nDre Martin : Non, ce n'est pas de la paresse. À l'adolescence, l'horloge biologique se décale : le corps produit l'hormone du sommeil plus tard le soir. Un ado qui ne s'endort pas avant vingt-trois heures n'est donc pas forcément indiscipliné.\nJournaliste : Alors, que faut-il faire ?\nDre Martin : Certaines écoles ont essayé de commencer les cours une heure plus tard. Résultat : les élèves dorment davantage et sont plus attentifs. Évidemment, ça ne marche que si l'on ne compense pas en se couchant encore plus tard !", [
      [2.1, "Was erklärt die Ärztin?", ["Bei Jugendlichen verschiebt sich die innere Uhr", "Jugendliche sind am Morgen einfach faul", "Jugendliche brauchen weniger Schlaf als Erwachsene", "Jugendliche schlafen wegen der Handys schlecht"]],
      [2.5, "Was ergaben die Versuche mancher Schulen?", ["Die Schüler schliefen mehr und waren aufmerksamer", "Die Schüler gingen noch später ins Bett", "Die Noten blieben genau gleich", "Die Eltern waren dagegen"]],
      [2.9, "Welche Einschränkung macht die Ärztin am Schluss?", ["Es nützt nur, wenn man nicht noch später ins Bett geht", "Es funktioniert nur in kleinen Schulen", "Es braucht zusätzlich ein Handyverbot", "Es ist für die Lehrpersonen zu anstrengend"]]]),
    E("h38", "Animateur : Faut-il rendre les transports publics gratuits pour les jeunes ? Monsieur Favre, vous êtes pour.\nM. Favre : Absolument. Cela encourage les jeunes à laisser la voiture et le scooter, et cela aide les familles qui ont un petit budget.\nAnimateur : Madame Rey, vous êtes sceptique.\nMme Rey : Je ne suis pas contre l'idée, mais quelqu'un doit payer. Si c'est gratuit, ce sont les impôts qui financent. Je préférerais un abonnement à prix très réduit : les jeunes paient un petit montant, et ils respectent davantage le service.", [
      [2.2, "Welches Argument bringt Herr Favre?", ["Jugendliche lassen Auto und Roller eher stehen", "Die Busse fahren sonst halb leer", "Jugendliche fahren lieber Velo", "Die Städte verdienen so mehr Geld"]],
      [2.6, "Welche Position vertritt Frau Rey?", ["Sie will ein stark verbilligtes Abo statt Gratis-ÖV", "Sie ist grundsätzlich gegen Hilfe für Jugendliche", "Sie will den ÖV für alle gratis machen", "Sie will vor allem die Steuern senken"]],
      [2.75, "Warum findet sie einen kleinen Betrag sinnvoll?", ["Wer etwas bezahlt, schätzt das Angebot mehr", "Sonst müssten die Steuern sinken", "Sonst wären die Billette für alle teurer", "Sonst würden zu wenige Jugendliche fahren"]]]),
    E("h39", "Message important de la direction. Contrairement à ce qui a été annoncé dans la lettre de lundi, les bulletins scolaires ne seront pas distribués vendredi, mais seulement mercredi prochain, en raison d'un problème informatique. Les entretiens avec les parents sont maintenus aux dates prévues.", [
      [2.3, "Was ändert sich gegenüber dem Brief vom Montag?", ["Die Zeugnisse kommen erst am nächsten Mittwoch", "Die Elterngespräche werden verschoben", "Die Zeugnisse kommen schon am Freitag", "Die Elterngespräche fallen aus"]]])
  ];

  const BANK = { lesen: LESEN, hoeren: HOEREN };
  const NAME = { lesen: "Lesen", hoeren: "Hören" };
  const ZIEL = 20, MAX = 23, START = -0.8, PM = -0.3, PSD = 1.8, RATEN = 0.2;
  const STUFEN = [
    { ger: "A1.1", ab: 0, lesen: "Du verstehst einzelne bekannte Wörter und ganz einfache Sätze, zum Beispiel auf Schildern.", hoeren: "Du verstehst einzelne Wörter, Zahlen und ganz einfache Sätze, wenn langsam und deutlich gesprochen wird." },
    { ger: "A1.2", ab: 300, lesen: "Du verstehst kurze, einfache Mitteilungen zu Alltagsthemen (SMS, Postkarte, Plakat).", hoeren: "Du verstehst kurze, einfache Gespräche und Durchsagen zu bekannten Alltagsthemen." },
    { ger: "A2.1", ab: 400, lesen: "Du verstehst kurze Texte zu vertrauten Themen und findest wichtige Informationen (Einladung, Fahrplan, kurze Geschichte).", hoeren: "Du verstehst das Wichtigste in einfachen Gesprächen, Telefonaten und Wetterberichten." },
    { ger: "A2.2", ab: 500, lesen: "Du verstehst einfache Sachtexte, Briefe und Inserate und kannst gezielt Einzelheiten herauslesen.", hoeren: "Du verstehst Durchsagen, Telefonnachrichten und Interviews zu bekannten Themen auch in Einzelheiten." },
    { ger: "B1.1", ab: 600, lesen: "Du verstehst längere Texte zu bekannten Themen, auch Meinungen und Begründungen.", hoeren: "Du verstehst die Hauptpunkte längerer Gespräche und Diskussionen, auch Meinungen und Begründungen." },
    { ger: "B1.2", ab: 700, lesen: "Du verstehst anspruchsvollere Texte und erkennst auch Absichten, Andeutungen und Schlussfolgerungen.", hoeren: "Du verstehst Radiobeiträge und Interviews und erkennst Einschränkungen, Absichten und Schlussfolgerungen." }
  ];
  const stufeVon = p => STUFEN.filter(s => p >= s.ab).pop();
  const punkteVon = th => Math.max(200, Math.min(800, Math.round(500 + 100 * th)));
  const mischen = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const mb = s => s.qs.reduce((t, q) => t + q.b, 0) / s.qs.length;

  function eap(resp) {
    const pts = [];
    for (let t = -4; t <= 4.0001; t += 0.05) {
      let lp = -((t - PM) ** 2) / (2 * PSD * PSD);
      for (const r of resp) { const p = RATEN + (1 - RATEN) / (1 + Math.exp(-1.2 * (t - r.b))); lp += Math.log(r.ok ? p : 1 - p); }
      pts.push([t, lp]);
    }
    const mx = Math.max(...pts.map(x => x[1]));
    let sw = 0, s1 = 0, s2 = 0;
    for (const [t, lp] of pts) { const w = Math.exp(lp - mx); sw += w; s1 += w * t; s2 += w * t * t; }
    const m = s1 / sw;
    return { theta: m, se: Math.sqrt(Math.max(0, s2 / sw - m * m)) };
  }
  function naechste(skill, st) {
    const frei = BANK[skill].filter(s => !st.used.includes(s.id));
    if (!frei.length) return null;
    const ziel = st.resp.length ? eap(st.resp).theta : START;
    const rest = MAX - st.resp.length;
    const passend = frei.filter(s => s.qs.length <= rest);
    const pool = (passend.length ? passend : frei).sort((a, b) => Math.abs(mb(a) - ziel) - Math.abs(mb(b) - ziel));
    const k = pool.slice(0, 2);
    return k[Math.floor(Math.random() * k.length)];
  }
  const fertig = st => { const n = st.resp.length; if (n >= ZIEL) return true; if (n >= 16 && eap(st.resp).se < 0.38) return true; return false; };

  const key = skill => "einst:" + (S.email || "gast") + ":" + skill;
  const laden = skill => { try { return JSON.parse(localStorage.getItem(key(skill)) || "null"); } catch (e) { return null; } };
  const sichern = (skill, st) => { try { st ? localStorage.setItem(key(skill), JSON.stringify(st)) : localStorage.removeItem(key(skill)); } catch (e) {} };
  const findeStim = (skill, id) => BANK[skill].find(s => s.id === id);

  function neueAufgabe(skill, st) {
    const s = naechste(skill, st);
    if (!s) { st.cur = null; return; }
    st.cur = s.id; st.used.push(s.id); st.plays = 0;
    st.perm = s.qs.map(q => mischen(q.o.map((_, j) => j)));
  }

  // ------------------------------------------------------------ Freigabe durch die Lehrperson (pro Gruppe, Spalte gruppen.einst_frei)
  let frei = null, freiZeit = 0, freiFehlt = false;
  async function pruefeFrei(force) {
    if (S.isTeacher) return true;
    if (!force && frei !== null && Date.now() - freiZeit < 15000) return frei;
    const gid = S.member && S.member.gruppe_id;
    if (!gid) { frei = false; freiZeit = Date.now(); return frei; }
    try {
      const { data, error } = await sb.from("gruppen").select("einst_frei").eq("id", gid).maybeSingle();
      // Spalte noch nicht eingerichtet → Test bleibt wie bisher offen
      if (error) { freiFehlt = /einst_frei/.test(error.message || ""); frei = freiFehlt; }
      else frei = !!(data && data.einst_frei);
    } catch (e) { frei = false; }
    freiZeit = Date.now(); return frei;
  }

  // ------------------------------------------------------------ Ergebnisse
  const ergebnisse = skill => (S.myResults || []).filter(e => e.unit_id === "einst-" + skill).sort((a, b) => String(b.created_at).localeCompare(String(a.created_at)));
  function skalaHtml(p, se) {
    const pos = v => Math.max(0, Math.min(100, (v - 200) / 6));
    const lo = Math.max(200, p - Math.round(100 * se)), hi = Math.min(800, p + Math.round(100 * se));
    return `<div class="eskala">
      ${STUFEN.map(s => `<span class="eband" style="left:${pos(Math.max(200, s.ab))}%;width:${pos(s.ab === 700 ? 800 : (STUFEN[STUFEN.indexOf(s) + 1].ab)) - pos(Math.max(200, s.ab))}%">${s.ger}</span>`).join("")}
      ${se ? `<span class="ebereich" style="left:${pos(lo)}%;width:${pos(hi) - pos(lo)}%"></span>` : ""}
      <span class="emarke" style="left:${pos(p)}%"><b>${p}</b></span>
    </div><div class="eachse"><span>200</span><span>300</span><span>400</span><span>500</span><span>600</span><span>700</span><span>800</span></div>`;
  }
  const empfehlung = p => p < 400 ? "★ einfach" : p < 550 ? "★★ mittel" : "★★★ schwierig";

  window.einstufungBanner = function (komp) {
    const skill = komp === "hoeren" ? "hoeren" : komp === "lesen" ? "lesen" : null;
    if (!skill) return "";
    const r = ergebnisse(skill)[0], laeuft = laden(skill);
    return `<section class="block ebanner">
      <div><span class="eyebrow">📊 Einstufungstest ${NAME[skill]}</span>
      <h2>Wie gut verstehst du Französisch beim ${skill === "lesen" ? "Lesen" : "Hören"}?</h2>
      <p class="hint" style="margin:0">Ca. 20 Aufgaben, 15–20 Minuten. Die Aufgaben werden schwieriger oder leichter, je nachdem wie du antwortest. Am Schluss erhältst du eine Punktzahl (200–800) und dein Niveau.</p>
      ${r ? `<p style="margin:8px 0 0"><strong>Dein letztes Ergebnis: ${r.punkte} Punkte · ${esc(stufeVon(r.punkte).ger)}</strong> <span class="hint">(${new Date(r.created_at).toLocaleDateString("de-CH")})</span></p>` : ""}</div>
      <div class="efreibox" data-frei-box="${skill}">${S.isTeacher || frei ? `<button class="btn" data-go-test="${skill}">${laeuft ? "Test fortsetzen" : r ? "Test nochmals machen" : "Test starten"}</button>` : `<span class="hint">Wird geprüft …</span>`}</div>
    </section>`;
  };
  window.einstufungBind = async function () {
    const binde = () => document.querySelectorAll("[data-go-test]").forEach(b => b.onclick = () => { location.hash = "einst-" + b.dataset.goTest; });
    binde();
    if (S.isTeacher) return;
    const box = document.querySelector("[data-frei-box]"); if (!box) return;
    const skill = box.dataset.freiBox, ok = await pruefeFrei();
    if (!document.body.contains(box)) return;
    const r = ergebnisse(skill)[0], laeuft = laden(skill);
    box.innerHTML = ok ? `<button class="btn" data-go-test="${skill}">${laeuft ? "Test fortsetzen" : r ? "Test nochmals machen" : "Test starten"}</button>`
      : `<span class="egesperrt">🔒 Noch gesperrt</span><span class="hint">Deine Lehrperson schaltet den Test frei.</span>`;
    binde();
  };
  window.einstufungInfo = function (e) {
    if (!String(e.unit_id).startsWith("einst-")) return null;
    const a = e.antworten || {};
    return { fach: "Französisch", titel: `Einstufungstest ${NAME[e.unit_id.slice(6)] || ""} · ${a.ger || stufeVon(e.punkte).ger} · ${e.punkte} Punkte` };
  };

  // ------------------------------------------------------------ Ansicht
  let freiTimer = null;
  window.renderEinstufung = async function (skill) {
    if (!BANK[skill]) { location.hash = "fach-franz"; return; }
    document.title = "Einstufungstest " + NAME[skill] + " · Französisch · Unterricht Egg";
    clearTimeout(freiTimer);
    const st = laden(skill);
    if (!(st && st.ende) && !S.isTeacher) {
      if (frei === null) { app.innerHTML = topbar() + `<p class="hint">Wird geladen …</p>`; bindTop(); }
      const ok = await pruefeFrei(true);
      if (location.hash !== "#einst-" + skill) return;
      if (!ok) return zeigeGesperrt(skill, !!st);
    }
    if (st && st.ende) return zeigeErgebnis(skill, st);
    if (st && st.cur) return zeigeAufgabe(skill, st);
    zeigeStart(skill);
  };

  function kopf(skill, unter) {
    return topbar() + `<a class="back" href="#fach-franz-${skill}">← Französisch ${NAME[skill]}</a>
      <header class="top"><span class="eyebrow">Französisch · Einstufungstest ${NAME[skill]}</span><h1>${unter}</h1></header>`;
  }

  function zeigeGesperrt(skill, laeuft) {
    app.innerHTML = kopf(skill, `Einstufungstest ${NAME[skill]}`) + `
      <section class="block">
        <p class="egross">🔒 Der Test ist noch gesperrt.</p>
        <p>Deine Lehrperson schaltet ihn für deine Klasse frei. Sobald das geschehen ist, öffnet sich der Test hier automatisch.</p>
        ${laeuft ? `<p class="hint">Deine bisherigen Antworten sind gespeichert. Du machst danach dort weiter, wo du aufgehört hast.</p>` : ""}
        ${S.member && !S.member.gruppe_id ? `<p class="hint">Du bist noch keiner Klasse zugeteilt. Melde dich bei deiner Lehrperson.</p>` : ""}
        <div class="actions"><button class="btn ghost" id="efreicheck">Erneut prüfen</button></div>
      </section>`;
    bindTop();
    const nochmal = () => { if (location.hash === "#einst-" + skill) window.renderEinstufung(skill); };
    document.getElementById("efreicheck").onclick = nochmal;
    freiTimer = setTimeout(nochmal, 20000);
  }

  function zeigeStart(skill) {
    const alt = ergebnisse(skill);
    app.innerHTML = kopf(skill, `Einstufungstest ${NAME[skill]}`) + `
      <section class="block">
        <h3>So funktioniert der Test</h3>
        <ul class="eliste">
          <li>Du löst etwa <strong>20 Aufgaben</strong>. Das dauert ungefähr <strong>15–20 Minuten</strong>.</li>
          <li>Der Test passt sich an: Antwortest du richtig, wird es schwieriger. Antwortest du falsch, wird es leichter. Es ist also normal, dass du nicht alles weisst.</li>
          <li>Die Fragen sind auf Deutsch. Lies sie genau und wähle jeweils <strong>eine</strong> Antwort.</li>
          <li>Du kannst nicht zurückgehen. Wenn du etwas nicht weisst: gut überlegen und die wahrscheinlichste Antwort wählen.</li>
          ${skill === "hoeren" ? `<li>🎧 Setze Kopfhörer auf. Lies zuerst die Fragen, dann höre den Text. Jeden Text kannst du <strong>höchstens zweimal</strong> anhören.</li>` : `<li>Kein Wörterbuch und keine Übersetzungs-App verwenden. Nur so zeigt das Ergebnis, was du wirklich kannst.</li>`}
          <li>Am Schluss bekommst du eine <strong>Punktzahl von 200 bis 800</strong> und dein Niveau nach dem Europäischen Referenzrahmen (A1.1 bis B1.2).${S.isTeacher ? "" : " Deine Lehrperson sieht das Ergebnis."}</li>
        </ul>
        ${skill === "hoeren" && !("speechSynthesis" in window) ? `<p class="err">Dieser Browser kann nicht vorlesen. Bitte Chrome, Edge oder Safari verwenden.</p>` : ""}
        ${skill === "hoeren" ? `<div class="actions"><button class="btn ghost" id="etontest" type="button">🔈 Ton testen</button><span class="hint" id="etoninfo">Prüfe vor dem Start, ob du die Stimme hörst.</span></div>` : ""}
        <div class="actions"><button class="btn" id="estart">Test starten</button></div>
        ${S.isTeacher ? `<p class="hint">Als Lehrperson können Sie den Test ausprobieren. Ihr Ergebnis wird nicht gespeichert.</p>` : ""}
      </section>
      ${alt.length ? `<section class="block"><h3>Deine bisherigen Ergebnisse</h3>${alt.map(r => `<p style="margin:4px 0">${new Date(r.created_at).toLocaleDateString("de-CH")}: <strong>${r.punkte} Punkte · ${esc(stufeVon(r.punkte).ger)}</strong></p>`).join("")}</section>` : ""}`;
    bindTop();
    const tt = document.getElementById("etontest");
    if (tt) tt.onclick = () => {
      const inf = document.getElementById("etoninfo");
      if (!("speechSynthesis" in window)) { inf.textContent = "Dieser Browser kann nicht vorlesen. Bitte Chrome, Edge oder Safari verwenden."; return; }
      const synth = window.speechSynthesis;
      let ohneT = false;
      const versuch = () => {
        synth.cancel();
        const fr = frStimmen();
        const ut = new SpeechSynthesisUtterance("Bonjour ! Ceci est un test. Tu m'entends bien ?"); ut.lang = "fr-FR"; ut.rate = 0.9;
        if (fr.length) ut.voice = fr[0];
        const wartezeit = STIMME.startZeit(fr[0]);
        let ok = false;
        ut.onstart = () => { ok = true; inf.textContent = "Du solltest jetzt eine französische Stimme hören." + (fr.length ? "" : " (Keine französische Stimme gefunden, es liest eine andere Stimme.)"); };
        inf.textContent = "…";
        setTimeout(() => { synth.speak(ut); setTimeout(() => {
          if (ok) return;
          if (fr.length || !ohneT) { if (fr.length) sperre(fr[0]); else ohneT = true; inf.textContent = "Kein Ton – es wird eine andere Stimme versucht …"; versuch(); return; }
          inf.textContent = "Es kommt kein Ton. Lautstärke und Kopfhörer prüfen, beim iPad den Lautlos-Schalter ausschalten oder einen anderen Browser verwenden.";
        }, wartezeit); }, 150);
      };
      versuch();
    };
    document.getElementById("estart").onclick = () => {
      const st = { skill, start: Date.now(), used: [], resp: [], cur: null };
      neueAufgabe(skill, st); sichern(skill, st); zeigeAufgabe(skill, st);
    };
    window.scrollTo(0, 0);
  }

  function zeigeAufgabe(skill, st) {
    const s = findeStim(skill, st.cur);
    if (!s) { sichern(skill, null); return zeigeStart(skill); }
    const n = st.resp.length;
    const stimHtml = skill === "lesen"
      ? `<section class="block"><h3><span class="step">Lies den Text</span></h3>${String(s.text).split("\n\n").map(p => `<p class="lesetext etext">${esc(p).replace(/\n/g, "<br>")}</p>`).join("")}</section>`
      : `<section class="block audio"><h3><span class="step">Höre den Text</span> 🔊</h3>
          <p class="hint" style="margin:0 0 10px">Lies zuerst die ${s.qs.length > 1 ? "Fragen" : "Frage"} unten. Dann klicke auf «Abspielen». Du kannst den Text höchstens zweimal hören.</p>
          <div class="aplayer"><button class="btn" id="eplay" type="button">▶ Abspielen</button></div>
          <div class="aprog"><span id="ebar"></span></div>
          <p class="hint" id="einfo" aria-live="polite"></p></section>`;
    const fragen = s.qs.map((q, i) => `<fieldset class="q"><legend><strong>${s.qs.length > 1 ? (i + 1) + ". " : ""}${esc(q.q)}</strong></legend>
      ${st.perm[i].map(j => `<label class="opt"><input type="radio" name="eq${i}" value="${j}"><span>${esc(q.o[j])}</span></label>`).join("")}</fieldset>`).join("");
    app.innerHTML = kopf(skill, `Aufgabe ${st.used.length}`) + `
      <div class="eprog"><span style="width:${Math.min(100, Math.round(100 * n / ZIEL))}%"></span></div>
      <p class="hint">${n} von ca. ${ZIEL} Fragen beantwortet</p>
      ${stimHtml}
      <section class="block"><h3><span class="step">${s.qs.length > 1 ? "Fragen" : "Frage"}</span></h3>${fragen}
        <div class="actions"><button class="btn" id="eweiter" disabled>Weiter →</button></div>
        <p class="hint" style="margin:0">Beantworte ${s.qs.length > 1 ? "alle Fragen" : "die Frage"}, dann geht es weiter.</p></section>`;
    bindTop();
    const weiter = document.getElementById("eweiter");
    const pruefe = () => { weiter.disabled = s.qs.some((_, i) => !app.querySelector(`input[name="eq${i}"]:checked`)); };
    app.querySelectorAll("input[type=radio]").forEach(r => r.onchange = pruefe);
    weiter.onclick = () => {
      if (weiter.disabled) return;
      weiter.disabled = true;
      s.qs.forEach((q, i) => { const w = +app.querySelector(`input[name="eq${i}"]:checked`).value; st.resp.push({ id: s.id + "." + (i + 1), b: q.b, ok: w === 0, w }); });
      stopp();
      if (fertig(st)) return beenden(skill, st);
      neueAufgabe(skill, st);
      if (!st.cur) return beenden(skill, st);
      sichern(skill, st); zeigeAufgabe(skill, st);
    };
    if (skill === "hoeren") audioBinden(s, st, skill);
    window.scrollTo(0, 0);
  }

  // ------------------------------------------------------------ Vorlesen (max. 2×)
  let stopp = () => {};
  const frStimmen = () => STIMME.liste();
  const sperre = v => STIMME.sperre(v);
  function audioBinden(s, st, skill) {
    const play = document.getElementById("eplay"), info = document.getElementById("einfo"), bar = document.getElementById("ebar");
    if (!("speechSynthesis" in window)) { info.textContent = "Dieser Browser kann leider nicht vorlesen. Bitte Chrome, Edge oder Safari verwenden."; play.disabled = true; return; }
    const synth = window.speechSynthesis, saetze = audioSaetze(s.text);
    const sprecher = [...new Set(saetze.map(x => x.wer).filter(Boolean))];
    const tempo = mb(s) < -1 ? 0.82 : mb(s) < 1 ? 0.92 : 1.0;
    let stimmen = [], gen = 0, ohne = false, ersteStimme = null;
    const ladeStimmen = () => { stimmen = frStimmen(); };
    ladeStimmen(); if ("onvoiceschanged" in synth) synth.onvoiceschanged = ladeStimmen;
    setTimeout(() => { if (!stimmen.length && document.getElementById("eplay") === play) { const w = document.createElement("p"); w.className = "hint"; w.textContent = "Hinweis: Auf diesem Gerät ist keine französische Stimme installiert. Der Text wird mit einer anderen Stimme gelesen. Besser Chrome oder Edge verwenden."; play.parentNode.after(w); } }, 1200);
    const status = () => {
      const rest = 2 - st.plays;
      play.disabled = rest <= 0;
      play.textContent = st.plays === 0 ? "▶ Abspielen" : rest > 0 ? "▶ Nochmals abspielen (letztes Mal)" : "Kein weiteres Abspielen möglich";
      info.textContent = st.plays === 0 ? "Noch nicht angehört." : rest > 0 ? "Du kannst den Text noch einmal hören." : "Du hast den Text zweimal gehört.";
    };
    status();
    stopp = () => { gen++; synth.cancel(); };
    const HILFE = "Kein Ton? Lautstärke prüfen, Kopfhörer einstecken, beim iPad den Lautlos-Schalter ausschalten. Am besten Chrome, Edge oder Safari verwenden. Dein Abspielen wurde nicht gezählt.";
    play.onclick = () => {
      if (st.plays >= 2) return;
      const g = ++gen; synth.cancel(); play.disabled = true; play.textContent = "… wird abgespielt";
      let i = 0, gezaehlt = false, wache = null;
      const fehler = () => {
        if (g !== gen) return; gen++; clearTimeout(wache); synth.cancel(); bar.style.width = "0%";
        // automatisch eine andere Stimme versuchen (zuerst lokale statt Online-Stimmen), Abspielen wird nicht gezählt
        if (stimmen.length || !ohne) { if (stimmen.length) sperre(ersteStimme || stimmen[0]); else ohne = true; ladeStimmen(); info.textContent = "Kein Ton – es wird eine andere Stimme versucht …"; play.disabled = false; setTimeout(() => play.click(), 200); return; }
        status(); info.textContent = HILFE; info.classList.add("err");
      };
      const sprich = () => {
        if (g !== gen) return;
        clearTimeout(wache);
        if (i >= saetze.length) { bar.style.width = "100%"; status(); return; }
        const x = saetze[i], ut = new SpeechSynthesisUtterance(x.t);
        ut.lang = "fr-FR";
        const si = x.wer ? sprecher.indexOf(x.wer) : 0, stimme = STIMME.fuer(x.wer, sprecher);
        if (stimme) ut.voice = stimme;
        if (!gezaehlt) ersteStimme = stimme;
        if (x.wer && STIMME.verschieden(sprecher) < Math.min(2, sprecher.length)) ut.pitch = si % 2 ? 1.2 : 0.92;
        ut.rate = tempo;
        let fertigSatz = false;
        const weiterSatz = () => { if (g !== gen || fertigSatz) return; fertigSatz = true; clearTimeout(wache); i++; bar.style.width = Math.round(100 * i / saetze.length) + "%"; setTimeout(sprich, x.wer ? 450 : 250); };
        ut.onstart = () => {
          if (g !== gen) return;
          if (!gezaehlt) { gezaehlt = true; st.plays++; sichern(skill, st); info.classList.remove("err"); }
          clearTimeout(wache);
          // Chrome bleibt manchmal mitten im Satz hängen: nach einer grosszügigen Zeit zum nächsten Satz
          wache = setTimeout(() => { synth.cancel(); weiterSatz(); }, 4000 + x.t.length * 160 / tempo);
        };
        ut.onend = weiterSatz;
        ut.onerror = ev => { if (ev && (ev.error === "interrupted" || ev.error === "canceled")) return; gezaehlt ? weiterSatz() : fehler(); };
        info.textContent = `Satz ${i + 1} von ${saetze.length}`;
        synth.speak(ut);
        if (!gezaehlt) wache = setTimeout(fehler, STIMME.startZeit(stimme));   // startet die Stimme gar nicht: Fehler anzeigen, nicht zählen
      };
      bar.style.width = "0%";
      setTimeout(sprich, 150);   // Chrome verschluckt sonst manchmal den ersten Satz direkt nach cancel()
    };
    const weg = () => { stopp(); window.removeEventListener("hashchange", weg); };
    window.addEventListener("hashchange", weg);
  }

  // ------------------------------------------------------------ Abschluss
  async function beenden(skill, st) {
    const { theta, se } = eap(st.resp);
    st.ende = { punkte: punkteVon(theta), theta: Math.round(theta * 100) / 100, se: Math.round(se * 100) / 100, dauer: Math.round((Date.now() - st.start) / 1000), richtig: st.resp.filter(r => r.ok).length, n: st.resp.length };
    st.cur = null; sichern(skill, st);
    app.innerHTML = topbar() + `<p class="hint">Ergebnis wird berechnet …</p>`;
    if (!S.isTeacher && S.email) {
      const e = st.ende, ger = stufeVon(e.punkte).ger;
      const { error } = await sb.from("ergebnisse").insert({ email: S.email, unit_id: "einst-" + skill, punkte: e.punkte, total: 800,
        antworten: { einst: 1, ger, theta: e.theta, se: e.se, dauer: e.dauer, richtig: e.richtig, n: e.n, items: st.resp.map(r => [r.id, r.ok ? 1 : 0]) } });
      st.ende.gespeichert = !error; st.ende.fehler = error ? error.message : null;
      if (!error) (S.myResults = S.myResults || []).unshift({ unit_id: "einst-" + skill, punkte: e.punkte, total: 800, created_at: new Date().toISOString() });
      sichern(skill, st);
    }
    zeigeErgebnis(skill, st);
  }

  function zeigeErgebnis(skill, st) {
    const e = st.ende, s = stufeVon(e.punkte), idx = STUFEN.indexOf(s), naechst = STUFEN[idx + 1];
    app.innerHTML = kopf(skill, `Dein Ergebnis: ${e.punkte} Punkte`) + `
      <section class="block">
        <p class="egross"><span>${e.punkte}</span> Punkte · Niveau <strong>${s.ger}</strong></p>
        ${skalaHtml(e.punkte, e.se)}
        <p><strong>Das kannst du schon:</strong> ${esc(s[skill])}</p>
        ${naechst ? `<p><strong>Nächstes Ziel (${naechst.ger}):</strong> ${esc(naechst[skill])}</p>` : ""}
        <p class="hint">${e.n} Fragen in ${Math.max(1, Math.round(e.dauer / 60))} Minuten. Der hellblaue Bereich zeigt, wie genau der Test messen konnte (± ${Math.round(100 * e.se)} Punkte).</p>
        <p>Passendes Niveau für die Übungen auf der Plattform: <strong>${empfehlung(e.punkte)}</strong></p>
        ${S.isTeacher ? `<p class="hint">Als Lehrperson wird Ihr Ergebnis nicht gespeichert.</p>` : e.gespeichert ? `<p class="okmsg">Ergebnis gespeichert. Deine Lehrperson sieht es in der Auswertung.</p>` : `<p class="err">Speichern fehlgeschlagen${e.fehler ? ": " + esc(e.fehler) : ""}. Prüfe die Internetverbindung.</p><div class="actions"><button class="btn" id="enochmal">Nochmals speichern</button></div>`}
        <div class="actions"><a class="btn ghost" href="#fach-franz-${skill}">Zu den Übungen ${NAME[skill]}</a><button class="btn ghost" id="eneu">Test neu beginnen</button></div>
      </section>`;
    bindTop();
    document.getElementById("eneu").onclick = () => { sichern(skill, null); zeigeStart(skill); };
    const nm = document.getElementById("enochmal"); if (nm) nm.onclick = () => beenden(skill, Object.assign(st, { ende: null }));
    window.scrollTo(0, 0);
  }

  // ------------------------------------------------------------ Lehrpersonen-Ansicht
  window.renderEinstufungLP = function (body) {
    const mem = membersInSel();
    const letzte = (email, sk) => S.ergebnisse.filter(e => e.email === email && e.unit_id === "einst-" + sk).sort((a, b) => String(b.created_at).localeCompare(String(a.created_at)));
    const rows = mem.map(m => ({ m, l: letzte(m.email, "lesen"), h: letzte(m.email, "hoeren") })).sort((a, b) => a.m.name.localeCompare(b.m.name, "de"));
    const zelle = list => { const r = list[0]; if (!r) return `<td class="hint">–</td><td></td>`; const a = r.antworten || {};
      return `<td><strong>${r.punkte}</strong> · ${esc(a.ger || stufeVon(r.punkte).ger)}${list.length > 1 ? ` <span class="hint">(${list.length}×, vorher ${list[1].punkte})</span>` : ""}</td><td class="hint">${new Date(r.created_at).toLocaleDateString("de-CH")}${a.dauer ? " · " + Math.round(a.dauer / 60) + " Min." : ""}</td>`; };
    const schnitt = sk => { const v = rows.map(r => r[sk][0]).filter(Boolean).map(r => r.punkte); return v.length ? Math.round(v.reduce((a, b) => a + b, 0) / v.length) : null; };
    const vert = sk => STUFEN.map(s => [s.ger, rows.filter(r => r[sk][0] && stufeVon(r[sk][0].punkte) === s).length]);
    const sl = schnitt("l"), sh = schnitt("h");
    body.innerHTML = `
      <section class="block" id="efreigabe"><h3>🔓 Freigabe für die Schülerinnen und Schüler</h3><p class="hint">Wird geladen …</p></section>
      <div class="toolbar"><label for="gsel">Gruppe</label><select id="gsel">${groupSelectHtml()}</select><button class="btn ghost" id="ecsv">CSV exportieren</button></div>
      <p class="hint">Adaptive Einstufungstests Französisch. Punkte 200–800 (500 + 100 · geschätzte Fähigkeit), Niveau nach GER. Gezeigt wird jeweils das neueste Ergebnis. Die Schwierigkeiten der Aufgaben sind sorgfältig geschätzt, aber nicht wie beim Stellwerk an Tausenden von Lernenden geeicht. Die Werte sind deshalb eine gute Orientierung, keine Note.</p>
      <div class="hwrap"><table class="vtab"><thead><tr><th>Name</th><th>Lesen</th><th></th><th>Hören</th><th></th></tr></thead>
      <tbody>${rows.map(r => `<tr><td>${esc(r.m.name)}</td>${zelle(r.l)}${zelle(r.h)}</tr>`).join("")}</tbody>
      <tfoot><tr><td><strong>Klassenschnitt</strong></td><td><strong>${sl ?? "–"}</strong>${sl ? " · " + stufeVon(sl).ger : ""}</td><td></td><td><strong>${sh ?? "–"}</strong>${sh ? " · " + stufeVon(sh).ger : ""}</td><td></td></tr></tfoot></table></div>
      <section class="block"><h3>Verteilung nach Niveau</h3>
        <div class="hwrap"><table class="vtab"><thead><tr><th></th>${STUFEN.map(s => `<th>${s.ger}</th>`).join("")}</tr></thead><tbody>
        <tr><td>Lesen</td>${vert("l").map(x => `<td>${x[1] || ""}</td>`).join("")}</tr>
        <tr><td>Hören</td>${vert("h").map(x => `<td>${x[1] || ""}</td>`).join("")}</tr></tbody></table></div></section>`;
    body.querySelector("#gsel").onchange = ev => { S.gruppeSel = ev.target.value; window.renderEinstufungLP(body); };
    zeigeFreigabe(body.querySelector("#efreigabe"));
    body.querySelector("#ecsv").onclick = () => {
      const q = v => `"${String(v ?? "").replace(/"/g, '""')}"`;
      const zeile = r => [r.m.name, r.m.email, ...["l", "h"].flatMap(sk => { const x = r[sk][0]; return x ? [x.punkte, (x.antworten || {}).ger || stufeVon(x.punkte).ger, new Date(x.created_at).toLocaleDateString("de-CH")] : ["", "", ""]; })].map(q).join(";");
      const csv = "﻿" + ["Name;E-Mail;Lesen Punkte;Lesen Niveau;Lesen Datum;Hören Punkte;Hören Niveau;Hören Datum", ...rows.map(zeile)].join("\n");
      const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" })); a.download = "einstufung-franzoesisch.csv"; a.click();
    };
  };

  const SQL_FREI = "alter table public.gruppen add column if not exists einst_frei boolean not null default false;";
  async function zeigeFreigabe(box, meldung) {
    const { data, error } = await sb.from("gruppen").select("id,name,einst_frei").order("name");
    if (!document.body.contains(box)) return;
    if (error) {
      box.innerHTML = `<h3>🔓 Freigabe für die Schülerinnen und Schüler</h3>` + (/einst_frei/.test(error.message || "")
        ? `<p class="err">Die Freigabe ist in der Datenbank noch nicht eingerichtet. Bis dahin ist der Test für alle offen.</p><p class="hint">Einmalig im Supabase-Dashboard unter «SQL Editor» ausführen:</p><pre class="esql">${esc(SQL_FREI)}</pre>`
        : `<p class="err">Fehler beim Laden: ${esc(error.message)}</p>`);
      return;
    }
    box.innerHTML = `<h3>🔓 Freigabe für die Schülerinnen und Schüler</h3>
      <p class="hint" style="margin-top:0">Nur Klassen, die Sie freigeben, können die Einstufungstests Hören und Lesen starten. Die anderen sehen «🔒 Noch gesperrt». Begonnene Tests bleiben gespeichert und gehen nach der Freigabe weiter.</p>
      ${data.length ? `<div class="efrei">${data.map(g => `<div class="efreiz"><strong>${esc(g.name)}</strong>
        <button class="btn ${g.einst_frei ? "" : "ghost"}" data-frei="${g.id}" data-an="${g.einst_frei ? 0 : 1}" aria-pressed="${g.einst_frei}">${g.einst_frei ? "🔓 Freigegeben" : "🔒 Gesperrt"}</button></div>`).join("")}</div>` : `<p class="hint">Noch keine Gruppen erstellt.</p>`}
      ${meldung ? `<p class="${meldung.ok ? "okmsg" : "err"}">${esc(meldung.t)}</p>` : ""}`;
    box.querySelectorAll("[data-frei]").forEach(b => b.onclick = async () => {
      b.disabled = true;
      const an = b.dataset.an === "1", g = data.find(x => x.id === b.dataset.frei);
      const { error: e2 } = await sb.from("gruppen").update({ einst_frei: an }).eq("id", b.dataset.frei);
      zeigeFreigabe(box, e2 ? { ok: false, t: "Ändern fehlgeschlagen: " + e2.message } : { ok: true, t: `${g ? g.name : "Gruppe"}: Einstufungstests ${an ? "freigegeben" : "gesperrt"}.` });
    });
  }

  window.EINST = { BANK, eap, punkteVon, stufeVon, naechste };
})();
