// ===== 1. ANIMATION D'INTRO (index.html uniquement) =====
const racine = document.documentElement;

// On ne joue l'intro que sur la page qui a les barres, et une seule fois par visite.
if (
  document.getElementById("bars") &&
  !racine.classList.contains("sans-intro")
) {
  racine.classList.add("intro");

  const finIntro = () => {
    racine.classList.remove("intro");
    try {
      sessionStorage.setItem("introVue", "1");
    } catch (e) {}
  };

  Promise.all(document.getAnimations().map((anim) => anim.finished)).then(
    finIntro,
  );

  // Un clic n'importe où termine immédiatement l'intro.
  document.addEventListener("click", () => {
    document.getAnimations().forEach((anim) => {
      try {
        anim.finish();
      } catch (e) {}
    });
  });
}

// ===== 3. CATÉGORIES D'ACTIVITÉ (section de l'accueil) =====
// Au clic sur une catégorie : change l'image d'aperçu + classe 'actif'.
const imgApercu = document.getElementById("img-aperçu");
const activites = document.querySelectorAll(".liste-pos");

activites.forEach((activite) => {
  activite.addEventListener("click", () => {
    // change l'image
    imgApercu.src = activite.dataset.img;

    // met en évidence l'activité cliquée
    activites.forEach((a) => a.classList.remove("actif"));
    activite.classList.add("actif");
  });
});

// ===== 4. FILTRES DES ATELIERS + RECHERCHE VENANT DE L'ACCUEIL (atelier.html) =====
const JOURS = ["dim", "lun", "mar", "mer", "jeu", "ven", "sam"];
const boutonsFiltre = document.querySelectorAll(".filtre");
const cartes = document.querySelectorAll(".cards-atelier");
const recap = document.getElementById("recap-recherche");
const aucun = document.getElementById("aucun-resultat");

// Les 3 critères en cours
const criteres = { activite: "tout", date: null, personnes: 0 };

function appliquerFiltres() {
  const jour = criteres.date ? JOURS[criteres.date.getDay()] : null;
  let nbVisibles = 0;

  cartes.forEach((carte) => {
    const categories = (carte.dataset.categorie || "").split(" ");
    const jours = (carte.dataset.jours || "").split(" ");
    const places = Number(carte.dataset.places) || Infinity;

    const ok =
      (criteres.activite === "tout" ||
        categories.includes(criteres.activite)) &&
      (!jour || jours.includes(jour)) &&
      (!criteres.personnes || criteres.personnes <= places);

    carte.classList.toggle("cache", !ok);
    if (ok) nbVisibles++;
  });

  // Bouton actif
  boutonsFiltre.forEach((b) =>
    b.classList.toggle("actif", b.dataset.filtre === criteres.activite),
  );

  // Récapitulatif (date et personnes)
  const morceaux = [];
  if (criteres.date) {
    morceaux.push(
      criteres.date.toLocaleDateString("fr-FR", {
        weekday: "long",
        day: "numeric",
        month: "long",
      }),
    );
  }
  if (criteres.personnes) {
    morceaux.push(
      criteres.personnes +
        (criteres.personnes > 1 ? " personnes" : " personne"),
    );
  }
  if (recap) {
    recap.textContent = morceaux.length
      ? "Votre recherche : " + morceaux.join(" · ")
      : "";
    recap.hidden = morceaux.length === 0;
  }

  // Message si aucun résultat
  if (aucun) aucun.hidden = nbVisibles > 0;
}

if (boutonsFiltre.length) {
  boutonsFiltre.forEach((b) =>
    b.addEventListener("click", () => {
      // « Groupes » : pas de cartes, on va sur la page team building
      if (b.dataset.filtre === "groupes") {
        location.href = "teams.html";
        return;
      }
      if (b.dataset.filtre === "tout") {
        // « tout voir » efface aussi la date et le nombre de personnes
        criteres.activite = "tout";
        criteres.date = null;
        criteres.personnes = 0;
      } else {
        criteres.activite = b.dataset.filtre;
      }
      appliquerFiltres();
    }),
  );

  // Critères venant de la barre de recherche :
  // atelier.html?activite=poterie&date=2026-12-24&personnes=2
  const params = new URLSearchParams(location.search);

  const activite = params.get("activite");
  if (activite === "groupes") {
    // recherche « Groupes » depuis l'accueil → page team building
    location.replace("teams.html");
  } else if (
    activite &&
    [...boutonsFiltre].some((b) => b.dataset.filtre === activite)
  ) {
    criteres.activite = activite;
  }

  const date = params.get("date");
  if (date) {
    const d = new Date(date + "T00:00:00");
    if (!isNaN(d)) criteres.date = d;
  }

  const personnes = Number(params.get("personnes"));
  if (Number.isInteger(personnes) && personnes > 0) {
    criteres.personnes = personnes;
  }

  appliquerFiltres();
}

