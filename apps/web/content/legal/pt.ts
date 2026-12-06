import type { LegalContent } from './types.ts';

const pt: LegalContent = {
  privacy: {
    title: 'Política de privacidade',
    description:
      'O que o {name} faz com seus dados: códigos QR criados no seu aparelho, nada do que você digita chega até nós, cookies de medição só se você aceitar.',
    intro:
      'O {name} não tem contas, não pede nenhum e-mail e não vende nada. Esta página explica exatamente o que acontece com o que você digita e com os poucos dados de que o serviço precisa para funcionar. O {name} é um projeto de código aberto pessoal, sem fins comerciais; o código é público em {repo}.',
    sections: [
      {
        heading: 'O que você insere na ferramenta',
        body: [
          'A ferramenta roda no seu navegador: o que você digita ou abre é processado no seu aparelho e nunca é enviado para nós, a não ser que você escolha uma função que diga usar nosso servidor.',
          'Quando você usa uma função de servidor, o que você inseriu vai por uma conexão criptografada até nosso servidor, é processado na hora, e:',
          {
            list: [
              'o resultado é apagado em no máximo {ttl} minutos, e a ferramenta o apaga assim que ele é mostrado para você;',
              'os trabalhos são guardados com identificadores aleatórios, nunca ligados a você, e ninguém olha para eles;',
              'o que você inseriu só é usado para o que você pediu: sem análise, sem treinamento, sem compartilhamento.',
            ],
          },
        ],
      },
      {
        heading: 'Dados necessários para o serviço',
        body: [
          'Para proteger o servidor contra abusos, seu endereço IP é usado em memória por um minuto para limitar o número de pedidos. O limite gratuito de {quota} trabalhos de servidor por dia é contado com um hash do seu IP misturado a um segredo que muda todo dia, então ele não permite identificar você nem ligar um dia ao outro.',
          'Os registros do servidor anotam erros e eventos técnicos. Eles nunca contêm o que você inseriu, links de download ou seu endereço IP.',
        ],
      },
      {
        heading: 'Cookies e armazenamento no seu navegador',
        body: [
          'O {name} usa um cookie funcional, NEXT_LOCALE, só se você escolher um idioma pelo botão de idioma; ele guarda essa escolha por um ano. Os cookies do Google Analytics (_ga e _ga_…) só são gravados se você os aceitar no aviso exibido na sua primeira visita, e duram no máximo 13 meses. Recusar é tão fácil quanto aceitar e não muda nada na ferramenta. Sua resposta fica guardada no seu navegador por seis meses, e você pode mudá-la a qualquer momento em “Configurar cookies”, no rodapé de cada página. Não há cookies de publicidade.',
          'Seu navegador também guarda seu tema claro ou escuro, só no seu aparelho. Você pode apagá-lo quando quiser nas configurações do navegador. Ele também guarda os 10 últimos códigos que você baixa, para você poder reabri-los; eles nunca saem do seu aparelho, e o botão “Limpar histórico” os apaga. Os estilos que você salva em “Meus estilos” também ficam lá, e você pode remover cada um.',
          'Quando você copia o link de um design, o conteúdo e o estilo ficam depois do # do endereço. Os navegadores nunca enviam essa parte a um servidor, e o link deixa de fora senhas de Wi-Fi e logos.',
        ],
      },
      {
        heading: 'Medição de audiência e relatórios de erro',
        body: [
          'Contamos as visitas com o Cloudflare Web Analytics, que não usa cookies, não guarda endereços IP e só nos dá números agregados. Se você aceitar, o Google Analytics também mede como o site é usado: páginas vistas, de onde vêm os visitantes e alguns eventos: o tipo de código escolhido, um download (com o formato, se tem logo e o estilo usado), um código que pode não ser lido (com o motivo) e uma troca de idioma. Os sinais do Google e a personalização de anúncios ficam desativados, os dados são guardados por 14 meses, e o Google pode tratá-los nos Estados Unidos no âmbito do Data Privacy Framework UE–EUA. O conteúdo dos seus códigos, seu logo e a parte do endereço depois do # nunca são enviados.',
          'Quando o site ou o servidor encontra um erro, um relatório técnico (o erro, a página, a versão do navegador) pode ser enviado ao nosso serviço de monitoramento de erros para que possamos corrigi-lo. Esses relatórios não contêm nada do que você inseriu nem endereço IP.',
        ],
      },
      {
        heading: 'Prestadores de serviço',
        body: [
          'Estas empresas tratam dados em nosso nome, só para prestar o serviço. A tabela abaixo as lista com o país onde os dados são tratados.',
        ],
        processors: true,
      },
      {
        heading: 'Base legal e seus direitos',
        body: [
          'Pelo RGPD, os trabalhos de servidor se baseiam no seu pedido (é você quem os inicia), o Google Analytics no seu consentimento, que você pode retirar a qualquer momento, e a proteção contra abusos, a contagem de visitas e os relatórios de erro no nosso interesse legítimo em manter um serviço confiável.',
          'Como não guardamos contas nem perfis, em geral não temos nada que identifique você. Mesmo assim, você tem direito de acesso, correção, exclusão e oposição: escreva para {email}. Você também pode reclamar à sua autoridade de proteção de dados (na França, a CNIL).',
        ],
      },
      {
        heading: 'Mudanças',
        body: [
          'Se esta política mudar, a nova versão é publicada aqui com a data. Última atualização: {updated}.',
        ],
      },
    ],
  },
  terms: {
    title: 'Termos de uso',
    description:
      'As regras do {name}: um gerador de códigos QR grátis e sem conta, seus direitos sobre seus códigos, uso justo e nossos limites.',
    intro:
      'O {name} é um gerador de códigos QR grátis on-line, sem conta nem assinatura. Ao usá-lo, você aceita estes termos simples.',
    sections: [
      {
        heading: 'O serviço',
        body: [
          'O {name} roda no seu navegador, e algumas funções opcionais usam nosso servidor. Ele é oferecido de graça, sem cadastro, sem anúncios e sem opções pagas.',
          'As funções de servidor são limitadas a {quota} trabalhos por dia por conexão. O que roda no seu navegador não tem limite.',
        ],
      },
      {
        heading: 'Seus conteúdos',
        body: [
          'Você mantém todos os direitos sobre o que insere na ferramenta, e nós não reivindicamos nenhum. Você é responsável por ter o direito de usá-lo. Os resultados dos trabalhos de servidor são apagados como descrito na política de privacidade, em no máximo {ttl} minutos: guarde suas próprias cópias.',
        ],
      },
      {
        heading: 'Uso justo',
        body: [
          'Por favor, não:',
          {
            list: [
              'processe conteúdo ilegal ou que viole direitos de outras pessoas;',
              'criar códigos que levem a golpes, malware, phishing ou outros conteúdos nocivos;',
              'tente contornar os limites, sobrecarregar o servidor ou automatizar pedidos em grande escala;',
              'ataque o serviço, sua segurança ou os dados de outras pessoas.',
            ],
          },
          'Podemos bloquear sem aviso o acesso de uma conexão que desrespeite estas regras.',
        ],
      },
      {
        heading: 'Sem garantia',
        body: [
          'Fazemos o possível para entregar resultados corretos e confiáveis, mas o serviço é oferecido como está, sem garantia de disponibilidade ou de resultado.',
          'Cada código é lido no seu aparelho antes do download, mas celulares e apps de leitura variam: teste seu código em alguns celulares antes de imprimir em quantidade.',
          'Na medida permitida por lei, não respondemos por danos indiretos, perda de dados ou lucros cessantes decorrentes do uso do serviço. Nada nestes termos limita seus direitos de consumidor.',
        ],
      },
      {
        heading: 'Código aberto',
        body: [
          'O {name} é um projeto de código aberto pessoal, sem fins comerciais, mantido por uma pessoa física e não por uma empresa. O código-fonte é publicado sob a licença MIT em {repo}: qualquer pessoa pode ver como ele funciona. O nome e o logotipo do {name} não são cobertos por essa licença.',
        ],
      },
      {
        heading: 'Mudanças e lei aplicável',
        body: [
          'Estes termos podem mudar; vale a versão publicada aqui a partir da sua data. Última atualização: {updated}. Eles são regidos pela lei francesa. Para qualquer dúvida, escreva para {email}.',
        ],
      },
    ],
  },
  local: {
    privacy: {
      '0': [
        'Os códigos QR são criados inteiramente no seu navegador. Os links, textos, senhas de Wi-Fi, contatos e logos que você informa são processados no seu aparelho e nunca são enviados para nós. Os logos também viram imagem no seu aparelho. Nada é enviado, então não temos nada para guardar, ver ou apagar.',
        'Os códigos são estáticos: o que você digita fica dentro do próprio código, sem redirecionamento. A leitura dos seus códigos nunca passa por nós, e não vemos quem os lê.',
        'Recursos que precisariam de um servidor (códigos editáveis depois de impressos, estatísticas de leitura) são anunciados como em breve, e nada é enviado para lugar nenhum enquanto isso.',
      ],
      '1': [
        'O {name} não tem nenhum servidor que receba o que você insere. Como em qualquer site, as páginas são entregues pela nossa hospedagem e pela rede dela, que tratam dados técnicos como seu endereço IP só para servir as páginas e protegê-las contra ataques.',
      ],
      '5': [
        'Pelo RGPD, o Google Analytics se baseia no seu consentimento, que você pode retirar a qualquer momento em “Configurar cookies”; a contagem de visitas e os relatórios de erro se baseiam no nosso interesse legítimo em manter um serviço confiável. O que você insere na ferramenta nunca é tratado por nós.',
        'Como não guardamos contas nem perfis, não temos nada que identifique você. Mesmo assim, você tem direito de acesso, correção, exclusão e oposição: escreva para {email}. Você também pode reclamar à sua autoridade de proteção de dados (na França, a CNIL).',
      ],
    },
    terms: {
      '0': [
        'O {name} cria códigos QR no seu navegador. É grátis, sem cadastro, anúncios, marca d’água nem opções pagas, e sem limites.',
        'Códigos editáveis depois de impressos e estatísticas de leitura chegam em breve.',
      ],
      '1': [
        'Você mantém todos os direitos sobre o que insere na ferramenta, e nós não reivindicamos nenhum. Você é responsável por ter o direito de usá-lo. Seus conteúdos ficam no seu aparelho: nunca os recebemos.',
      ],
    },
  },
};

export default pt;
