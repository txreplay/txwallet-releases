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
    version: "1.9.0",
    date: "2026-12-11",
    file: "txwallet-1.9.0.apk",
    size: 37700118,
    sha256: "8dadfd8ad9d7d4a8f31248d045ad172b8a99d3e4c9509a72e9bd848444926651",
  },

  // kind : "new" (Nouveau), "better" (Amélioré), "fix" (Corrigé)
  changelog: [
    {
      version: "1.9.0",
      date: "2026-12-11",
      title: "Wero",
      items: [
        [
          "new",
          "Profil cadeaux : un numéro de mobile Wero, à côté des liens PayPal, Lydia et Revolut.",
        ],
        [
          "new",
          "Cadeau commun : le numéro Wero de qui organise s'affiche avec ta part, à copier dans ton app bancaire.",
        ],
      ],
    },
    {
      version: "1.8.0",
      date: "2026-12-08",
      title: "Un nouveau logo",
      items: [
        [
          "better",
          "Le château de cartes devient le logo de txWallet : icône Android, version web et écran de démarrage.",
        ],
      ],
    },
    {
      version: "1.7.0",
      date: "2026-12-07",
      title: "Invitations dans l'app",
      items: [
        [
          "fix",
          "Un lien d'invitation à un groupe de famille s'ouvre dans l'app Android plutôt que dans le navigateur.",
        ],
      ],
    },
    {
      version: "1.6.0",
      date: "2026-12-07",
      title: "Cadeaux en famille",
      items: [
        [
          "new",
          "Onglet Cadeaux : chacun tient sa liste d'envies, avec priorité, liens, prix et une section « Mes goûts », visible par sa famille.",
        ],
        [
          "new",
          "Groupes de famille au-delà du foyer, rejoints par lien d'invitation ; un proche hors du foyer ne voit que l'onglet Cadeaux.",
        ],
        [
          "new",
          "« Je prends » : on réserve une envie pour Noël, un anniversaire ou une occasion libre, et le destinataire ne le découvre que le lendemain.",
        ],
        [
          "new",
          "Cadeau commun : participants avec ou sans compte, parts égales ou ajustées, suivi des remboursements et liens de paiement vers l'organisateur (PayPal, Lydia, Revolut).",
        ],
        [
          "new",
          "Idées pour quelqu'un d'autre, cachées à la personne concernée, et listes gérées pour un proche sans compte, transférables plus tard.",
        ],
        [
          "new",
          "Bon d'achat : recherche du magasin sur iGraal et Widilo depuis sa page.",
        ],
        [
          "better",
          "L'onglet Achats est remplacé par Cadeaux ; un lien partagé vers txWallet devient une nouvelle envie.",
        ],
      ],
    },
    {
      version: "1.5.1",
      date: "2026-12-07",
      title: "Le bon moins cher",
      items: [
        [
          "new",
          "Depuis la page d'un magasin, recherche directe de ses bons sur iGraal et Widilo.",
        ],
      ],
    },
    {
      version: "1.5.0",
      date: "2026-12-07",
      title: "Acheter ses bons",
      items: [
        [
          "new",
          "Une page réunit les plateformes de cashback et de cartes cadeaux à prix réduit (Joko, BoursoBank, Widilo, iGraal, Leeto, Pass Fnac Darty), à ouvrir dans leur app ou sur leur site.",
        ],
        [
          "better",
          "La luminosité ne monte plus qu'en affichant un code en plein écran.",
        ],
      ],
    },
    {
      version: "1.4.1",
      date: "2026-12-07",
      title: "Publication de la version web",
      items: [
        [
          "fix",
          "La version web est de nouveau publiée en même temps que l'APK.",
        ],
      ],
    },
    {
      version: "1.4.0",
      date: "2026-12-07",
      title: "txWallet sur le web",
      items: [
        [
          "new",
          "txWallet s'ouvre aussi dans un navigateur, sur iPhone comme sur ordinateur, et s'installe sur l'écran d'accueil.",
        ],
        [
          "new",
          "Cartes, bons, courses et foyer fonctionnent sur le web ; scan, import de captures et dictée restent sur Android.",
        ],
        ["new", "Connexion avec Google depuis le navigateur."],
      ],
    },
    {
      version: "1.3.0",
      date: "2026-12-02",
      title: "Ouvert à tous",
      items: [
        [
          "new",
          "Chacun peut créer son propre foyer et y inviter une personne.",
        ],
        [
          "better",
          "Le nombre d'essais d'un code d'invitation est limité par compte.",
        ],
        [
          "fix",
          "Les mises à jour en direct passent par un canal privé au foyer.",
        ],
      ],
    },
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
