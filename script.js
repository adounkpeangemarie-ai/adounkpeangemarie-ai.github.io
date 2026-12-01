// =====================================================================
// 1. NAVIGATION ENTRE LES ONGLETS
// =====================================================================

// On récupère tous les boutons du menu et toutes les sections
const boutons = document.querySelectorAll(".lien-menu");
const onglets = document.querySelectorAll(".onglet");

// Affiche l'onglet dont l'identifiant (id) est passé en paramètre
function afficherOnglet(id) {
  // On cache toutes les sections
  onglets.forEach(function (section) {
    section.classList.remove("active");
  });
  // On affiche seulement la section demandée
  document.getElementById(id).classList.add("active");

  // On met en couleur le bouton correspondant dans le menu
  boutons.forEach(function (bouton) {
    bouton.classList.toggle("actif", bouton.dataset.onglet === id);
  });
}

// Pour chaque bouton : au clic, on affiche l'onglet indiqué dans data-onglet
boutons.forEach(function (bouton) {
  bouton.addEventListener("click", function () {
    afficherOnglet(bouton.dataset.onglet);
  });
});

// =====================================================================
// 2. VEILLE TECHNOLOGIQUE
// Pour ajouter un article : copiez un bloc { ... } et modifiez-le.
// Le plus récent en premier. Mettez à jour avant le dépôt et la soutenance !
// =====================================================================
const articlesVeille = [
  {
    titre: "Titre de l'article",
    source: "Nom du site",
    date: "2026-11-25",
    lien: "https://exemple.fr/article",
    resume: "Résumé de l'article avec vos propres mots.",
    interet: "Pourquoi c'est important pour un technicien SIO."
  },
  {
    titre: "Titre d'un deuxième article",
    source: "Nom du site",
    date: "2026-11-20",
    lien: "https://exemple.fr/article2",
    resume: "Résumé de l'article avec vos propres mots.",
    interet: "Pourquoi c'est important pour un technicien SIO."
  },
  {
    titre: "Panorama de la cybermenace 2024 : les PME face aux rançongiciels",
    source: "ANSSI",
    date: "2025-03-11",
    lien: "https://cyber.gouv.fr/actualites/panorama-de-la-cybermenace-2024-mobilisation-et-vigilance-face-aux-attaquants/",
    resume: "Le panorama de l’ANSSI indique que les PME, TPE et entreprises de taille intermédiaire représentaient 37 % des victimes de rançongiciels recensées en 2024.",
    interet: "Les techniciens SIO doivent protéger les postes et les données, installer les mises à jour et veiller à ce que des sauvegardes puissent être restaurées."
  }
  
];

// Construit le HTML de chaque article et l'insère dans la page
function afficherVeille() {
  const zone = document.getElementById("liste-veille");
  let html = "";
  articlesVeille.forEach(function (article) {
    html += `
      <article class="carte">
        <h3>${article.titre}</h3>
        <p class="date-article">${article.source} | ${article.date}</p>
        <p><strong>Résumé :</strong> ${article.resume}</p>
        <p><strong>Intérêt :</strong> ${article.interet}</p>
        <a href="${article.lien}" target="_blank">Lire l'article</a>
      </article>`;
  });
  zone.innerHTML = html;
}

// Au chargement de la page : on affiche la veille et l'onglet Accueil
afficherVeille();
afficherOnglet("accueil");
