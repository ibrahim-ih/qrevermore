import type { GuidesContent } from './types.ts';

export const fr: GuidesContent = {
  ui: {
    title: 'Guides des QR codes',
    description:
      'Des guides courts et pratiques : à quelle taille imprimer un QR code, quelles couleurs se scannent, statique ou dynamique, partager son Wi-Fi.',
    intro: 'Des réponses courtes aux questions qu’on se pose avant d’imprimer un QR code.',
  },
  guides: {
    'print-size': {
      title: 'À quelle taille imprimer un QR code ?',
      description:
        'La règle du 10 pour 1 : un QR code doit mesurer au moins un dixième de la distance de scan. Tailles pour cartes, menus, affiches et panneaux.',
      h1: 'À quelle taille imprimer un QR code ?',
      intro:
        'Le code doit mesurer au moins un dixième de la distance à laquelle on le scanne : 2 cm pour une carte de visite tenue en main, 10 cm pour une affiche lue à 1 m, 30 cm pour un panneau à 3 m.',
      sections: [
        {
          title: 'C’est quoi la règle du 10 pour 1 ?',
          paragraphs: [
            'L’appareil photo d’un téléphone lit un QR code sans peine quand sa largeur vaut environ un dixième de la distance entre le téléphone et le code. Deux fois plus loin, il faut deux fois plus grand.',
          ],
          list: [
            'Carte de visite ou étiquette, scannée en main (20 cm) : 2 cm.',
            'Chevalet de table ou menu (30 à 50 cm) : 3 à 5 cm.',
            'Flyer ou affiche à bout de bras (1 m) : 10 cm.',
            'Vitrine ou panneau (3 m) : 30 cm.',
          ],
        },
        {
          title: 'Le contenu change-t-il la taille nécessaire ?',
          paragraphs: [
            'Oui. Plus le code contient d’informations, plus il a de points, et plus chaque point est petit à taille égale. Un lien court donne un code simple, une fiche contact complète un code dense. Pour un code dense, ajoutez 30 à 50 % aux tailles ci-dessus.',
          ],
        },
        {
          title: 'Quelle marge blanche faut-il autour ?',
          paragraphs: [
            'Gardez une marge vide d’au moins quatre points autour du code, dans une couleur claire. Sans elle, l’appareil photo trouve mal les bords. QRevermore l’ajoute par défaut : ne la rognez pas dans votre maquette.',
          ],
        },
        {
          title: 'PNG ou SVG pour l’impression ?',
          paragraphs: [
            'Le SVG reste net à toutes les tailles, c’est ce que préfèrent les imprimeurs. Si vous utilisez le PNG, téléchargez-le en 2048 ou 4096 pixels pour les grands formats, et n’agrandissez jamais une petite image.',
          ],
        },
      ],
      cta: { type: 'url', label: 'Créer un QR code' },
    },
    colors: {
      title: 'Couleurs de QR code : ce qui se scanne',
      description:
        'Quelles couleurs pour un QR code : points foncés sur fond clair, assez de contraste, attention au logo. Comment personnaliser sans le casser.',
      h1: 'Quelles couleurs pour un QR code ?',
      intro:
        'Toutes les couleurs marchent tant que les points sont nettement plus foncés que le fond. Visez un contraste d’au moins 4,5 pour 1, gardez un fond clair, et testez le code avant d’imprimer.',
      sections: [
        {
          title: 'Pourquoi les points doivent-ils être plus foncés que le fond ?',
          paragraphs: [
            'Les lecteurs cherchent des modules foncés sur un fond clair. Beaucoup de téléphones lisent aussi les codes inversés (points clairs sur fond foncé), mais pas certains lecteurs ou applis plus anciens : c’est un pari risqué pour l’impression.',
          ],
        },
        {
          title: 'Quel contraste suffit ?',
          paragraphs: [
            'Un rapport de contraste de 4,5:1 ou plus est sûr. Bleu marine, vert foncé, bordeaux ou violet profond sur blanc passent ; des points jaunes, gris clair ou pastel, non. QRevermore affiche le rapport et vous prévient sous le seuil sûr.',
          ],
          list: [
            'Bien : #111827 sur blanc (17:1), #064e3b sur blanc (10:1).',
            'Risqué : #9ca3af sur blanc (2,5:1), des couleurs pastel sur fond crème.',
          ],
        },
        {
          title: 'Puis-je ajouter mon logo ?',
          paragraphs: [
            'Oui, jusqu’à environ 30 % de la largeur du code. Le logo masque des points : utilisez la correction d’erreur maximale (H), que QRevermore active automatiquement dès que vous ajoutez un logo. Une plaque blanche derrière le logo aide la lecture.',
          ],
        },
        {
          title: 'Qu’est-ce qui casse encore un code personnalisé ?',
          paragraphs: [
            'Une image de fond chargée, un dégradé qui devient trop clair d’un côté, et des coins (les trois grands carrés) de couleur pâle. Vérifiez que le code se scanne après chaque changement : QRevermore le relit sur votre appareil et propose une correction si besoin.',
          ],
        },
      ],
      cta: { type: 'url', label: 'Personnaliser un QR code' },
    },
    'static-vs-dynamic': {
      title: 'QR code statique ou dynamique : que choisir ?',
      description:
        'Un QR code statique contient l’information et n’expire jamais. Un dynamique passe par un service et peut s’arrêter. Quand choisir l’un ou l’autre.',
      h1: 'QR code statique ou dynamique : quelle différence ?',
      intro:
        'Un QR code statique contient l’information elle-même et marche pour toujours. Un QR code dynamique contient un lien court vers un service qui redirige : vous pouvez changer la destination, mais le code ne marche que tant que le service existe.',
      sections: [
        {
          title: 'C’est quoi un QR code statique ?',
          paragraphs: [
            'Le lien, le texte ou les infos Wi-Fi sont écrits dans le motif. Aucun serveur n’intervient au scan : rien ne peut expirer, être suspendu ou suivre le scan. Pour changer le contenu, on crée un nouveau code.',
          ],
        },
        {
          title: 'C’est quoi un QR code dynamique ?',
          paragraphs: [
            'Le code pointe vers une adresse courte appartenant à un service de QR codes, qui renvoie vers votre vrai lien. Vous pouvez modifier la destination après l’impression et compter les scans. Mais si l’abonnement s’arrête ou si le service ferme, tous les codes imprimés cessent de marcher.',
          ],
        },
        {
          title: 'Pourquoi certains QR codes « gratuits » cessent-ils de marcher ?',
          paragraphs: [
            'Beaucoup de générateurs créent des codes dynamiques par défaut, gratuits pendant un essai. À la fin de l’essai, la redirection est coupée ou affiche une publicité jusqu’au paiement. Restaurants et commerces le découvrent souvent après avoir imprimé des centaines d’exemplaires.',
          ],
        },
        {
          title: 'Lequel choisir ?',
          paragraphs: [
            'Choisissez le statique quand le contenu ne change pas : Wi-Fi, carte de visite, page de menu que vous gérez, adresse. Choisissez le dynamique seulement si vous devez vraiment changer la destination ou compter les scans, chez un service qui ne prend jamais vos codes imprimés en otage.',
          ],
          list: [
            'Astuce : pour garder la souplesse d’un code dynamique avec un code statique, pointez vers une page de votre propre site et modifiez cette page.',
          ],
        },
      ],
      cta: { type: 'url', label: 'Créer un QR code statique' },
    },
    'wifi-security': {
      title: 'QR code Wi-Fi : est-ce sûr ? Bien le partager',
      description:
        'Un QR code Wi-Fi contient votre mot de passe en clair. Qui peut le lire, pourquoi un réseau invité est plus sûr, et que faire en changeant de mot de passe.',
      h1: 'Est-ce sûr de partager son Wi-Fi avec un QR code ?',
      intro:
        'Un QR code Wi-Fi est aussi sûr qu’un mot de passe écrit sur une carte : toute personne qui le scanne ou le photographie peut se connecter. Partagez un réseau invité, placez le code là où seuls vos invités le voient, et réimprimez-le quand le mot de passe change.',
      sections: [
        {
          title: 'Que contient un QR code Wi-Fi ?',
          paragraphs: [
            'Le nom du réseau, le type de sécurité et le mot de passe, en clair. N’importe quel lecteur de QR code les affiche : traitez le code comme le mot de passe lui-même.',
          ],
        },
        {
          title: 'Comment partager son Wi-Fi en sécurité ?',
          paragraphs: ['Quelques habitudes gardent votre réseau principal privé :'],
          list: [
            'Créez un réseau invité sur votre box et ne partagez que celui-là.',
            'Utilisez la sécurité WPA2 ou WPA3 avec un mot de passe long.',
            'Affichez le code à l’intérieur, pas en vitrine ni en ligne.',
            'Changez de temps en temps le mot de passe invité, et imprimez un nouveau code.',
          ],
        },
        {
          title: 'Un réseau masqué est-il plus sûr ?',
          paragraphs: [
            'Pas vraiment. Un réseau masqué émet assez pour être trouvé par qui le cherche. Le code peut quand même s’y connecter : QRevermore a une option « Réseau masqué » pour ça.',
          ],
        },
        {
          title: 'QRevermore voit-il mon mot de passe Wi-Fi ?',
          paragraphs: [
            'Non. Le code est créé dans votre navigateur et rien n’est envoyé à un serveur. Le lien de design que vous pouvez copier laisse aussi le mot de passe de côté : partager un lien ne partage jamais votre Wi-Fi.',
          ],
        },
      ],
      cta: { type: 'wifi', label: 'Créer un QR code Wi-Fi' },
    },
    'qr-code-not-working': {
      title: 'Pourquoi mon QR code ne marche plus ?',
      description:
        'Un QR code qui ne marche plus était souvent dynamique : son service a coupé la redirection. Vérifiez le vôtre et remplacez-le par un code permanent.',
      h1: 'Pourquoi mon QR code ne fonctionne plus ?',
      intro:
        'Le plus souvent, le code était dynamique : il passait par un service de QR code qui redirigeait vers votre page, et la redirection s’est arrêtée à la fin de l’essai ou de l’abonnement. Un code statique contient votre lien lui-même : personne ne peut le couper.',
      sections: [
        {
          title: 'Mon code était-il dynamique ?',
          paragraphs: [
            'Scannez-le, ou ouvrez une photo dans un lecteur de QR code, et regardez l’adresse avant de l’ouvrir. Si elle commence par le domaine d’un service de QR code ou d’un raccourcisseur plutôt que par votre site, chaque scan dépend de ce service.',
          ],
          list: [
            'Un code dynamique affiche une adresse courte sur le domaine de quelqu’un d’autre.',
            'Un code statique affiche votre propre adresse, ou directement le réseau Wi-Fi, le contact ou le texte.',
          ],
        },
        {
          title: 'Qu’est-ce qui peut encore empêcher un code de marcher ?',
          paragraphs: [
            'Quand l’adresse est la bonne, le problème vient de la page ou de l’impression.',
          ],
          list: [
            'La page a été déplacée ou supprimée : le code ouvre toujours l’ancienne adresse.',
            'Le code est trop petit pour la distance de scan.',
            'Trop peu de contraste, une marge rognée ou un logo qui cache trop.',
          ],
        },
        {
          title: 'Comment réparer sans tout réimprimer ?',
          paragraphs: [
            'Si vous contrôlez encore l’adresse du code, redirigez-la vers la bonne page. Si le code passe par un service que vous ne payez plus, il ne peut pas être modifié : créez un code statique avec l’adresse finale et remplacez les impressions, en commençant par les plus scannées.',
          ],
        },
        {
          title: 'Comment s’assurer que le nouveau code dure ?',
          paragraphs: [
            'Faites-le statique, vers une adresse qui vous appartient, et testez-le avant d’imprimer : QRevermore relit chaque code sur votre appareil et peut simuler un scan de loin, flou ou abîmé.',
          ],
        },
      ],
      cta: {
        type: 'url',
        label: 'Créer un code statique de remplacement',
      },
    },
    'restaurant-menu-qr-code': {
      title: 'Créer un QR code pour un menu de restaurant',
      description:
        'Mettez votre menu en ligne, créez un QR code gratuit qui n’expire jamais, imprimez-le sur un chevalet de table et testez-le. Tailles et conseils.',
      h1: 'Comment créer un QR code pour le menu de mon restaurant ?',
      intro:
        'Mettez votre menu en ligne (une page de votre site ou un PDF que vous hébergez), créez un QR code statique avec son adresse, imprimez-le sur un chevalet d’au moins 3 cm de large, et scannez-le une fois depuis une chaise avant d’imprimer le reste.',
      sections: [
        {
          title: 'Où mettre le menu ?',
          paragraphs: [
            'Sur une adresse que vous contrôlez : une page de votre site, ou un PDF dans votre propre stockage avec un lien stable. Vous pouvez alors changer le menu sans toucher au code, qui fonctionne tant que l’adresse existe.',
          ],
        },
        {
          title: 'À quoi doit ressembler le code ?',
          paragraphs: [
            'Des points foncés sur fond clair, vos couleurs sur le cadre et un appel à l’action comme « Scannez pour le menu ». Le modèle Restaurant de QRevermore règle tout cela en un clic, et le texte sous le code affiche l’adresse pour qui ne peut pas scanner.',
          ],
        },
        {
          title: 'À quelle taille l’imprimer ?',
          paragraphs: [
            'Une table se scanne de 30 à 50 cm : le code doit faire 3 à 5 cm. Un chevalet plié en deux le montre des deux côtés de la table ; un autocollant de vitrine lu depuis la rue demande 15 cm ou plus.',
          ],
          list: [
            'Chevalet ou carte de menu : 3 à 5 cm.',
            'Comptoir ou affiche murale : 10 cm.',
            'Vitrine : 15 à 30 cm.',
          ],
        },
        {
          title: 'Que vérifier avant d’imprimer ?',
          paragraphs: [
            'Scannez une impression test avec deux téléphones différents, sous la lumière du restaurant. La salle sombre est le piège classique : gardez un fort contraste et évitez les plastifications brillantes, qui font des reflets.',
          ],
        },
      ],
      cta: {
        type: 'url',
        label: 'Créer un QR code pour le menu',
      },
    },
    'qr-code-with-logo': {
      title: 'Créer un QR code avec un logo',
      description:
        'Ajoutez un logo à un QR code sans le casser : moins de 30 % de la largeur, correction d’erreurs élevée, un fond clair et un test. Gratuit et privé.',
      h1: 'Comment ajouter un logo à un QR code ?',
      intro:
        'Gardez le logo sous environ 30 % de la largeur du code, montez la correction d’erreurs au niveau H, placez un fond clair derrière et vérifiez que le code se scanne encore. QRevermore règle la correction et fait la vérification pour vous.',
      sections: [
        {
          title: 'Pourquoi un QR code peut-il perdre des points et se scanner ?',
          paragraphs: [
            'Les QR codes contiennent des données redondantes : la correction d’erreurs. Au niveau H, jusqu’à environ 30 % du code peut manquer, le lecteur reconstitue le contenu. Le logo consomme une partie de cette marge, d’où l’intérêt de le garder petit.',
          ],
        },
        {
          title: 'Où placer le logo ?',
          paragraphs: [
            'Au centre. Ne couvrez jamais les trois grands carrés des coins, qui servent au lecteur à trouver le code, et laissez vide la marge autour.',
          ],
        },
        {
          title: 'Quel fichier de logo utiliser ?',
          paragraphs: [
            'Une version carrée, simple et lisible en petit : un symbole ou des initiales plutôt que le nom complet. Un SVG ou un PNG à fond transparent donne le rendu le plus net à l’impression.',
          ],
        },
        {
          title: 'Comment savoir s’il se scanne encore ?',
          paragraphs: [
            'Testez avant d’imprimer. QRevermore relit le code sur votre appareil après chaque changement, et son test de robustesse simule un scan de loin, flou, sous faible lumière ou abîmé. S’il peine, réduisez le logo ou raccourcissez le contenu.',
          ],
        },
      ],
      cta: {
        type: 'url',
        label: 'Ajouter un logo à un QR code',
      },
    },
  },
};
