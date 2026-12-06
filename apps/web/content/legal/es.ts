import type { LegalContent } from './types.ts';

const es: LegalContent = {
  privacy: {
    title: 'Política de privacidad',
    description:
      'Qué hace {name} con tus datos: los códigos QR se crean en tu dispositivo, nada de lo que escribes nos llega, cookies de medición solo si las aceptas.',
    intro:
      '{name} no tiene cuentas, no pide ningún correo electrónico y no vende nada. Esta página explica exactamente qué ocurre con lo que introduces y con los pocos datos que el servicio necesita para funcionar. {name} es un proyecto de código abierto personal y sin ánimo de lucro; su código es público en {repo}.',
    sections: [
      {
        heading: 'Lo que introduces en la herramienta',
        body: [
          'La herramienta funciona en tu navegador: lo que escribes o abres se procesa en tu dispositivo y nunca se nos envía, salvo que elijas una función que indique que usa nuestro servidor.',
          'Cuando usas una función de servidor, lo que introduces viaja por una conexión cifrada hasta nuestro servidor, se procesa al momento y:',
          {
            list: [
              'el resultado se borra en {ttl} minutos como máximo, y la herramienta lo borra en cuanto te lo ha mostrado;',
              'los trabajos se guardan con identificadores aleatorios, nunca vinculados a ti, y nadie los mira;',
              'lo que introduces solo se usa para lo que pediste: ni análisis, ni entrenamiento, ni cesión.',
            ],
          },
        ],
      },
      {
        heading: 'Datos necesarios para el servicio',
        body: [
          'Para proteger el servidor frente a abusos, tu dirección IP se usa en memoria durante un minuto para limitar el número de peticiones. El límite gratuito de {quota} trabajos de servidor al día se cuenta con un hash de tu IP mezclado con un secreto que cambia cada día, así que no permite identificarte ni enlazar un día con otro.',
          'Los registros del servidor anotan errores y eventos técnicos. Nunca contienen lo que introdujiste, enlaces de descarga ni tu dirección IP.',
        ],
      },
      {
        heading: 'Cookies y almacenamiento en tu navegador',
        body: [
          '{name} usa una cookie funcional, NEXT_LOCALE, solo si eliges un idioma con el botón de idioma; recuerda esa elección durante un año. Las cookies de Google Analytics (_ga y _ga_…) solo se guardan si las aceptas en el aviso que aparece en tu primera visita, y duran 13 meses como máximo. Rechazarlas es tan fácil como aceptarlas y no cambia nada en la herramienta. Tu respuesta se guarda en tu navegador durante seis meses y puedes cambiarla cuando quieras con «Configurar cookies», al pie de cada página. No hay cookies publicitarias.',
          'Tu navegador también guarda tu tema claro u oscuro, solo en tu dispositivo. Puedes borrarlo cuando quieras desde los ajustes del navegador. También guarda los 10 últimos códigos que descargas, para que puedas volver a abrirlos; nunca salen de tu dispositivo y el botón «Borrar el historial» los elimina. Los estilos que guardas en «Mis estilos» también se guardan ahí, y puedes eliminar cada uno.',
          'Cuando copias el enlace de un diseño, el contenido y el estilo se escriben después del # de la dirección. Los navegadores nunca envían esa parte a ningún servidor, y el enlace deja fuera las contraseñas wifi y los logos.',
        ],
      },
      {
        heading: 'Medición de audiencia e informes de errores',
        body: [
          'Contamos las visitas con Cloudflare Web Analytics, que no usa cookies, no guarda direcciones IP y solo nos da cifras agregadas. Si lo aceptas, Google Analytics mide también cómo se usa el sitio: páginas vistas, de dónde llegan los visitantes y algunos eventos: el tipo de código elegido, una descarga (con su formato, si lleva logo y el estilo usado), un código que quizá no se escanee (con el motivo) y un cambio de idioma. Las señales de Google y la personalización de anuncios están desactivadas, los datos se conservan 14 meses y Google puede tratarlos en Estados Unidos en el marco del Data Privacy Framework UE–EE. UU. El contenido de tus códigos, tu logo y la parte de la dirección después del # no se envían nunca.',
          'Cuando el sitio o el servidor encuentra un error, se puede enviar un informe técnico (el error, la página, la versión del navegador) a nuestro servicio de seguimiento de errores para poder corregirlo. Estos informes no contienen nada de lo que introdujiste ni direcciones IP.',
        ],
      },
      {
        heading: 'Proveedores',
        body: [
          'Estas empresas tratan datos por cuenta nuestra, solo para prestar el servicio. La tabla siguiente los enumera con el país donde se tratan los datos.',
        ],
        processors: true,
      },
      {
        heading: 'Base legal y tus derechos',
        body: [
          'Según el RGPD, los trabajos de servidor se basan en tu solicitud (tú los inicias), Google Analytics en tu consentimiento, que puedes retirar en cualquier momento, y la protección contra abusos, el recuento de visitas y los informes de errores en nuestro interés legítimo en ofrecer un servicio fiable.',
          'Como no guardamos cuentas ni perfiles, normalmente no tenemos nada que te identifique. Aun así tienes derecho de acceso, rectificación, supresión y oposición: escribe a {email}. También puedes reclamar ante tu autoridad de protección de datos (en Francia, la CNIL).',
        ],
      },
      {
        heading: 'Cambios',
        body: [
          'Si esta política cambia, la nueva versión se publica aquí con su fecha. Última actualización: {updated}.',
        ],
      },
    ],
  },
  terms: {
    title: 'Condiciones de uso',
    description:
      'Las reglas de {name}: un generador de códigos QR gratis y sin cuenta, tus derechos sobre tus códigos, un uso justo y nuestros límites.',
    intro:
      '{name} es un generador de códigos QR gratis en línea, sin cuenta ni suscripción. Al usarlo aceptas estas condiciones, que hemos querido que sean sencillas.',
    sections: [
      {
        heading: 'El servicio',
        body: [
          '{name} funciona en tu navegador, y algunas funciones opcionales usan nuestro servidor. Es gratuito, sin registro, sin publicidad ni opciones de pago.',
          'Las funciones de servidor están limitadas a {quota} trabajos al día por conexión. Lo que se ejecuta en tu navegador no tiene límite.',
        ],
      },
      {
        heading: 'Tus contenidos',
        body: [
          'Conservas todos los derechos sobre lo que introduces en la herramienta y no reclamamos ninguno. Eres responsable de tener derecho a usarlo. Los resultados de los trabajos de servidor se borran como describe la política de privacidad, en {ttl} minutos como máximo: guarda tus propias copias.',
        ],
      },
      {
        heading: 'Uso justo',
        body: [
          'Por favor, no:',
          {
            list: [
              'proceses contenido ilegal o que vulnere derechos de terceros;',
              'crear códigos que lleven a estafas, software malicioso, phishing u otros contenidos dañinos;',
              'intentes saltarte los límites, sobrecargar el servidor o automatizar peticiones a gran escala;',
              'ataques el servicio, su seguridad o los datos de otras personas.',
            ],
          },
          'Podemos bloquear sin aviso el acceso de una conexión que incumpla estas reglas.',
        ],
      },
      {
        heading: 'Sin garantía',
        body: [
          'Hacemos lo posible por dar resultados exactos y fiables, pero el servicio se ofrece tal cual, sin garantía de disponibilidad ni de resultados.',
          'Cada código se lee en tu dispositivo antes de descargarlo, pero los móviles y las apps de lectura varían: prueba tu código en varios móviles antes de imprimirlo en cantidad.',
          'En la medida en que lo permita la ley, no respondemos de daños indirectos, pérdidas de datos o lucro cesante derivados del uso del servicio. Nada en estas condiciones limita tus derechos como consumidor.',
        ],
      },
      {
        heading: 'Código abierto',
        body: [
          '{name} es un proyecto de código abierto personal y sin ánimo de lucro, llevado por un particular y no por una empresa. Su código fuente se publica con licencia MIT en {repo}: cualquiera puede ver cómo funciona. El nombre y el logotipo de {name} no están cubiertos por esa licencia.',
        ],
      },
      {
        heading: 'Cambios y ley aplicable',
        body: [
          'Estas condiciones pueden cambiar; la versión publicada aquí se aplica desde su fecha. Última actualización: {updated}. Se rigen por la ley francesa. Para cualquier pregunta, escribe a {email}.',
        ],
      },
    ],
  },
  local: {
    privacy: {
      '0': [
        'Los códigos QR se crean por completo en tu navegador. Los enlaces, textos, contraseñas wifi, datos de contacto y logos que introduces se procesan en tu dispositivo y nunca nos llegan. Los logos también se convierten en imagen en tu dispositivo. No se sube nada, así que no tenemos nada que guardar, mirar ni borrar.',
        'Los códigos son estáticos: lo que introduces va dentro del propio código, sin redirección. Escanear tus códigos nunca pasa por nosotros y no vemos quién los escanea.',
        'Las funciones que necesitarían un servidor (códigos editables después de imprimir, estadísticas de escaneo) se anuncian como próximas, y mientras tanto no se envía nada a ningún sitio.',
      ],
      '1': [
        '{name} no tiene ningún servidor que reciba lo que introduces. Como cualquier sitio web, las páginas las entrega nuestro proveedor de alojamiento y su red, que tratan datos técnicos como tu dirección IP solo para servir las páginas y protegerlas de ataques.',
      ],
      '5': [
        'Según el RGPD, Google Analytics se basa en tu consentimiento, que puedes retirar en cualquier momento con «Configurar cookies»; el recuento de visitas y los informes de errores se basan en nuestro interés legítimo en ofrecer un servicio fiable. Nunca tratamos lo que introduces en la herramienta.',
        'Como no guardamos cuentas ni perfiles, no tenemos nada que te identifique. Aun así tienes derecho de acceso, rectificación, supresión y oposición: escribe a {email}. También puedes reclamar ante tu autoridad de protección de datos (en Francia, la CNIL).',
      ],
    },
    terms: {
      '0': [
        '{name} crea códigos QR en tu navegador. Se ofrece gratis, sin registro, publicidad, marca de agua ni opciones de pago, y sin límites.',
        'Pronto llegarán los códigos editables después de imprimir y las estadísticas de escaneo.',
      ],
      '1': [
        'Conservas todos los derechos sobre lo que introduces en la herramienta y no reclamamos ninguno. Eres responsable de tener derecho a usarlo. Tus contenidos se quedan en tu dispositivo: nunca los recibimos.',
      ],
    },
  },
};

export default es;
