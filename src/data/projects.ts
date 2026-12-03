import type { Project } from '@/types/content'

export const PROJECTS: Project[] = [
  {
    id: 'follow-up-24h',
    slug: 'follow-up-24h',
    order: '01',
    category: 'Product Design',
    title: 'Sistema de Follow-up para além da janela de 24 horas',
    description: 'Sequência de mensagens para reengajar leads durante o atendimento.',
    href: '/projetos/follow-up-24h',
    status: 'published',
    tags: ['UX Design', 'UI Design', 'Produto', 'Processo', 'Case real'],
    subtitle: 'Sequência de mensagens para reengajar leads durante o atendimento.',
    heroImages: [
      {
        src: '/assets/images/cases/follow-up-01.webp',
        width: 1400,
        height: 940,
        alt: '',
        position: 'lead',
      },
      {
        src: '/assets/images/cases/follow-up-02.webp',
        width: 1200,
        height: 1920,
        alt: '',
        position: 'top',
      },
      {
        src: '/assets/images/cases/follow-up-03.webp',
        width: 1400,
        height: 1050,
        alt: '',
        position: 'bottom-left',
      },
      {
        src: '/assets/images/cases/follow-up-04.webp',
        width: 1400,
        height: 940,
        alt: '',
        position: 'bottom-right',
      },
    ],
    ctaBand: {
      title: 'Conheça o WhatsApp Suite',
      linkLabel: 'Conheça o WhatsApp',
      href: 'https://leadster.com.br/agente-de-ia-para-whatsapp/?utm_source=branding&utm_medium=cpc&utm_campaign=Branding_leadster&utm_test=original',
      external: true,
    },
    sections: [
      {
        id: 'problema',
        label: '01 / Problema',
        title: 'Resgatar leads que não retornaram o contato',
        paragraphs: [
          'Nossos clientes estavam com envios de mensagens fora do período determinado pela Meta de 24 horas. Dentro desse período, pode-se receber mensagens livres e o envio das mensagens entra na franquia de 1.000 disparos disponibilizados pela empresa do WhatsApp. Naquele momento, nossa plataforma não tinha uma solução para além das 24 horas e para envios de campanhas únicas, o que levava à frustração da base de clientes na tentativa de reengajamentos e a potenciais perdas de vendas por falta desse recurso.',
        ],
      },
      {
        id: 'papel',
        label: '02 / Meu papel',
        title: 'Criar uma solução simples para uma expectativa alta',
        meta: 'Duração: 2 sprints',
        paragraphs: [
          'Atuando como Product Designer, meu papel foi buscar entender junto com os clientes (em grupos do WhatsApp) e a equipe de Customer Success qual era a dor do momento, quais as frustrações e o que poderia ser feito.',
          'Com a coleta de informações e dados, realizei benchmarks de soluções atuais e gerei insights junto com o time de tecnologia, vendas, marketing e sócios.',
          'Priorizada a ideia de criar um sistema de Follow-up, trabalhei ativamente na criação da jornada, telas, protótipos e testes internos e externos. Validei junto com todos os times e avancei para a criação das atividades no backlog e o hand-off.',
          'Com a entrega, foram criados documentos de tutorial, divulgação e acompanhamento dos resultados iniciais.',
        ],
      },
      {
        id: 'processo',
        label: '03 / Processo',
        title: 'Ponta a ponta de forma muito ágil',
        meta: 'Metodologia: Ágil e Scrum',
        blocks: [
          {
            heading: 'Descoberta',
            paragraphs: [
              'Alinhamento com a equipe de Customer Success sobre as principais necessidades dos clientes. Entendimento com a equipe comercial sobre o motivo da perda de vendas. Conversa com clientes sobre as insatisfações com o produto.',
            ],
          },
          {
            heading: 'Definição',
            paragraphs: [
              'Com os insights coletados, alinhamento entre todos os stakeholders e priorização do que melhor atendia os clientes e se alinhava ao objetivo de negócio.',
            ],
          },
          {
            heading: 'Design',
            paragraphs: [
              'Geração da jornada de uso, fluxo de ativação, criação das telas, assets escaláveis, testes internos e externos e hand-off.',
            ],
          },
          {
            heading: 'Validação',
            paragraphs: [
              'Testes em QA, roll-out progressivo para a base, criação de documentação, divulgação e acompanhamento.',
            ],
          },
        ],
      },
      {
        id: 'aprendemos',
        label: '04 / O que aprendemos',
        title: 'Decisões-chave e outcomes',
        meta: 'Duração: 2 sprints',
        blocks: [
          {
            heading: 'Decisões',
            items: [
              'Priorizar o Follow-up: quanto mais possibilidade de criar réguas de comunicação, maior a chance de os clientes conseguirem reengajar leads e avançar para propostas comerciais.',
              'Criar uma área de criação de follow-ups e utilizar IA para o primeiro ponto de contato personalizado.',
              'Adicionar o follow-up diretamente em um contato único ou em massa, na conversa, e incluir uma área de analytics.',
              'Limitar o envio de mensagens para não aumentar o consumo do plano, pois nesse meio tempo a Meta aumentou sua precificação.',
              'Adicionar como plugin adicional para novos clientes e diversificar os planos, visando aumentar o ticket médio.',
            ],
          },
          {
            heading: 'Outcomes',
            paragraphs: [
              'Limitação de envios e diversificação de planos como resposta ao aumento de preço da Meta e à necessidade de novas formas de reengajamento.',
            ],
          },
        ],
      },
      {
        id: 'resultados',
        label: '05 / Resultados',
        title: '100% de ativação. Reativação de contatos.',
        paragraphs: [
          'Da base de 60 clientes (produto novo), todos tiveram a ativação de pelo menos um fluxo de Follow-up.',
          'Dentre as contas monitoradas, nota-se o aumento no engajamento dos leads com a sequência de follow-ups. Em 20 contas monitoradas, a taxa de retorno das mensagens enviadas foi de 8%, aumento comparado aos 5% anteriores (período monitorado de 1 mês).',
        ],
      },
    ],
  },
  {
    id: 'whatsapp-suite',
    slug: 'whatsapp-suite',
    order: '02',
    category: 'Product Design',
    title: 'WhatsApp Suite — A nova era da Leadster',
    description: 'Agentes de IA que atuam dentro do seu número e plataforma de atendimento humano.',
    href: '/projetos/whatsapp-suite',
    status: 'published',
    tags: ['UX Design', 'UI Design', 'Produto', 'Processo', 'Case real', 'Estratégia'],
    subtitle:
      'Agentes de IA que atuam dentro do seu número. Além de uma plataforma de atendimento humano.',
    heroImages: [
      {
        src: '/assets/images/cases/whatsapp-suite-01.webp',
        width: 1400,
        height: 627,
        alt: '',
        position: 'lead',
      },
      {
        src: '/assets/images/cases/whatsapp-suite-02.webp',
        width: 1400,
        height: 627,
        alt: '',
        position: 'top',
      },
      {
        src: '/assets/images/cases/whatsapp-suite-03.webp',
        width: 1400,
        height: 751,
        alt: '',
        position: 'bottom-left',
      },
      {
        src: '/assets/images/cases/whatsapp-suite-04.webp',
        width: 1400,
        height: 751,
        alt: '',
        position: 'bottom-right',
      },
    ],
    ctaBand: {
      title: 'Conheça o WhatsApp Suite',
      linkLabel: 'Conheça o WhatsApp',
      href: 'https://leadster.com.br/agente-de-ia-para-whatsapp/?utm_source=branding&utm_medium=cpc&utm_campaign=Branding_leadster&utm_test=original',
      external: true,
    },
    sections: [
      {
        id: 'problema',
        label: '01 / Problema',
        title: 'Expandir o produto da Leadster e aumentar a receita da empresa',
        paragraphs: [
          'O ano de 2024 e até o momento de 2025, a Leadster apresentava o maior número de churn de sua história, que crescia mês a mês. Em um produto focado para websites, era claro o desgaste do mercado com a solução de chatbot para sites: era necessária uma nova estratégia.',
          'Havia perda de receita recorrente, com clientes saindo para empresas com softwares mais completos ou desenvolvendo soluções próprias com a ascensão da Inteligência Artificial.',
        ],
      },
      {
        id: 'papel',
        label: '02 / Meu papel',
        title: 'Entender o que o mercado queria',
        meta: 'Duração: 8 meses',
        paragraphs: [
          'O WhatsApp é a ferramenta mais usada pelo brasileiro; o serviço de mensageria virou uma ferramenta poderosa para gerar leads e conquistar novas vendas. Esse insight foi coletado e ouvido em muitas conversas com clientes, ex-clientes, empresários, profissionais e outros CEOs.',
          'Olhando para nossa base, identificamos um alto uso da função de redirecionar leads do site para o WhatsApp: 75% da nossa base (1.000 clientes) leva os leads para a mensageria.',
          'Durante o processo conduzido de discovery, foi apontada a necessidade de aumentar o rapport com os leads pelo WhatsApp, agilidade no atendimento, tratar apenas os leads qualificados, aumentar reuniões, diminuir respostas repetitivas e diminuir o ciclo de vendas, além de um canal de comunicação constante.',
          'Com os vários insights de clientes e das equipes da empresa, foram levantadas hipóteses e como elas se casavam com as necessidades de negócio. Foi priorizada de forma unânime a urgência da construção de uma solução para WhatsApp. O mercado mostrou que a IA Generativa poderia mudar o rumo do atendimento das empresas e aliviar o trabalho da equipe de atendimento.',
          'Validada a hipótese, construí jornadas diversas de uso para entrada dos leads (onboard e ativação), editor de agente de IA e editor de fluxo, pois, para uma IA funcionar bem, é necessário treiná-la bem. Para a construção da plataforma de atendimento, foi decidido usar uma plataforma open source, agilizando o desenvolvimento e economizando recursos.',
          'Tudo foi unido, testado internamente e levado a potenciais clientes. Coube a mim sintetizar todo o aprendizado, melhorar o que era necessário, gerenciar backlog, priorizar atividades e testar o que ia sendo desenvolvido.',
          'Quando lançado, era de minha responsabilidade acompanhar o uso, as métricas de envio de mensagens, monitorar bugs e gerenciar novas melhorias.',
        ],
      },
      {
        id: 'processo',
        label: '03 / Processo',
        title: 'Um produto novo em poucos meses',
        meta: 'Metodologia: Ágil e Scrum',
        blocks: [
          {
            heading: 'Descoberta',
            paragraphs: [
              'Por que o número de churn aumentava? Explorar as motivações, entender o que o mercado pedia, o que não estava sendo oferecido e onde poderíamos atacar. Visto isso, não tínhamos nada referente a WhatsApp, o principal canal de comunicação do Brasil.',
            ],
          },
          {
            heading: 'Definição',
            paragraphs: [
              'Criar uma solução para WhatsApp para reduzir o primeiro ponto de contato do lead com a empresa, agilizar o atendimento, diminuir o trabalho repetitivo, otimizar conversas, levar leads qualificados para atendimento humano e deixar a IA com o trabalho pesado. Isso sem período de teste gratuito, com venda direta e planos diversificados.',
            ],
          },
          {
            heading: 'Design',
            paragraphs: [
              'Gerar jornada de uso, fluxo de ativação, telas de edição de agente, conteúdo, testes, fluxo de conversação e área de analytics. Hand-off grande de vários outros recursos.',
            ],
          },
          {
            heading: 'Validação',
            paragraphs: [
              'Testes com usuários, testes internos e em QA. Gerenciamento de backlog, acompanhamento técnico, de métricas e geração de levantadas de mão.',
            ],
          },
        ],
      },
      {
        id: 'aprendemos',
        label: '04 / O que aprendemos',
        title: 'Decisões-chave e outcomes',
        meta: 'Duração: 2 sprints',
        blocks: [
          {
            heading: 'Decisões',
            items: [
              'Solução para WhatsApp e plataforma de atendimento.',
              'Focar em criar uma IA conversacional e assertiva.',
              'Sem período de teste gratuito; venda direta com planos.',
              'Focar em levantadas de mão durante a jornada de uso.',
            ],
          },
          {
            heading: 'Outcomes',
            paragraphs: [
              'A IA precisa ser confiável: qualquer erro é crítico. A jornada precisa ser muito clara e simples. Quando envolve WhatsApp, é necessário pegar na mão do cliente e andar com ele. Suporte rápido e eficiente é diferencial, e a plataforma precisa ser estável e segura. Treinar o agente é a parte mais fácil; difícil é colocá-lo no ar, pois depende de muito teste e confiança.',
            ],
          },
        ],
      },
      {
        id: 'resultados',
        label: '05 / Resultados',
        title: 'Em menos de um ano é o nosso principal produto',
        blocks: [
          {
            items: [
              'Em menos de um ano conquistamos 60 clientes, com aumento de 20% no MRR. Todos os esforços da empresa hoje são concentrados no produto de WhatsApp.',
              'Mais de 1.000.000 de mensagens enviadas pela IA dos nossos clientes.',
              'CSAT beirando os 100%.',
              'Valor total em vendas superando R$ 300.000,00.',
              'Mais de 200.000 templates aprovados pela Meta enviados.',
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'unificando-produtos',
    slug: 'unificando-produtos',
    order: '03',
    category: 'UX/UI Design',
    title: 'Tudo em um único lugar — Unificando produtos',
    description: 'Navegação entre produtos facilitada e partindo do mesmo ponto.',
    status: 'pending-content',
  },
  {
    id: 'shopbot',
    slug: 'shopbot',
    order: '04',
    category: 'UX/UI Design — Estratégia',
    title: 'ShopBot — Agentes de IA para lojas virtuais',
    description: 'Inteligência Artificial respondendo e recomendando produtos.',
    href: '/projetos/shopbot',
    status: 'published',
    tags: ['UX Design', 'UI Design', 'Produto', 'Case real'],
    subtitle: 'Inteligência Artificial respondendo e recomendando produtos.',
    heroImages: [
      {
        src: '/assets/images/cases/shopbot-01.webp',
        width: 1600,
        height: 900,
        alt: '',
        position: 'lead',
      },
      {
        src: '/assets/images/cases/shopbot-02.webp',
        width: 753,
        height: 544,
        alt: '',
        position: 'side',
      },
    ],
    ctaBand: {
      title: 'Veja uma demo do ShopBot',
      linkLabel: 'Conheça o ShopBot',
      href: 'https://leadster.com.br/demonstracao/shopbot/?utm_source=branding&utm_medium=cpc&utm_campaign=Branding_leadster',
      external: true,
    },
    sections: [
      {
        id: 'problema',
        label: '01 / Problema',
        title: 'A Leadster precisava expandir e gerar novas receitas',
        paragraphs: [
          'No ano de 2023, a Leadster tinha a necessidade de expandir a receita do negócio, buscando evitar uma nova rodada de investimentos e controlar o churn.',
          'O mercado começava a se aquecer com a Inteligência Artificial Generativa, uma onda que não poderíamos deixar passar e que não tinha aderência com o produto atual de websites já existente.',
          'Sendo assim, era extremamente importante encontrar uma nova adição de receita à empresa.',
        ],
      },
      {
        id: 'papel',
        label: '02 / Meu papel',
        title: 'Da descoberta à entrega final',
        meta: 'Duração: 8 meses',
        paragraphs: [
          'Como Product Designer, atuei diretamente na identificação de oportunidades do mercado e das expectativas de negócio. A partir da descoberta do problema, exploramos em conversas com clientes, não clientes, leads e pessoas com o perfil de ICP. Levantei os insights, compartilhei com as lideranças e priorizamos o desenvolvimento de uma solução com IA. Sendo o boom da IA Generativa e o insight principal de que a assertividade de uma resposta e recomendação eram dores impactantes às lojas virtuais.',
          'A partir da hipótese priorizada, foram desenvolvidos testes para saber qual segmento atacaríamos. Via Figma, identificamos que o segmento B2C tinha mais aderência ao modelo que idealizávamos.',
          'Segui com a construção de fluxos, jornadas de uso e ativação e telas. Realizei diretamente testes de usabilidade com clientes e stakeholders, coletei os feedbacks e evoluímos as telas.',
          'Em paralelo, eram feitos testes de precificação e de interesse do mercado. Acompanhei, junto com o time de desenvolvimento, a evolução da estrutura do Agente de IA, como ele iria funcionar, os prompts criados e os testes internos.',
          'A partir da validação, foi desenvolvido o cards de desenvolvimento; gerenciei diretamente o backlog de atividades, priorizando o que devia ser entregue para o MVP.',
          'Com o lançamento, metrifiquei o uso, monitorei ações e propus melhorias para ajustar o essencial.',
        ],
      },
      {
        id: 'processo',
        label: '03 / Processo',
        title: 'O processo de expansão',
        meta: 'Metodologia: Ágil e Scrum',
        blocks: [
          {
            heading: 'Descoberta',
            paragraphs: [
              'Necessidade de negócio de expandir; seguir a tendência de uso de IA Generativa. Oportunidade de entrar em um novo segmento emergente. Clientes com potencial de ticket médio maior. Crescimento tecnológico e de estrutura.',
              'Através de conversas e alinhamentos, foi priorizado buscar um novo segmento de atuação que necessitava de atuação de IA Generativa.',
            ],
          },
          {
            heading: 'Definição',
            paragraphs: [
              'Através de conversas e alinhamentos, foi priorizado buscar um novo segmento de atuação que necessitava de IA Generativa e desenvolver um novo produto, com base na estrutura do atual. Ter área de edição de Agente e fluxos.',
            ],
          },
          {
            heading: 'Design',
            paragraphs: [
              'Gerar jornadas de uso, JTBD, wireframes e protótipos navegáveis com Figma. Validação entre times, testes com usuários, backlog e hand-off.',
            ],
          },
          {
            heading: 'Validação',
            paragraphs: [
              'Testes com usuários, testes internos e em QA. Gerenciamento de backlog, acompanhamento de métricas e vendas.',
            ],
          },
        ],
      },
      {
        id: 'aprendemos',
        label: '04 / O que aprendemos',
        title: 'Decisões-chave e outcomes',
        meta: 'Duração: 2 sprints',
        blocks: [
          {
            heading: 'Decisões',
            items: [
              'Entrar no segmento de e-commerce e priorizar clientes do modelo B2C.',
              'IA Generativa que responde e recomenda produtos.',
              'Nova precificação e novos planos focados no ShopBot.',
              'Definir o nome ShopBot.',
              'Usar a mesma estrutura do produto atual da Leadster.',
              'Nova jornada de onboarding e criação de anúncios e landing page específica.',
            ],
          },
          {
            heading: 'Outcomes',
            items: [
              'Criar integrações com as principais plataformas de e-commerce: Tray, Vtex, Shopify, entre outras.',
              'Criar demonstrações e casos de uso.',
              'Aumentar o limite de caracteres para a base de conhecimento.',
              'Desenvolver um resync automático de leitura e cadastro de produtos na base de conhecimento.',
              'Ajustar a precificação.',
            ],
          },
        ],
      },
      {
        id: 'resultados',
        label: '05 / Resultados',
        title: 'Navegação fluída, aumento na levantada de mão',
        blocks: [
          {
            items: [
              'Adição em R$ 30 mil de MRR em apenas 6 meses.',
              'Menor taxa de churn entre os três produtos da Leadster.',
              'Média de 23x o retorno sobre o investimento.',
              '90% das perguntas são respondidas pela IA.',
              '30% das conversões em vendas.',
              'O principal produto para e-commerce utilizado pelas plataformas brasileiras: Tray, Vtex e Loja Integrada.',
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'seguro-veicular',
    slug: 'seguro-veicular',
    order: '05',
    category: 'Design & Inovação',
    title: 'Democratizando o acesso a seguro veicular',
    description: 'Acione o socorro veicular direto do seu automóvel.',
    href: 'https://medium.com/@matheuuusalmeida98/democratizando-e-agilizando-a-assist%C3%AAncia-veicular-com-a-vw-play-27e5518b2b72',
    external: true,
    status: 'external',
  },
  {
    id: 'reduzindo-tempo-entrega',
    slug: 'reduzindo-tempo-entrega',
    order: '06',
    category: 'Product Design',
    title: 'Reduzindo o tempo de espera para entrega de valor',
    description: 'Clientes configuram em minutos o que levava duas reuniões',
    href: '/projetos/reduzindo-tempo-entrega',
    status: 'published',
    tags: ['UX Design', 'UI Design', 'Produto', 'Processo', 'Case real', 'Estratégia'],
    subtitle: 'Clientes configuram em minutos o que levava duas reuniões',
    heroImages: [
      {
        src: '/assets/images/cases/reduzimento-01.webp',
        width: 1400,
        height: 800,
        alt: '',
        position: 'lead',
      },
      {
        src: '/assets/images/cases/reduzimento-02.webp',
        width: 1400,
        height: 800,
        alt: '',
        position: 'top',
      },
      {
        src: '/assets/images/cases/reduzimento-03.webp',
        width: 1400,
        height: 1192,
        alt: '',
        position: 'bottom-left',
      },
      {
        src: '/assets/images/cases/reduzimento-04.webp',
        width: 1400,
        height: 940,
        alt: '',
        position: 'bottom-right',
      },
    ],
    ctaBand: {
      title: 'Conheça o WhatsApp Suite',
      linkLabel: 'Conheça o WhatsApp',
      href: 'https://leadster.com.br/agente-de-ia-para-whatsapp/?utm_source=branding&utm_medium=cpc&utm_campaign=Branding_leadster',
      external: true,
    },
    sections: [
      {
        id: 'problema',
        label: '01 / Problema',
        title: 'Clientes estavam frustrados com o tempo até ativação do Agente',
        paragraphs: [
          'Com o lançamento do WhatsApp Suite e da promessa de Agentes de IA melhorando o atendimento, clientes entravam no processo de onboard da conta, com a expectativa de já terem a IA atuando desde o primeiro momento. Para isso, eles primeiro pagavam e depois iam para o produto.',
          'A questão é que o processo até a implementação do Agente poderia levar até 40 dias e pedia pelo menos duas reuniões de onboard para conhecer e ativar os principais recursos da plataforma.',
          'Isso gerava uma frustração muito grande e qualquer problema ficava muito maior e difícil da equipe de CS contornar.',
        ],
      },
      {
        id: 'papel',
        label: '02 / Meu papel',
        title: 'Reduzir o tempo de configuração de conta através do Design',
        meta: 'Duração: 1 mês',
        paragraphs: [
          'Como Product Designer, atuei diretamente em entender a frustração dos clientes e o que eles precisavam do produto no primeiro momento. E busquei alinhamentos constantes com equipe de CS para entender o processo de onboard o ongoing deles.',
          'Sendo assim, com insights apoiados em IA, alinhei com a equipe de stakeholders uma ação que poderíamos fazer, para acelerar a configuração inicial e diminuir a necessidade de reuniões.',
          'Criei uma jornada de onboard através de telas em que os clientes apoiados com a equipe de CS já configurava de cara os principais recursos da plataforma de atendimento.',
          'Validei com o time, alinhei com clientes e propomos que os primeiros clientes que comprassem após a a produção das telas, tivesse o meu acompanhamento junto, para ajuda e coleta de feedbacks.',
        ],
      },
      {
        id: 'processo',
        label: '03 / Processo',
        title: 'Gerar uma jornada ágil e simples',
        meta: 'Metodologia: Ágil e Scrum',
        blocks: [
          {
            heading: 'Descoberta',
            paragraphs: [
              'Entender frustração dos clientes e processo de trabalho da equipe de CS. Alinhar expectativas dos stakeholders. Era necessário dar liberdade para os clientes configurarem o necessário logo de início e irem direto para a geração de valor. Equipe de CS focava no mais importante: gerar o melhor agente de IA possível no menor tempo.',
            ],
          },
          {
            heading: 'Definição',
            paragraphs: [
              'Telas de onbaord antes do cliente entrar no produto. Equipe de CS só guiar e reduzir reuniões para focar em estratégia do Agente de IA.',
            ],
          },
          {
            heading: 'Design',
            paragraphs: [
              'Gerar jornadas de uso, JBTD, Wireframes com IA, protótipos navegáveis com Figma e IA. Validação entre times, testes com usuários, backlog e hand-off.',
            ],
          },
          {
            heading: 'Validação',
            paragraphs: [
              'Testes com usuários, testes internos e em QA. Gerenciamento de backlog, acompanhamento de métricas, estar junto nas primeiras implementações.',
            ],
          },
        ],
      },
      {
        id: 'aprendemos',
        label: '04 / O que aprendemos',
        title: 'Decisões-chave e Outcomes',
        meta: 'Duração: 2 sprints',
        blocks: [
          {
            heading: 'Decisões',
            items: [
              'Reduzir reuniões, diminuir tempo de implementação.',
              'Telas de configurações simples e objetivas.',
              'Pular configurações que não sejam prioritárias.',
              'Equipe de CS apenas conectar caixa de entrada, cliente configura o resto: adiciona equipe, cria times, etiquetas de atendimento, horário, templates de conteúdo, csat e automações.',
            ],
          },
          {
            heading: 'Outcomes',
            items: [
              'Nem todos os passos são relevantes para todos, opção de pular todas as etapas.',
              'Trabalhar com histórico de conversas para ir treinando o agente de ia desde o primeiro momento.',
              'Adicionar vídeos de configuração da etapa em questão.',
              'Alguém da equipe será necessário acompanhar.',
              'Decisões chaves e Outcomes',
            ],
          },
        ],
      },
      {
        id: 'resultados',
        label: '05 / Resultados',
        title: 'Navegação fluída, aumento na levantada de mão',
        paragraphs: [
          'Redução de 2 horas para 20 minutos das configurações principais da plataforma.',
          'Redução de reuniões, de 2 para apenas uma.',
          'Aumento na criação de Agentes de IA pela equipe de CS.',
          'Diminuição em 10 dias para o lançamento do Agente de IA para contas que passaram por esse novo onboard.',
        ],
      },
    ],
  },
]

export const PUBLISHED_PROJECTS = PROJECTS.filter((p) => p.status === 'published')
export function getProjectBySlug(slug: string) {
  return PROJECTS.find((p) => p.slug === slug)
}
