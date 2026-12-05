import type { ReaderPage } from './types.ts';

export const fr: ReaderPage = {
  title: 'Lecteur de QR code : ce QR va-t-il expirer ?',
  description:
    'Lisez un QR code depuis une photo, une capture d’écran ou la caméra, et voyez s’il risque de cesser de fonctionner. Gratuit, rien n’est envoyé.',
  h1: 'Lecteur de QR code et test d’expiration',
  name: 'Lecteur de QR code',
  intro:
    'Lisez un QR code depuis une image ou la caméra, directement dans votre navigateur. Nous vous disons aussi si le code passe par un service payant et peut cesser de fonctionner, et vous aidons à le remplacer par un code qui n’expire jamais.',
  how: {
    title: 'Comment lire un QR code depuis une image ?',
    steps: [
      'Choisissez une photo ou une capture d’écran du code, déposez-la ici ou collez-la. Sur téléphone, vous pouvez aussi utiliser la caméra.',
      'Lisez ce que contient le code : un lien, un réseau Wi-Fi, un contact, un texte…',
      'Regardez le verdict. Si le code dépend d’un service de QR codes, créez un code statique qui pointe directement vers l’adresse finale.',
    ],
  },
  expiry: {
    title: 'Pourquoi certains QR codes cessent-ils de fonctionner ?',
    paragraphs: [
      'Beaucoup de générateurs créent des codes « dynamiques » par défaut. Le code imprimé ne contient pas votre adresse : il contient un lien court sur le domaine du générateur, qui redirige ensuite vers votre page.',
      'Cette redirection ne marche que tant que le compte qui l’a créée est actif. À la fin de l’essai gratuit, si l’abonnement n’est pas renouvelé ou si le service ferme, le code affiche une erreur ou une publicité à la place de votre page, alors qu’il est déjà imprimé sur vos menus ou vos flyers.',
      'Un code statique contient l’adresse finale elle-même. Aucun serveur n’est au milieu, donc rien ne peut expirer. Ce lecteur reconnaît les domaines courts de plus de 25 services de QR codes dynamiques et raccourcisseurs de liens.',
    ],
  },
  faq: [
    {
      q: 'Mon image est-elle envoyée quelque part ?',
      a: 'Non. L’image est lue par votre navigateur, sur votre appareil, et l’image de la caméra n’en sort jamais. Rien du code ne nous est envoyé, ni à personne d’autre.',
    },
    {
      q: 'Comment savoir où mène vraiment un code dynamique ?',
      a: 'Ouvrez son lien une fois : votre navigateur suit la redirection et affiche l’adresse finale. Copiez-la dans le champ sous le verdict pour créer un code statique.',
    },
    {
      q: 'Un code qui pointe vers mon propre site peut-il expirer ?',
      a: 'Non. Un code statique qui pointe directement vers votre site fonctionne aussi longtemps que le site existe, sans compte ni abonnement.',
    },
    {
      q: 'Pourquoi le lecteur ne trouve-t-il rien ?',
      a: 'La photo est peut-être floue, trop petite ou prise de biais. Essayez une photo plus nette, plus près du code, avec le code entier dans l’image, ou utilisez la caméra.',
    },
  ],
  home: 'Générateur de QR code',
  faqTitle: 'Questions fréquentes',
};
