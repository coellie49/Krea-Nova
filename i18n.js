// =====================================================================
// TRADUCTION FR / EN (bouton « FR/EN » du header)
// Le HTML reste en français. En mode anglais, chaque texte est remplacé
// grâce au dictionnaire EN (textes fixes) et aux MOTIFS (textes avec
// dates, nombres de personnes, prénom...). Le français d'origine est
// mémorisé : un second clic restaure la page. Le choix est conservé
// dans le navigateur (localStorage) d'une page à l'autre.
// =====================================================================
const CLE_LANGUE = "langue";

// ---------- 1. Dictionnaire : texte français EXACT → anglais ----------
const EN = {
  "Accueil": "Home",
  "Le plus réservé": "Most booked",
  "Quel atelier vous tente ?": "Which workshop appeals to you?",
  "Mon compte": "My account",
  "Retour": "Back",
  "Tarif par personne": "Price per person",
  "Matériaux fournis": "Materials provided",
  "Boisson offerte": "Drink included",
  "Tous niveaux": "All levels",
  "Débutants bienvenus": "Beginners welcome",
  "3 heures": "3 hours",
  "2 heures": "2 hours",
  "4 heures": "4 hours",
  "Ateliers": "Workshops",
  "Poterie": "Pottery",
  "initiation poterie": "pottery initiation",
  "céramique": "ceramics",
  "Mosaique": "Mosaic",
  "Peinture": "Painting",
  "peinture": "painting",
  "dessin": "drawing",
  "Tricot": "Knitting",
  "Crochet": "Crochet",
  "Couture": "Sewing",
  "offrir un atelier": "give a workshop",
  "Cartes Cadeaux": "Gift cards",
  "Découvrir": "Discover",
  "Tous les ateliers": "All workshops",
  "Cartes cadeaux": "Gift cards",
  "Aide": "Help",
  "Légal": "Legal",
  "CGV": "Terms of sale",
  "Mentions légales": "Legal notice",
  "Confidentialité": "Privacy",
  "Nous trouver": "Find us",
  "© 2026 Kréa Nova – site fictif réalisé dans le cadre d'un projet étudiant": "© 2026 Kréa Nova – fictional website made as part of a student project",
  "Kréa Nova- reservation": "Kréa Nova - booking",
  "Kréa Nova- paiement": "Kréa Nova - payment",
  "kréa nova-contact": "Kréa Nova - contact",
  "Kréa-nova-compte": "Kréa Nova - account",
  "Kréa nova-confirmation paiement": "Kréa Nova - payment confirmation",
  "Kréa Nova-fiche ceramique": "Kréa Nova - workshop",
  "Maison d'artistes": "Artists' house",
  "Un atelier, quelques heures, une création unique. Offrez-vous une parenthèse créative au cœur d'Angers....": "One workshop, a few hours, one unique creation. Treat yourself to a creative break in the heart of Angers....",
  "Activité": "Activity",
  "Personnes": "People",
  "rechercher": "search",
  "LES PLUS BOOKES": "MOST BOOKED",
  "1 h 30, matériaux fournis.": "1 h 30, materials provided.",
  "Categorie d'activités": "Activity category",
  "Céramique et mosaïque": "Ceramics and mosaic",
  "dès 40 €": "from 40 €",
  "Un atelier à offrir": "A workshop to give",
  "Valable un an sur tous les ateliers": "Valid for one year on all workshops",
  "OFFRIR UN ATELIER": "GIVE A WORKSHOP",
  "Choisissez un montant ou un atelier précis puis envoyé la carte par": "Choose an amount or a specific workshop, then send the card by",
  "e-mail pour faire plaisir a un proche.": "email to treat a loved one.",
  "Groupes & team building": "Groups & team building",
  "NOS": "OUR",
  "ATELIERS": "WORKSHOPS",
  "Découvrez tous nos ateliers, pensés pour les débutants": "Discover all our workshops, designed for beginners",
  "comme pour les curieux et réservez en quelques clics.": "and the curious alike, and book in just a few clicks.",
  "tout voir": "see all",
  "Céramique": "Ceramics",
  "Mosaïque": "Mosaic",
  "Dessin": "Drawing",
  "Coutures": "Sewing",
  "Groupes": "Groups",
  "Aucun atelier ne correspond à votre recherche. Essayez une autre date ou moins de personnes.": "No workshop matches your search. Try another date or fewer people.",
  "Initiation à la poterie": "Pottery initiation",
  "Découvrez le tour et le modelage, et façonnez votre premier bol.": "Discover the wheel and hand-building, and shape your first bowl.",
  "2 heures, matériaux fournis": "2 hours, materials provided",
  "voir l'atelier": "view workshop",
  "Créez une pièce unique, de la forme jusqu'à l'émail.": "Create a one-of-a-kind piece, from shaping to glazing.",
  "3 heures, matériaux fournis": "3 hours, materials provided",
  "Composez un plateau ou un miroir en tesselles colorées.": "Make a tray or a mirror from colourful tesserae.",
  "4 heures, matériaux fournis": "4 hours, materials provided",
  "Laissez parler les couleurs, guidé par une artiste peintre.": "Let the colours speak, guided by a painter.",
  "Durée à venir, matériaux fournis": "Duration to be announced, materials provided",
  "Apprenez les bases du croquis dans une ambiance détendue.": "Learn the basics of sketching in a relaxed atmosphere.",
  "Montez vos premières mailles et repartez avec votre ouvrage.": "Cast on your first stitches and leave with your finished piece.",
  "1 h 30, fil fourni ou à apporter": "1 h 30, yarn provided or bring your own",
  "Initiez-vous au crochet et créez un petit accessoire.": "Learn to crochet and make a small accessory.",
  "Prenez en main la machine à coudre et réalisez une pièce simple.": "Get to grips with the sewing machine and make a simple piece.",
  "1 h 30, tissu fourni ou à apporter": "1 h 30, fabric provided or bring your own",
  "CARTES": "GIFT",
  "CADEAUX": "CARDS",
  "Carte cadeau": "Gift card",
  "Aucune pour le moment": "None for now",
  "Vous n'avez aucune carte cadeau": "You don't have any gift cards",
  "Choisissez un montant ou un atelier précis puis envoyé la carte par e-mail pour faire plaisir a un proche.": "Choose an amount or a specific workshop, then send the card by email to treat a loved one.",
  "Offrir une carte cadeau": "Give a gift card",
  "Voir les ateliers": "View workshops",
  "NOUS": "CONTACT",
  "CONTACTER": "US",
  "Une question, un atelier pour un groupe ou une idée cadeau? Écrivez-nous.": "A question, a workshop for a group or a gift idea? Write to us.",
  "Nos coordonnées": "Our details",
  "Adresse : 12 rue des Arches, 49100 Angers": "Address: 12 rue des Arches, 49100 Angers",
  "Téléphone : 02 41 00 00 00": "Phone: 02 41 00 00 00",
  "E-mail : kreanova@gmail.com": "Email: kreanova@gmail.com",
  "Horaires : Du mercredi au dimanche, de 10 h à 19 h": "Opening hours: Wednesday to Sunday, 10 am to 7 pm",
  "Écrivez-nous": "Write to us",
  "Nom et prénom": "Full name",
  "E-mail": "Email",
  "Objet": "Subject",
  "message": "message",
  "Envoyer le message": "Send message",
  "mes reservations": "my bookings",
  "mes favoris": "my favourites",
  "mes infos": "my info",
  "À venir": "Upcoming",
  "Aucune réservation à venir.": "No upcoming bookings.",
  "Découvrir les ateliers": "Discover the workshops",
  "passées": "past",
  "Aucune réservation passée.": "No past bookings.",
  "Mes favoris": "My favourites",
  "Aucun favori pour le moment.": "No favourites yet.",
  "Mes infos": "My info",
  "Se déconnecter": "Log out",
  "Voir": "View",
  "annuler": "cancel",
  "réserver à nouveau": "book again",
  "aujourd'hui": "today",
  "demain": "tomorrow",
  "Se connecter": "Log in",
  "Créer un compte": "Create an account",
  "Créer mon compte": "Create my account",
  "Prénom": "First name",
  "Mot de passe": "Password",
  "Confirmer le mot de passe": "Confirm password",
  "Mot de passe oublié ?": "Forgot your password?",
  "ou": "or",
  "Continuer avec Google": "Continue with Google",
  "Continuer avec Apple": "Continue with Apple",
  "E-MAIL": "EMAIL",
  "Indiquez votre nom.": "Please enter your name.",
  "Indiquez un numéro de téléphone valide.": "Please enter a valid phone number.",
  "Indiquez une adresse e-mail valide.": "Please enter a valid email address.",
  "Veuillez accepter les conditions générales de vente.": "Please accept the terms of sale.",
  "Indiquez votre prénom.": "Please enter your first name.",
  "Cette adresse e-mail n'est pas valide.": "This email address is not valid.",
  "Le mot de passe doit contenir au moins 8 caractères.": "The password must contain at least 8 characters.",
  "Les deux mots de passe ne correspondent pas.": "The two passwords do not match.",
  "Un compte existe déjà avec cette adresse e-mail.": "An account already exists with this email address.",
  "Compte créé ! Vous pouvez maintenant vous connecter.": "Account created! You can now log in.",
  "E-mail ou mot de passe incorrect.": "Incorrect email or password.",
  "Ouvrez le site avec Live Server (ou en HTTPS) pour utiliser les comptes.": "Open the site with Live Server (or over HTTPS) to use accounts.",
  "Une erreur est survenue, réessayez.": "An error occurred, please try again.",
  "Date & infos": "Date & details",
  "Récap": "Summary",
  "Paiement": "Payment",
  "Date": "Date",
  "Heure": "Time",
  "Récapitulatif de la réservation": "Booking summary",
  "modifier": "edit",
  "Participants": "Participants",
  "Nom": "Name",
  "Téléphone": "Phone",
  "Lieu": "Location",
  "Total": "Total",
  "mode de paiement": "payment method",
  "Payer en ligne": "Pay online",
  "Par carte, maintenant": "By card, now",
  "Annulation gratuite jusqu'à 2 jours avant l'atelier. Passé ce délai, 30 % du prix sera retenu.": "Free cancellation up to 2 days before the workshop. After that, 30% of the price will be withheld.",
  "J'accepte les conditions générales de vente et la politique d'annulation.": "I accept the terms of sale and the cancellation policy.",
  "Réserver": "Book",
  "paiement en ligne": "online payment",
  "Paiement sécurisé. Annulation gratuite jusqu'à 2 jours avant l'atelier. Passé ce délai, 30 % du prix sera retenu.": "Secure payment. Free cancellation up to 2 days before the workshop. After that, 30% of the price will be withheld.",
  "Carte": "Card",
  "Nom sur la carte": "Name on card",
  "Numéro de carte": "Card number",
  "Expiration": "Expiry date",
  "Cryptogramme": "Security code",
  "Total à payer": "Total to pay",
  "Confirmation de paiement": "Payment confirmation",
  "Votre billet": "Your ticket",
  "N° de réservation": "Booking no.",
  "Ajouter à mon agenda": "Add to my calendar",
  "Voir mes réservations": "View my bookings",
  "À prévoir": "What to bring",
  "Portez des vêtements confortable qui ne": "Wear comfortable clothes that",
  "craignent rien.": "you don't mind getting dirty.",
  "Annulation": "Cancellation",
  "Modifiez ou annulez depuis votre compte jusqu'à": "Edit or cancel from your account up to",
  "2 jours avant l'atelier.": "2 days before the workshop.",
  "Sur place": "On site",
  "Arrivez dix minutes en avance pour profiter": "Arrive ten minutes early to enjoy",
  "pleinement de votre boisson offerte.": "your complimentary drink to the full.",
  "ATELIER": "WORKSHOP",
  "CERAMIQUE": "CERAMICS",
  "COUTURE": "SEWING",
  "CROCHET": "CROCHET",
  "DESSIN": "DRAWING",
  "MOSAIQUE": "MOSAIC",
  "PEINTURE": "PAINTING",
  "POTERIE": "POTTERY",
  "TRICOT": "KNITTING",
  "Trois heures pour créer une pièce unique, de la": "Three hours to create a one-of-a-kind piece, from",
  "forme à l'émail, aux côtés d'un professionnel.": "shaping to glazing, alongside a professional.",
  "★ 4,9 (32 avis)": "★ 4.9 (32 reviews)",
  "Réserver un créneau": "Book a slot",
  "♡ Favori": "♡ Favourite",
  "LE DEROULE DE L’ATELIER": "HOW THE WORKSHOP WORKS",
  "✦ Accueil et vestiaire": "✦ Welcome and cloakroom",
  "Enfilez un tablier et installez-vous.": "Put on an apron and make yourself at home.",
  "✦ Démonstration": "✦ Demonstration",
  "L'artiste professionnel vous montre les gestes et les techniques de base.": "The professional artist shows you the basic gestures and techniques.",
  "✦ Création de la pièce": "✦ Making your piece",
  "Façonnez votre pièce à votre rythme, accompagné du début à la fin.": "Shape your piece at your own pace, guided from start to finish.",
  "✦ Votre pièce à emporter": "✦ Take your piece home",
  "Récupérez votre création cuite et émaillée 5 jours plus tard.": "Pick up your fired and glazed creation 5 days later.",
  "par personne": "per person",
  "Durée : 3 heures": "Duration: 3 hours",
  "Sur place : tablier et boisson offerte": "On site: apron and complimentary drink",
  "Matériaux : terre, outils et émaux fournis": "Materials: clay, tools and glazes provided",
  "Niveau : tous niveaux": "Level: all levels",
  "Payez en ligne ou sur place": "Pay online or on site",
  "Réservez en ligne, puis payez par carte sur le site ou en espèces le jour de l'atelier. Annulation gratuite jusqu'à 2 jours avant, passé ce délai, 30 % du prix sera retenu.": "Book online, then pay by card on the site or in cash on the day of the workshop. Free cancellation up to 2 days before; after that, 30% of the price will be withheld.",
  "Choisir ma date": "Choose my date",
  "AVIS CLIENTS": "CUSTOMER REVIEWS",
  "4,9 / 5 sur 32 avis": "4.9 / 5 from 32 reviews",
  "« Ma première tasse, et elle est": "“My first cup, and it turned out",
  "vraiment réussie. Une artiste": "really well. An adorable",
  "adorable ! »": "artist!”",
  "Léa – novembre": "Léa – November",
  "« Un lieu magnifique, on ne voit": "“A beautiful place, you don't",
  "pas les trois heures passer. »": "notice the three hours go by.”",
  "Hugo – octobre": "Hugo – October",
  "« Un super moment entre amies,": "“A great time with friends,",
  "nous reviendrons pour la": "we'll be back for the",
  "mosaïque. »": "mosaic.”",
  "Sofia – octobre": "Sofia – October",
  "ceramique": "ceramics",
  "poterie": "pottery",
  "image": "image",
  "pinceau": "paintbrush",
  "aperçu": "preview",
  "je sais pas": "gift",
  "Contact": "Contact",
  "FAQ": "FAQ",
  "PayPal": "PayPal",
  "Apple Pay": "Apple Pay",
  "KN-2412": "KN-2412",
  "12 rue des Arches, 49100 Angers": "12 rue des Arches, 49100 Angers",
  "12 rue des Arches, Angers": "12 rue des Arches, Angers",
  "bonjour@atelier-exemple.fr": "bonjour@atelier-exemple.fr",
  "Instagram, TikTok, YouTube": "Instagram, TikTok, YouTube",
  "Jeanne Martin": "Jeanne Martin",
  "06 12 34 56 78, jeanne@mail.fr": "06 12 34 56 78, jeanne@mail.fr",
  "lun": "Mon",
  "mar": "Tue",
  "mer": "Wed",
  "jeu": "Thu",
  "ven": "Fri",
  "sam": "Sat",
  "dim": "Sun",
  "Kréa Nova - atelier poterie": "Kréa Nova - pottery workshop",
  "Deux heures pour découvrir le tour et le": "Two hours to discover the wheel and",
  "modelage, et façonner votre premier bol.": "hand-building, and shape your first bowl.",
  "★ 4,8 (41 avis)": "★ 4.8 (41 reviews)",
  "4,8 / 5 sur 41 avis": "4.8 / 5 from 41 reviews",
  "✦ Accueil et tablier": "✦ Welcome and apron",
  "Enfilez un tablier, on vous présente la terre et les outils.": "Put on an apron; we introduce you to the clay and the tools.",
  "✦ Premiers gestes": "✦ First steps",
  "Votre intervenant vous montre comment centrer la terre et monter une forme.": "Your instructor shows you how to centre the clay and raise a shape.",
  "✦ Votre bol au tour": "✦ Your bowl on the wheel",
  "Façonnez votre bol sur le tour, guidé pas à pas, sans pression.": "Shape your bowl on the wheel, guided step by step, with no pressure.",
  "✦ Cuisson et récupération": "✦ Firing and pick-up",
  "Nous cuisons votre bol : vous le récupérez au studio une semaine plus tard.": "We fire your bowl; you collect it from the studio a week later.",
  "Durée : 2 heures": "Duration: 2 hours",
  "Matériaux : terre, outils et tour fournis": "Materials: clay, tools and wheel provided",
  "Niveau : débutants bienvenus": "Level: beginners welcome",
  "Camille – novembre": "Camille – November",
  "« Je n'avais jamais touché de terre,": "“I'd never touched clay before,",
  "et je repars avec un joli bol.": "and I'm leaving with a lovely bowl.",
  "Merci ! »": "Thank you!”",
  "Thomas – octobre": "Thomas – October",
  "« Une ambiance détendue et des": "“A relaxed atmosphere and valuable",
  "conseils précieux. J'ai adoré le tour. »": "advice. I loved the wheel.”",
  "Inès – septembre": "Inès – September",
  "« Parfait pour une sortie à deux,": "“Perfect for an outing for two,",
  "on a déjà réservé la suite. »": "we've already booked the next one.”",
  "Kréa Nova - atelier céramique": "Kréa Nova - ceramics workshop",
  "Kréa Nova - atelier mosaïque": "Kréa Nova - mosaic workshop",
  "Quatre heures pour composer un plateau ou un": "Four hours to make a tray or a mirror",
  "miroir en tesselles colorées, pas à pas.": "from colourful tesserae, step by step.",
  "★ 4,8 (18 avis)": "★ 4.8 (18 reviews)",
  "4,8 / 5 sur 18 avis": "4.8 / 5 from 18 reviews",
  "✦ Accueil et choix du support": "✦ Welcome and choosing your base",
  "Choisissez votre plateau ou votre miroir et installez-vous à l'établi.": "Choose your tray or mirror and settle in at the workbench.",
  "L'artiste vous montre comment couper et assembler les tesselles.": "The artist shows you how to cut and arrange the tesserae.",
  "✦ Composition": "✦ Composition",
  "Imaginez votre motif et collez chaque morceau à votre rythme.": "Design your pattern and glue each piece at your own pace.",
  "✦ Joints et séchage": "✦ Grouting and drying",
  "Les joints sont posés ensemble. Récupérez votre création sèche quelques jours plus tard.": "Grout is applied together. Collect your dry creation a few days later.",
  "Durée : 4 heures": "Duration: 4 hours",
  "Matériaux : support, tesselles, colle et joints fournis": "Materials: base, tesserae, glue and grout provided",
  "Julie – novembre": "Julie – November",
  "« Un travail minutieux mais très": "“Meticulous work but very",
  "apaisant. Mon miroir est superbe ! »": "soothing. My mirror looks superb!”",
  "Maxime – octobre": "Maxime – October",
  "« On ne voit pas passer les": "“You don't notice the four hours",
  "quatre heures, le résultat est": "go by, and the result is",
  "bluffant. »": "stunning.”",
  "Nadia – septembre": "Nadia – September",
  "« Une artiste patiente et de très": "“A patient artist with really",
  "bons conseils pour les couleurs. »": "good colour advice.”",
  "Kréa Nova - atelier peinture": "Kréa Nova - painting workshop",
  "Laissez parler les couleurs sur une toile,": "Let the colours speak on a canvas,",
  "guidé par une artiste peintre.": "guided by a painter.",
  "★ 4,7 (27 avis)": "★ 4.7 (27 reviews)",
  "4,7 / 5 sur 27 avis": "4.7 / 5 from 27 reviews",
  "✦ Accueil et palette": "✦ Welcome and palette",
  "Installez-vous au chevalet et découvrez les couleurs à votre disposition.": "Settle in at the easel and discover the colours at your disposal.",
  "L'artiste vous montre comment mélanger les couleurs et poser la matière.": "The artist shows you how to mix colours and apply the paint.",
  "✦ Votre toile": "✦ Your canvas",
  "Peignez votre toile librement, avec des conseils à chaque étape.": "Paint your canvas freely, with advice at every stage.",
  "✦ Votre toile à emporter": "✦ Take your canvas home",
  "Laissez-la sécher un peu, puis repartez avec votre création.": "Let it dry a little, then leave with your creation.",
  "Matériaux : toile, peintures et pinceaux fournis": "Materials: canvas, paints and brushes provided",
  "Laura – novembre": "Laura – November",
  "« Je n'osais pas peindre, et finalement": "“I didn't dare paint, and in the end",
  "j'ai adoré. Quelle ambiance ! »": "I loved it. What an atmosphere!”",
  "Karim – octobre": "Karim – October",
  "« Des conseils sur mesure et une": "“Tailored advice and an artist",
  "artiste très à l'écoute. »": "who really listens.”",
  "Elsa – septembre": "Elsa – September",
  "« Un moment pour soi, sans": "“A moment for yourself, with no",
  "se prendre la tête. »": "stress at all.”",
  "Kréa Nova - atelier dessin": "Kréa Nova - drawing workshop",
  "Apprenez les bases du croquis dans une": "Learn the basics of sketching in a",
  "ambiance détendue, crayon en main.": "relaxed atmosphere, pencil in hand.",
  "★ 4,8 (15 avis)": "★ 4.8 (15 reviews)",
  "4,8 / 5 sur 15 avis": "4.8 / 5 from 15 reviews",
  "✦ Accueil et matériel": "✦ Welcome and materials",
  "Installez-vous et découvrez crayons, fusains et carnet de croquis.": "Settle in and discover the pencils, charcoal and sketchbook.",
  "✦ Les bases": "✦ The basics",
  "L'artiste vous montre les traits, les proportions et les ombres.": "The artist shows you lines, proportions and shading.",
  "✦ Votre croquis": "✦ Your sketch",
  "Dessinez un modèle à votre rythme, avec des conseils à chaque étape.": "Draw a model at your own pace, with advice at every stage.",
  "✦ Votre carnet à emporter": "✦ Take your sketchbook home",
  "Repartez avec vos croquis et quelques exercices pour continuer chez vous.": "Leave with your sketches and a few exercises to keep going at home.",
  "Sur place : boisson offerte": "On site: complimentary drink",
  "Matériaux : papier, crayons et fusains fournis": "Materials: paper, pencils and charcoal provided",
  "Manon – novembre": "Manon – November",
  "« Je pensais ne pas savoir dessiner,": "“I thought I couldn't draw,",
  "je suis repartie avec de vrais croquis. »": "yet I left with real sketches.”",
  "Paul – octobre": "Paul – October",
  "« Calme, bienveillant et très": "“Calm, kind and very",
  "instructif. À refaire ! »": "instructive. Will do again!”",
  "Chloé – septembre": "Chloé – September",
  "« Idéal pour décompresser après": "“Ideal for unwinding after",
  "une semaine chargée. »": "a busy week.”",
  "Kréa Nova - atelier tricot": "Kréa Nova - knitting workshop",
  "Une heure trente pour monter vos premières": "An hour and a half to cast on your first",
  "mailles et repartir avec votre ouvrage.": "stitches and leave with your finished piece.",
  "★ 4,9 (23 avis)": "★ 4.9 (23 reviews)",
  "4,9 / 5 sur 23 avis": "4.9 / 5 from 23 reviews",
  "✦ Accueil et choix du fil": "✦ Welcome and choosing your yarn",
  "Installez-vous et choisissez votre laine, ou apportez la vôtre.": "Settle in and pick your wool, or bring your own.",
  "✦ Montage des mailles": "✦ Casting on",
  "L'artiste vous montre comment monter les mailles et tenir les aiguilles.": "The artist shows you how to cast on and hold the needles.",
  "✦ Premiers rangs": "✦ First rows",
  "Tricotez à votre rythme : maille endroit, maille envers, pas à pas.": "Knit at your own pace: knit and purl stitches, step by step.",
  "✦ Votre ouvrage à emporter": "✦ Take your work home",
  "Repartez avec votre ouvrage et de quoi le continuer chez vous.": "Leave with your work and everything you need to continue at home.",
  "Durée : 1 h 30": "Duration: 1 h 30",
  "Matériaux : aiguilles fournies, fil fourni ou à apporter": "Materials: needles provided, yarn provided or bring your own",
  "Alice – novembre": "Alice – November",
  "« Je repars avec mon premier bout": "“I'm leaving with my first bit of",
  "d'écharpe, et l'envie de continuer ! »": "scarf, and the urge to carry on!”",
  "Sandra – octobre": "Sandra – October",
  "« Super ambiance, on papote et on": "“Great atmosphere, we chat and",
  "tricote. Très convivial. »": "knit. Very friendly.”",
  "Marie – septembre": "Marie – September",
  "« Des explications claires, même": "“Clear explanations, even",
  "pour une grande débutante. »": "for a complete beginner.”",
  "Kréa Nova - atelier crochet": "Kréa Nova - crochet workshop",
  "Une heure trente pour vous initier au": "An hour and a half to learn crochet",
  "crochet et créer un petit accessoire.": "and make a small accessory.",
  "★ 4,8 (19 avis)": "★ 4.8 (19 reviews)",
  "4,8 / 5 sur 19 avis": "4.8 / 5 from 19 reviews",
  "Installez-vous et choisissez votre fil, ou apportez le vôtre.": "Settle in and pick your yarn, or bring your own.",
  "✦ Les premières mailles": "✦ The first stitches",
  "L'artiste vous montre la chaînette et les mailles de base.": "The artist shows you the chain stitch and the basic stitches.",
  "✦ Votre accessoire": "✦ Your accessory",
  "Crochetez un petit accessoire à votre rythme, guidé pas à pas.": "Crochet a small accessory at your own pace, guided step by step.",
  "✦ Votre création à emporter": "✦ Take your creation home",
  "Repartez avec votre accessoire terminé et nos conseils pour la suite.": "Leave with your finished accessory and our tips for what's next.",
  "Matériaux : crochets fournis, fil fourni ou à apporter": "Materials: hooks provided, yarn provided or bring your own",
  "Léna – novembre": "Léna – November",
  "« Je pensais que c'était compliqué,": "“I thought it was complicated,",
  "finalement on y arrive vite ! »": "but you pick it up quickly!”",
  "Océane – octobre": "Océane – October",
  "« Mon petit porte-clés est tout mignon,": "“My little keyring is so cute,",
  "je suis fière de moi. »": "I'm proud of myself.”",
  "Pauline – septembre": "Pauline – September",
  "« Un atelier doux et créatif,": "“A gentle, creative workshop,",
  "nous reviendrons. »": "we'll be back.”",
  "Kréa Nova - atelier couture": "Kréa Nova - sewing workshop",
  "Une heure trente pour prendre en main la": "An hour and a half to get to grips with the",
  "machine à coudre et réaliser une pièce simple.": "sewing machine and make a simple piece.",
  "★ 4,7 (21 avis)": "★ 4.7 (21 reviews)",
  "4,7 / 5 sur 21 avis": "4.7 / 5 from 21 reviews",
  "✦ Accueil et choix du tissu": "✦ Welcome and choosing your fabric",
  "Installez-vous et choisissez votre tissu, ou apportez le vôtre.": "Settle in and pick your fabric, or bring your own.",
  "✦ La machine à coudre": "✦ The sewing machine",
  "L'artiste vous montre comment enfiler la machine et coudre une ligne droite.": "The artist shows you how to thread the machine and sew a straight line.",
  "✦ Votre pièce": "✦ Your piece",
  "Coupez et assemblez votre pièce simple, accompagné du début à la fin.": "Cut and assemble your simple piece, guided from start to finish.",
  "Repartez avec votre création terminée, prête à être utilisée.": "Leave with your finished creation, ready to use.",
  "Matériaux : machine, fils et outils fournis, tissu fourni ou à apporter": "Materials: machine, thread and tools provided, fabric provided or bring your own",
  "Emma – novembre": "Emma – November",
  "« J'avais peur de la machine, mais": "“I was scared of the machine, but",
  "tout s'est très bien passé ! »": "everything went really well!”",
  "Julien – octobre": "Julien – October",
  "« Une pochette terminée en une": "“A pouch finished in an hour",
  "heure et demie, bravo à l'équipe. »": "and a half, well done to the team.”",
  "Rose – septembre": "Rose – September",
  "« Des explications claires et une": "“Clear explanations and a very",
  "ambiance très détendue. »": "relaxed atmosphere.”",

  // ----- teams.html : team building / ateliers pour équipes -----
  "Kréa Nova - team building": "Kréa Nova - team building",
  "TEAM": "TEAM",
  "BUILDING": "BUILDING",
  "Un moment créatif à partager entre collègues,": "A creative moment to share with your colleagues,",
  "animé par un professionnel, de 6 à 20 personnes.": "led by a professional, for 6 to 20 people.",
  "★ 4,8 (24 avis)": "★ 4.8 (24 reviews)",
  "Demander un devis": "Request a quote",
  "LE DÉROULÉ DE VOTRE ÉVÉNEMENT": "HOW YOUR EVENT WORKS",
  "✦ Vous nous contactez": "✦ You get in touch",
  "Indiquez la date, le nombre de participants et l'atelier de votre choix.": "Tell us the date, the number of participants and the workshop you want.",
  "✦ Nous préparons l'événement": "✦ We prepare the event",
  "Vous recevez un devis sous 48 h, puis nous réservons la salle et le matériel.": "You receive a quote within 48 hours, then we book the room and the equipment.",
  "✦ Le jour J": "✦ The big day",
  "Un artiste anime l'atelier et accompagne chaque participant du début à la fin.": "An artist leads the workshop and guides every participant from start to finish.",
  "✦ Les créations de l'équipe": "✦ The team's creations",
  "Chacun repart avec sa création, prête à décorer le bureau.": "Everyone leaves with their creation, ready to brighten up the office.",
  "dès 45 €": "from 45 €",
  "Durée :": "Duration:",
  "2 à 4 heures selon l'atelier": "2 to 4 hours depending on the workshop",
  "Sur place :": "On site:",
  "salle privée, boissons et collation offertes": "private room, drinks and snacks included",
  "Matériaux :": "Materials:",
  "tout le matériel est fourni": "all equipment is provided",
  "Groupe :": "Group:",
  "de 6 à 20 personnes": "6 to 20 people",
  "Un devis, puis une facture": "A quote, then an invoice",
  "Décrivez-nous votre projet : nous vous répondons sous 48 h avec un devis gratuit et sans engagement. Paiement par virement ou par carte après validation. Annulation gratuite jusqu'à 7 jours avant l'événement.": "Tell us about your project: we reply within 48 hours with a free, no-obligation quote. Pay by bank transfer or card once confirmed. Free cancellation up to 7 days before the event.",
  "4,8 / 5 sur 24 avis": "4.8 / 5 from 24 reviews",
  "« Nos 12 collaborateurs ont adoré,": "“Our 12 colleagues loved it,",
  "l'ambiance était détendue et": "the atmosphere was relaxed and",
  "l'organisation parfaite. »": "the organisation perfect.”",
  "Claire, RH – novembre": "Claire, HR – November",
  "« Idéal pour souder une équipe : on a": "“Ideal for bonding a team: we",
  "ri et on est repartis avec nos pièces. »": "laughed and left with our pieces.”",
  "Thomas, start-up – octobre": "Thomas, start-up – October",
  "« Un team building original, loin": "“An original team building, far",
  "des escape games. Nous reviendrons": "from escape games. We'll be back",
  "pour la mosaïque. »": "for the mosaic.”",
  "Équipe commerciale – octobre": "Sales team – October"
};

