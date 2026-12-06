import type { GuidesContent } from './types.ts';

export const es: GuidesContent = {
  ui: {
    title: 'Guías sobre códigos QR',
    description:
      'Guías breves y prácticas: a qué tamaño imprimir un código QR, qué colores se escanean, estático o dinámico, y cómo compartir el wifi.',
    intro: 'Respuestas breves a lo que la gente se pregunta antes de imprimir un código QR.',
  },
  guides: {
    'print-size': {
      title: '¿A qué tamaño imprimir un código QR?',
      description:
        'La regla del 10 a 1: un código QR debe medir al menos una décima parte de la distancia de escaneo. Tamaños para tarjetas, cartas, carteles y rótulos.',
      h1: '¿A qué tamaño hay que imprimir un código QR?',
      intro:
        'El código debe medir al menos una décima parte de la distancia desde la que se escanea: 2 cm en una tarjeta que se sostiene en la mano, 10 cm en un cartel leído a 1 m y 30 cm en un rótulo a 3 m.',
      sections: [
        {
          title: '¿Qué es la regla del 10 a 1?',
          paragraphs: [
            'La cámara del móvil lee bien un código QR cuando su ancho es más o menos una décima parte de la distancia entre el móvil y el código. El doble de distancia pide el doble de tamaño.',
          ],
          list: [
            'Tarjeta de visita o etiqueta, en la mano (20 cm): 2 cm.',
            'Soporte de mesa o carta (30 a 50 cm): de 3 a 5 cm.',
            'Folleto o cartel a la distancia del brazo (1 m): 10 cm.',
            'Escaparate o rótulo (3 m): 30 cm.',
          ],
        },
        {
          title: '¿Cambia el contenido el tamaño necesario?',
          paragraphs: [
            'Sí. Cuanto más contiene el código, más puntos tiene y más pequeño es cada punto a igual tamaño. Un enlace corto da un código sencillo; una tarjeta de contacto completa, uno denso. Para códigos densos, añade entre un 30 y un 50 % a los tamaños de arriba.',
          ],
        },
        {
          title: '¿Cuánto margen blanco necesita un código QR?',
          paragraphs: [
            'Deja un margen vacío de al menos cuatro puntos alrededor del código, en un color claro. Sin él, la cámara encuentra mal los bordes. QRevermore lo añade por defecto: no lo recortes en tu diseño.',
          ],
        },
        {
          title: '¿PNG o SVG para imprimir?',
          paragraphs: [
            'El SVG se ve nítido a cualquier tamaño y es lo que prefieren las imprentas. Si usas PNG, descárgalo a 2048 o 4096 píxeles para formatos grandes y nunca amplíes una imagen pequeña.',
          ],
        },
      ],
      cta: { type: 'url', label: 'Crear un código QR' },
    },
    colors: {
      title: 'Colores de código QR que se escanean',
      description:
        'Qué colores usar en un código QR: puntos oscuros sobre fondo claro, suficiente contraste y cuidado con el logo. Cómo personalizarlo sin romperlo.',
      h1: '¿Qué colores puede tener un código QR?',
      intro:
        'Cualquier color sirve si los puntos son claramente más oscuros que el fondo. Busca un contraste de al menos 4,5 a 1, mantén el fondo claro y prueba el código antes de imprimir.',
      sections: [
        {
          title: '¿Por qué los puntos deben ser más oscuros que el fondo?',
          paragraphs: [
            'Los lectores buscan módulos oscuros sobre fondo claro. Muchos móviles leen también códigos invertidos (puntos claros sobre fondo oscuro), pero algunos lectores y apps antiguos no: es una apuesta arriesgada para imprimir.',
          ],
        },
        {
          title: '¿Cuánto contraste es suficiente?',
          paragraphs: [
            'Un contraste de 4,5:1 o más es seguro. Azul marino, verde oscuro, burdeos o morado intenso sobre blanco pasan; los puntos amarillos, gris claro o pastel, no. QRevermore muestra el contraste y te avisa por debajo del nivel seguro.',
          ],
          list: [
            'Bien: #111827 sobre blanco (17:1), #064e3b sobre blanco (10:1).',
            'Arriesgado: #9ca3af sobre blanco (2,5:1), colores pastel sobre crema.',
          ],
        },
        {
          title: '¿Puedo añadir mi logo?',
          paragraphs: [
            'Sí, hasta un 30 % del ancho del código. El logo tapa algunos puntos: usa la máxima corrección de errores (H), que QRevermore activa sola al añadir un logo. Una placa blanca detrás del logo ayuda a leerlo.',
          ],
        },
        {
          title: '¿Qué más estropea un código personalizado?',
          paragraphs: [
            'Las imágenes de fondo recargadas, los degradados que se aclaran demasiado por un lado y las esquinas (los tres cuadrados grandes) en un color pálido. Comprueba que el código se escanea tras cada cambio: QRevermore lo lee en tu dispositivo y propone un arreglo si hace falta.',
          ],
        },
      ],
      cta: { type: 'url', label: 'Diseñar un código QR' },
    },
    'static-vs-dynamic': {
      title: 'Código QR estático o dinámico: ¿cuál elegir?',
      description:
        'Un código QR estático contiene la información y nunca caduca. Uno dinámico pasa por un servicio y puede dejar de funcionar. Cuándo usar cada uno.',
      h1: 'Código QR estático o dinámico: ¿qué diferencia hay?',
      intro:
        'Un código QR estático contiene la información y funciona para siempre. Uno dinámico contiene un enlace corto a un servicio que redirige: puedes cambiar el destino, pero el código solo funciona mientras exista el servicio.',
      sections: [
        {
          title: '¿Qué es un código QR estático?',
          paragraphs: [
            'El enlace, el texto o los datos del wifi van escritos en el dibujo. Ningún servidor interviene al escanear: nada puede caducar, pausarse ni rastrear el escaneo. Para cambiar el contenido, se crea un código nuevo.',
          ],
        },
        {
          title: '¿Qué es un código QR dinámico?',
          paragraphs: [
            'El código apunta a una dirección corta de un servicio de códigos QR, que reenvía a tu enlace real. Puedes cambiar el destino después de imprimir y contar los escaneos. Pero si termina la suscripción o cierra el servicio, todos los códigos impresos dejan de funcionar.',
          ],
        },
        {
          title: '¿Por qué algunos códigos QR «gratis» dejan de funcionar?',
          paragraphs: [
            'Muchos generadores crean códigos dinámicos por defecto, gratis durante una prueba. Al terminar la prueba, la redirección se corta o muestra un anuncio hasta que pagas. Restaurantes y tiendas suelen descubrirlo tras imprimir cientos de copias.',
          ],
        },
        {
          title: '¿Cuál debo usar?',
          paragraphs: [
            'Elige estático cuando el contenido no va a cambiar: wifi, tarjeta de contacto, una carta en una web que controlas, una dirección. Elige dinámico solo si de verdad necesitas cambiar el destino o contar escaneos, con un servicio que nunca tome como rehenes tus códigos impresos.',
          ],
          list: [
            'Truco: para tener la flexibilidad de un código dinámico con uno estático, enlaza a una página de tu propia web y actualiza esa página.',
          ],
        },
      ],
      cta: { type: 'url', label: 'Crear un código QR estático' },
    },
    'wifi-security': {
      title: '¿Es seguro un código QR de wifi?',
      description:
        'Un código QR de wifi contiene tu contraseña tal cual. Quién puede leerla, por qué una red de invitados es más segura y qué hacer al cambiar la contraseña.',
      h1: '¿Es seguro compartir el wifi con un código QR?',
      intro:
        'Un código QR de wifi es tan seguro como una contraseña escrita en una tarjeta: quien lo escanee o le haga una foto puede conectarse. Comparte una red de invitados, pon el código donde solo lo vean tus invitados y vuelve a imprimirlo si cambias la contraseña.',
      sections: [
        {
          title: '¿Qué contiene un código QR de wifi?',
          paragraphs: [
            'El nombre de la red, el tipo de seguridad y la contraseña, sin cifrar. Cualquier lector de códigos QR los muestra: trata el código como la propia contraseña.',
          ],
        },
        {
          title: '¿Cómo comparto el wifi de forma segura?',
          paragraphs: ['Unos cuantos hábitos mantienen privada tu red principal:'],
          list: [
            'Crea una red de invitados en tu router y comparte solo esa.',
            'Usa seguridad WPA2 o WPA3 con una contraseña larga.',
            'Pon el código dentro del local, no en el escaparate ni en internet.',
            'Cambia de vez en cuando la contraseña de invitados e imprime un código nuevo.',
          ],
        },
        {
          title: '¿Una red oculta es más segura?',
          paragraphs: [
            'No mucho. Una red oculta emite lo suficiente para que la encuentre quien la busque. El código puede conectarse igualmente: QRevermore tiene la opción «Red oculta» para eso.',
          ],
        },
        {
          title: '¿QRevermore ve mi contraseña wifi?',
          paragraphs: [
            'No. El código se crea en tu navegador y no se envía nada a ningún servidor. El enlace de diseño que puedes copiar tampoco incluye la contraseña: compartir un enlace nunca comparte tu wifi.',
          ],
        },
      ],
      cta: { type: 'wifi', label: 'Crear un código QR de wifi' },
    },
    'qr-code-not-working': {
      title: '¿Por qué mi código QR dejó de funcionar?',
      description:
        'Un código QR que deja de funcionar solía ser dinámico: su servicio cortó la redirección. Cómo comprobar el tuyo y cambiarlo por uno que nunca caduca.',
      h1: '¿Por qué mi código QR dejó de funcionar?',
      intro:
        'Lo más habitual es que el código fuera dinámico: pasaba por un servicio de códigos QR que redirigía a tu página, y la redirección se cortó al terminar la prueba o la suscripción. Un código estático contiene el enlace en sí: nadie puede apagarlo.',
      sections: [
        {
          title: '¿Mi código era dinámico?',
          paragraphs: [
            'Escanéalo, o abre una foto en un lector de códigos QR, y mira la dirección antes de abrirla. Si empieza por el dominio de un servicio de QR o de un acortador en lugar del de tu web, cada escaneo depende de ese servicio.',
          ],
          list: [
            'Un código dinámico muestra una dirección corta en el dominio de otro.',
            'Un código estático muestra tu propia dirección, o directamente la red Wi-Fi, el contacto o el texto.',
          ],
        },
        {
          title: '¿Qué más puede impedir que funcione?',
          paragraphs: [
            'Si la dirección es correcta, el problema está en la página o en la impresión.',
          ],
          list: [
            'La página se movió o se borró: el código sigue abriendo la dirección antigua.',
            'El código es demasiado pequeño para la distancia de escaneo.',
            'Poco contraste, un margen recortado o un logo que tapa demasiado.',
          ],
        },
        {
          title: '¿Cómo lo arreglo sin reimprimir todo?',
          paragraphs: [
            'Si aún controlas la dirección del código, redirígela a la página correcta. Si el código pasa por un servicio que ya no pagas, no se puede cambiar: crea un código estático con la dirección final y sustituye las impresiones, empezando por las más escaneadas.',
          ],
        },
        {
          title: '¿Cómo me aseguro de que el nuevo dure?',
          paragraphs: [
            'Hazlo estático, hacia una dirección tuya, y pruébalo antes de imprimir: QRevermore lee cada código en tu dispositivo y puede simular un escaneo de lejos, borroso o dañado.',
          ],
        },
      ],
      cta: {
        type: 'url',
        label: 'Crear un código estático de reemplazo',
      },
    },
    'restaurant-menu-qr-code': {
      title: 'Código QR para el menú de un restaurante',
      description:
        'Publica tu menú, crea un código QR gratis que nunca caduca, imprímelo en un expositor de mesa y pruébalo. Paso a paso, con tamaños y consejos.',
      h1: '¿Cómo hago un código QR para el menú de mi restaurante?',
      intro:
        'Publica el menú (una página de tu web o un PDF que alojes), crea un código QR estático con su dirección, imprímelo en un expositor de mesa de al menos 3 cm y escanéalo una vez desde una silla antes de imprimir el resto.',
      sections: [
        {
          title: '¿Dónde debe estar el menú?',
          paragraphs: [
            'En una dirección que controles: una página de tu web o un PDF en tu propio almacenamiento con un enlace estable. Así puedes cambiar el menú sin tocar el código, que funciona mientras exista la dirección.',
          ],
        },
        {
          title: '¿Cómo debe verse el código?',
          paragraphs: [
            'Puntos oscuros sobre fondo claro, tus colores en el marco y una llamada a la acción como «Escanea para ver el menú». La plantilla Restaurante de QRevermore lo hace en un clic, y el texto bajo el código muestra la dirección para quien no pueda escanear.',
          ],
        },
        {
          title: '¿De qué tamaño imprimirlo?',
          paragraphs: [
            'Una mesa se escanea a 30–50 cm, así que el código necesita 3 a 5 cm. Un expositor doblado lo muestra a ambos lados de la mesa; una pegatina de escaparate leída desde la calle necesita 15 cm o más.',
          ],
          list: [
            'Expositor o carta: 3–5 cm.',
            'Mostrador o cartel de pared: 10 cm.',
            'Escaparate: 15–30 cm.',
          ],
        },
        {
          title: '¿Qué compruebo antes de imprimir?',
          paragraphs: [
            'Escanea una prueba con dos teléfonos distintos, con la luz del restaurante. La sala oscura es la trampa habitual: mantén un buen contraste y evita plastificados brillantes, que reflejan.',
          ],
        },
      ],
      cta: {
        type: 'url',
        label: 'Crear un QR para el menú',
      },
    },
    'qr-code-with-logo': {
      title: 'Cómo hacer un código QR con logo',
      description:
        'Añade un logo a un código QR sin romperlo: menos del 30 % del ancho, corrección de errores alta, un fondo claro y una prueba. Gratis y privado.',
      h1: '¿Cómo añado un logo a un código QR?',
      intro:
        'Mantén el logo por debajo del 30 % del ancho del código, sube la corrección de errores a H, pon un fondo claro detrás y comprueba que sigue escaneándose. QRevermore ajusta la corrección y hace la comprobación por ti.',
      sections: [
        {
          title: '¿Por qué un QR puede perder puntos y seguir funcionando?',
          paragraphs: [
            'Los códigos QR llevan datos redundantes, la corrección de errores. En el nivel H puede faltar hasta un 30 % del código y el lector reconstruye el contenido. El logo usa parte de ese margen, por eso debe ser pequeño.',
          ],
        },
        {
          title: '¿Dónde va el logo?',
          paragraphs: [
            'En el centro. Nunca tapes los tres cuadrados grandes de las esquinas, que el lector usa para encontrar el código, y deja vacío el margen alrededor.',
          ],
        },
        {
          title: '¿Qué archivo de logo funciona mejor?',
          paragraphs: [
            'Una versión cuadrada, simple y legible en pequeño: un símbolo o iniciales mejor que el nombre completo. Un SVG o un PNG con fondo transparente da el resultado más nítido al imprimir.',
          ],
        },
        {
          title: '¿Cómo sé que sigue escaneándose?',
          paragraphs: [
            'Pruébalo antes de imprimir. QRevermore lee el código en tu dispositivo tras cada cambio, y su prueba de robustez simula un escaneo de lejos, borroso, con poca luz o dañado. Si le cuesta, reduce el logo o acorta el contenido.',
          ],
        },
      ],
      cta: {
        type: 'url',
        label: 'Añadir un logo a un código QR',
      },
    },
  },
};