// ===== 5. BARRE DE RECHERCHE (index.html) =====
// Empêche de choisir une date passée.
const champDate = document.getElementById("champ-date");
if (champDate) {
  champDate.min = new Date().toLocaleDateString("sv-SE"); // format AAAA-MM-JJ
}
// ===== 6. ONGLETS DE LA PAGE COMPTE (compte.html) =====
const conteneurOnglets = document.getElementById("onglets");

if (conteneurOnglets) {
  const onglets = conteneurOnglets.querySelectorAll("[data-onglet]");
  const panneaux = document.querySelectorAll(".panneau");

  function afficherOnglet(nom) {
    onglets.forEach((o) => {
      const actif = o.dataset.onglet === nom;
      // onglet1 = look « sélectionné », onglet2 = look « inactif »
      o.classList.toggle("onglet1", actif);
      o.classList.toggle("onglet2", !actif);
      o.setAttribute("aria-selected", actif);
    });
    panneaux.forEach((p) => {
      p.hidden = p.id !== "panneau-" + nom;
    });
  }

  onglets.forEach((o) =>
    o.addEventListener("click", () => {
      afficherOnglet(o.dataset.onglet);
      // garde l'onglet dans l'adresse (compte.html#favoris)
      try {
        history.replaceState(null, "", "#" + o.dataset.onglet);
      } catch (e) {}
    }),
  );

  // Ouverture directe sur un onglet : compte.html#favoris
  const depart = location.hash.slice(1);
  if ([...onglets].some((o) => o.dataset.onglet === depart)) {
    afficherOnglet(depart);
  }
}
// ===== 7. FAVORIS (cœurs des cartes + onglet « mes favoris ») =====
const CLE_FAVORIS = "favoris";
const listeFavoris = document.getElementById("liste-favoris");
const aucunFavori = document.getElementById("aucun-favori");

const COEUR_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none" class="coeur"><path d="M9.99996 16.6667C9.99996 16.6667 4.16663 12.9167 4.16663 8.33335C4.17428 7.65953 4.38599 7.00385 4.77383 6.45277C5.16167 5.9017 5.70742 5.48112 6.33912 5.24649C6.97082 4.97419 7.65881 4.97419 8.31235 5.13847C8.96588 5.30274 9.55429 5.66124 9.99996 6.16669C10.4456 5.66124 11.034 5.30274 11.6876 5.13847C12.3411 4.97419 13.0291 5.01185 13.6608 5.24649C14.2925 5.48112 14.8383 5.9017 15.2261 6.45277C15.6139 7.00385 15.8256 7.65953 15.8333 8.33335C15.8333 12.9167 9.99996 16.6667 9.99996 16.6667Z" stroke-width="1.5" stroke="#DD0076"/></svg>`;

// --- Lecture / écriture dans le navigateur ---
function lireFavoris() {
  try {
    const liste = JSON.parse(localStorage.getItem(CLE_FAVORIS));
    return Array.isArray(liste) ? liste : [];
  } catch (e) {
    return [];
  }
}
function ecrireFavoris(liste) {
  try {
    localStorage.setItem(CLE_FAVORIS, JSON.stringify(liste));
  } catch (e) {}
}

// --- Récupère les infos d'une carte (pour la réafficher dans le compte) ---
function infosCarte(carte) {
  const texte = (sel) => {
    const el = carte.querySelector(sel);
    return el ? el.textContent.trim() : "";
  };
  const img = carte.querySelector(".photo img");
  return {
    id: carte.dataset.id,
    titre: texte(".titre-cards"),
    description: texte(".description"),
    infos: texte(".infos"),
    prix: texte(".prix"),
    img: img ? img.getAttribute("src") : "",
    lien: carte.dataset.lien || "",
  };
}

// --- Ajoute ou retire une carte des favoris. Renvoie true si elle y est ---
function basculerFavori(carte) {
  const id = carte.dataset.id;
  let liste = lireFavoris();
  if (liste.some((f) => f.id === id)) {
    liste = liste.filter((f) => f.id !== id);
  } else {
    liste.push(infosCarte(carte));
  }
  ecrireFavoris(liste);
  return liste.some((f) => f.id === id);
}

// --- État visuel et accessibilité du cœur ---
function preparerCoeur(carte, estFavori) {
  const fav = carte.querySelector(".fav");
  if (!fav) return;
  fav.setAttribute("role", "button");
  fav.tabIndex = 0;
  fav.classList.toggle("actif", estFavori);
  fav.setAttribute("aria-pressed", estFavori);
  fav.setAttribute(
    "aria-label",
    estFavori ? "Retirer des favoris" : "Ajouter aux favoris",
  );
}

function majMessageFavoris() {
  if (aucunFavori && listeFavoris) {
    aucunFavori.hidden = listeFavoris.children.length > 0;
  }
}