// ---------- 2. Motifs : textes qui changent (dates, nombres, prénom) ----------
const JOURS_FR = ["lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi", "dimanche"];
const JOURS_EN = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const MOIS_FR = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
const MOIS_EN = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const ACTIVITES_EN = {
  poterie: "Pottery", céramique: "Ceramics", mosaïque: "Mosaic", peinture: "Painting",
  dessin: "Drawing", tricot: "Knitting", crochet: "Crochet", couture: "Sewing",
};

// "Vendredi 12 décembre" → "Friday, December 12"  |  "Ven. 12 déc." → "Fri, Dec 12"
const MOTIF_DATE = /\b(lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche|lun|mar|mer|jeu|ven|sam|dim)\.?\s+(\d{1,2})\s+(janvier|février|mars|avril|mai|juin|juillet|août|septembre|octobre|novembre|décembre|janv|févr|avr|juil|sept|oct|nov|déc)\.?/gi;

function dateEnAnglais(m, jour, num, mois) {
  const j = JOURS_FR.findIndex((x) => x.startsWith(jour.toLowerCase()));
  const mo = MOIS_FR.findIndex((x) => x.startsWith(mois.toLowerCase()));
  const court = jour.length <= 3;
  const nomJour = court ? JOURS_EN[j].slice(0, 3) : JOURS_EN[j];
  const nomMois = court ? MOIS_EN[mo].slice(0, 3) : MOIS_EN[mo];
  return nomJour + ", " + nomMois + " " + num;
}

