import type { ReaderPage } from './types.ts';

export const pt: ReaderPage = {
  title: 'Leitor de QR code: este QR code vai expirar?',
  description:
    'Leia qualquer QR code de uma foto, captura de tela ou câmera e veja se ele pode parar de funcionar. Grátis, nada é enviado, direto no navegador.',
  h1: 'Leitor de QR code e teste de validade',
  name: 'Leitor de QR code',
  intro:
    'Leia um QR code de uma imagem ou da câmera, direto no navegador. Também dizemos se o código passa por um serviço pago e pode parar de funcionar, e ajudamos você a trocá-lo por um código que nunca expira.',
  how: {
    title: 'Como ler um QR code de uma imagem?',
    steps: [
      'Escolha uma foto ou captura de tela do código, solte aqui ou cole. No celular, você também pode usar a câmera.',
      'Veja o que o código contém: um link, uma rede Wi-Fi, um contato, um texto…',
      'Confira o veredito. Se o código depende de um serviço de QR, crie um código estático que aponte direto para o endereço final.',
    ],
  },
  expiry: {
    title: 'Por que alguns QR codes param de funcionar?',
    paragraphs: [
      'Muitos geradores criam códigos “dinâmicos” por padrão. O código impresso não guarda o seu endereço: guarda um link curto no domínio do gerador, que depois redireciona para a sua página.',
      'Esse redirecionamento só funciona enquanto a conta que o criou estiver ativa. Quando o teste grátis acaba, a assinatura não é renovada ou o serviço fecha, o código mostra um erro ou um anúncio no lugar da sua página, mesmo já impresso nos seus cardápios ou panfletos.',
      'Um código estático guarda o próprio endereço final. Não há servidor no meio, então nada pode expirar. Este leitor reconhece os domínios curtos de mais de 25 serviços de QR dinâmico e encurtadores de links.',
    ],
  },
  faq: [
    {
      q: 'Minha imagem é enviada para algum lugar?',
      a: 'Não. O navegador lê a imagem no seu dispositivo, e a imagem da câmera nunca sai dele. Nada do código é enviado para nós ou para outra pessoa.',
    },
    {
      q: 'Como saber para onde um código dinâmico realmente leva?',
      a: 'Abra o link uma vez: o navegador segue o redirecionamento e mostra o endereço final. Copie-o no campo abaixo do veredito para criar um código estático.',
    },
    {
      q: 'Um código com link para o meu próprio site pode expirar?',
      a: 'Não. Um código estático que aponta direto para o seu site funciona enquanto o site existir, sem conta nem assinatura.',
    },
    {
      q: 'Por que o leitor não encontra nada?',
      a: 'A foto pode estar desfocada, pequena demais ou tirada de lado. Tente uma foto mais nítida, mais perto do código, com o código inteiro na imagem, ou use a câmera.',
    },
  ],
  home: 'Gerador de QR code',
  faqTitle: 'Perguntas frequentes',
};
