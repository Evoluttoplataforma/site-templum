import { baseConsultoria } from "./_base.js";

// Página de segmento: ISO 9001 para empresas de software. Usa cor, preço e prazo da ISO 9001 (`base`).
// Cláusulas conferidas no artigo de requisitos do blog. A coluna "na sua empresa" traz exemplos, não exigências.
export default {
  ...baseConsultoria,
  slug: "iso-9001-software",
  base: "iso-9001",
  publico: "empresas de software",
  hero: {
    titulo: ["Consultoria ISO 9001 para ", "empresas de software", ""],
    sub: "A Templum conduz a implementação a partir da rotina que o seu time já tem: backlog, sprints, testes, publicação e suporte.",
    preco: "",
  },
  canonica: {
    title: "Consultoria ISO 9001 para empresas de software | Templum",
    metaDesc: "Consultoria ISO 9001 para software houses, SaaS e fábricas de software. A partir de R$ 2.500/mês, prazo típico de 6 a 12 meses e garantia de 200% em contrato.",
    logosTitulo: "Empresas que certificaram a ISO 9001 com a Templum",
  },
  paraQuem: [
    { icon: "solar:code-square-bold", t: "Software houses" },
    { icon: "solar:cloud-bold", t: "Empresas de SaaS" },
    { icon: "solar:layers-bold", t: "Fábricas de software" },
    { icon: "solar:settings-bold", t: "Integradores de sistemas" },
    { icon: "solar:headphones-round-bold", t: "Suporte e sustentação" },
    { icon: "solar:users-group-rounded-bold", t: "Alocação de equipes de TI" },
  ],
  perfil: {
    titulo: ["Para quem é a ISO 9001 em ", "empresas de software"],
    sim: "Empresas que desenvolvem, mantêm ou dão suporte a software e precisam atender à exigência de um cliente, participar de licitações ou entregar com mais previsibilidade.",
    nao: "Se o cliente pede prova de segurança da informação, veja a",
    link: { href: "/consultoria/iso-27001/", t: "consultoria ISO 27001" },
  },
  rotina: {
    titulo: ["A ISO 9001 na rotina do ", "time de software"],
    sub: "A norma define o que precisa estar sob controle. Como fazer é escolha da empresa, com Scrum, Kanban ou outro método. Veja exemplos de como o seu time pode atender a cada requisito.",
    linhas: [
      { r: "8.2", t: "Requisitos do cliente", pede: "Entender e analisar o que foi pedido antes de assumir o compromisso.", ex: "Escopo aprovado e histórias com critérios de aceite antes de entrar na sprint." },
      { r: "8.3", t: "Projeto e desenvolvimento", pede: "Planejar as etapas e controlar entradas, revisões, saídas e mudanças.", ex: "Backlog priorizado, revisão de código, testes e registro das mudanças de escopo." },
      { r: "8.4", t: "Fornecedores", pede: "Definir critérios para escolher, avaliar e acompanhar quem fornece.", ex: "Avaliação do provedor de nuvem, das APIs de terceiros e dos desenvolvedores contratados." },
      { r: "8.5.6", t: "Mudanças", pede: "Analisar e controlar as mudanças na entrega, com registro de quem autorizou.", ex: "Controle de versão e aprovação da mudança antes da publicação." },
      { r: "8.6", t: "Liberação", pede: "Liberar só depois de cumprir o que foi planejado, com registro do responsável.", ex: "Testes aprovados e responsável identificado em cada versão publicada." },
      { r: "8.7 e 10.2", t: "Falhas e correções", pede: "Tratar o que saiu errado e agir sobre a causa quando necessário.", ex: "Bug registrado, corrigido e, quando se repete, com a causa investigada." },
      { r: "9.1.2", t: "Satisfação do cliente", pede: "Acompanhar a percepção do cliente sobre a entrega.", ex: "Pesquisa após a entrega, NPS e análise dos chamados de suporte." },
    ],
  },
  casos: {
    titulo: ["Empresas de software que já certificaram com a ", "Templum"],
    sub: "Relatos publicados no blog da Templum.",
    itens: [
      { empresa: "Central Informática", local: "Rondônia", texto: "Precisava da certificação para fornecer um software ao governo. O atendimento ganhou padrão e os prazos passaram a ser cumpridos.", frase: "Hoje conseguimos dar um prazo que conseguimos cumprir, com um produto final melhor.", autor: "Hugo Silva Galves, diretor comercial na época" },
      { empresa: "Wareline", local: "Campinas, SP", texto: "Desenvolve sistemas para hospitais. Passou a medir satisfação do cliente, tempo de atendimento e motivos de atraso.", frase: "Todos os setores foram beneficiados.", autor: "Mariana Spíndola, representante da direção na época" },
      { empresa: "IT Mobile", local: "Software de multa eletrônica", texto: "Precisava da ISO 9001 para homologar o sistema no Denatran. Conseguiu a homologação e passou a acompanhar o produto em todos os processos.", frase: "Antes eu não sabia se a negociação daria lucro ou prejuízo.", autor: "Abílio Campos, gerente comercial na época" },
    ],
    link: { href: "https://certificacaoiso.com.br/empresas-de-softwares-lucram-com-iso-9001/", t: "Ler os três relatos no blog" },
  },
  compara: {
    titulo: ["ISO 9001 ou ISO 27001: ", "qual o seu cliente está pedindo?"],
    sub: "As duas são comuns em contratos de tecnologia e respondem a perguntas diferentes.",
    cols: ["ISO 9001", "ISO 27001"],
    linhas: [
      { l: "O que comprova", a: "Gestão da qualidade: a empresa controla como desenvolve, entrega e melhora.", b: "Gestão da segurança: a empresa controla os riscos sobre as informações que trata." },
      { l: "Quando o cliente pede", a: "Homologação de fornecedores, licitações e contratos de desenvolvimento.", b: "Contratos com dados de clientes, sistemas em nuvem e questionários de segurança." },
      { l: "O que muda na rotina", a: "Requisitos, testes, liberação, prazos e satisfação do cliente.", b: "Acessos, backup, incidentes, fornecedores e tratamento de riscos." },
    ],
    nota: "Precisa das duas? As normas têm a mesma estrutura de cláusulas e podem ser implantadas em um",
    link: { href: "/consultoria/sgi/", t: "sistema de gestão integrado" },
  },
  detalhes: {
    titulo: "Dúvidas de empresas de software sobre a ISO 9001",
    sub: "Para quem desenvolve, mantém ou dá suporte a software.",
    faq: [
      { q: "Empresa de software pode ter certificação ISO 9001?", a: "Sim. A ISO 9001 vale para empresas de qualquer porte e setor, inclusive software houses, SaaS e fábricas de software. A certificação é do sistema de gestão da empresa, no escopo definido, e não do software em si." },
      { q: "A ISO 9001 funciona com Scrum e métodos ágeis?", a: "Sim. A norma não define o método de desenvolvimento. Backlog, critérios de aceite, revisões de sprint e testes podem servir como evidência, desde que o time registre o que a norma pede." },
      { q: "A ISO 9001 vai burocratizar o desenvolvimento?", a: "Não precisa. A norma pede alguns documentos e registros obrigatórios e deixa a empresa decidir o restante. Muitos podem ficar nas ferramentas que o time já usa, como o controle de versão e a gestão de tarefas." },
      { q: "O requisito 8.3, de projeto e desenvolvimento, se aplica a software?", a: "Em geral, sim, quando a empresa cria ou altera software. Se ela só revende ou dá suporte, a aplicação depende do escopo e precisa ser justificada." },
      { q: "Qual é a diferença entre ISO 9001, CMMI e MPS.BR?", a: "A ISO 9001 certifica o sistema de gestão da qualidade da empresa inteira ou de parte dela. CMMI e MPS.BR são modelos que avaliam a maturidade dos processos, com níveis. Confira no edital ou no contrato qual deles é pedido." },
      { q: "Existe uma norma ISO específica para aplicar a ISO 9001 em software?", a: "Existe um guia, a ISO/IEC/IEEE 90003:2018, que orienta a aplicação da ISO 9001:2015 a software. Ele não acrescenta requisitos: a certificação continua sendo a ISO 9001." },
      { q: "A ISO 9001 é obrigatória para vender software ao governo?", a: "Não há uma regra única. Depende do que cada edital ou contrato pede. Antes de começar, confira o texto do edital e o prazo para apresentar o certificado." },
      { q: "Qual versão da ISO 9001 vale hoje?", a: "A versão vigente é a ISO 9001:2026, publicada em 16 de setembro de 2026. Certificados da edição 2015 seguem válidos durante a transição, que termina em 30 de setembro de 2029." },
      { q: "Qual é a validade da certificação ISO 9001?", a: "O certificado vale 3 anos, com auditorias de manutenção anuais." },
    ],
  },
  motivos: [
    { t: "Atender à exigência do cliente", d: "Grandes empresas e órgãos públicos podem pedir a ISO 9001 para homologar fornecedores. Com o certificado, sua empresa responde a essa etapa com um documento reconhecido." },
    { t: "Prazos mais previsíveis", d: "Com requisitos claros e mudanças de escopo registradas, fica mais fácil estimar, negociar e cumprir o que foi combinado." },
    { t: "Conhecimento que fica na empresa", d: "O jeito de desenvolver, testar e atender deixa de depender da memória de uma pessoa. Quem entra no time encontra o caminho registrado." },
  ],
};