// "14 h 00" → "2:00 pm" (seulement dans une phrase qui contient une date)
function heures12(texte) {
  if (!/\b(Mon|Tue|Wed|Thu|Fri|Sat|Sun)[a-z]*, [A-Z][a-z]+ \d/.test(texte)) return texte;
  return texte.replace(/\b(\d{1,2}) h (\d{2})\b/g, (m, h, min) => {
    const n = Number(h);
    return ((n + 11) % 12) + 1 + ":" + min + (n < 12 ? " am" : " pm");
  });
}

const MOTIFS = [
  [/^Votre recherche : /, "Your search: "],
  [/^SALUT (.+)$/, "HELLO $1"],
  [/^Prénom : /, "First name: "],
  [/^E-mail : /, "Email: "],
  [/^Payer (\d+) €$/, "Pay $1 €"],
  [/^dans (\d+) jours?$/, "in $1 days"],
  [
    /^Votre paiement est bien reçu\. Un e-mail de confirmation vient d'être envoyé à (.+)\.$/,
    "Your payment has been received. A confirmation email has just been sent to $1.",
  ],
  [/Payé en ligne :/, "Paid online:"],
  [/payé en ligne/, "paid online"],
  [/Atelier (poterie|céramique|mosaïque|peinture|dessin|tricot|crochet|couture)/g, (m, a) => ACTIVITES_EN[a] + " workshop"],
  [/\b(\d+) personnes?\b/g, (m, n) => (Number(n) === 1 ? "1 person" : n + " people")],
  [MOTIF_DATE, dateEnAnglais],
  [/^[\s\S]*$/, heures12],
];

