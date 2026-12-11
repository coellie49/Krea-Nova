// ===== MENU BURGER (version téléphone) =====
// À charger sur toutes les pages qui ont un header, AVANT i18n.js :
//   <script src="burger.js"></script>
//   <script src="i18n.js"></script>
// Le bouton burger, la flèche « retour » (pages intérieures) et la ligne
// « FR/EN + Mon compte » du menu sont créés ici : il n'y a rien à ajouter
// dans le HTML. Ils ne sont visibles que sous 768 px (voir la fin de style.css).
(function () {
  const header = document.querySelector("header, #header"); // index.html : <div id="header">
  const nav = header && header.querySelector("nav");
  if (!header || !nav) return;

  const LARGEUR_TELEPHONE = 768; // même valeur que le @media du CSS

  // --- 1. Bouton burger (3 traits) ---
  nav.id = nav.id || "menu-principal";
  const burger = document.createElement("button");
  burger.id = "burger";
  burger.type = "button";
  burger.setAttribute("aria-label", "Menu");
  burger.setAttribute("aria-expanded", "false");
  burger.setAttribute("aria-controls", nav.id);
  burger.innerHTML = "<span></span><span></span><span></span>";
  header.appendChild(burger);

  // --- 1b. Flèche « retour » à gauche du header (pages intérieures seulement) ---
  if (header.tagName === "HEADER") {
    const retour = document.createElement("a");
    retour.id = "retour";
    retour.href = "atelier.html";
    retour.setAttribute("aria-label", "Retour");
    retour.innerHTML =
      '<svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">' +
      '<circle cx="18" cy="18" r="16.5" stroke="#FFE3BD" stroke-width="1.5"/>' +
      '<path d="M20.5 12L14.5 18L20.5 24" stroke="#FFE3BD" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    retour.addEventListener("click", (e) => {
      // retour à la page précédente du site si elle existe, sinon la liste des ateliers
      let memeSite = false;
      try {
        memeSite = document.referrer && new URL(document.referrer).origin === location.origin;
      } catch (err) {}
      if (memeSite || (location.protocol === "file:" && document.referrer)) {
        e.preventDefault();
        history.back();
      }
    });
    header.insertBefore(retour, header.firstChild);
  }

  // --- 1c. Ligne « FR/EN + Mon compte » dans le menu (le header n'a plus la place) ---
  const liste = nav.querySelector("#nav");
  const boutonLangue = document.getElementById("langue");
  if (liste) {
    const extra = document.createElement("li");
    extra.className = "nav-extra";
    if (boutonLangue) {
      const langue = document.createElement("button");
      langue.type = "button";
      langue.className = "nav-langue";
      langue.textContent = "FR/EN";
      langue.addEventListener("click", () => boutonLangue.click());
      extra.appendChild(langue);
    }
    const compte = document.createElement("a");
    compte.href = "compte.html";
    compte.className = "nav-compte";
    compte.textContent = "Mon compte";
    extra.appendChild(compte);
    liste.appendChild(extra);
  }

  // --- 2. Flèche qui déplie « Ateliers » (pas de survol sur un téléphone) ---
  const ateliers = document.getElementById("Ateliers");
  const lienAteliers = ateliers && ateliers.querySelector(":scope > a");
  let fleche = null;

  if (lienAteliers) {
    fleche = document.createElement("button");
    fleche.type = "button";
    fleche.className = "sous-toggle";
    fleche.setAttribute("aria-label", "Afficher les ateliers");
    fleche.setAttribute("aria-expanded", "false");
    lienAteliers.after(fleche); // le lien « Ateliers » reste cliquable
    fleche.addEventListener("click", () => {
      const ouvert = ateliers.classList.toggle("ouvert");
      fleche.setAttribute("aria-expanded", ouvert);
    });
  }

  // --- 3. Ouverture / fermeture du menu ---
  function ouvrirMenu(ouvert) {
    header.classList.toggle("menu-ouvert", ouvert);
    burger.setAttribute("aria-expanded", ouvert);
    if (!ouvert && ateliers) {
      ateliers.classList.remove("ouvert");
      if (fleche) fleche.setAttribute("aria-expanded", "false");
    }
  }

  burger.addEventListener("click", () => {
    ouvrirMenu(!header.classList.contains("menu-ouvert"));
  });

  // Fermeture : touche Échap, clic en dehors du header, retour en grand écran
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") ouvrirMenu(false);
  });
  document.addEventListener("click", (e) => {
    if (!header.contains(e.target)) ouvrirMenu(false);
  });
  window.addEventListener("resize", () => {
    if (window.innerWidth > LARGEUR_TELEPHONE) ouvrirMenu(false);
  });
})();