// --- Clic (ou Entrée / Espace) sur un cœur ---
function gererFav(fav) {
  const carte = fav.closest(".cards-atelier[data-id]");
  if (!carte) return;
  const estFavori = basculerFavori(carte);
  preparerCoeur(carte, estFavori);

  // Dans l'onglet favoris, une carte retirée disparaît tout de suite
  if (!estFavori && carte.closest("#liste-favoris")) {
    carte.remove();
    majMessageFavoris();
  }
}
document.addEventListener("click", (e) => {
  const fav = e.target.closest(".fav");
  if (fav) gererFav(fav);
});
document.addEventListener("keydown", (e) => {
  if (
    (e.key === "Enter" || e.key === " ") &&
    e.target.classList.contains("fav")
  ) {
    e.preventDefault();
    gererFav(e.target);
  }
});

// --- Bouton « voir l'atelier » des cartes sans onclick (accueil, favoris) ---
document.addEventListener("click", (e) => {
  const btn = e.target.closest(".cards-atelier[data-lien] .btn");
  if (btn && !btn.onclick) {
    const lien = btn.closest(".cards-atelier").dataset.lien;
    if (lien) location.href = lien;
  }
});

// --- Au chargement : cœurs déjà cochés sur les pages avec des cartes ---
const idsFavoris = lireFavoris().map((f) => f.id);
document.querySelectorAll(".cards-atelier[data-id]").forEach((carte) => {
  preparerCoeur(carte, idsFavoris.includes(carte.dataset.id));
});

// --- Page compte : fabrique les cartes de l'onglet « mes favoris » ---
function creerCarteFavori(f) {
  const carte = document.createElement("section");
  carte.className = "cards-atelier";
  carte.dataset.id = f.id;
  // on n'accepte que des liens du type « fiche_poterie.html »
  carte.dataset.lien = /^[\w-]+\.html$/i.test(f.lien) ? f.lien : "";
  carte.innerHTML = `
    <div class="photo">
      <img alt="">
      <div class="fav">${COEUR_SVG}</div>
    </div>
    <div class="contenu">
      <p class="titre-cards"></p>
      <p class="description"></p>
      <p class="infos"></p>
      <div class="prix-btn">
        <p class="prix"></p>
        <button class="btn">voir l'atelier</button>
      </div>
    </div>`;
  carte.querySelector("img").src = f.img;
  carte.querySelector("img").alt = f.titre;
  carte.querySelector(".titre-cards").textContent = f.titre;
  carte.querySelector(".description").textContent = f.description;
  carte.querySelector(".infos").textContent = f.infos;
  carte.querySelector(".prix").textContent = f.prix;
  return carte;
}

if (listeFavoris) {
  lireFavoris().forEach((f) => {
    const carte = creerCarteFavori(f);
    listeFavoris.appendChild(carte);
    preparerCoeur(carte, true);
  });
  majMessageFavoris();
}
// ===== 8. COMPTES ET CONNEXION (SIMULATION dans le navigateur) =====
// ⚠️ Démonstration uniquement : sans serveur, rien n'est réellement sécurisé.
const CLE_COMPTES = "comptes";
const CLE_SESSION = "session";

// --- Outils de stockage ---
function lireComptes() {
  try {
    const c = JSON.parse(localStorage.getItem(CLE_COMPTES));
    return c && typeof c === "object" && !Array.isArray(c) ? c : {};
  } catch (e) {
    return {};
  }
}
function ecrireComptes(comptes) {
  localStorage.setItem(CLE_COMPTES, JSON.stringify(comptes));
}
function lireSession() {
  try {
    const s = JSON.parse(localStorage.getItem(CLE_SESSION));
    return s && s.email ? s : null;
  } catch (e) {
    return null;
  }
}

// --- On ne stocke jamais le mot de passe en clair : seulement son empreinte ---
function octetsEnHex(buffer) {
  return [...new Uint8Array(buffer)]
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}
function genererSel() {
  const octets = new Uint8Array(16);
  crypto.getRandomValues(octets);
  return octetsEnHex(octets);
}
async function hacherMotDePasse(motDePasse, sel) {
  const donnees = new TextEncoder().encode(sel + motDePasse);
  const empreinte = await crypto.subtle.digest("SHA-256", donnees);
  return octetsEnHex(empreinte);
}

// --- Où aller après la connexion : ?retour=compte.html, sinon le paiement ---
function destinationApresConnexion() {
  const retour = new URLSearchParams(location.search).get("retour");
  return retour && /^[\w-]+\.html$/i.test(retour) ? retour : "paiement.html";
}

// --- Page connexion.html ---
const formConnexion = document.getElementById("form-connexion");

