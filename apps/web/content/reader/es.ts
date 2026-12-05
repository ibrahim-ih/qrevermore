import type { ReaderPage } from './types.ts';

export const es: ReaderPage = {
  title: 'Lector de QR: ¿caducará este código QR?',
  description:
    'Lee cualquier código QR desde una foto, una captura o la cámara, y comprueba si dejará de funcionar. Gratis, sin subir nada, en tu navegador.',
  h1: 'Lector de códigos QR y prueba de caducidad',
  name: 'Lector de códigos QR',
  intro:
    'Lee un código QR desde una imagen o la cámara, directamente en tu navegador. También te decimos si el código pasa por un servicio de pago y podría dejar de funcionar, y te ayudamos a cambiarlo por uno que nunca caduca.',
  how: {
    title: '¿Cómo leo un código QR desde una imagen?',
    steps: [
      'Elige una foto o una captura del código, suéltala aquí o pégala. En el móvil también puedes usar la cámara.',
      'Mira lo que contiene el código: un enlace, una red wifi, un contacto, un texto…',
      'Revisa el veredicto. Si el código depende de un servicio de QR, crea un código estático que apunte directamente a la dirección final.',
    ],
  },
  expiry: {
    title: '¿Por qué algunos códigos QR dejan de funcionar?',
    paragraphs: [
      'Muchos generadores crean códigos «dinámicos» por defecto. El código impreso no guarda tu dirección: guarda un enlace corto en el dominio del generador, que luego redirige a tu página.',
      'Esa redirección solo funciona mientras la cuenta que la creó siga activa. Cuando termina la prueba gratuita, no se renueva la suscripción o el servicio cierra, el código muestra un error o un anuncio en lugar de tu página, aunque ya esté impreso en tus cartas o folletos.',
      'Un código estático guarda la dirección final en sí mismo. No hay ningún servidor en medio, así que nada puede caducar. Este lector reconoce los dominios cortos de más de 25 servicios de QR dinámicos y acortadores de enlaces.',
    ],
  },
  faq: [
    {
      q: '¿Se sube mi imagen a algún sitio?',
      a: 'No. Tu navegador lee la imagen en tu dispositivo, y la imagen de la cámara nunca sale de él. No se nos envía nada del código, ni a nadie más.',
    },
    {
      q: '¿Cómo sé adónde lleva realmente un código dinámico?',
      a: 'Abre su enlace una vez: el navegador sigue la redirección y muestra la dirección final. Cópiala en el campo bajo el veredicto para crear un código estático.',
    },
    {
      q: '¿Puede caducar un código que apunta a mi propia web?',
      a: 'No. Un código estático que apunta directamente a tu web funciona mientras la web exista, sin cuentas ni suscripciones.',
    },
    {
      q: '¿Por qué el lector no encuentra nada?',
      a: 'Puede que la foto esté borrosa, sea muy pequeña o esté tomada de lado. Prueba con una foto más nítida y cercana, con todo el código en la imagen, o usa la cámara.',
    },
  ],
  home: 'Generador de códigos QR',
  faqTitle: 'Preguntas frecuentes',
};
