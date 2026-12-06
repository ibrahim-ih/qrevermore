import type { BatchPage } from './types.ts';

export const pt: BatchPage = {
  title: 'Gerador de QR codes em massa: CSV para ZIP',
  description:
    'Crie centenas de QR codes de uma vez a partir de um arquivo CSV ou de uma lista de links. Mesmo estilo para todos, PNG, SVG ou PDF em um ZIP. Grátis, sem cadastro.',
  h1: 'Gerador de QR codes em massa',
  name: 'Geração em massa',
  intro:
    'Cole uma lista de links ou abra um arquivo CSV: você recebe um QR code por linha, todos no mesmo estilo, baixados juntos em um ZIP. Os códigos são criados no seu navegador e nunca expiram.',
  how: {
    title: 'Como criar vários QR codes de uma vez?',
    steps: [
      'Cole seus links, um por linha, ou abra um arquivo CSV exportado do Excel, do Google Sheets ou do Numbers.',
      'Escolha um estilo (um dos nossos ou um salvo no gerador), o formato do arquivo e, se quiser, o texto sob cada código.',
      'Baixe o ZIP: cada código é um arquivo com o nome da sua linha, pronto para a gráfica ou o seu site.',
    ],
  },
  csv: {
    title: 'Como deve ser o meu arquivo CSV?',
    paragraphs: [
      'O arquivo mais simples é uma lista de links, um por linha. Adicione uma segunda coluna para dar nome a cada arquivo, por exemplo “Mesa 12” ou o código de um produto.',
      'Com uma linha de cabeçalho, as colunas podem estar em qualquer ordem: “url” (ou “link”, “conteúdo”, “text”) para o que o código contém, “nome” para o nome do arquivo e “legenda” para uma linha de texto impressa sob o código.',
      'Vírgulas, ponto e vírgula e tabulações funcionam, e os acentos são mantidos. Uma linha que não é um link válido vira um código de texto; até 500 linhas são criadas de uma vez.',
    ],
  },
  faq: [
    {
      q: 'A minha lista é enviada para algum lugar?',
      a: 'Não. O arquivo é lido e cada código é desenhado pelo seu navegador, no seu aparelho. Nada é enviado para nós, então seus links de produtos ou listas de convidados ficam privados.',
    },
    {
      q: 'Esses QR codes vão expirar?',
      a: 'Nunca. São códigos estáticos: cada um contém o próprio link ou texto, sem redirecionamento pelos nossos servidores, e funcionam enquanto o endereço de destino existir.',
    },
    {
      q: 'Posso usar meu logo e minhas cores?',
      a: 'Sim. Crie o código uma vez no gerador com seu logo e suas cores, salve em “Meus estilos” e escolha esse estilo aqui: todos os códigos do lote vão usá-lo.',
    },
    {
      q: 'Qual formato escolher?',
      a: 'PNG para documentos, apresentações e sites; SVG ou PDF para a gráfica e programas de design, porque ficam nítidos em qualquer tamanho.',
    },
  ],
  home: 'Gerador de QR code',
  faqTitle: 'Perguntas frequentes',
};