if (formConnexion) {
  // Déjà connecté : inutile de montrer le formulaire
  if (lireSession()) {
    location.replace(destinationApresConnexion());
  }

  const boutonsMode = formConnexion.querySelectorAll("[data-mode]");
  const champsCreation = formConnexion.querySelectorAll(".champ-creation");
  const champPrenom = document.getElementById("prenom");
  const champEmail = document.getElementById("e-mail");
  const champMdp = document.getElementById("mdp");
  const champMdp2 = document.getElementById("mdp2");
  const boutonValider = document.getElementById("btn-se-connecter");
  const lienOublie = document.getElementById("mdp-oublie");
  const message = document.getElementById("message-connexion");
  let modeActuel = "connexion";

  function afficherMessage(texte, type) {
    message.textContent = texte;
    message.className = type; // "erreur" ou "succes"
    message.hidden = false;
  }

  function changerMode(mode) {
    modeActuel = mode;
    const creation = mode === "creation";

    boutonsMode.forEach((b) => {
      const actif = b.dataset.mode === mode;
      b.classList.toggle("choix-actif", actif);
      b.classList.toggle("choix-non-actif", !actif);
    });
    champsCreation.forEach((c) => (c.hidden = !creation));
    lienOublie.hidden = creation;
    boutonValider.textContent = creation ? "Créer mon compte" : "Se connecter";
    champMdp.autocomplete = creation ? "new-password" : "current-password";
    message.hidden = true;
  }

  boutonsMode.forEach((b) =>
    b.addEventListener("click", () => changerMode(b.dataset.mode)),
  );

  async function creerCompte() {
    const prenom = champPrenom.value.trim();
    const email = champEmail.value.trim().toLowerCase();
    const mdp = champMdp.value;

    if (!prenom) return afficherMessage("Indiquez votre prénom.", "erreur");
    if (!/^\S+@\S+\.\S+$/.test(email))
      return afficherMessage(
        "Cette adresse e-mail n'est pas valide.",
        "erreur",
      );
    if (mdp.length < 8)
      return afficherMessage(
        "Le mot de passe doit contenir au moins 8 caractères.",
        "erreur",
      );
    if (mdp !== champMdp2.value)
      return afficherMessage(
        "Les deux mots de passe ne correspondent pas.",
        "erreur",
      );

    const comptes = lireComptes();
    if (comptes[email])
      return afficherMessage(
        "Un compte existe déjà avec cette adresse e-mail.",
        "erreur",
      );

    const sel = genererSel();
    comptes[email] = { prenom, sel, hash: await hacherMotDePasse(mdp, sel) };
    ecrireComptes(comptes);

    // Compte créé : on passe sur « Se connecter » avec l'e-mail déjà rempli
    changerMode("connexion");
    champMdp.value = "";
    champMdp2.value = "";
    champEmail.value = email;
    afficherMessage(
      "Compte créé ! Vous pouvez maintenant vous connecter.",
      "succes",
    );
    champMdp.focus();
  }

  async function seConnecter() {
    const email = champEmail.value.trim().toLowerCase();
    const compte = lireComptes()[email];

    // Même message dans tous les cas, pour ne pas révéler si l'e-mail existe
    const echec = "E-mail ou mot de passe incorrect.";
    if (!compte) return afficherMessage(echec, "erreur");

    const hash = await hacherMotDePasse(champMdp.value, compte.sel);
    if (hash !== compte.hash) return afficherMessage(echec, "erreur");

    localStorage.setItem(
      CLE_SESSION,
      JSON.stringify({ email, prenom: compte.prenom }),
    );
    location.href = destinationApresConnexion();
  }

  formConnexion.addEventListener("submit", async (e) => {
    e.preventDefault(); // empêche le rechargement de la page
    if (!window.crypto || !crypto.subtle) {
      return afficherMessage(
        "Ouvrez le site avec Live Server (ou en HTTPS) pour utiliser les comptes.",
        "erreur",
      );
    }
    try {
      if (modeActuel === "creation") await creerCompte();
      else await seConnecter();
    } catch (err) {
      afficherMessage("Une erreur est survenue, réessayez.", "erreur");
    }
  });
}

// --- Page compte.html : bonjour personnalisé, protection et déconnexion ---
const titreSalut = document.getElementById("salut");

if (titreSalut) {
  const session = lireSession();

  if (!session) {
    // Pas connecté : on envoie vers la connexion, puis retour ici
    location.replace("connexion.html?retour=compte.html");
  } else {
    titreSalut.textContent = "SALUT " + session.prenom.toUpperCase();

    const infoPrenom = document.getElementById("info-prenom");
    const infoEmail = document.getElementById("info-email");
    if (infoPrenom) infoPrenom.textContent = "Prénom : " + session.prenom;
    if (infoEmail) infoEmail.textContent = "E-mail : " + session.email;

    const boutonDeconnexion = document.getElementById("btn-deconnexion");
    if (boutonDeconnexion) {
      boutonDeconnexion.addEventListener("click", () => {
        localStorage.removeItem(CLE_SESSION);
        location.href = "index.html";
      });
    }
  }
}
// ===== 9. PARCOURS DE RÉSERVATION (simulation, sans vrai paiement) =====
// "brouillon" (sessionStorage) : la réservation en cours de saisie
// "reservations" (localStorage) : les réservations validées, rangées par e-mail
const CLE_BROUILLON = "brouillon";
const CLE_RESERVATIONS = "reservations";

