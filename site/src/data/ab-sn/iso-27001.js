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
    "Ao concluir todas as etapas da nossa consultoria e, ainda assim, sua empresa não obtiver a certificação, devolvemos <strong>200% do valor investido</strong>.",
  heroBadges,
  cta: "Fale com um especialista",
  metrics,
  // Framer: bridge ANTES das métricas; só "Aumentar seu Faturamento" laranja
  bridgeHtml:
    'Resultados que comprovam nossa capacidade de Certificar sua empresa, Melhorar a sua Gestão e <span class="ab-accent">Aumentar seu Faturamento</span>',
  reviewsLeadHtml:
    'Com <span class="ab-accent">nota 4,9 no Google</span>, a Templum é reconhecida pela qualidade técnica, suporte próximo e condução segura dos projetos de certificação, do início à auditoria final.',
  reviews: [
    {
      "quote": "A Templum é uma empresa reconhecida por sua atuação em consultoria e implementação de sistemas de gestão, oferecendo soluções inovadoras para auxiliar organizações a conquistarem certificações relevantes, como ISO 9001, ISO 45001 e outras. Sua abordagem digital e prática se destaca, simplificando processos que antes eram vistos como burocráticos, tornando a gestão acessível para empresas de diferentes portes e setores. Além disso, o compromisso da Templum em promover o aprendizado contínuo e a autonomia dos clientes é um diferencial. Por meio de ferramentas online e conteúdos educativos, a empresa capacita gestores e equipes a manterem suas certificações de forma sustentável, sem dependências excessivas de consultores externos.",
      "name": "Osmar Felipe",
      "role": "Cliente Templum",
      "avatar": "https://framerusercontent.com/images/DwqClgOsTEhuC9AfBfqVlGmU.png"
    },
    {
      "quote": "A plataforma da Templum Consultoria é excelente, mas a plataforma por si só não seria suficiente para atender o objetivo proposto, ela precisa de pessoas \"recursos\" sendo este o fator essencial para o sucesso e o correto desenvolvimento das atividades. Nos da Pacccillo Advogados Associados contamos com a assessoria e a excelência das consultoras Anicky e da Auditora Tais que foram essencial para o sucesso da NOssa conquista, esclarecendo duvidas de forma clara e objetiva. Obrigada Templum, em espacial a Anicky, Tais e ao Tiago que foi nosso primeiro contato com a empresa",
      "name": "Christiane Regina Gomes",
      "role": "Cliente Templum",
      "avatar": "https://framerusercontent.com/images/FpLBJCX4Ur4NogLTL6szExByY38.png"
    },
    {
      "quote": "Estamos em processo de certificação ISO 9001 e ISO 14001 e contratamos a consultoria da Templum para alcançar essas certificações. Durante esse processo, temos certeza de que a Templum foi a melhor escolha que fizemos. A plataforma que eles utilizam facilita muito o entendimento e o acompanhamento da consultoria. Os consultores têm grande conhecimento e conseguem orientar e encaminhar os processos com assertividade.",
      "name": "Gleyse Nunes",
      "role": "ISO 9001 e 14001",
      "avatar": "https://framerusercontent.com/images/7r4PV4CM6D5SM7DviY3Wfraif8.png"
    },
    {
      "quote": "Tive a oportunidade de trabalhar com a Templum em 2 projectos de implementação da norma ISO 9001:2015 e devo dizer que foi uma experiência maravilhosa e enriquecedora. Agradeço a Templum pelas soluções de consultoria excelente e o atendimento profissional durante todo o processo. Agradeço em especial aos consultores Carlos Roberto e Paula Risques pelo excelente acompanhamento e empenho com maestria durante todo o processo. Confesso que não gostei da última actualização da plataforma, pois achei menos intuitiva em relação a anterior, mas isso não impede de dar 5 estrelas, pois é uma consultoria que merece.",
      "name": "Alessandra da Terra",
      "role": "ISO 9001",
      "avatar": "https://framerusercontent.com/images/p2v23KYtkLn8NngXwL6lTbLbCOA.png"
    },
    {
      "quote": "Estamos em processo de implementação das normas ISO 27001 + ISO 27701/LGPD, uma dificuldade que tínhamos antes de contratarmos a Templum, estávamos indo para o caminho certo? E a Templum além de mostrar o caminho, está junto com a gente construindo essa estrada com destino a nossa tão esperada certificação. Estamos muito sastisfeitos com a consultoria da Templum e em especial com o nosso consultor Everton Hora. Obrigado a todos pela parceria de sempre!",
      "name": "Jairo Lemes",
      "role": "ISO 27001 + 27701",
      "avatar": "https://framerusercontent.com/images/ldJdu2H7hP9N1Mnr1tN53WyCJ3w.png"
    },
    {
      "quote": "Estou no processo de implementação da ISO9001 e ISO14001 com a Templum e com a consultora Samady e gostaria de agradecer o suporte que ela tem me dado desde o início, os ganhos são imensuráveis quando temos processos mapeados e implementados e ela sempre esteve ativa na plataforma e tirando todas as minhas dúvidas. Os procedimentos, controles e formulários facilitaram e organizaram tanto a Operação quanto a Administração, gerando maior confiabilidade e rastreabilidade nos processos. Conseguimos melhorar a integração entre os processos, aumentamos a eficiência, o que acaba melhorando a tomada de decisão.",
      "name": "Jessica Lapa",
      "role": "Agrimol Soluções Agricolas",
      "avatar": "https://framerusercontent.com/images/Q1t5xtsc1FpqIbwOZ8BprDxxT8.png"
    },
    {
      "quote": "Iniciamos o projeto de implantação da NBR ISO 27001 + LGPD em junho de 2021 com a Templum, e estamos encaminhando para a certificação. Em todo esse período de implantação passamos por alguns percalços, mas dia após dia conseguimos analisar e definir melhor os processos existentes da organização. Ainda tem muito chão pela frente, mas o principal que é o reconhecimento das equipes perante a norma e os procedimentos que garantem a segurança da informação é o que nos motiva enquanto comitê a seguirmos na busca por uma cultura de segurança bem estruturada. Meu agradecimento à Templum por todo o suporte nessa etapa tão importante de nossas vidas.",
      "name": "Daniela Migliavacca",
      "role": "ISO 27001 + LGPD",
      "avatar": "https://framerusercontent.com/images/BB4jsvofKyG6GaNfhRjFsy1kY.png"
    },
    {
      "quote": "Estamos em processo de certificação ISO 27001 com o apoio da Templum e só tenho elogios até aqui. A consultoria tem sido extremamente profissional, com materiais organizados, plataforma intuitiva e um consultor sempre disponível para tirar dúvidas. A equipe tem nos guiado passo a passo, o que tem feito toda a diferença. Recomendo fortemente para qualquer empresa que busca certificação com qualidade e segurança!",
      "name": "Rafael Ferreira de Oliveira",
      "role": "ISO 27001",
      "avatar": "https://framerusercontent.com/images/iOnwQs1tVL312uT9TiCXza7i8.png"
    }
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
  seloTitleHtml: 'Selo Reconhecido <strong>Pelo Mercado</strong>',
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
  porQueTitleHtml: 'Por que as empresas <strong>escolhem</strong> a Templum..',
  porQueSub: "Segurança, experiência e garantia contratual.",
  porQue: [
    "Experiência comprovada: mais de 30 anos atuando exclusivamente com sistemas de gestão ISO.",
    "Garantia real: devolvemos o dobro do investimento se sua empresa não conquistar o certificado.",
    "Apoio total: do diagnóstico à auditoria externa, acompanhamos cada fase do processo.",
  ],
  coberturaTitle: "Nossa Consultoria ISO é 100% online, atendendo empresas em",
  coberturaAccentHtml: 'Mais de <span class="ab-accent">800 cidades</span> no Brasil, Portugal e Africa.',
  coberturaBody: "Sistemas de gestão da qualidade para empresas dos mais diversos ramos de atividade e tamanho.",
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
    { q: "Quanto tempo leva para conseguir a certificação?", a: "Em geral, de 6 a 12 meses. O prazo realista sai no diagnóstico, conforme porte, maturidade e escopo." },
    { q: "Preciso ter equipe de TI interna?", a: "Não é obrigatório. Atendemos estruturas internas, terceirizadas ou híbridas." },
    { q: "A certificação é mesmo garantida por contrato?", a: "Sim. A garantia de 200% está em contrato: certifique ou receba o dobro do investimento de volta, nas condições previstas." },
    { q: "E se eu não passar na auditoria?", a: "Se você concluir todas as etapas da consultoria e ainda assim não obtiver a certificação, recebe 200% do valor investido de volta." },
    { q: "É possível adaptar o projeto à minha realidade?", a: "Totalmente. O plano é personalizado a partir do diagnóstico da sua empresa." },
    { q: "Já tenho processos internos - isso ajuda ou atrapalha?", a: "Ajuda. Partimos do que já existe e organizamos o que falta para a norma." },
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
  formSub: "Preencha os dados. Um especialista prepara a proposta para a sua empresa.",
  formCta: "Solicite uma proposta",
};