// Un texte écrit en MAJUSCULES en français reste en majuscules en anglais
const estMajuscules = (t) => /[A-ZÀ-ÖØ-Þ]{2,}/.test(t) && t === t.toUpperCase();

// Renvoie la traduction, ou null s'il n'y en a pas
function traduireChaine(cle) {
  let texte = null;
  if (Object.prototype.hasOwnProperty.call(EN, cle)) {
    texte = EN[cle];
  } else {
    texte = cle;
    MOTIFS.forEach(([motif, remplacement]) => {
      texte = texte.replace(motif, remplacement);
    });
    if (texte === cle) return null;
  }
  return estMajuscules(cle) ? texte.toUpperCase() : texte;
}

// ---------- 3. Application sur la page ----------
const originaux = new WeakMap(); // nœud de texte → français d'origine
const originauxAttributs = new WeakMap(); // élément → { alt: "...", ... }
const manquants = new Set(); // textes sans traduction (affichés dans la console)
const ATTRIBUTS = ["alt", "aria-label", "placeholder", "title"];
const normaliser = (t) => t.replace(/\s+/g, " ").trim();
const titreOriginal = document.title;

function langueActuelle() {
  try {
    return localStorage.getItem(CLE_LANGUE) === "en" ? "en" : "fr";
  } catch (e) {
    return "fr";
  }
}