// Catalogue : une seule source pour les noms, prix (par personne),
// durées (en minutes) et images.
// Prix et durées alignés sur les fiches (fiche_*.html) et sur atelier.html.
const ATELIERS = {
  poterie: {
    nom: "Atelier poterie",
    prix: 40,
    duree: 120,
    image: "img/Poterie.png",
  },
  ceramique: {
    nom: "Atelier céramique",
    prix: 70,
    duree: 180,
    image: "img/céramique.png",
  },
  mosaique: {
    nom: "Atelier mosaïque",
    prix: 90,
    duree: 240,
    image: "img/Mosaique.png",
  },
  peinture: {
    nom: "Atelier peinture",
    prix: 40,
    duree: 120,
    image: "img/Peinture.png",
  },
  dessin: {
    nom: "Atelier dessin",
    prix: 25,
    duree: 120,
    image: "img/dessin.png",
  },
  tricot: {
    nom: "Atelier tricot",
    prix: 35,
    duree: 90,
    image: "img/Tricot.png",
  },
  crochet: {
    nom: "Atelier crochet",
    prix: 35,
    duree: 90,
    image: "img/Crochet.png",
  },
  couture: {
    nom: "Atelier couture",
    prix: 35,
    duree: 90,
    image: "img/Couture.png",
  },
};
const estAtelier = (id) => Object.prototype.hasOwnProperty.call(ATELIERS, id);

// Horaires d'ouverture (comme contact.html) : du mercredi au dimanche, 10 h – 19 h
const JOURS_OUVERTS = [3, 4, 5, 6, 0]; // getDay() : mer, jeu, ven, sam, dim
const HEURE_FERMETURE = "19:00";
const CRENEAUX = ["10:00", "14:00", "17:30"];
// Places par atelier (même valeur que data-places dans atelier.html)
const PLACES_PAR_ATELIER = 10;
const estOuvert = (iso) =>
  JOURS_OUVERTS.includes(new Date(iso + "T00:00:00").getDay());
// Un créneau n'est proposé que si l'atelier se termine avant la fermeture
const creneauxPossibles = (duree) =>
  CRENEAUX.filter((h) => heureFin(h, duree) <= HEURE_FERMETURE);

// --- Stockage ---
function lireBrouillon() {
  try {
    const b = JSON.parse(sessionStorage.getItem(CLE_BROUILLON));
    return b && estAtelier(b.atelier) ? b : null;
  } catch (e) {
    return null;
  }
}
function ecrireBrouillon(b) {
  try {
    sessionStorage.setItem(CLE_BROUILLON, JSON.stringify(b));
  } catch (e) {}
}
function lireToutesReservations() {
  try {
    const t = JSON.parse(localStorage.getItem(CLE_RESERVATIONS));
    return t && typeof t === "object" && !Array.isArray(t) ? t : {};
  } catch (e) {
    return {};
  }
}
function lireReservations(email) {
  const liste = lireToutesReservations()[email];
  return Array.isArray(liste)
    ? liste.filter((r) => r && estAtelier(r.atelier))
    : [];
}
function ecrireReservations(email, liste) {
  const toutes = lireToutesReservations();
  toutes[email] = liste;
  try {
    localStorage.setItem(CLE_RESERVATIONS, JSON.stringify(toutes));
  } catch (e) {}
}

// --- Mise en forme ---
const majuscule = (t) => t.charAt(0).toUpperCase() + t.slice(1);
const pluriel = (n, mot) => n + " " + mot + (n > 1 ? "s" : "");
const formaterHeure = (h) => h.replace(":", " h "); // "14:00" → "14 h 00"
const dateHeure = (r) => new Date(r.date + "T" + r.heure + ":00");

function formaterDate(iso) {
  // "2026-12-12" → "Samedi 12 décembre"
  return majuscule(
    new Date(iso + "T00:00:00").toLocaleDateString("fr-FR", {
      weekday: "long",
      day: "numeric",
      month: "long",
    }),
  );
}
function heureFin(heure, duree) {
  const [h, m] = heure.split(":").map(Number);
  const total = h * 60 + m + duree;
  return (
    String(Math.floor(total / 60) % 24).padStart(2, "0") +
    ":" +
    String(total % 60).padStart(2, "0")
  );
}
function joursAvant(r) {
  const aujourdhui = new Date(new Date().toDateString()); // minuit
  return Math.round((new Date(r.date + "T00:00:00") - aujourdhui) / 86400000);
}
function messageForm(id, texte) {
  const el = document.getElementById(id);
  if (!el) return;
  el.textContent = texte;
  el.hidden = !texte;
}
function afficherPhotoAtelier(a) {
  const img = document.querySelector(".visuel img:not(.commande-logo)");
  if (img) {
    img.src = a.image;
    img.alt = a.nom;
  }
}

