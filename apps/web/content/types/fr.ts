import type { TypePagesContent } from './types.ts';

export const fr: TypePagesContent = {
  ui: {
    home: 'Générateur de QR code',
    faqTitle: 'Questions fréquentes',
    otherTypes: 'Les autres QR codes que vous pouvez créer',
  },
  pages: {
    url: {
      title: 'QR code gratuit pour un lien ou un site',
      description:
        'Transformez n’importe quel lien en QR code qui n’expire jamais : menu, site, formulaire, vidéo. Gratuit, sans inscription, créé sur votre appareil.',
      h1: 'QR code pour un lien',
      name: 'QR code de lien',
      intro:
        'Un QR code de lien ouvre une page web dès qu’on vise le code avec l’appareil photo du téléphone. Le lien est inscrit dans le code lui-même : il marche tant que la page existe.',
      how: {
        title: 'Comment créer un QR code pour un lien ?',
        steps: [
          'Collez ou tapez l’adresse de la page. https:// est ajouté si vous l’oubliez.',
          'Vérifiez l’aperçu, puis changez les couleurs ou ajoutez votre logo si vous voulez.',
          'Téléchargez-le en PNG ou en SVG, puis imprimez-le ou ajoutez-le à votre maquette.',
        ],
      },
      tips: {
        title: 'Conseils pour un lien qui se scanne bien',
        items: [
          'Un lien court donne un code plus simple : retirez les paramètres de suivi inutiles.',
          'Testez le lien sur votre téléphone avant d’en imprimer des centaines.',
          'Si l’adresse peut changer, pointez vers une page que vous gérez et modifiez plutôt cette page.',
        ],
      },
      faq: [
        {
          q: 'Mon QR code de lien va-t-il expirer ?',
          a: 'Non. Le lien est écrit dans le code, sans redirection intermédiaire. Il marche tant que la page visée existe.',
        },
        {
          q: 'Puis-je changer le lien après l’impression ?',
          a: 'Pas avec un code statique : le lien fait partie du motif. Pour le changer plus tard, pointez vers une page que vous gérez et modifiez cette page.',
        },
        {
          q: 'Le QR code suit-il les personnes qui le scannent ?',
          a: 'Non. Un code statique est lu par le téléphone, qui ouvre directement le lien. Personne, pas même nous, ne voit qui le scanne.',
        },
      ],
    },
    text: {
      title: 'QR code gratuit pour du texte',
      description:
        'Mettez un texte dans un QR code : message, numéro de série, consigne. Il s’affiche sur le téléphone, même sans internet. Gratuit, privé, PNG ou SVG.',
      h1: 'QR code pour du texte',
      name: 'QR code de texte',
      intro:
        'Un QR code de texte affiche un texte sur le téléphone qui le scanne, sans connexion internet. Idéal pour un court message, un code, une consigne ou une étiquette.',
      how: {
        title: 'Comment mettre du texte dans un QR code ?',
        steps: [
          'Tapez ou collez votre texte. Les retours à la ligne sont conservés.',
          'Regardez l’aperçu : plus il y a de texte, plus le code est dense.',
          'Téléchargez-le en PNG ou en SVG et imprimez-le là où il sert.',
        ],
      },
      tips: {
        title: 'Conseils pour les codes texte',
        items: [
          'Restez sous quelques centaines de caractères pour que le code reste facile à scanner.',
          'Pour un long texte, mettez-le sur une page web et créez plutôt un code de lien.',
          'Accents, arabe et emoji fonctionnent : le texte est enregistré en UTF-8.',
        ],
      },
      faq: [
        {
          q: 'Faut-il internet pour lire un QR code de texte ?',
          a: 'Non. Le texte est dans le code : le téléphone l’affiche même hors ligne.',
        },
        {
          q: 'Combien de texte tient dans un QR code ?',
          a: 'Jusqu’à environ 2 900 lettres en théorie, mais le code devient difficile à scanner bien avant. Quelques centaines de caractères, c’est une bonne limite pour l’impression.',
        },
        {
          q: 'Mon texte est-il envoyé à votre serveur ?',
          a: 'Non. Le code est créé dans votre navigateur et le texte ne quitte jamais votre appareil.',
        },
      ],
    },
    wifi: {
      title: 'Générateur gratuit de QR code Wi-Fi',
      description:
        'Vos invités se connectent au Wi-Fi en scannant un QR code, sans taper le mot de passe. iPhone et Android. Gratuit, le mot de passe reste chez vous.',
      h1: 'QR code Wi-Fi',
      name: 'QR code Wi-Fi',
      intro:
        'Un QR code Wi-Fi permet à vos invités de rejoindre votre réseau en le visant avec l’appareil photo, sans épeler le mot de passe. Les appareils photo de l’iPhone et d’Android le lisent tous les deux.',
      how: {
        title: 'Comment créer un QR code Wi-Fi ?',
        steps: [
          'Saisissez le nom du réseau exactement comme il apparaît, et son mot de passe.',
          'Choisissez la sécurité : WPA pour presque tous les réseaux, à la maison comme au bureau.',
          'Téléchargez le code et imprimez-le pour le frigo, l’accueil ou la table.',
        ],
      },
      tips: {
        title: 'Conseils pour un code Wi-Fi qui marche',
        items: [
          'Le nom du réseau et le mot de passe respectent les majuscules : recopiez-les à l’identique.',
          'Pour un commerce, créez un réseau invité et partagez celui-là.',
          'Si vous changez le mot de passe, imprimez un nouveau code : l’ancien ne marchera plus.',
        ],
      },
      faq: [
        {
          q: 'Est-ce sûr de partager son Wi-Fi avec un QR code ?',
          a: 'Autant que d’écrire le mot de passe sur une carte : toute personne qui le scanne peut se connecter. Partagez un réseau invité pour garder votre réseau principal privé.',
        },
        {
          q: 'Est-ce que ça marche sur iPhone et Android ?',
          a: 'Oui. L’appareil photo intégré de l’iPhone et d’Android reconnaît les codes Wi-Fi et propose de rejoindre le réseau.',
        },
        {
          q: 'QRevermore voit-il mon mot de passe Wi-Fi ?',
          a: 'Non. Le code est créé dans votre navigateur : votre mot de passe ne quitte jamais votre appareil et ne nous est jamais envoyé.',
        },
      ],
    },
    vcard: {
      title: 'QR code vCard gratuit pour une carte de visite',
      description:
        'Partagez vos coordonnées avec un QR code : téléphone, e-mail, entreprise, adresse. Le téléphone les enregistre en un geste. Gratuit et privé.',
      h1: 'QR code de carte de visite (vCard)',
      name: 'QR code de contact',
      intro:
        'Un QR code de contact contient une carte de visite numérique (vCard). En le scannant, le téléphone propose d’enregistrer votre nom, votre numéro, votre e-mail et votre adresse dans ses contacts.',
      how: {
        title: 'Comment créer un QR code avec mes coordonnées ?',
        steps: [
          'Remplissez votre nom et les informations à partager. Les champs vides sont ignorés.',
          'Ajoutez votre logo ou vos couleurs si le code va sur une carte de visite.',
          'Téléchargez-le en SVG pour l’imprimeur, ou en PNG pour une signature d’e-mail.',
        ],
      },
      tips: {
        title: 'Conseils pour les cartes de visite',
        items: [
          'Moins de champs donnent un code plus petit : gardez l’essentiel.',
          'Imprimez-le sur au moins 2 cm de large sur une carte de visite.',
          'Mettez les numéros au format international, comme +33 6 12 34 56 78.',
        ],
      },
      faq: [
        {
          q: 'Que se passe-t-il quand on scanne mon QR code de contact ?',
          a: 'Le téléphone affiche votre fiche et propose de l’ajouter aux contacts, sans rien taper.',
        },
        {
          q: 'Puis-je modifier mes coordonnées plus tard ?',
          a: 'Les informations sont dans le code : une nouvelle version demande un nouveau code. C’est aussi pour ça qu’il marche pour toujours.',
        },
        {
          q: 'Les accents et les noms non latins sont-ils pris en charge ?',
          a: 'Oui. Les noms en arabe, avec accents ou dans n’importe quelle écriture sont enregistrés en UTF-8 et s’affichent correctement.',
        },
      ],
    },
    email: {
      title: 'Générateur gratuit de QR code e-mail',
      description:
        'Créez un QR code qui ouvre un nouvel e-mail avec l’adresse, l’objet et le message prêts à envoyer. Gratuit, sans inscription, sur votre appareil.',
      h1: 'QR code e-mail',
      name: 'QR code e-mail',
      intro:
        'Un QR code e-mail ouvre l’app de messagerie du téléphone avec un nouveau message déjà adressé, et si vous voulez un objet et un texte. Il ne reste qu’à appuyer sur Envoyer.',
      how: {
        title: 'Comment créer un QR code e-mail ?',
        steps: [
          'Saisissez l’adresse qui recevra les messages.',
          'Ajoutez un objet et un message pour éviter aux gens de les taper (facultatif).',
          'Téléchargez le code et placez-le sur votre flyer, votre affiche ou votre emballage.',
        ],
      },
      tips: {
        title: 'Conseils pour les codes e-mail',
        items: [
          'Un objet clair comme « Réservation » vous aide à trier les réponses.',
          'Gardez le message pré-rempli court : la personne peut toujours le modifier.',
          'Utilisez une adresse que vous consultez souvent, ou une adresse dédiée à la campagne.',
        ],
      },
      faq: [
        {
          q: 'Quelle app de messagerie s’ouvre au scan ?',
          a: 'L’app de messagerie par défaut du téléphone, comme Mail sur iPhone ou Gmail sur Android.',
        },
        {
          q: 'L’e-mail part-il tout seul ?',
          a: 'Non. Le message est seulement préparé : la personne décide de l’envoyer ou non.',
        },
        {
          q: 'Puis-je ajouter plusieurs destinataires ?',
          a: 'Ce générateur utilise une seule adresse, ce que les téléphones gèrent le plus fiablement.',
        },
      ],
    },
    sms: {
      title: 'Générateur gratuit de QR code SMS',
      description:
        'Créez un QR code qui ouvre un SMS vers votre numéro, avec le message déjà écrit. Parfait pour inscriptions et commandes. Gratuit et privé.',
      h1: 'QR code SMS',
      name: 'QR code SMS',
      intro:
        'Un QR code SMS ouvre l’app Messages du téléphone avec votre numéro et un texte tout prêt. Il suffit d’appuyer sur Envoyer pour vous joindre.',
      how: {
        title: 'Comment créer un QR code SMS ?',
        steps: [
          'Saisissez le numéro qui recevra les messages.',
          'Écrivez le message que les gens enverront, comme « Réserver une table pour 2 ».',
          'Téléchargez le code et imprimez-le là où on en a besoin.',
        ],
      },
      tips: {
        title: 'Conseils pour les codes SMS',
        items: [
          'Utilisez le format international pour que ça marche aussi pour les visiteurs étrangers.',
          'Un mot-clé dans le message (« MENU », « INFO ») facilite le tri des réponses.',
          'Le tarif SMS habituel peut s’appliquer à la personne qui envoie.',
        ],
      },
      faq: [
        {
          q: 'Le SMS part-il automatiquement ?',
          a: 'Non. Le téléphone ouvre le message prêt à partir, et la personne choisit de l’envoyer ou non.',
        },
        {
          q: 'Est-ce que ça marche sur iPhone et Android ?',
          a: 'Oui. Les deux appareils photo reconnaissent les codes SMS et ouvrent l’app Messages.',
        },
        {
          q: 'Puis-je laisser le message vide ?',
          a: 'Oui. Le code ouvre alors simplement un nouveau message vers votre numéro.',
        },
      ],
    },
    phone: {
      title: 'QR code gratuit pour appeler un numéro',
      description:
        'Créez un QR code qui appelle votre numéro en un geste : boutique, taxi, assistance, affiche. Gratuit, sans inscription, PNG ou SVG.',
      h1: 'QR code d’appel téléphonique',
      name: 'QR code téléphone',
      intro:
        'Un QR code téléphone affiche votre numéro sur l’écran de la personne qui le scanne, prêt à appeler d’un geste. Pas de saisie, pas d’erreur de chiffre.',
      how: {
        title: 'Comment créer un QR code qui appelle un numéro ?',
        steps: [
          'Saisissez le numéro, de préférence avec l’indicatif du pays.',
          'Personnalisez les couleurs pour qu’elles aillent avec votre affiche ou votre vitrine.',
          'Téléchargez le code et imprimez-le à côté du numéro.',
        ],
      },
      tips: {
        title: 'Conseils pour les codes d’appel',
        items: [
          'Écrivez aussi le numéro en clair à côté du code, pour ceux qui ne scannent pas.',
          'Ajoutez un cadre « Scannez pour nous appeler » pour qu’on comprenne à quoi sert le code.',
          'Utilisez le format international si des visiteurs étrangers peuvent appeler.',
        ],
      },
      faq: [
        {
          q: 'Le scan lance-t-il l’appel tout de suite ?',
          a: 'Non. Le téléphone affiche le numéro et demande avant d’appeler.',
        },
        {
          q: 'Puis-je utiliser un numéro de fixe ?',
          a: 'Oui. Tout numéro joignable marche, fixe ou mobile.',
        },
        {
          q: 'Le code marchera-t-il si je change de numéro ?',
          a: 'Le numéro est dans le code : un nouveau numéro demande un nouveau code.',
        },
      ],
    },
    whatsapp: {
      title: 'Générateur gratuit de QR code WhatsApp',
      description:
        'Créez un QR code qui ouvre une discussion WhatsApp avec vous, message prêt à envoyer. Pour boutiques, restaurants et indépendants. Gratuit.',
      h1: 'QR code WhatsApp',
      name: 'QR code WhatsApp',
      intro:
        'Un QR code WhatsApp ouvre une discussion avec votre numéro dans WhatsApp, avec un premier message déjà écrit. Vos clients vous écrivent sans enregistrer votre numéro.',
      how: {
        title: 'Comment créer un QR code WhatsApp ?',
        steps: [
          'Saisissez votre numéro WhatsApp avec l’indicatif du pays, comme +33 6 12 34 56 78.',
          'Écrivez un premier message, comme « Bonjour, je voudrais commander ».',
          'Téléchargez le code pour votre comptoir, vos flyers ou vos sacs de livraison.',
        ],
      },
      tips: {
        title: 'Conseils pour les codes WhatsApp',
        items: [
          'Le numéro doit contenir l’indicatif du pays : un numéro local en 06… ne marche pas.',
          'Un message pré-rempli vous dit où le client a trouvé le code.',
          'Utilisez un numéro WhatsApp Business pour séparer travail et vie privée.',
        ],
      },
      faq: [
        {
          q: 'La personne doit-elle enregistrer mon numéro ?',
          a: 'Non. Le code ouvre directement la discussion, sans vous ajouter aux contacts.',
        },
        {
          q: 'Et si WhatsApp n’est pas installé ?',
          a: 'Le lien ouvre une page WhatsApp qui propose d’installer l’app ou de continuer dans le navigateur.',
        },
        {
          q: 'Est-ce un outil officiel de WhatsApp ?',
          a: 'Non. Il utilise le format de lien public wa.me que WhatsApp propose pour démarrer une discussion.',
        },
      ],
    },
    location: {
      title: 'QR code gratuit pour un lieu sur une carte',
      description:
        'Créez un QR code qui ouvre une adresse ou des coordonnées GPS dans l’app de cartes, prête pour l’itinéraire. Gratuit, iPhone et Android.',
      h1: 'QR code de localisation',
      name: 'QR code de lieu',
      intro:
        'Un QR code de lieu ouvre un endroit dans l’app de cartes du téléphone, prêt pour l’itinéraire. Utilisez une adresse ou des coordonnées GPS.',
      how: {
        title: 'Comment créer un QR code pour un lieu ?',
        steps: [
          'Saisissez une adresse, le nom d’un lieu ou des coordonnées comme « 48.8584, 2.2945 ».',
          'Gardez le lien de carte (iPhone et Android), ou choisissez un lien geo: pour Android.',
          'Téléchargez le code pour vos invitations, panneaux ou bons de livraison.',
        ],
      },
      tips: {
        title: 'Conseils pour les codes de lieu',
        items: [
          'Les coordonnées sont les plus précises : copiez-les depuis votre app de cartes.',
          'Pour une salle, ajoutez son nom à l’adresse pour que la carte trouve le bon endroit.',
          'Testez le code une fois : vérifiez que le repère tombe sur l’entrée, pas derrière le bâtiment.',
        ],
      },
      faq: [
        {
          q: 'Quelle app de cartes s’ouvre ?',
          a: 'Le lien de carte ouvre Google Maps ou l’app de cartes par défaut, sur iPhone comme sur Android.',
        },
        {
          q: 'C’est quoi l’option geo: ?',
          a: 'Un lien de localisation standard qu’Android ouvre dans l’app de cartes choisie par la personne. L’appareil photo de l’iPhone ne le prend pas en charge.',
        },
        {
          q: 'Comment trouver les coordonnées d’un lieu ?',
          a: 'Dans la plupart des apps de cartes, restez appuyé sur l’endroit : la latitude et la longitude s’affichent et se copient.',
        },
      ],
    },
    event: {
      title: 'QR code gratuit pour ajouter un événement',
      description:
        'Créez un QR code qui ajoute votre événement à l’agenda du téléphone : titre, date, heure, lieu. Pour affiches, invitations et billets. Gratuit.',
      h1: 'QR code d’événement d’agenda',
      name: 'QR code d’événement',
      intro:
        'Un QR code d’événement propose d’ajouter votre événement à l’agenda de la personne qui le scanne, avec sa date, son heure, son lieu et ses détails. Personne n’oublie la date.',
      how: {
        title: 'Comment créer un QR code pour un événement ?',
        steps: [
          'Donnez un nom à l’événement, une date et une heure de début, et si besoin une fin.',
          'Ajoutez le lieu et une courte description.',
          'Téléchargez le code pour votre affiche, invitation ou billet.',
        ],
      },
      tips: {
        title: 'Conseils pour les codes d’événement',
        items: [
          'Les heures sont locales : l’événement s’affiche à l’heure imprimée sur chaque téléphone.',
          'Cochez « Toute la journée » pour les salons, congés et festivals.',
          'Gardez une description courte : les détails ont leur place sur votre site.',
        ],
      },
      faq: [
        {
          q: 'Est-ce compatible avec Calendrier d’Apple et Google Agenda ?',
          a: 'Oui. Le code utilise le format standard iCalendar que les deux comprennent.',
        },
        {
          q: 'Et les fuseaux horaires ?',
          a: 'L’heure est « flottante » : l’événement apparaît à l’heure imprimée où que soit le téléphone, ce que veut dire une affiche.',
        },
        {
          q: 'Puis-je modifier l’événement après l’impression ?',
          a: 'Non, les informations sont dans le code. Imprimez un nouveau code si la date change.',
        },
      ],
    },
    social: {
      title: 'QR code gratuit pour Instagram, TikTok et plus',
      description:
        'Créez un QR code qui ouvre votre profil Instagram, TikTok, Facebook, YouTube, LinkedIn, X ou Telegram. Gratuit, sans inscription, sans expiration.',
      h1: 'QR code pour les réseaux sociaux',
      name: 'QR code réseaux sociaux',
      intro:
        'Un QR code réseaux sociaux ouvre votre profil dans l’app Instagram, TikTok, Facebook, YouTube, LinkedIn, X ou Telegram : on vous suit en un scan, sans chercher votre nom.',
      how: {
        title: 'Comment créer un QR code pour mes réseaux sociaux ?',
        steps: [
          'Choisissez le réseau, puis saisissez votre nom d’utilisateur, avec ou sans @.',
          'Vérifiez l’aperçu, et ajoutez le logo du réseau ou un cadre « Suivez-nous » si vous voulez.',
          'Téléchargez-le en PNG, SVG ou PDF pour votre vitrine, vos flyers ou vos emballages.',
        ],
      },
      tips: {
        title: 'Conseils pour les codes réseaux sociaux',
        items: [
          'Scannez le code avec votre téléphone avant d’imprimer : il doit ouvrir votre propre profil.',
          'Si vous changez de nom d’utilisateur, l’ancien code ne vous trouve plus : créez-en un nouveau.',
          'Un code par réseau, c’est plus simple. Pour plusieurs profils, faites un lien vers une page qui les liste.',
        ],
      },
      faq: [
        {
          q: 'Un QR code réseaux sociaux expire-t-il ?',
          a: 'Non. Le code contient le lien de votre profil, sans service intermédiaire. Il marche tant que votre profil existe sous ce nom d’utilisateur.',
        },
        {
          q: 'Est-ce qu’il ouvre l’app ou le site ?',
          a: 'Sur un téléphone où l’app est installée, Instagram, TikTok, YouTube et les autres ouvrent le profil dans leur app. Sinon, il s’ouvre dans le navigateur.',
        },
        {
          q: 'Puis-je l’utiliser pour une page, une chaîne ou un groupe ?',
          a: 'Oui. Collez le lien de la page, de la chaîne ou du groupe à la place du nom d’utilisateur, et le code l’ouvrira.',
        },
      ],
    },
    review: {
      title: 'QR code avis Google gratuit',
      description:
        'Obtenez plus d’avis Google : un QR code qui ouvre la fenêtre d’avis de votre établissement. Gratuit, sans inscription ni abonnement, sans expiration.',
      h1: 'QR code pour les avis Google',
      name: 'QR code avis Google',
      intro:
        'Un QR code avis Google ouvre la fenêtre « Donner un avis » de votre établissement sur Google, avec les étoiles prêtes à cocher. Vos clients laissent un avis en quelques secondes, sans vous chercher.',
      how: {
        title: 'Comment créer un QR code pour les avis Google ?',
        steps: [
          'Trouvez l’identifiant de lieu (Place ID) de votre établissement avec l’outil de Google, ou copiez le lien d’avis de votre fiche Google Business Profile.',
          'Collez-le ici : l’aperçu affiche le code tout de suite.',
          'Ajoutez un cadre « Laissez un avis », téléchargez-le et posez-le sur le comptoir, le ticket ou la table.',
        ],
      },
      tips: {
        title: 'Conseils pour obtenir plus d’avis',
        items: [
          'Demandez au bon moment : sur l’addition, le ticket de caisse ou le sac en caisse.',
          'Scannez le code vous-même une fois : il doit ouvrir la fenêtre d’avis de votre établissement.',
          'Google interdit de récompenser les avis : demandez simplement, et répondez aux avis reçus.',
        ],
      },
      faq: [
        {
          q: 'Où trouver mon identifiant de lieu ?',
          a: 'Cherchez votre établissement dans l’outil Place ID Finder de Google : l’identifiant commence par ChIJ. Vous pouvez aussi utiliser le lien « Demander des avis » de votre fiche Google Business Profile.',
        },
        {
          q: 'Le QR code d’avis peut-il cesser de marcher ?',
          a: 'Non. Il contient le lien d’avis officiel de Google, sans redirection par nous ni par personne. Il marche tant que votre établissement est sur Google.',
        },
        {
          q: 'Les clients ont-ils besoin d’un compte Google ?',
          a: 'Oui, Google demande d’être connecté pour laisser un avis. La plupart des téléphones Android et beaucoup d’iPhone le sont déjà.',
        },
      ],
    },
    sepa: {
      title: 'QR code de paiement SEPA gratuit (EPC)',
      description:
        'Créez un QR code EPC pour virement SEPA : l’app bancaire remplit l’IBAN, le nom, le montant et la référence. Gratuit, privé, sans expiration.',
      h1: 'QR code pour un paiement SEPA',
      name: 'QR code paiement SEPA',
      intro:
        'Un QR code de paiement SEPA (norme EPC, aussi appelée GiroCode) remplit un virement dans l’app bancaire du payeur : votre nom, votre IBAN, le montant et la référence. Plus personne ne recopie d’IBAN.',
      how: {
        title: 'Comment créer un QR code pour un virement ?',
        steps: [
          'Saisissez le nom du bénéficiaire et l’IBAN. L’IBAN est vérifié pendant la saisie.',
          'Ajoutez le montant et une référence si vous les connaissez, ou laissez-les au payeur.',
          'Téléchargez le code et mettez-le sur votre facture, votre appel aux dons ou votre porte.',
        ],
      },
      tips: {
        title: 'Conseils pour les codes de paiement',
        items: [
          'Testez-le avec votre propre app bancaire avant de l’imprimer sur vos factures.',
          'Beaucoup d’apps bancaires en Allemagne, Autriche, aux Pays-Bas et en Belgique le lisent ; ailleurs, cela dépend de la banque.',
          'Laissez le montant vide pour les dons, chacun choisit ce qu’il donne.',
        ],
      },
      faq: [
        {
          q: 'Un QR code SEPA est-il sûr ?',
          a: 'Le scanner ne paie rien : il remplit seulement le virement, que le payeur vérifie et confirme dans son app bancaire. Votre IBAN reste sur votre appareil pendant la création.',
        },
        {
          q: 'Quelles banques lisent le QR code EPC ?',
          a: 'C’est une norme du Conseil européen des paiements. La plupart des apps bancaires en Allemagne, Autriche, aux Pays-Bas, en Belgique et en Finlande la lisent, et d’autres banques s’y mettent chaque année.',
        },
        {
          q: 'Puis-je l’utiliser pour une autre devise ?',
          a: 'Non. Le QR code EPC sert aux virements SEPA en euros. Pour d’autres paiements, un QR code vers votre page de paiement convient mieux.',
        },
      ],
    },
  },
};