function traduireTexte(noeud, langue) {
  const parent = noeud.parentElement;
  if (!parent || ["SCRIPT", "STYLE"].includes(parent.tagName)) return;
  if (parent.closest("#langue")) return; // on ne touche pas au bouton FR/EN

  if (!originaux.has(noeud)) originaux.set(noeud, noeud.nodeValue);
  const fr = originaux.get(noeud);
  const cle = normaliser(fr);
  if (!cle) return;

  if (langue === "fr") {
    noeud.nodeValue = fr;
    return;
  }
  const en = traduireChaine(cle);
  if (en === null) {
    if (/[a-zàâçéèêëîïôûùüÿœ]{2,}/i.test(cle) && !/^[\d\s€%.,:+\-–·★]+$/.test(cle) && !/^\d+ participants?$/.test(cle)) {
      manquants.add(cle);
    }
    return;
  }
  // on garde les espaces qui entourent le texte
  noeud.nodeValue = fr.replace(/\S(?:[\s\S]*\S)?/, () => en);
}

function traduireAttributs(el, langue) {
  ATTRIBUTS.forEach((attr) => {
    if (!el.hasAttribute(attr)) return;
    let sauvegarde = originauxAttributs.get(el);
    if (!sauvegarde) originauxAttributs.set(el, (sauvegarde = {}));
    if (!(attr in sauvegarde)) sauvegarde[attr] = el.getAttribute(attr);

    const fr = sauvegarde[attr];
    const en = langue === "en" ? traduireChaine(normaliser(fr)) : null;
    el.setAttribute(attr, en === null ? fr : en);
  });
}

