import type { GuidesContent } from './types.ts';

export const pt: GuidesContent = {
  ui: {
    title: 'Guias sobre códigos QR',
    description:
      'Guias curtos e práticos: em que tamanho imprimir um código QR, que cores leem bem, estático ou dinâmico, e como compartilhar o Wi-Fi.',
    intro: 'Respostas curtas para as dúvidas de quem vai imprimir um código QR.',
  },
  guides: {
    'print-size': {
      title: 'Em que tamanho imprimir um código QR?',
      description:
        'A regra de 10 para 1: o código QR deve ter pelo menos um décimo da distância de leitura. Tamanhos para cartões, cardápios, cartazes e placas.',
      h1: 'Em que tamanho devo imprimir um código QR?',
      intro:
        'O código deve ter pelo menos um décimo da distância de onde será lido: 2 cm num cartão de visita na mão, 10 cm num cartaz lido a 1 m e 30 cm numa placa a 3 m.',
      sections: [
        {
          title: 'O que é a regra de 10 para 1?',
          paragraphs: [
            'A câmera do celular lê bem um código QR quando a largura dele é cerca de um décimo da distância entre o celular e o código. O dobro da distância pede o dobro do tamanho.',
          ],
          list: [
            'Cartão de visita ou etiqueta, lido na mão (20 cm): 2 cm.',
            'Display de mesa ou cardápio (30 a 50 cm): de 3 a 5 cm.',
            'Folheto ou cartaz à distância do braço (1 m): 10 cm.',
            'Vitrine ou placa (3 m): 30 cm.',
          ],
        },
        {
          title: 'O conteúdo muda o tamanho necessário?',
          paragraphs: [
            'Sim. Quanto mais o código contém, mais pontos ele tem e menor fica cada ponto no mesmo tamanho. Um link curto gera um código simples; um cartão de contato completo, um código denso. Para códigos densos, some de 30 a 50 % aos tamanhos acima.',
          ],
        },
        {
          title: 'Quanta margem branca um código QR precisa?',
          paragraphs: [
            'Deixe uma margem vazia de pelo menos quatro pontos ao redor do código, numa cor clara. Sem ela, a câmera tem dificuldade para achar as bordas. O QRevermore adiciona por padrão: não corte no seu layout.',
          ],
        },
        {
          title: 'PNG ou SVG para imprimir?',
          paragraphs: [
            'O SVG fica nítido em qualquer tamanho e é o que as gráficas preferem. Se usar PNG, baixe em 2048 ou 4096 pixels para formatos grandes e nunca amplie uma imagem pequena.',
          ],
        },
      ],
      cta: { type: 'url', label: 'Criar um código QR' },
    },
    colors: {
      title: 'Cores de código QR que funcionam',
      description:
        'Que cores usar num código QR: pontos escuros em fundo claro, contraste suficiente e cuidado com o logo. Como personalizar sem estragar a leitura.',
      h1: 'Que cores um código QR pode ter?',
      intro:
        'Qualquer cor funciona desde que os pontos sejam bem mais escuros que o fundo. Busque um contraste de pelo menos 4,5 para 1, mantenha o fundo claro e teste o código antes de imprimir.',
      sections: [
        {
          title: 'Por que os pontos precisam ser mais escuros que o fundo?',
          paragraphs: [
            'Os leitores procuram módulos escuros em fundo claro. Muitos celulares leem também códigos invertidos (pontos claros em fundo escuro), mas alguns leitores e apps antigos não: é uma aposta arriscada para impressão.',
          ],
        },
        {
          title: 'Quanto contraste é suficiente?',
          paragraphs: [
            'Uma razão de contraste de 4,5:1 ou mais é segura. Azul-marinho, verde-escuro, vinho ou roxo intenso sobre branco funcionam; pontos amarelos, cinza-claro ou pastel, não. O QRevermore mostra a razão e avisa abaixo do nível seguro.',
          ],
          list: [
            'Bom: #111827 sobre branco (17:1), #064e3b sobre branco (10:1).',
            'Arriscado: #9ca3af sobre branco (2,5:1), cores pastel sobre creme.',
          ],
        },
        {
          title: 'Posso colocar meu logo?',
          paragraphs: [
            'Sim, até cerca de 30 % da largura do código. O logo esconde alguns pontos: use a correção de erros máxima (H), que o QRevermore ativa sozinho quando você adiciona um logo. Uma placa branca atrás do logo ajuda a leitura.',
          ],
        },
        {
          title: 'O que mais estraga um código personalizado?',
          paragraphs: [
            'Imagens de fundo carregadas, degradês que ficam claros demais numa ponta e cantos (os três quadrados grandes) em cor pálida. Confira se o código ainda lê após cada mudança: o QRevermore o lê no seu dispositivo e sugere uma correção se precisar.',
          ],
        },
      ],
      cta: { type: 'url', label: 'Personalizar um código QR' },
    },
    'static-vs-dynamic': {
      title: 'Código QR estático ou dinâmico?',
      description:
        'O código QR estático guarda o conteúdo e nunca expira. O dinâmico passa por um serviço e pode parar de funcionar. A diferença e quando usar cada um.',
      h1: 'Código QR estático ou dinâmico: qual a diferença?',
      intro:
        'Um código QR estático guarda o próprio conteúdo e funciona para sempre. Um dinâmico guarda um link curto para um serviço que redireciona: dá para mudar o destino, mas o código só funciona enquanto o serviço existir.',
      sections: [
        {
          title: 'O que é um código QR estático?',
          paragraphs: [
            'O link, o texto ou os dados do Wi-Fi ficam escritos no desenho. Nenhum servidor participa da leitura: nada pode expirar, ser pausado ou rastrear quem lê. Para mudar o conteúdo, cria-se um código novo.',
          ],
        },
        {
          title: 'O que é um código QR dinâmico?',
          paragraphs: [
            'O código aponta para um endereço curto de um serviço de códigos QR, que encaminha para o seu link real. Dá para editar o destino depois de imprimir e contar as leituras. Mas se a assinatura acabar ou o serviço fechar, todos os códigos impressos param de funcionar.',
          ],
        },
        {
          title: 'Por que alguns códigos QR “grátis” param de funcionar?',
          paragraphs: [
            'Muitos geradores criam códigos dinâmicos por padrão, grátis durante um teste. Quando o teste acaba, o redirecionamento é desligado ou mostra anúncio até você pagar. Restaurantes e lojas costumam descobrir isso depois de imprimir centenas de cópias.',
          ],
        },
        {
          title: 'Qual devo usar?',
          paragraphs: [
            'Escolha estático quando o conteúdo não vai mudar: Wi-Fi, cartão de contato, uma página de cardápio sua, um endereço. Escolha dinâmico só se realmente precisar mudar o destino ou contar leituras, com um serviço que nunca faça seus códigos impressos de refém.',
          ],
          list: [
            'Dica: para ter a flexibilidade de um código dinâmico com um estático, aponte para uma página do seu próprio site e atualize essa página.',
          ],
        },
      ],
      cta: { type: 'url', label: 'Criar um código QR estático' },
    },
    'wifi-security': {
      title: 'Código QR de Wi-Fi é seguro?',
      description:
        'Um código QR de Wi-Fi guarda sua senha sem proteção. Quem pode ler, por que uma rede de convidados é mais segura e o que fazer ao trocar a senha.',
      h1: 'É seguro compartilhar o Wi-Fi com um código QR?',
      intro:
        'Um código QR de Wi-Fi é tão seguro quanto uma senha escrita num cartão: quem ler ou fotografar o código pode entrar. Compartilhe uma rede de convidados, deixe o código onde só os convidados veem e imprima de novo quando a senha mudar.',
      sections: [
        {
          title: 'O que um código QR de Wi-Fi contém?',
          paragraphs: [
            'O nome da rede, o tipo de segurança e a senha, em texto simples. Qualquer leitor de código QR mostra esses dados: trate o código como a própria senha.',
          ],
        },
        {
          title: 'Como compartilhar o Wi-Fi com segurança?',
          paragraphs: ['Alguns hábitos mantêm sua rede principal privada:'],
          list: [
            'Crie uma rede de convidados no roteador e compartilhe só ela.',
            'Use segurança WPA2 ou WPA3 com uma senha longa.',
            'Deixe o código do lado de dentro, não na vitrine nem na internet.',
            'Troque a senha de convidados de vez em quando e imprima um código novo.',
          ],
        },
        {
          title: 'Uma rede oculta é mais segura?',
          paragraphs: [
            'Na verdade, não. Uma rede oculta transmite o bastante para ser achada por quem procura. O código consegue entrar nela mesmo assim: o QRevermore tem a opção “Rede oculta” para isso.',
          ],
        },
        {
          title: 'O QRevermore vê minha senha do Wi-Fi?',
          paragraphs: [
            'Não. O código é criado no seu navegador e nada é enviado a um servidor. O link de design que você pode copiar também deixa a senha de fora: compartilhar um link nunca compartilha seu Wi-Fi.',
          ],
        },
      ],
      cta: { type: 'wifi', label: 'Criar um código QR de Wi-Fi' },
    },
  },
};
