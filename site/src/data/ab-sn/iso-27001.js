import {
  imgs,
  logos,
  passoIcons,
  passosComuns,
  metrics,
  seloItems,
  etapasBase,
} from "./shared.js";

const F = (id) => `/assets/lp-ads/${id}`;

export default {
  slug: "iso-27001",
  norma: "ISO 27001",
  title: "Consultoria ISO 27001 com a Templum",
  description:
    "Consultoria ISO 27001 com garantia de 200% em contrato. Certifique ou receba o dobro do investimento de volta.",
  obrigado: "/consultoria/iso-27001-obrigado",
  labelEmpresa: "Empresa",
  wppLinha: "Olá! Vim pelo site da Templum e quero saber sobre a ISO 27001.",
  variant: "iso",
  badge: "",
  heroImage: F("VAxSaZmaLcNQKso7OMF2t8pH7k.jpg"),
  heroImageAlt: "Profissional em notebook trabalhando em segurança da informação",
  h1Before: "Seja ",
  h1Accent: "Certificado na ISO 27001",
  h1Mid: " ou receba 2x o investimento da consultoria Templum de volta.",
  h1Accent2: "",
  h1After: "",
  heroSubHtml:
    "Atenda às exigências de segurança da informação dos seus clientes com uma consultoria especializada na implantação da ISO 27001 e garantia de certificação em contrato.",
  heroBadges: [
    "Para fechar contratos que exigem ISO 27001",
    "Prazo definido no diagnóstico",
    "Suporte sem limite de horas",
  ],
  heroCta: "QUERO CONQUISTAR A ISO 27001",
  cta: "Fale com um especialista",
  metrics,
  // Framer: bridge ANTES das métricas; só "Aumentar seu Faturamento" laranja
  bridgeHtml:
    'Resultados que comprovam nossa capacidade de Certificar sua empresa, Melhorar a sua Gestão e <span class="ab-accent">Aumentar seu Faturamento</span>',
  reviewsLeadHtml:
    'Com <span class="ab-accent">nota 4,9 no Google</span>, a Templum é reconhecida pela qualidade técnica, suporte próximo e condução segura dos projetos de certificação, do início à auditoria final.',
  caseDestaque: {
    eyebrow: "Case ISO 27001",
    title: "BB Tecnologia e Serviços: zero não conformidades na auditoria de certificação",
    body:
      "A BB Tecnologia e Serviços, do Conglomerado Banco do Brasil, concluiu a auditoria de certificação ISO 27001:2022 com zero não conformidades e recomendação para certificação pela QMS. O projeto foi conduzido pela Templum.",
  },
  reviews: [
    {
      quote:
        "Estamos em processo de implementação das normas ISO 27001 + ISO 27701/LGPD, uma dificuldade que tínhamos antes de contratarmos a Templum, estávamos indo para o caminho certo? E a Templum além de mostrar o caminho, está junto com a gente construindo essa estrada com destino a nossa tão esperada certificação. Estamos muito sastisfeitos com a consultoria da Templum e em especial com o nosso consultor Everton Hora. Obrigado a todos pela parceria de sempre!",
      name: "Jairo Lemes",
      role: "ISO 27001 + 27701",
      avatar: F("ldJdu2H7hP9N1Mnr1tN53WyCJ3w.png"),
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
        "Estou no processo de implementação da ISO9001 e ISO14001 com a Templum e com a consultora Samady e gostaria de agradecer o suporte que ela tem me dado desde o início, os ganhos são imensuráveis quando temos processos mapeados e implementados e ela sempre esteve ativa na plataforma e tirando todas as minhas dúvidas. Os procedimentos, controles e formulários facilitaram e organizaram tanto a Operação quanto a Administração, gerando maior confiabilidade e rastreabilidade nos processos. Conseguimos melhorar a integração entre os processos, aumentamos a eficiência, o que acaba melhorando a tomada de decisão.",
      name: "Jessica Lapa",
      role: "Agrimol Soluções Agrícolas",
      avatar: F("Q1t5xtsc1FpqIbwOZ8BprDxxT8.png"),
    },
  ],
  garantiaEyebrow: "Garantia Templum",
  garantiaTitle: "Certificação ou o DOBRO do dinheiro de volta",
  garantiaBody:
    "Garantia em contrato: se sua empresa concluir todas as etapas da consultoria e não obtiver a certificação, devolvemos o dobro do investimento.",
  garantiaImg: imgs.garantia,
  clientesTitle: "Temos orgulho dos +2.000 clientes certificados",
  clientesBody:
    "Histórias de empresas que estruturaram a gestão e a segurança da informação com a Templum.",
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
    'Facilitamos a transmissão do conhecimento para você certificar na <strong>ISO 27001</strong>. Veja os <span class="ab-accent">7 passos de como implementamos as normas ISO.</span>',
  passos: passosComuns.map((p, i) => ({ ...p, icon: passoIcons[i] })),
  caseVideo: null,
  porQueTitleHtml: "Por que as empresas <strong>escolhem</strong> a Templum",
  porQueSub: "Segurança, experiência e garantia contratual.",
  porQue: [
    "Experiência comprovada: mais de 30 anos atuando exclusivamente com sistemas de gestão ISO.",
    "Garantia real: devolvemos o dobro do investimento se sua empresa não conquistar o certificado.",
    "Apoio total: do diagnóstico à auditoria externa, acompanhamos cada fase do processo.",
  ],
  coberturaTitle: "Nossa Consultoria ISO é 100% online, atendendo empresas em",
  coberturaAccentHtml: 'Mais de <span class="ab-accent">800 cidades</span> no Brasil, Portugal e Africa.',
  coberturaBody:
    "Sistemas de gestão de segurança da informação para empresas de diferentes setores e portes.",
  coberturaImg: imgs.mapa,
  coberturaAntesPorQue: false,
  etapasTitleHtml: 'Como conseguir o certificado <span class="ab-accent">ISO 27001</span>',
  etapasTitle: "Como conseguir o certificado ISO 27001",
  etapasLead:
    "São quatro etapas até o certificado. A Templum conduz o processo com a sua empresa, do diagnóstico até a auditoria do organismo.",
  etapas: etapasBase,
  etapasCta: "Solicite uma proposta",
  preco: null,
  faqEyebrow: "Perguntas frequentes",
  faqTitle: "A ISO 27001 em Detalhes",
  faq: [
    {
      q: "Quanto custa a consultoria ISO 27001?",
      a: "Como referência, costuma ser a partir de R$ 40 mil. O valor varia bastante conforme porte, escopo e maturidade da empresa, e só o diagnóstico define o investimento. A auditoria do organismo certificador é contratada à parte.",
    },
    {
      q: "A ISO 27001 ajuda na adequação à LGPD?",
      a: "Ajuda. A ISO 27001 estrutura a segurança da informação, e a ISO 27701 amplia o sistema para privacidade e proteção de dados pessoais. A Templum implanta as duas juntas quando a empresa também precisa responder à LGPD.",
    },
    {
      q: "Quanto tempo leva para conseguir a certificação?",
      a: "Em geral, de 6 a 12 meses. O prazo realista sai no diagnóstico, conforme porte, maturidade e escopo.",
    },
    { q: "Preciso ter equipe de TI interna?", a: "Não é obrigatório. Atendemos estruturas internas, terceirizadas ou híbridas." },
    {
      q: "A certificação é mesmo garantida por contrato?",
      a: "Sim. A garantia de 200% está em contrato: certifique ou receba o dobro do investimento de volta, nas condições previstas.",
    },
    {
      q: "E se eu não passar na auditoria?",
      a: "Se você concluir todas as etapas da consultoria e ainda assim não obtiver a certificação, recebe 200% do valor investido de volta.",
    },
    { q: "É possível adaptar o projeto à minha realidade?", a: "Totalmente. O plano é personalizado a partir do diagnóstico da sua empresa." },
    {
      q: "Já tenho processos internos - isso ajuda ou atrapalha?",
      a: "Ajuda. Partimos do que já existe e organizamos o que falta para a norma.",
    },
    { q: "Como funciona o suporte?", a: "Suporte ilimitado na plataforma, WhatsApp e chamadas em horário comercial." },
    { q: "E se eu tiver urgência?", a: "Há planos acelerados. Combinamos o ritmo no diagnóstico." },
    { q: "O investimento é por projeto ou por hora?", a: "Por projeto, com suporte ilimitado. Sem contagem de horas." },
    { q: "A plataforma substitui reuniões presenciais?", a: "Sim. A consultoria é 100% digital, com acompanhamento próximo." },
  ],
  finalTitle: "Conquiste sua certificação ISO 27001 com eficiência, agilidade e o apoio de especialistas.",
  finalSub: "Certificação garantida em contrato ou o dobro do seu investimento de volta.",
  finalImg: imgs.ctaIso,
  finalSplit: false,
  formTitulo: "Solicite uma proposta",
  formSub: "Preencha nome, e-mail, telefone e empresa. Em seguida você pode seguir pelo WhatsApp.",
  formCta: "Solicite uma proposta",
  // Teste Ads (só esta LP): sem atalho WA; conversão = form → obrigado (WA liberado lá).
  whatsappAposForm: true,
};
