/*
 * Journal des versions, écrit à la main : les notes publiées sur GitHub ne
 * décrivent que l'installation. Ajouter une entrée en tête à chaque tag.
 *
 * `fallback` sert quand l'API GitHub ne répond pas (hors-ligne, quota de
 * 60 requêtes par heure et par IP dépassé) : le garder aligné sur la
 * dernière entrée publiée.
 *
 * GitHub Pages met les fichiers en cache 10 min : après toute modification
 * d'un .css ou .js, incrémenter le `?v=` de ses balises dans index.html.
 */
window.TXWALLET_RELEASES = {
  repo: "txreplay/txwallet-releases",

  fallback: {
    version: "1.2.0",
    date: "2026-12-01",
    file: "txwallet-1.2.0.apk",
    size: 37692717,
    sha256: "a96309f80bbefd584db1cc963634cfba830abd333cca273ec56ca71ce11e0524",
  },

  // kind : "new" (Nouveau), "better" (Amélioré), "fix" (Corrigé)
  changelog: [
    {
      version: "1.2.0",
      date: "2026-12-01",
      title: "Des courses plus vite faites",
      items: [
        [
          "new",
          "Suggestions : les produits achetés régulièrement sont proposés en tête de liste, d'un tap.",
        ],
        [
          "new",
          "Scan du code-barres d'un produit pour l'ajouter à la liste, avec sa fiche Open Food Facts.",
        ],
        [
          "new",
          "Dictée : énumère tes produits à voix haute, ils arrivent dans la liste.",
        ],
        [
          "new",
          "Partage vers txWallet : un texte de plusieurs lignes devient une liste de courses, un lien devient une idée d'achat pré-remplie depuis sa page.",
        ],
        [
          "better",
          "Le magasin choisi pour un produit s'affiche sur sa ligne de courses.",
        ],
      ],
    },
    {
      version: "1.1.0",
      date: "2026-12-01",
      title: "Courses et Achats",
      items: [
        [
          "new",
          "Onglet Courses : une liste partagée, rangée par rayon, avec 276 produits du quotidien prêts à l'emploi.",
        ],
        [
          "new",
          "« Je suis à… » filtre la liste pour un magasin ; ce qui est rayé attend dans le caddie jusqu'à « Terminer les courses ».",
        ],
        [
          "new",
          "Quantités avec raccourcis ×2, ×3, ×6, descriptions réutilisables, badge Urgent, retrait d'un glissement.",
        ],
        [
          "new",
          "Onglet Achats : idées et achats à faire, pour qui, pour quand, à quel prix, dans un ou plusieurs magasins, avec articles privés.",
        ],
        [
          "new",
          "Écran d'accueil au choix pour chaque téléphone : Courses ou Cartes.",
        ],
        [
          "new",
          "Magasins en boutique ou en ligne, et magasins masquables dans les courses.",
        ],
        [
          "fix",
          "Une écriture faite hors-ligne et rejouée ne fait plus disparaître de ligne ni de passage.",
        ],
      ],
    },
    {
      version: "1.0.3",
      date: "2026-11-30",
      title: "Le solde depuis le ticket",
      items: [
        [
          "new",
          "Bon d'achat : saisis le solde restant imprimé par la caisse, txWallet en déduit la dépense.",
        ],
      ],
    },
    {
      version: "1.0.2",
      date: "2026-11-28",
      title: "Logos hors-ligne",
      items: [
        [
          "new",
          "Les logos des enseignes du catalogue sont embarqués dans l'app : ils s'affichent même sans réseau.",
        ],
        [
          "better",
          "Le bouton retour d'Android ferme le volet ouvert au lieu de quitter l'écran.",
        ],
        [
          "better",
          "Moins de suggestions de magasins à la fois, plus faciles à parcourir.",
        ],
        ["fix", "Retour à l'accueil une fois la file d'import vidée."],
      ],
    },
    {
      version: "1.0.1",
      date: "2026-11-28",
      title: "Première version publique",
      items: [
        [
          "new",
          "Cartes de fidélité au format d'origine, plein écran, luminosité maximale et écran maintenu allumé.",
        ],
        [
          "new",
          "Plusieurs cartes par magasin, une par titulaire, avec recherche, tri, filtres et favoris.",
        ],
        [
          "new",
          "Bons d'achat : solde tenu par l'historique des utilisations, PIN masqué, copie du PIN et du numéro.",
        ],
        [
          "new",
          "Import en masse de captures et scan caméra, analysés sur le téléphone, avec file de revue.",
        ],
        [
          "new",
          "Raccourci vers l'app de l'enseigne (43 apps reconnues) ou vers son site.",
        ],
        [
          "new",
          "Foyer à deux avec code d'invitation, synchro en direct et mode hors-ligne.",
        ],
      ],
    },
  ],
};