// ---------------------------------------------------------------
// ÉTAPE 1 : reservation.html (date, heure, participants, coordonnées)
// ---------------------------------------------------------------
const calendrier = document.getElementById("calendrier");

if (calendrier) {
  const creneaux = document.getElementById("creneaux");
  const compteur = document.getElementById("nbpersonnes");
  const [moins, plus] = document.querySelectorAll(
    "#compteurs-participants .modif",
  );
  const champNom = document.getElementById("nom");
  const champTel = document.getElementById("tel");
  const champEmail = document.getElementById("e-mail");
  const session = lireSession();

  // Brouillon en cours, ou nouveau brouillon si on arrive d'une autre fiche
  let b = lireBrouillon() || {};
  const demande = new URLSearchParams(location.search).get("atelier");
  if (estAtelier(demande) && b.atelier !== demande) b = { atelier: demande };
  if (!estAtelier(b.atelier)) b.atelier = "ceramique";

  // Les 5 prochains jours d'ouverture, à partir de demain
  const jours = [];
  for (let i = 1; jours.length < 5; i++) {
    const d = new Date();
    d.setDate(d.getDate() + i);
    const iso = d.toLocaleDateString("sv-SE"); // AAAA-MM-JJ
    if (estOuvert(iso)) jours.push(iso);
  }
  // date dépassée, ou jour de fermeture
  if (b.date && (b.date < jours[0] || !estOuvert(b.date))) b.date = null;
  if (b.date && !jours.includes(b.date)) {
    jours.push(b.date); // réservation à modifier, plus lointaine
    jours.sort();
  }
  if (!b.date) b.date = jours[0];
  const creneauxAtelier = creneauxPossibles(ATELIERS[b.atelier].duree);
  if (!creneauxAtelier.includes(b.heure)) {
    b.heure = creneauxAtelier.includes("14:00") ? "14:00" : creneauxAtelier[0];
  }
  if (!b.personnes) b.personnes = 2;
  b.personnes = Math.min(PLACES_PAR_ATELIER, b.personnes);

  // Construction du calendrier (une seule fois)
  jours.forEach((iso) => {
    const d = new Date(iso + "T00:00:00");
    const jour = document.createElement("div");
    jour.dataset.date = iso;
    jour.setAttribute("role", "button");
    jour.tabIndex = 0;
    const nom = document.createElement("p");
    nom.textContent = d
      .toLocaleDateString("fr-FR", { weekday: "short" })
      .replace(".", "");
    const num = document.createElement("p");
    num.textContent = d.getDate();
    jour.append(nom, num);
    calendrier.appendChild(jour);
  });

  // Construction des créneaux
  creneauxAtelier.forEach((h) => {
    const c = document.createElement("div");
    c.dataset.heure = h;
    c.setAttribute("role", "button");
    c.tabIndex = 0;
    const p = document.createElement("p");
    p.className = "heure";
    p.textContent = h.replace(":", "h");
    c.appendChild(p);
    creneaux.appendChild(c);
  });

  // Met à jour les styles « sélectionné / non sélectionné »
  function majChoix() {
    calendrier.querySelectorAll("[data-date]").forEach((j) => {
      const choisi = j.dataset.date === b.date;
      j.className = choisi ? "jour2" : "jour1";
      j.children[0].className = choisi ? "joure2" : "joure";
      j.children[1].className = choisi ? "date2" : "date";
    });
    creneaux.querySelectorAll("[data-heure]").forEach((c) => {
      c.className = c.dataset.heure === b.heure ? "creneau2" : "creneau1";
    });
    compteur.textContent = pluriel(b.personnes, "participant");
  }

  // Clic ou clavier (Entrée / Espace) sur un jour ou un créneau
  function activerChoix(conteneur, attribut, action) {
    const choisir = (e) => {
      const el = e.target.closest("[" + attribut + "]");
      if (el) action(el.getAttribute(attribut));
    };
    conteneur.addEventListener("click", choisir);
    conteneur.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        choisir(e);
      }
    });
  }
  activerChoix(calendrier, "data-date", (v) => {
    b.date = v;
    majChoix();
  });
  activerChoix(creneaux, "data-heure", (v) => {
    b.heure = v;
    majChoix();
  });

  moins.addEventListener("click", () => {
    b.personnes = Math.max(1, b.personnes - 1);
    majChoix();
  });
  plus.addEventListener("click", () => {
    b.personnes = Math.min(PLACES_PAR_ATELIER, b.personnes + 1);
    majChoix();
  });

  // Champs préremplis (brouillon, ou e-mail du compte connecté)
  champNom.value = b.nom || "";
  champTel.value = b.tel || "";
  champEmail.value = b.email || (session ? session.email : "");
  afficherPhotoAtelier(ATELIERS[b.atelier]);
  majChoix();

  // Bouton « Réserver » : vérifie, mémorise, passe au récap
  document.getElementById("reservation-btn").addEventListener("click", () => {
    b.nom = champNom.value.trim();
    b.tel = champTel.value.trim();
    b.email = champEmail.value.trim().toLowerCase();

    if (!b.nom) return messageForm("erreur-reservation", "Indiquez votre nom.");
    if (!/^[\d\s+().-]{6,}$/.test(b.tel))
      return messageForm(
        "erreur-reservation",
        "Indiquez un numéro de téléphone valide.",
      );
    if (!/^\S+@\S+\.\S+$/.test(b.email))
      return messageForm(
        "erreur-reservation",
        "Indiquez une adresse e-mail valide.",
      );

    ecrireBrouillon(b);
    location.href = "Recap.html";
  });
}

