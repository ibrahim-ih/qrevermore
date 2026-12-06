import type { TypePagesContent } from './types.ts';

export const es: TypePagesContent = {
  ui: {
    home: 'Generador de códigos QR',
    faqTitle: 'Preguntas frecuentes',
    otherTypes: 'Otros códigos QR que puedes crear',
  },
  pages: {
    url: {
      title: 'Código QR gratis para un enlace o una web',
      description:
        'Convierte cualquier enlace en un código QR que nunca caduca: carta, web, formulario, vídeo. Gratis, sin registro, hecho en tu dispositivo.',
      h1: 'Código QR para un enlace',
      name: 'Código QR de enlace',
      intro:
        'Un código QR de enlace abre una página web en cuanto alguien lo apunta con la cámara del móvil. El enlace va dentro del propio código, así que funciona mientras exista la página.',
      how: {
        title: '¿Cómo creo un código QR para un enlace?',
        steps: [
          'Pega o escribe la dirección de la página. Si no pones https://, lo añadimos.',
          'Revisa la vista previa y, si quieres, cambia los colores o añade tu logo.',
          'Descárgalo en PNG o SVG y luego imprímelo o añádelo a tu diseño.',
        ],
      },
      tips: {
        title: 'Consejos para un enlace que se escanee bien',
        items: [
          'Los enlaces cortos dan códigos más sencillos: quita los parámetros de seguimiento que no necesites.',
          'Prueba el enlace en tu móvil antes de imprimir cientos de copias.',
          'Si la dirección puede cambiar, enlaza a una página que controles y actualiza esa página.',
        ],
      },
      faq: [
        {
          q: '¿Caducará mi código QR de enlace?',
          a: 'No. El enlace va escrito en el código, sin redirección intermedia. Funciona mientras exista la página a la que apunta.',
        },
        {
          q: '¿Puedo cambiar el enlace después de imprimir?',
          a: 'No con un código estático: el enlace forma parte del dibujo. Para cambiarlo más adelante, apunta a una página que controles y actualiza esa página.',
        },
        {
          q: '¿El código QR rastrea a quien lo escanea?',
          a: 'No. Un código estático lo lee el móvil, que abre el enlace directamente. Nadie, ni nosotros, ve quién lo escanea.',
        },
      ],
    },
    text: {
      title: 'Código QR gratis para texto',
      description:
        'Pon un texto en un código QR: un mensaje, un número de serie, instrucciones. Aparece en el móvil sin internet. Gratis, privado, PNG o SVG.',
      h1: 'Código QR para texto',
      name: 'Código QR de texto',
      intro:
        'Un código QR de texto muestra un texto en el móvil que lo escanea, sin necesidad de internet. Va bien para mensajes cortos, códigos, instrucciones o etiquetas.',
      how: {
        title: '¿Cómo pongo texto en un código QR?',
        steps: [
          'Escribe o pega tu texto. Se conservan los saltos de línea.',
          'Mira la vista previa: cuanto más texto, más denso es el código.',
          'Descárgalo en PNG o SVG e imprímelo donde haga falta.',
        ],
      },
      tips: {
        title: 'Consejos para códigos de texto',
        items: [
          'Quédate por debajo de unos cientos de caracteres para que el código sea fácil de escanear.',
          'Para textos largos, publícalos en una web y crea un código de enlace.',
          'Las tildes, el árabe y los emoji funcionan: el texto se guarda en UTF-8.',
        ],
      },
      faq: [
        {
          q: '¿Hace falta internet para leer un código QR de texto?',
          a: 'No. El texto está dentro del código, así que el móvil lo muestra incluso sin conexión.',
        },
        {
          q: '¿Cuánto texto cabe en un código QR?',
          a: 'En teoría, unas 2900 letras, pero el código cuesta de escanear mucho antes. Unos cientos de caracteres es un buen límite para imprimir.',
        },
        {
          q: '¿Se envía mi texto a vuestro servidor?',
          a: 'No. El código se crea en tu navegador y el texto nunca sale de tu dispositivo.',
        },
      ],
    },
    wifi: {
      title: 'Generador gratis de códigos QR de wifi',
      description:
        'Tus invitados se conectan al wifi escaneando un código QR, sin teclear la contraseña. iPhone y Android. Gratis, y la contraseña no sale de tu móvil.',
      h1: 'Código QR de wifi',
      name: 'Código QR de wifi',
      intro:
        'Un código QR de wifi permite a tus invitados conectarse apuntando la cámara, sin deletrear la contraseña. Lo leen tanto la cámara del iPhone como la de Android.',
      how: {
        title: '¿Cómo creo un código QR de wifi?',
        steps: [
          'Escribe el nombre de la red tal como aparece, y su contraseña.',
          'Elige la seguridad: WPA para casi todas las redes de casa y de oficina.',
          'Descarga el código e imprímelo para la nevera, la recepción o la mesa.',
        ],
      },
      tips: {
        title: 'Consejos para un código de wifi que funcione',
        items: [
          'El nombre de la red y la contraseña distinguen mayúsculas: cópialos tal cual.',
          'En un negocio, crea una red de invitados y comparte esa.',
          'Si cambias la contraseña, imprime un código nuevo: el antiguo dejará de funcionar.',
        ],
      },
      faq: [
        {
          q: '¿Es seguro compartir el wifi con un código QR?',
          a: 'Tanto como escribir la contraseña en una tarjeta: cualquiera que lo escanee puede conectarse. Comparte una red de invitados para mantener privada la principal.',
        },
        {
          q: '¿Funciona en iPhone y Android?',
          a: 'Sí. La cámara integrada de iPhone y Android reconoce los códigos de wifi y ofrece conectarse a la red.',
        },
        {
          q: '¿QRevermore ve mi contraseña wifi?',
          a: 'No. El código se crea en tu navegador: tu contraseña nunca sale de tu dispositivo ni nos llega.',
        },
      ],
    },
    vcard: {
      title: 'Código QR vCard gratis para tu contacto',
      description:
        'Comparte tus datos de contacto con un código QR: teléfono, correo, empresa, dirección. El móvil los guarda de un toque. Gratis y privado.',
      h1: 'Código QR de tarjeta de contacto (vCard)',
      name: 'Código QR de contacto',
      intro:
        'Un código QR de contacto contiene una tarjeta de visita digital (vCard). Al escanearlo, el móvil ofrece guardar tu nombre, teléfono, correo y dirección en sus contactos.',
      how: {
        title: '¿Cómo creo un código QR con mis datos de contacto?',
        steps: [
          'Rellena tu nombre y los datos que quieras compartir. Los campos vacíos no se incluyen.',
          'Añade tu logo o tus colores si el código va en una tarjeta de visita.',
          'Descárgalo en SVG para la imprenta o en PNG para la firma del correo.',
        ],
      },
      tips: {
        title: 'Consejos para tarjetas de visita',
        items: [
          'Menos campos dan un código más pequeño: deja lo que la gente necesita de verdad.',
          'Imprímelo con al menos 2 cm de ancho en una tarjeta de visita.',
          'Usa el formato internacional para los teléfonos, como +34 612 34 56 78.',
        ],
      },
      faq: [
        {
          q: '¿Qué pasa cuando alguien escanea mi código QR de contacto?',
          a: 'Su móvil muestra tu tarjeta y ofrece añadirla a los contactos, sin teclear nada.',
        },
        {
          q: '¿Puedo actualizar mis datos más adelante?',
          a: 'Los datos van dentro del código, así que una versión nueva es un código nuevo. Por eso también funciona para siempre.',
        },
        {
          q: '¿Se admiten tildes y nombres no latinos?',
          a: 'Sí. Los nombres en árabe, con tildes o en cualquier escritura se guardan en UTF-8 y se ven bien en los móviles.',
        },
      ],
    },
    email: {
      title: 'Generador gratis de códigos QR de correo',
      description:
        'Crea un código QR que abre un correo nuevo con la dirección, el asunto y el mensaje listos para enviar. Gratis, sin registro, en tu dispositivo.',
      h1: 'Código QR de correo electrónico',
      name: 'Código QR de correo',
      intro:
        'Un código QR de correo abre la app de correo del móvil con un mensaje nuevo ya dirigido y, si quieres, con asunto y texto. Solo falta pulsar enviar.',
      how: {
        title: '¿Cómo creo un código QR de correo?',
        steps: [
          'Escribe la dirección que recibirá los mensajes.',
          'Añade un asunto y un mensaje para ahorrar tecleo (opcional).',
          'Descarga el código y ponlo en tu folleto, cartel o envase.',
        ],
      },
      tips: {
        title: 'Consejos para códigos de correo',
        items: [
          'Un asunto claro como «Reserva de mesa» te ayuda a ordenar las respuestas.',
          'Que el mensaje prellenado sea corto: la persona puede editarlo.',
          'Usa una dirección que mires a menudo, o una propia para la campaña.',
        ],
      },
      faq: [
        {
          q: '¿Qué app de correo se abre al escanear?',
          a: 'La app de correo predeterminada del móvil, como Mail en iPhone o Gmail en Android.',
        },
        {
          q: '¿El correo se envía solo?',
          a: 'No. El mensaje solo queda preparado: la persona decide si lo envía.',
        },
        {
          q: '¿Puedo añadir varios destinatarios?',
          a: 'Este generador usa una sola dirección, que es lo que los móviles gestionan con más fiabilidad.',
        },
      ],
    },
    sms: {
      title: 'Generador gratis de códigos QR de SMS',
      description:
        'Crea un código QR que abre un SMS a tu número con el mensaje ya escrito. Ideal para inscripciones y pedidos. Gratis y privado.',
      h1: 'Código QR de SMS',
      name: 'Código QR de SMS',
      intro:
        'Un código QR de SMS abre la app de mensajes del móvil con tu número y un texto listo. Basta con pulsar enviar para contactarte.',
      how: {
        title: '¿Cómo creo un código QR de SMS?',
        steps: [
          'Escribe el número que recibirá los mensajes.',
          'Escribe el mensaje que enviará la gente, como «Reservar mesa para 2».',
          'Descarga el código e imprímelo donde haga falta.',
        ],
      },
      tips: {
        title: 'Consejos para códigos de SMS',
        items: [
          'Usa el formato internacional para que funcione también con visitantes extranjeros.',
          'Una palabra clave en el mensaje («MENÚ», «INFO») facilita ordenar las respuestas.',
          'Al remitente se le puede cobrar la tarifa habitual de SMS.',
        ],
      },
      faq: [
        {
          q: '¿El SMS se envía automáticamente?',
          a: 'No. El móvil abre el mensaje listo para enviar y la persona elige si lo envía.',
        },
        {
          q: '¿Funciona en iPhone y Android?',
          a: 'Sí. Las dos cámaras reconocen los códigos de SMS y abren la app de mensajes.',
        },
        {
          q: '¿Puedo dejar el mensaje vacío?',
          a: 'Sí. El código abre entonces un mensaje nuevo a tu número.',
        },
      ],
    },
    phone: {
      title: 'Código QR gratis para llamar a un número',
      description:
        'Crea un código QR que llama a tu número con un toque: tiendas, taxis, atención al cliente, carteles. Gratis, sin registro, PNG o SVG.',
      h1: 'Código QR para llamar',
      name: 'Código QR de teléfono',
      intro:
        'Un código QR de teléfono muestra tu número en la pantalla de quien lo escanea, listo para llamar con un toque. Sin teclear, sin equivocarse de cifra.',
      how: {
        title: '¿Cómo creo un código QR que llame a un número?',
        steps: [
          'Escribe el número, a ser posible con el prefijo del país.',
          'Personaliza los colores para que combinen con tu cartel o escaparate.',
          'Descarga el código e imprímelo junto al número.',
        ],
      },
      tips: {
        title: 'Consejos para códigos de llamada',
        items: [
          'Escribe también el número junto al código para quien no use la cámara.',
          'Añade un marco con «Escanea para llamarnos» para que se entienda qué hace el código.',
          'Usa el formato internacional si pueden llamar visitantes de fuera.',
        ],
      },
      faq: [
        {
          q: '¿Al escanear se inicia la llamada enseguida?',
          a: 'No. El móvil muestra el número y pregunta antes de llamar.',
        },
        {
          q: '¿Puedo usar un número fijo?',
          a: 'Sí. Funciona cualquier número al que se pueda llamar, fijo o móvil.',
        },
        {
          q: '¿Seguirá funcionando si cambio de número?',
          a: 'El número va en el código: un número nuevo necesita un código nuevo.',
        },
      ],
    },
    whatsapp: {
      title: 'Generador gratis de códigos QR de WhatsApp',
      description:
        'Crea un código QR que abre un chat de WhatsApp contigo con un mensaje listo para enviar. Para tiendas, restaurantes y autónomos. Gratis.',
      h1: 'Código QR de WhatsApp',
      name: 'Código QR de WhatsApp',
      intro:
        'Un código QR de WhatsApp abre un chat con tu número en WhatsApp, con un primer mensaje ya escrito. Tus clientes te escriben sin guardar tu número.',
      how: {
        title: '¿Cómo creo un código QR de WhatsApp?',
        steps: [
          'Escribe tu número de WhatsApp con el prefijo del país, como +34 612 34 56 78.',
          'Escribe un primer mensaje, como «Hola, quiero hacer un pedido».',
          'Descarga el código para el mostrador, los folletos o las bolsas de reparto.',
        ],
      },
      tips: {
        title: 'Consejos para códigos de WhatsApp',
        items: [
          'El número debe llevar el prefijo del país: los números locales sin prefijo no funcionan.',
          'Un mensaje prellenado te dice dónde encontró el cliente el código.',
          'Usa un número de WhatsApp Business para separar trabajo y vida personal.',
        ],
      },
      faq: [
        {
          q: '¿La persona tiene que guardar mi número?',
          a: 'No. El código abre el chat directamente, sin añadirte a sus contactos.',
        },
        {
          q: '¿Y si no tiene WhatsApp instalado?',
          a: 'El enlace abre una página de WhatsApp que ofrece instalar la app o seguir en el navegador.',
        },
        {
          q: '¿Es una herramienta oficial de WhatsApp?',
          a: 'No. Usa el formato de enlace público wa.me que WhatsApp ofrece para abrir un chat.',
        },
      ],
    },
    location: {
      title: 'Código QR gratis para un lugar en el mapa',
      description:
        'Crea un código QR que abre una dirección o coordenadas GPS en la app de mapas, lista para la ruta. Gratis, funciona en iPhone y Android.',
      h1: 'Código QR de ubicación',
      name: 'Código QR de ubicación',
      intro:
        'Un código QR de ubicación abre un lugar en la app de mapas del móvil, listo para la ruta. Usa una dirección o coordenadas GPS.',
      how: {
        title: '¿Cómo creo un código QR para una ubicación?',
        steps: [
          'Escribe una dirección, el nombre de un lugar o coordenadas como «40.4168, -3.7038».',
          'Deja el enlace de mapas (iPhone y Android) o elige un enlace geo: para Android.',
          'Descarga el código para invitaciones, carteles o albaranes.',
        ],
      },
      tips: {
        title: 'Consejos para códigos de ubicación',
        items: [
          'Las coordenadas son lo más preciso: cópialas de tu app de mapas.',
          'Para un local, añade su nombre a la dirección para que el mapa encuentre el sitio correcto.',
          'Prueba el código una vez: comprueba que el marcador cae en la entrada y no detrás del edificio.',
        ],
      },
      faq: [
        {
          q: '¿Qué app de mapas se abre?',
          a: 'El enlace de mapas abre Google Maps o la app de mapas predeterminada en iPhone y Android.',
        },
        {
          q: '¿Qué es la opción geo:?',
          a: 'Un enlace de ubicación estándar que Android abre en la app de mapas que elija la persona. La cámara del iPhone no lo admite.',
        },
        {
          q: '¿Cómo encuentro las coordenadas de un lugar?',
          a: 'En la mayoría de apps de mapas, mantén pulsado el sitio: aparecen la latitud y la longitud y se pueden copiar.',
        },
      ],
    },
    event: {
      title: 'Código QR gratis para añadir un evento',
      description:
        'Crea un código QR que añade tu evento al calendario del móvil: título, fecha, hora, lugar. Para carteles, invitaciones y entradas. Gratis.',
      h1: 'Código QR de evento de calendario',
      name: 'Código QR de evento',
      intro:
        'Un código QR de evento ofrece añadir tu evento al calendario de quien lo escanea, con su fecha, hora, lugar y detalles. Nadie se olvida de la fecha.',
      how: {
        title: '¿Cómo creo un código QR para un evento?',
        steps: [
          'Ponle nombre al evento, una fecha y hora de inicio y, si quieres, un final.',
          'Añade el lugar y una breve descripción.',
          'Descarga el código para tu cartel, invitación o entrada.',
        ],
      },
      tips: {
        title: 'Consejos para códigos de evento',
        items: [
          'Las horas son locales: el evento aparece a la hora impresa en cada móvil.',
          'Usa «Todo el día» para ferias, vacaciones y festivales.',
          'Que la descripción sea breve: los detalles van en tu web.',
        ],
      },
      faq: [
        {
          q: '¿Funciona con el Calendario de Apple y Google Calendar?',
          a: 'Sí. El código usa el formato estándar iCalendar, que entienden los dos.',
        },
        {
          q: '¿Y las zonas horarias?',
          a: 'La hora es «flotante»: el evento aparece a la hora impresa esté donde esté el móvil, que es lo que quiere decir un cartel.',
        },
        {
          q: '¿Puedo cambiar el evento después de imprimir?',
          a: 'No, los datos van en el código. Imprime un código nuevo si cambia la fecha.',
        },
      ],
    },
    social: {
      title: 'Código QR gratis para Instagram, TikTok y más',
      description:
        'Crea un código QR que abre tu perfil de Instagram, TikTok, Facebook, YouTube, LinkedIn, X o Telegram. Gratis, sin registro y sin caducidad.',
      h1: 'Código QR para redes sociales',
      name: 'Código QR de redes sociales',
      intro:
        'Un código QR de redes sociales abre tu perfil en la app de Instagram, TikTok, Facebook, YouTube, LinkedIn, X o Telegram: te siguen con un escaneo, sin buscar tu nombre.',
      how: {
        title: '¿Cómo creo un código QR para mis redes sociales?',
        steps: [
          'Elige la red y escribe tu nombre de usuario, con o sin @.',
          'Revisa la vista previa y añade el logo de la red o un marco «Síguenos» si quieres.',
          'Descárgalo en PNG, SVG o PDF para tu escaparate, tus folletos o tus envases.',
        ],
      },
      tips: {
        title: 'Consejos para códigos de redes sociales',
        items: [
          'Escanea el código con tu móvil antes de imprimir: debe abrir tu propio perfil.',
          'Si cambias de nombre de usuario, el código antiguo ya no te encuentra: crea uno nuevo.',
          'Un código por red es lo más sencillo. Para varios perfiles, enlaza a una página que los reúna.',
        ],
      },
      faq: [
        {
          q: '¿Caduca un código QR de redes sociales?',
          a: 'No. El código lleva el enlace a tu perfil, sin ningún servicio en medio. Funciona mientras tu perfil exista con ese nombre de usuario.',
        },
        {
          q: '¿Abre la app o la web?',
          a: 'En un móvil con la app instalada, Instagram, TikTok, YouTube y las demás abren el perfil en su app. Si no, se abre en el navegador.',
        },
        {
          q: '¿Sirve para una página, un canal o un grupo?',
          a: 'Sí. Pega el enlace de la página, el canal o el grupo en lugar del nombre de usuario y el código lo abrirá.',
        },
      ],
    },
    review: {
      title: 'Código QR gratis para reseñas de Google',
      description:
        'Consigue más reseñas en Google: un código QR que abre la ventana de reseñas de tu negocio. Gratis, sin registro ni suscripción, sin caducidad.',
      h1: 'Código QR para reseñas de Google',
      name: 'Código QR de reseñas de Google',
      intro:
        'Un código QR de reseñas de Google abre la ventana «Escribir una reseña» de tu negocio en Google, con las estrellas listas para tocar. Tus clientes opinan en segundos, sin buscarte.',
      how: {
        title: '¿Cómo creo un código QR para reseñas de Google?',
        steps: [
          'Busca el ID de lugar (Place ID) de tu negocio con la herramienta de Google, o copia el enlace de reseñas de tu Perfil de Empresa.',
          'Pégalo aquí: la vista previa muestra el código al momento.',
          'Añade un marco «Deja una reseña», descárgalo y ponlo en el mostrador, el ticket o la mesa.',
        ],
      },
      tips: {
        title: 'Consejos para conseguir más reseñas',
        items: [
          'Pide la reseña en el momento justo: en la cuenta, el ticket o la bolsa al pagar.',
          'Escanea tú el código una vez: debe abrir la ventana de reseñas de tu negocio.',
          'Google no permite premiar las reseñas: pídelas sin más y responde a las que recibas.',
        ],
      },
      faq: [
        {
          q: '¿Dónde encuentro mi ID de lugar?',
          a: 'Busca tu negocio en el Place ID Finder de Google: el ID empieza por ChIJ. También puedes usar el enlace «Pedir reseñas» de tu Perfil de Empresa en Google.',
        },
        {
          q: '¿Puede dejar de funcionar el código de reseñas?',
          a: 'No. Lleva el enlace de reseñas oficial de Google, sin redirecciones nuestras ni de nadie. Funciona mientras tu negocio aparezca en Google.',
        },
        {
          q: '¿Los clientes necesitan una cuenta de Google?',
          a: 'Sí, Google pide iniciar sesión para dejar una reseña. La mayoría de los Android y muchos iPhone ya la tienen abierta.',
        },
      ],
    },
    sepa: {
      title: 'Código QR de pago SEPA gratis (EPC)',
      description:
        'Crea un código QR EPC para transferencias SEPA: la app del banco rellena el IBAN, el nombre, el importe y el concepto. Gratis, privado, no caduca.',
      h1: 'Código QR para un pago SEPA',
      name: 'Código QR de pago SEPA',
      intro:
        'Un código QR de pago SEPA (estándar EPC, también llamado GiroCode) rellena una transferencia en la app del banco de quien paga: tu nombre, tu IBAN, el importe y el concepto. Nadie copia un IBAN a mano.',
      how: {
        title: '¿Cómo creo un código QR para una transferencia?',
        steps: [
          'Escribe el nombre del beneficiario y el IBAN. El IBAN se comprueba mientras escribes.',
          'Añade el importe y una referencia si los sabes, o déjalos para quien paga.',
          'Descarga el código y ponlo en tu factura, tu campaña de donativos o tu puerta.',
        ],
      },
      tips: {
        title: 'Consejos para códigos de pago',
        items: [
          'Pruébalo con tu propia app bancaria antes de imprimirlo en las facturas.',
          'Muchas apps bancarias de Alemania, Austria, Países Bajos y Bélgica lo leen; en otros países depende del banco.',
          'Deja el importe vacío para donativos, así cada cual elige cuánto da.',
        ],
      },
      faq: [
        {
          q: '¿Es seguro un código QR SEPA?',
          a: 'Escanearlo no paga nada: solo rellena la transferencia, que quien paga revisa y confirma en su app bancaria. Tu IBAN se queda en tu dispositivo mientras creas el código.',
        },
        {
          q: '¿Qué bancos leen el código QR EPC?',
          a: 'Es un estándar del Consejo Europeo de Pagos. La mayoría de las apps bancarias de Alemania, Austria, Países Bajos, Bélgica y Finlandia lo leen, y cada año se suman más bancos.',
        },
        {
          q: '¿Sirve para pagos en otra moneda?',
          a: 'No. El código QR EPC es para transferencias SEPA en euros. Para otros pagos, va mejor un código con el enlace a tu página de pago.',
        },
      ],
    },
  },
};
