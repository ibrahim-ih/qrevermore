import type { BatchPage } from './types.ts';

export const fr: BatchPage = {
  title: 'Générateur de QR codes en masse : CSV vers ZIP',
  description:
    'Créez des centaines de QR codes d’un coup à partir d’un fichier CSV ou d’une liste de liens. Même style pour tous, PNG, SVG ou PDF dans un ZIP. Gratuit, sans compte.',
  h1: 'Générateur de QR codes en masse',
  name: 'Génération en masse',
  intro:
    'Collez une liste de liens ou ouvrez un fichier CSV : vous obtenez un QR code par ligne, tous dans le même style, téléchargés ensemble dans un ZIP. Les codes sont créés dans votre navigateur et n’expirent jamais.',
  how: {
    title: 'Comment créer plusieurs QR codes d’un coup ?',
    steps: [
      'Collez vos liens, un par ligne, ou ouvrez un fichier CSV exporté d’Excel, de Google Sheets ou de Numbers.',
      'Choisissez un style (un des nôtres ou un style enregistré dans le générateur), le format de fichier et, si vous voulez, le texte sous chaque code.',
      'Téléchargez le ZIP : chaque code est un fichier nommé d’après sa ligne, prêt pour l’imprimeur ou votre site.',
    ],
  },
  csv: {
    title: 'À quoi doit ressembler mon fichier CSV ?',
    paragraphs: [
      'Le fichier le plus simple est une liste de liens, un par ligne. Ajoutez une deuxième colonne pour nommer chaque fichier, par exemple « Table 12 » ou une référence produit.',
      'Avec une ligne d’en-tête, les colonnes peuvent être dans n’importe quel ordre : « url » (ou « lien », « contenu », « texte ») pour ce que contient le code, « nom » pour le nom du fichier et « légende » pour une ligne de texte imprimée sous le code.',
      'Virgules, points-virgules et tabulations fonctionnent, et les accents sont conservés. Une ligne qui n’est pas un lien valide devient un code texte ; jusqu’à 500 lignes sont créées d’un coup.',
    ],
  },
  faq: [
    {
      q: 'Ma liste est-elle envoyée quelque part ?',
      a: 'Non. Le fichier est lu et chaque code est dessiné par votre navigateur, sur votre appareil. Rien ne nous est envoyé : vos liens produits ou vos listes d’invités restent privés.',
    },
    {
      q: 'Ces QR codes vont-ils expirer ?',
      a: 'Jamais. Ce sont des codes statiques : chacun contient lui-même son lien ou son texte, sans redirection par nos serveurs. Ils fonctionnent tant que l’adresse visée existe.',
    },
    {
      q: 'Puis-je utiliser mon logo et mes couleurs ?',
      a: 'Oui. Créez le code une fois dans le générateur avec votre logo et vos couleurs, enregistrez-le dans « Mes styles », puis choisissez ce style ici : tous les codes du lot l’auront.',
    },
    {
      q: 'Quel format choisir ?',
      a: 'PNG pour les documents, les présentations et les sites ; SVG ou PDF pour l’imprimeur et les logiciels de mise en page, car ils restent nets à toutes les tailles.',
    },
  ],
  home: 'Générateur de QR code',
  faqTitle: 'Questions fréquentes',
};