// ---------------------------------------------------------------
// ÉTAPE 2 : Recap.html (récapitulatif)
// ---------------------------------------------------------------
const ticket = document.getElementById("ticket");

if (ticket) {
  const b = lireBrouillon();

  if (!b || !b.date || !b.nom) {
    location.replace("reservation.html"); // rien à récapituler
  } else {
    const a = ATELIERS[b.atelier];
    const ecrire = (id, texte) =>
      (document.getElementById(id).textContent = texte);

    ecrire("titre-recap", a.nom);
    ecrire(
      "recap-rdv",
      formaterDate(b.date) +
        ", " +
        formaterHeure(b.heure) +
        " – " +
        formaterHeure(heureFin(b.heure, a.duree)),
    );
    ecrire("rep-participants", pluriel(b.personnes, "personne"));
    ecrire("rep-nom", b.nom);
    ecrire("rep-contact", b.tel + ", " + b.email);
    ecrire("rep-total", a.prix * b.personnes + " €");
    afficherPhotoAtelier(a);

    document.getElementById("recap-btn").addEventListener("click", () => {
      if (!document.getElementById("check").checked) {
        return messageForm(
          "erreur-recap",
          "Veuillez accepter les conditions générales de vente.",
        );
      }
      location.href = "paiement.html";
    });
  }
}

// ---------------------------------------------------------------
// ÉTAPE 3 : paiement.html (simulé) → la réservation est enregistrée
// ---------------------------------------------------------------
const modePaiement = document.getElementById("mode-de-paiement");

if (modePaiement) {
  const session = lireSession();
  const b = lireBrouillon();

  // Formulaire factice : on bloque son envoi (sinon la page se recharge)
  modePaiement
    .closest("form")
    .addEventListener("submit", (e) => e.preventDefault());

  if (!session) {
    location.replace("connexion.html?retour=paiement.html");
  } else if (!b || !b.date || !b.nom) {
    location.replace("reservation.html");
  } else {
    const a = ATELIERS[b.atelier];
    const total = a.prix * b.personnes;
    const bouton = document.getElementById("recap-btn");

    document.getElementById("recap-atelier").textContent =
      a.nom + ", " + pluriel(b.personnes, "personne");
    document.getElementById("prix-atelier").textContent = total + " €";
    document.getElementById("total-prix").textContent = total + " €";
    bouton.textContent = "Payer " + total + " €";
    afficherPhotoAtelier(a);

    bouton.addEventListener("click", () => {
      bouton.disabled = true; // évite le double clic

      const reservation = {
        id: "R" + Date.now().toString(36).toUpperCase(),
        atelier: b.atelier,
        date: b.date,
        heure: b.heure,
        personnes: b.personnes,
        nom: b.nom,
        tel: b.tel,
        email: b.email,
        total: total,
        creeLe: new Date().toISOString(),
      };

      const liste = lireReservations(session.email);
      const position = b.modifierId
        ? liste.findIndex((x) => x.id === b.modifierId)
        : -1;
      if (position >= 0) {
        reservation.id = b.modifierId; // modification : on remplace l'ancienne
        liste[position] = reservation;
      } else {
        liste.push(reservation);
      }
      ecrireReservations(session.email, liste);

      try {
        sessionStorage.removeItem(CLE_BROUILLON);
        sessionStorage.setItem("derniereReservation", reservation.id);
      } catch (e) {}
      location.href = "confirmation_paiement.html";
    });
  }
}

// ---------------------------------------------------------------
// Page de confirmation : remplit le billet avec la réservation payée
// ---------------------------------------------------------------
const billet = document.getElementById("billet");

