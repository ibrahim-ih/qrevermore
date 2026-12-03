import type { TypePagesContent } from './types.ts';

export const pt: TypePagesContent = {
  ui: {
    home: 'Gerador de código QR',
    faqTitle: 'Perguntas frequentes',
    otherTypes: 'Outros códigos QR que você pode criar',
  },
  pages: {
    url: {
      title: 'Código QR grátis para um link ou site',
      description:
        'Transforme qualquer link em um código QR que nunca expira: cardápio, site, formulário, vídeo. Grátis, sem cadastro, feito no seu dispositivo.',
      h1: 'Código QR para um link',
      name: 'Código QR de link',
      intro:
        'Um código QR de link abre uma página da web quando alguém aponta a câmera do celular para ele. O link fica dentro do próprio código e funciona enquanto a página existir.',
      how: {
        title: 'Como faço um código QR para um link?',
        steps: [
          'Cole ou digite o endereço da página. Se faltar https://, nós adicionamos.',
          'Confira a prévia e, se quiser, mude as cores ou adicione seu logo.',
          'Baixe em PNG ou SVG e depois imprima ou coloque no seu layout.',
        ],
      },
      tips: {
        title: 'Dicas para um link que lê bem',
        items: [
          'Links curtos geram códigos mais simples: tire parâmetros de rastreamento desnecessários.',
          'Teste o link no seu celular antes de imprimir centenas de cópias.',
          'Se o endereço puder mudar, aponte para uma página sua e atualize essa página.',
        ],
      },
      faq: [
        {
          q: 'Meu código QR de link vai expirar?',
          a: 'Não. O link está escrito no código, sem redirecionamento no meio. Ele funciona enquanto a página de destino existir.',
        },
        {
          q: 'Posso mudar o link depois de imprimir?',
          a: 'Não com um código estático: o link faz parte do desenho. Para mudar depois, aponte para uma página sua e atualize essa página.',
        },
        {
          q: 'O código QR rastreia quem o lê?',
          a: 'Não. Um código estático é lido pelo celular, que abre o link diretamente. Ninguém, nem nós, vê quem o lê.',
        },
      ],
    },
    text: {
      title: 'Código QR grátis para texto',
      description:
        'Coloque um texto em um código QR: mensagem, número de série, instruções. Ele aparece no celular mesmo sem internet. Grátis, privado, PNG ou SVG.',
      h1: 'Código QR para texto',
      name: 'Código QR de texto',
      intro:
        'Um código QR de texto mostra um texto no celular que o lê, sem precisar de internet. Bom para mensagens curtas, códigos, instruções ou etiquetas.',
      how: {
        title: 'Como coloco texto em um código QR?',
        steps: [
          'Digite ou cole seu texto. As quebras de linha são mantidas.',
          'Veja a prévia: quanto mais texto, mais denso fica o código.',
          'Baixe em PNG ou SVG e imprima onde for preciso.',
        ],
      },
      tips: {
        title: 'Dicas para códigos de texto',
        items: [
          'Fique abaixo de algumas centenas de caracteres para o código continuar fácil de ler.',
          'Para textos longos, publique numa página e faça um código de link.',
          'Acentos, árabe e emoji funcionam: o texto é salvo em UTF-8.',
        ],
      },
      faq: [
        {
          q: 'É preciso internet para ler um código QR de texto?',
          a: 'Não. O texto está dentro do código, então o celular mostra mesmo offline.',
        },
        {
          q: 'Quanto texto cabe em um código QR?',
          a: 'Cerca de 2.900 letras em teoria, mas o código fica difícil de ler bem antes disso. Algumas centenas de caracteres é um bom limite para impressão.',
        },
        {
          q: 'Meu texto é enviado para o servidor de vocês?',
          a: 'Não. O código é criado no seu navegador e o texto nunca sai do seu dispositivo.',
        },
      ],
    },
    wifi: {
      title: 'Gerador grátis de código QR de Wi-Fi',
      description:
        'Seus convidados entram no Wi-Fi lendo um código QR, sem digitar a senha. iPhone e Android. Grátis, e a senha nunca sai do seu dispositivo.',
      h1: 'Código QR de Wi-Fi',
      name: 'Código QR de Wi-Fi',
      intro:
        'Um código QR de Wi-Fi deixa seus convidados entrarem na rede apontando a câmera, sem soletrar a senha. As câmeras do iPhone e do Android leem esse código.',
      how: {
        title: 'Como faço um código QR de Wi-Fi?',
        steps: [
          'Digite o nome da rede exatamente como aparece, e a senha.',
          'Escolha a segurança: WPA para quase todas as redes de casa e escritório.',
          'Baixe o código e imprima para a geladeira, a recepção ou a mesa.',
        ],
      },
      tips: {
        title: 'Dicas para um código de Wi-Fi que funciona',
        items: [
          'Nome da rede e senha diferenciam maiúsculas: copie exatamente.',
          'Em um negócio, crie uma rede de convidados e compartilhe essa.',
          'Se mudar a senha, imprima um código novo: o antigo para de funcionar.',
        ],
      },
      faq: [
        {
          q: 'É seguro compartilhar o Wi-Fi com um código QR?',
          a: 'Tão seguro quanto escrever a senha num cartão: quem ler o código pode entrar. Compartilhe uma rede de convidados para manter a principal privada.',
        },
        {
          q: 'Funciona no iPhone e no Android?',
          a: 'Sim. A câmera nativa do iPhone e do Android reconhece códigos de Wi-Fi e oferece entrar na rede.',
        },
        {
          q: 'O QRevermore vê minha senha do Wi-Fi?',
          a: 'Não. O código é criado no seu navegador: sua senha nunca sai do seu dispositivo nem é enviada para nós.',
        },
      ],
    },
    vcard: {
      title: 'Código QR vCard grátis para seu contato',
      description:
        'Compartilhe seus contatos com um código QR: telefone, e-mail, empresa, endereço. O celular salva com um toque. Grátis e privado.',
      h1: 'Código QR de cartão de contato (vCard)',
      name: 'Código QR de contato',
      intro:
        'Um código QR de contato guarda um cartão de visita digital (vCard). Ao ler, o celular oferece salvar seu nome, telefone, e-mail e endereço nos contatos.',
      how: {
        title: 'Como faço um código QR com meus contatos?',
        steps: [
          'Preencha seu nome e os dados que quer compartilhar. Campos vazios ficam de fora.',
          'Adicione seu logo ou suas cores se o código for para um cartão de visita.',
          'Baixe em SVG para a gráfica ou em PNG para a assinatura de e-mail.',
        ],
      },
      tips: {
        title: 'Dicas para cartões de visita',
        items: [
          'Menos campos geram um código menor: deixe o que as pessoas realmente precisam.',
          'Imprima com pelo menos 2 cm de largura num cartão de visita.',
          'Use o formato internacional nos telefones, como +55 11 91234-5678.',
        ],
      },
      faq: [
        {
          q: 'O que acontece quando alguém lê meu código QR de contato?',
          a: 'O celular mostra seu cartão e oferece adicioná-lo aos contatos, sem digitar nada.',
        },
        {
          q: 'Posso atualizar meus dados depois?',
          a: 'Os dados ficam no código, então uma versão nova é um código novo. É também por isso que ele funciona para sempre.',
        },
        {
          q: 'Acentos e nomes não latinos funcionam?',
          a: 'Sim. Nomes em árabe, com acentos ou em qualquer escrita são salvos em UTF-8 e aparecem corretamente.',
        },
      ],
    },
    email: {
      title: 'Gerador grátis de código QR de e-mail',
      description:
        'Crie um código QR que abre um e-mail novo com endereço, assunto e mensagem prontos para enviar. Grátis, sem cadastro, feito no seu dispositivo.',
      h1: 'Código QR de e-mail',
      name: 'Código QR de e-mail',
      intro:
        'Um código QR de e-mail abre o app de e-mail do celular com uma mensagem nova já endereçada e, se quiser, com assunto e texto. É só tocar em enviar.',
      how: {
        title: 'Como faço um código QR de e-mail?',
        steps: [
          'Digite o endereço que vai receber as mensagens.',
          'Adicione um assunto e uma mensagem para poupar digitação (opcional).',
          'Baixe o código e coloque no seu folheto, cartaz ou embalagem.',
        ],
      },
      tips: {
        title: 'Dicas para códigos de e-mail',
        items: [
          'Um assunto claro como “Reserva de mesa” ajuda a organizar as respostas.',
          'Deixe a mensagem pronta curta: a pessoa ainda pode editar.',
          'Use um endereço que você olha sempre, ou um só para a campanha.',
        ],
      },
      faq: [
        {
          q: 'Qual app de e-mail abre ao ler o código?',
          a: 'O app de e-mail padrão do celular, como o Mail no iPhone ou o Gmail no Android.',
        },
        {
          q: 'O e-mail é enviado sozinho?',
          a: 'Não. A mensagem só fica pronta: a pessoa decide se envia.',
        },
        {
          q: 'Posso colocar vários destinatários?',
          a: 'Este gerador usa um endereço, que é o que os celulares tratam com mais confiabilidade.',
        },
      ],
    },
    sms: {
      title: 'Gerador grátis de código QR de SMS',
      description:
        'Crie um código QR que abre um SMS para o seu número com a mensagem pronta. Ótimo para inscrições e pedidos. Grátis e privado.',
      h1: 'Código QR de SMS',
      name: 'Código QR de SMS',
      intro:
        'Um código QR de SMS abre o app de mensagens do celular com seu número e um texto pronto. Basta tocar em enviar para falar com você.',
      how: {
        title: 'Como faço um código QR de SMS?',
        steps: [
          'Digite o número que vai receber as mensagens.',
          'Escreva a mensagem que as pessoas vão enviar, como “Reservar mesa para 2”.',
          'Baixe o código e imprima onde for preciso.',
        ],
      },
      tips: {
        title: 'Dicas para códigos de SMS',
        items: [
          'Use o formato internacional para funcionar também com visitantes de fora.',
          'Uma palavra-chave na mensagem (“MENU”, “INFO”) facilita organizar as respostas.',
          'A tarifa normal de SMS pode valer para quem envia.',
        ],
      },
      faq: [
        {
          q: 'O SMS é enviado automaticamente?',
          a: 'Não. O celular abre a mensagem pronta, e a pessoa escolhe se envia.',
        },
        {
          q: 'Funciona no iPhone e no Android?',
          a: 'Sim. As duas câmeras reconhecem códigos de SMS e abrem o app de mensagens.',
        },
        {
          q: 'Posso deixar a mensagem vazia?',
          a: 'Sim. O código então só abre uma mensagem nova para o seu número.',
        },
      ],
    },
    phone: {
      title: 'Código QR grátis para ligar para um número',
      description:
        'Crie um código QR que liga para o seu número com um toque: loja, táxi, atendimento, cartaz. Grátis, sem cadastro, PNG ou SVG.',
      h1: 'Código QR para ligar',
      name: 'Código QR de telefone',
      intro:
        'Um código QR de telefone mostra seu número na tela de quem o lê, pronto para ligar com um toque. Sem digitar, sem errar número.',
      how: {
        title: 'Como faço um código QR que liga para um número?',
        steps: [
          'Digite o número, de preferência com o código do país.',
          'Personalize as cores para combinar com seu cartaz ou vitrine.',
          'Baixe o código e imprima ao lado do número.',
        ],
      },
      tips: {
        title: 'Dicas para códigos de ligação',
        items: [
          'Escreva o número também ao lado do código, para quem não usa a câmera.',
          'Use uma moldura com “Escaneie para nos ligar” para mostrar o que o código faz.',
          'Use o formato internacional se visitantes de fora puderem ligar.',
        ],
      },
      faq: [
        {
          q: 'Ler o código já começa a ligação?',
          a: 'Não. O celular mostra o número e pergunta antes de ligar.',
        },
        {
          q: 'Posso usar um telefone fixo?',
          a: 'Sim. Qualquer número que possa ser discado funciona, fixo ou celular.',
        },
        {
          q: 'O código continua funcionando se eu mudar de número?',
          a: 'O número está no código: um número novo pede um código novo.',
        },
      ],
    },
    whatsapp: {
      title: 'Gerador grátis de código QR de WhatsApp',
      description:
        'Crie um código QR que abre uma conversa no WhatsApp com você, com a mensagem pronta. Para lojas, restaurantes e autônomos. Grátis.',
      h1: 'Código QR de WhatsApp',
      name: 'Código QR de WhatsApp',
      intro:
        'Um código QR de WhatsApp abre uma conversa com seu número no WhatsApp, com uma primeira mensagem já escrita. Seus clientes falam com você sem salvar seu número.',
      how: {
        title: 'Como faço um código QR de WhatsApp?',
        steps: [
          'Digite seu número de WhatsApp com o código do país, como +55 11 91234-5678.',
          'Escreva uma primeira mensagem, como “Olá, quero fazer um pedido”.',
          'Baixe o código para o balcão, os folhetos ou as sacolas de entrega.',
        ],
      },
      tips: {
        title: 'Dicas para códigos de WhatsApp',
        items: [
          'O número precisa ter o código do país: números locais sem ele não funcionam.',
          'Uma mensagem pronta mostra onde o cliente encontrou o código.',
          'Use um número do WhatsApp Business para separar trabalho e vida pessoal.',
        ],
      },
      faq: [
        {
          q: 'A pessoa precisa salvar meu número?',
          a: 'Não. O código abre a conversa direto, sem adicionar você aos contatos.',
        },
        {
          q: 'E se o WhatsApp não estiver instalado?',
          a: 'O link abre uma página do WhatsApp que oferece instalar o app ou continuar no navegador.',
        },
        {
          q: 'É uma ferramenta oficial do WhatsApp?',
          a: 'Não. Ela usa o formato de link público wa.me que o WhatsApp oferece para iniciar conversas.',
        },
      ],
    },
    location: {
      title: 'Código QR grátis para um local no mapa',
      description:
        'Crie um código QR que abre um endereço ou coordenadas GPS no app de mapas, pronto para a rota. Grátis, funciona no iPhone e no Android.',
      h1: 'Código QR de localização',
      name: 'Código QR de local',
      intro:
        'Um código QR de local abre um lugar no app de mapas do celular, pronto para a rota. Use um endereço ou coordenadas GPS.',
      how: {
        title: 'Como faço um código QR para um local?',
        steps: [
          'Digite um endereço, o nome de um lugar ou coordenadas como “-23.5613, -46.6565”.',
          'Mantenha o link de mapas (iPhone e Android) ou escolha um link geo: para Android.',
          'Baixe o código para convites, placas ou notas de entrega.',
        ],
      },
      tips: {
        title: 'Dicas para códigos de local',
        items: [
          'As coordenadas são o mais preciso: copie do seu app de mapas.',
          'Para um estabelecimento, junte o nome ao endereço para o mapa achar o lugar certo.',
          'Teste o código uma vez: veja se o marcador cai na entrada e não atrás do prédio.',
        ],
      },
      faq: [
        {
          q: 'Qual app de mapas abre?',
          a: 'O link de mapas abre o Google Maps ou o app de mapas padrão no iPhone e no Android.',
        },
        {
          q: 'O que é a opção geo:?',
          a: 'Um link de localização padrão que o Android abre no app de mapas que a pessoa escolher. A câmera do iPhone não aceita.',
        },
        {
          q: 'Como acho as coordenadas de um lugar?',
          a: 'Na maioria dos apps de mapas, toque e segure no ponto: a latitude e a longitude aparecem e podem ser copiadas.',
        },
      ],
    },
    event: {
      title: 'Código QR grátis para adicionar um evento',
      description:
        'Crie um código QR que adiciona seu evento à agenda do celular: título, data, hora, local. Para cartazes, convites e ingressos. Grátis.',
      h1: 'Código QR de evento na agenda',
      name: 'Código QR de evento',
      intro:
        'Um código QR de evento oferece adicionar seu evento à agenda de quem o lê, com data, hora, local e detalhes. Ninguém esquece a data.',
      how: {
        title: 'Como faço um código QR para um evento?',
        steps: [
          'Dê um nome ao evento, uma data e hora de início e, se quiser, um fim.',
          'Adicione o local e uma descrição curta.',
          'Baixe o código para seu cartaz, convite ou ingresso.',
        ],
      },
      tips: {
        title: 'Dicas para códigos de evento',
        items: [
          'Os horários são locais: o evento aparece no horário impresso em cada celular.',
          'Use “Dia inteiro” para feiras, feriados e festivais.',
          'Deixe a descrição curta: os detalhes ficam no seu site.',
        ],
      },
      faq: [
        {
          q: 'Funciona com o Calendário da Apple e o Google Agenda?',
          a: 'Sim. O código usa o formato padrão iCalendar, que os dois entendem.',
        },
        {
          q: 'E os fusos horários?',
          a: 'O horário é “flutuante”: o evento aparece no horário impresso onde quer que o celular esteja, que é o que um cartaz quer dizer.',
        },
        {
          q: 'Posso mudar o evento depois de imprimir?',
          a: 'Não, os dados ficam no código. Imprima um código novo se a data mudar.',
        },
      ],
    },
  },
};