function traduireNoeud(racine, langue) {
  if (racine.nodeType === Node.TEXT_NODE) return traduireTexte(racine, langue);
  if (racine.nodeType !== Node.ELEMENT_NODE) return;

  traduireAttributs(racine, langue);
  racine
    .querySelectorAll("[alt],[aria-label],[placeholder],[title]")
    .forEach((el) => traduireAttributs(el, langue));

  const parcours = document.createTreeWalker(racine, NodeFilter.SHOW_TEXT);
  let n;
  while ((n = parcours.nextNode())) traduireTexte(n, langue);
}

function appliquerLangue(langue) {
  document.documentElement.lang = langue;
  if (titreOriginal) {
    const titreEn = langue === "en" ? EN[normaliser(titreOriginal)] : null;
    document.title = titreEn || titreOriginal;
  }
  traduireNoeud(document.body, langue);
  if (langue === "en" && manquants.size) {
    console.info("Textes sans traduction :", [...manquants]);
  }
}

// Contenu ajouté plus tard par script.js (réservations, favoris, messages...)
new MutationObserver((mutations) => {
  if (langueActuelle() !== "en") return;
  mutations.forEach((m) => m.addedNodes.forEach((n) => traduireNoeud(n, "en")));
}).observe(document.body, { childList: true, subtree: true });

// ---------- 4. Bouton FR/EN du header ----------
const boutonLangue = document.getElementById("langue");
if (boutonLangue) {
  boutonLangue.addEventListener("click", () => {
    const suivante = langueActuelle() === "fr" ? "en" : "fr";
    try {
      localStorage.setItem(CLE_LANGUE, suivante);
    } catch (e) {}
    appliquerLangue(suivante);
  });
}

// Au chargement : on applique la langue mémorisée
appliquerLangue(langueActuelle());