if (billet) {
  const session = lireSession();
  let id = null;
  try {
    id = sessionStorage.getItem("derniereReservation");
  } catch (e) {}
  const r = session && lireReservations(session.email).find((x) => x.id === id);

  if (!r) {
    location.replace("reservation.html"); // aucune réservation à confirmer
  } else {
    const a = ATELIERS[r.atelier];
    const ecrire = (id, texte) =>
      (document.getElementById(id).textContent = texte);

    ecrire(
      "mail-confirmation",
      "Votre paiement est bien reçu. Un e-mail de confirmation vient d'être envoyé à " +
        r.email +
        ".",
    );
    ecrire("activité-billet", a.nom);
    ecrire(
      "recap-billet",
      formaterDate(r.date) +
        ", " +
        formaterHeure(r.heure) +
        " · " +
        pluriel(r.personnes, "personne") +
        " · 12 rue des Arches, Angers · Payé en ligne : " +
        r.total +
        " €",
    );
    ecrire("numero-commande", r.id);
  }
}

// ---------------------------------------------------------------
// compte.html : liste des réservations
// ---------------------------------------------------------------
const listeAVenir = document.getElementById("liste-a-venir");

if (listeAVenir && lireSession()) {
  const session = lireSession();
  const listePassees = document.getElementById("liste-passees");
  const panneauReservations = document.getElementById("panneau-reservations");

  const decompte = (r) => {
    const n = joursAvant(r);
    return n <= 0 ? "aujourd'hui" : n === 1 ? "demain" : "dans " + n + " jours";
  };

  const fabriquerCarte = (r, avenir) => {
    const a = ATELIERS[r.atelier];
    const quand =
      majuscule(
        dateHeure(r).toLocaleDateString("fr-FR", {
          weekday: "short",
          day: "numeric",
          month: "short",
        }),
      ) +
      ", " +
      formaterHeure(r.heure) +
      ", " +
      pluriel(r.personnes, "personne");

    const carte = document.createElement("div");
    carte.className = avenir ? "a-venir" : "passee";
    carte.dataset.id = r.id;
    carte.innerHTML = avenir
      ? `<img alt="">
         <div class="recap-a-venir">
           <p class="decompte"></p>
           <p class="a-venir-atelier"></p>
           <p class="a-venir-date"></p>
         </div>
         <button class="action1" data-action="voir">Voir</button>
         <button class="action" data-action="modifier">modifier</button>
         <button class="action" data-action="annuler">annuler</button>`
      : `<img alt="">
         <div class="passee-recap">
           <p class="passee-atelier"></p>
           <p class="passee-date"></p>
         </div>
         <button class="passées-action" data-action="voir">Voir</button>
         <button class="passées-action2" data-action="renouveler">réserver à nouveau</button>`;

    const ecrire = (sel, texte) =>
      (carte.querySelector(sel).textContent = texte);
    carte.querySelector("img").src = a.image;
    if (avenir) {
      ecrire(".decompte", decompte(r));
      ecrire(".a-venir-atelier", a.nom);
      ecrire(".a-venir-date", quand + ", payé en ligne.");
    } else {
      ecrire(".passee-atelier", a.nom);
      ecrire(".passee-date", quand);
    }
    return carte;
  };

  const afficherReservations = () => {
    const maintenant = new Date();
    const toutes = lireReservations(session.email);
    const avenir = toutes
      .filter((r) => dateHeure(r) >= maintenant)
      .sort((x, y) => dateHeure(x) - dateHeure(y));
    const passees = toutes
      .filter((r) => dateHeure(r) < maintenant)
      .sort((x, y) => dateHeure(y) - dateHeure(x));

    listeAVenir.replaceChildren(...avenir.map((r) => fabriquerCarte(r, true)));
    listePassees.replaceChildren(
      ...passees.map((r) => fabriquerCarte(r, false)),
    );
    document.getElementById("aucune-a-venir").hidden = avenir.length > 0;
    document.getElementById("aucune-passee").hidden = passees.length > 0;
  };
  afficherReservations();

  // Boutons Voir / modifier / annuler / réserver à nouveau
  panneauReservations.addEventListener("click", (e) => {
    const bouton = e.target.closest("[data-action]");
    const carte = bouton && bouton.closest("[data-id]");
    if (!carte) return;
    const r = lireReservations(session.email).find(
      (x) => x.id === carte.dataset.id,
    );
    if (!r) return;

    switch (bouton.dataset.action) {
      case "voir":
        location.href = "fiche_" + r.atelier + ".html";
        break;
      case "renouveler":
        location.href = "reservation.html?atelier=" + r.atelier;
        break;
      case "modifier":
        ecrireBrouillon({ ...r, modifierId: r.id });
        location.href = "reservation.html";
        break;
      case "annuler": {
        const texte =
          joursAvant(r) < 2
            ? "Cet atelier a lieu dans moins de 2 jours : 30 % du prix sera retenu. Annuler quand même ?"
            : "Annuler cette réservation ? L'annulation est gratuite.";
        if (confirm(texte)) {
          ecrireReservations(
            session.email,
            lireReservations(session.email).filter((x) => x.id !== r.id),
          );
          afficherReservations();
        }
        break;
      }
    }
  });
}
