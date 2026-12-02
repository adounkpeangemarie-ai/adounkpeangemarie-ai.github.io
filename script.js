// 1. Navigation entre les onglets
const boutons = document.querySelectorAll(".lien-menu");
const onglets = document.querySelectorAll(".onglet");

function afficherOnglet(id) {
  // Cache toutes les sections
  onglets.forEach(function (section) {
    section.classList.remove("active");
  });

  // Affiche la section demandée si elle existe
  const sectionDemandee = document.getElementById(id);
  if (!sectionDemandee) {
    console.error("Onglet introuvable :", id);
    return;
  }
  sectionDemandee.classList.add("active");

  // Met en évidence le bouton correspondant
  boutons.forEach(function (bouton) {
    bouton.classList.toggle("actif", bouton.dataset.onglet === id);
  });
}

boutons.forEach(function (bouton) {
  bouton.addEventListener("click", function () {
    afficherOnglet(bouton.dataset.onglet);
  });
});

// 2. Articles de veille
const articlesVeille = [
  {
    titre: "L'intelligence artificielle bouleverse le métier de développeur",
    source: "Le Monde",
    date: "2026-06-03",
    lien: "https://www.lemonde.fr/economie/article/2026/06/03/je-n-ecris-plus-de-lignes-de-code-comment-l-ia-bouleverse-le-metier-de-developpeur_6696565_3234.html",
    resume: "L'intelligence artificielle transforme le métier de développeur. Elle permet de générer du code, de créer des applications et d'effectuer des tests plus rapidement. Les développeurs doivent cependant vérifier les résultats produits par ces outils.",
    interet: "Les techniciens SIO doivent maîtriser les bases de la programmation et apprendre à utiliser les outils d'intelligence artificielle pour améliorer leur travail."
  },
  {
    titre: "Panorama de la cybermenace 2024 : les PME face aux rançongiciels",
    source: "ANSSI",
    date: "2025-03-11",
    lien: "https://cyber.gouv.fr/actualites/panorama-de-la-cybermenace-2024-mobilisation-et-vigilance-face-aux-attaquants/",
    resume: "Le panorama de l’ANSSI indique que les PME, TPE et entreprises de taille intermédiaire représentaient 37 % des victimes de rançongiciels recensées en 2024.",
    interet: "Les techniciens SIO doivent protéger les postes et les données, installer les mises à jour et vérifier que les sauvegardes peuvent être restaurées."
  },
  {
    titre: "L’ANSSI publie son rapport sur les cyberattaques ayant touché la DGFiP",
    source: "ANSSI",
    date: "2026-09-29",
    lien: "https://cyber.gouv.fr/actualites/lanssi-publie-le-rapport-dincident-sur-les-cyberattaques-ayant-touche-la-dgfip/",
    resume: "L’ANSSI explique que des cyberattaques contre la DGFiP ont entraîné des vols de données. Le rapport relève notamment l’utilisation d’identifiants volés, un manque de cloisonnement entre certains systèmes et des lacunes dans la détection des activités suspectes.",
    interet: "Cet incident montre l’importance d’utiliser l’authentification forte, de limiter les accès aux données sensibles et de surveiller les systèmes pour repérer rapidement les connexions inhabituelles."
  },
];

// Affiche les articles du plus récent au plus ancien
function afficherVeille() {
  const zone = document.getElementById("liste-veille");

  if (!zone) {
    console.error("La zone #liste-veille est introuvable.");
    return;
  }

  const articlesTries = [...articlesVeille].sort(function (a, b) {
    return new Date(b.date) - new Date(a.date);
  });

  zone.innerHTML = articlesTries
    .map(function (article) {
      return `
        <article class="carte">
          <h3>${article.titre}</h3>
          <p class="date-article">${article.source} | ${article.date}</p>
          <p><strong>Résumé :</strong> ${article.resume}</p>
          <p><strong>Intérêt :</strong> ${article.interet}</p>
          <a href="${article.lien}" target="_blank" rel="noopener noreferrer">
            Lire l'article
          </a>
        </article>
      `;
    })
    .join("");
}

// Lance l'affichage
afficherVeille();
afficherOnglet("accueil");