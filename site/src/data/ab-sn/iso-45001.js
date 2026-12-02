import {
  imgs,
  logos,
  passoIcons,
  passosComuns,
  metrics,
  heroBadges,
  seloItems,
  etapasBase,
} from "./shared.js";

const F = (id) => `https://framerusercontent.com/images/${id}`;

export default {
  slug: "iso-45001",
  norma: "ISO 45001",
  title: "Consultoria ISO 45001 com a Templum",
  description:
    "Consultoria para certificado ISO 45001. Ajuda 24h por dia, mais de 2000 certificados. Saiba quanto custa e quanto tempo para certificar.",
  obrigado: "/consultoria/iso-45001-obrigado",
  labelEmpresa: "Empresa",
  wppLinha: "Olá! Vim pelo site da Templum e quero saber sobre a ISO 45001.",
  variant: "iso",
  badge: "",
  heroImage: F("oaR1mIPQZIwbw9VA8Q5cRwCk7p8.png"),
  heroImageAlt: "Profissional em ambiente de trabalho com foco em segurança ocupacional",
  h1Before: "Seja ",
  h1Accent: "Certificado na ISO 45001",
  h1Mid: " ou receba 2x o investimento da consultoria Templum de volta.",
  h1Accent2: "",
  h1After: "",
  heroSubHtml:
    "Certifique sua empresa na ISO 45001 com garantia em contrato. Ao concluir todas as etapas da nossa consultoria e, ainda assim, sua empresa não obtiver a certificação, devolvemos <strong>200% do valor investido</strong>.",
  heroBadges,
  cta: "Fale com um especialista",
  metrics,
  bridgeHtml:
    'Resultados que comprovam nossa capacidade de Certificar sua empresa, Melhorar a sua Gestão e <span class="ab-accent">Aumentar seu Faturamento</span>',
  reviewsLeadHtml:
    'Com <span class="ab-accent">nota 4,9 no Google</span>, a Templum é reconhecida pela qualidade técnica, suporte próximo e condução segura dos projetos de certificação, do início à auditoria final.',
  reviews: [
    {
      quote:
        "Excelente prestação de serviço, plataforma interativa e muito fácil de navegar, mesmo sendo uma consultoria remota não nos sentimos sozinhos na execução das tarefas. Tivemos o retorno esperado, com a certificação na norma 9001:2015 em 10 meses de projeto.",
      name: "Daniela Migliavacca",
      role: "Cliente Templum",
      avatar: F("BB4jsvofKyG6GaNfhRjFsy1kY.png"),
    },
    {
      quote:
        "Estamos em processo de certificação ISO 27001 com o apoio da Templum e só tenho elogios até aqui. A consultoria tem sido extremamente profissional, com materiais organizados, plataforma intuitiva e um consultor sempre disponível para tirar dúvidas. A equipe tem nos guiado passo a passo, o que tem feito toda a diferença. Recomendo fortemente para qualquer empresa que busca certificação com qualidade e segurança!",
      name: "Rafael Ferreira de Oliveira",
      role: "ISO 27001",
      avatar: F("iOnwQs1tVL312uT9TiCXza7i8.png"),
    },
    {
      quote:
        "Gostaríamos de registrar nosso sincero agradecimento à consultoria Templum pela parceria sólida, pelo suporte técnico de excelência e pelo comprometimento demonstrado ao longo da nossa jornada rumo à certificação nas normas ISO 14001 e ISO 45001. Mesmo ainda em fase de certificação, já é evidente o valor que essa parceria tem agregado ao nosso sistema de gestão, contribuindo para o fortalecimento da cultura de responsabilidade ambiental e de segurança e saúde ocupacional em nossa organização. Nosso reconhecimento especial vai para toda a equipe da Templum, que tem nos acompanhado com dedicação, competência e profissionalismo exemplar. A forma clara, acessível e estratégica com que conduzem cada etapa nos dá segurança e confiança para avançar com solidez neste processo.",
      name: "Jairo Lemes",
      role: "Impacta Safety, Gestão SST",
      avatar: F("ldJdu2H7hP9N1Mnr1tN53WyCJ3w.png"),
    },
    {
      quote:
        "A Templum é uma empresa reconhecida por sua atuação em consultoria e implementação de sistemas de gestão, oferecendo soluções inovadoras para auxiliar organizações a conquistarem certificações relevantes, como ISO 9001, ISO 45001 e outras. Sua abordagem digital e prática se destaca, simplificando processos que antes eram vistos como burocráticos, tornando a gestão acessível para empresas de diferentes portes e setores. Além disso, o compromisso da Templum em promover o aprendizado contínuo e a autonomia dos clientes é um diferencial. Por meio de ferramentas online e conteúdos educativos, a empresa capacita gestores e equipes a manterem suas certificações de forma sustentável, sem dependências excessivas de consultores externos.",
      name: "Osmar Felipe",
      role: "Cliente Templum",
      avatar: F("DwqClgOsTEhuC9AfBfqVlGmU.png"),
    },
    {
      quote:
        'A plataforma da Templum Consultoria é excelente, mas a plataforma por si só não seria suficiente para atender o objetivo proposto, ela precisa de pessoas "recursos" sendo este o fator essencial para o sucesso e o correto desenvolvimento das atividades. Nos da Pacccillo Advogados Associados contamos com a assessoria e a excelência das consultoras Anicky e da Auditora Tais que foram essencial para o sucesso da NOssa conquista, esclarecendo duvidas de forma clara e objetiva. Obrigada Templum, em espacial a Anicky, Tais e ao Tiago que foi nosso primeiro contato com a empresa',
      name: "Christiane Regina Gomes",
      role: "Cliente Templum",
      avatar: F("FpLBJCX4Ur4NogLTL6szExByY38.png"),
    },
    {
      quote:
        "Estamos em processo de certificação ISO 9001 e ISO 14001 e contratamos a consultoria da Templum para alcançar essas certificações. Durante esse processo, temos certeza de que a Templum foi a melhor escolha que fizemos. A plataforma que eles utilizam facilita muito o entendimento e o acompanhamento da consultoria. Os consultores têm grande conhecimento e conseguem orientar e encaminhar os processos com assertividade.",
      name: "Gleyse Nunes",
      role: "ISO 9001 e 14001",
      avatar: F("7r4PV4CM6D5SM7DviY3Wfraif8.png"),
    },
    {
      quote:
        "Tive a oportunidade de trabalhar com a Templum em 2 projectos de implementação da norma ISO 9001:2015 e devo dizer que foi uma experiência maravilhosa e enriquecedora. Agradeço a Templum pelas soluções de consultoria excelente e o atendimento profissional durante todo o processo. Agradeço em especial aos consultores Carlos Roberto e Paula Risques pelo excelente acompanhamento e empenho com maestria durante todo o processo. Confesso que não gostei da última actualização da plataforma, pois achei menos intuitiva em relação a anterior, mas isso não impede de dar 5 estrelas, pois é uma consultoria que merece.",
      name: "Alessandra da Terra",
      role: "ISO 9001",
      avatar: F("p2v23KYtkLn8NngXwL6lTbLbCOA.png"),
    },
    {
      quote:
        "Estou no processo de implementação da ISO9001 e ISO14001 com a Templum e com a consultora Samady e gostaria de agradecer o suporte que ela tem me dado desde o início, os ganhos são imensuráveis quando temos processos mapeados e implementados e ela sempre esteve ativa na plataforma e tirando todas as minhas dúvidas. Os procedimentos, controles e formulários facilitaram e organizaram tanto a Operação quanto a Administração, gerando maior confiabilidade e rastreabilidade nos processos. Conseguimos melhorar a integração entre os processos, aumentamos a eficiência, o que acaba melhorando a tomada de decisão.",
      name: "Jessica Lapa",
      role: "Agrimol Soluções Agricolas",
      avatar: F("Q1t5xtsc1FpqIbwOZ8BprDxxT8.png"),
    },
  ],
  garantiaEyebrow: "Garantia Templum",
  garantiaTitle: "Certificação ou o DOBRO do dinheiro de volta",
  garantiaBody:
    "Somos a única consultoria no Brasil que devolve o dobro do investimento se você não obtiver a certificação.",
  garantiaImg: imgs.garantia,
  clientesTitle: "Temos orgulho dos +2.000 clientes certificados",
  clientesBody:
    "Histórias de sucesso de empresas que mudaram para melhor e incorporaram a qualidade em suas rotinas.",
  logos,
  seloTitleHtml: "Selo Reconhecido <strong>Pelo Mercado</strong>",
  seloBody:
    "Enquanto você implementa, emitimos um selo e um atestado para você comprovar para o mercado o status da sua implantação",
  seloItems,
  seloImg: imgs.selo,
  motivosTitleHtml: "",
  motivosIntro: "",
  motivosImg: "",
  motivos: [],
  beneficiosTitleHtml: "",
  beneficios: [],
  passosTitleHtml:
    'Facilitamos a transmissão do conhecimento para você certificar na <strong>ISO</strong>. Veja os <span class="ab-accent">7 passos de como implementamos as normas ISO.</span>',
  passos: passosComuns.map((p, i) => ({ ...p, icon: passoIcons[i] })),
  caseVideo: null,
  porQueTitleHtml: "Por que as empresas <strong>escolhem</strong> a Templum..",
  porQueSub: "Segurança, experiência e garantia contratual.",
  porQue: [
    "Experiência comprovada: mais de 30 anos atuando exclusivamente com sistemas de gestão ISO.",
    "Garantia real: devolvemos o dobro do investimento se sua empresa não conquistar o certificado.",
    "Apoio total: do diagnóstico à auditoria externa, acompanhamos cada fase do processo.",
  ],
  coberturaTitle: "Nossa Consultoria ISO é 100% online, atendendo empresas em",
  coberturaAccentHtml:
    'Mais de <span class="ab-accent">800 cidades</span> no Brasil, Portugal e Africa.',
  coberturaBody:
    "Sistemas de gestão da qualidade para empresas dos mais diversos ramos de atividade e tamanho.",
  coberturaImg: imgs.mapa,
  coberturaAntesPorQue: false,
  etapasTitleHtml: 'Como conseguir o certificado <span class="ab-accent">ISO 45001</span>',
  etapasTitle: "Como conseguir o certificado ISO 45001",
  etapasLead:
    "São quatro etapas até o certificado. A Templum conduz o processo com a sua empresa, do diagnóstico até a auditoria do organismo.",
  etapas: etapasBase,
  etapasCta: "Solicite uma proposta",
  preco: null,
  faqEyebrow: "Perguntas frequentes",
  faqTitle: "A ISO 45001 em Detalhes",
  faq: [
    {
      q: "Como a ISO 45001 promove a melhoria contínua?",
      a: "Pelo ciclo PDCA: você identifica perigos, define controles, monitora indicadores de SSO e age sobre incidentes e quase-acidentes. Cada ciclo torna o ambiente de trabalho mais seguro.",
    },
    {
      q: "Qual é a diferença entre ISO 45001 e OHSAS 18001?",
      a: "A ISO 45001 adota a Estrutura de Alto Nível (integra com ISO 9001/14001) e dá mais ênfase à liderança e à participação dos trabalhadores.",
    },
    {
      q: "Como a ISO 45001 se relaciona com outras normas ISO?",
      a: "Ela usa a mesma Estrutura de Alto Nível da ISO 9001 e da ISO 14001, o que permite integrar qualidade, meio ambiente e segurança num único sistema de gestão.",
    },
    {
      q: "Qual é a validade da certificação ISO 45001?",
      a: "O certificado vale 3 anos, com auditorias de manutenção anuais.",
    },
    {
      q: "Como obter a certificação ISO 45001?",
      a: "Implantando o sistema conforme a norma e passando por auditoria de um organismo certificador. A Templum conduz do diagnóstico à auditoria.",
    },
    {
      q: "Quais são os benefícios da implementação da ISO 45001?",
      a: "Redução de acidentes e afastamentos, mais produtividade, conformidade legal e melhor clima organizacional.",
    },
    {
      q: "A certificação ISO 45001 é obrigatória?",
      a: "Não por lei, mas é exigida por muitos contratantes e fortalece a conformidade com as NRs.",
    },
    {
      q: "Quais são os principais elementos da ISO 45001?",
      a: "Liderança e participação, identificação de perigos e riscos, requisitos legais, controle operacional e melhoria contínua.",
    },
    {
      q: "Quem pode usar a ISO 45001?",
      a: "Qualquer organização que queira proteger a saúde e a segurança de quem trabalha nela, independentemente de porte ou setor.",
    },
    {
      q: "Qual é o objetivo principal da ISO 45001?",
      a: "Prevenir lesões e doenças relacionadas ao trabalho, proporcionando locais de trabalho seguros e saudáveis.",
    },
  ],
  finalTitle:
    "Conquiste sua certificação ISO com eficiência, agilidade e o apoio de especialistas.",
  finalSub: "Certificação garantida em contrato ou o dobro do seu investimento de volta.",
  finalImg: imgs.ctaIso,
  finalSplit: false,
  formTitulo: "Solicite uma proposta",
  formSub: "Preencha os dados. Um especialista prepara a proposta para a sua empresa.",
  formCta: "Solicite uma proposta",
};
