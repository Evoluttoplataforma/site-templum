import { baseConsultoria } from "./_base.js";

// Página de segmento: ISO 27001 para empresas SaaS. Usa cor, preço, prazo e case da ISO 27001 (`base`).
// Cláusulas 4 a 10 são requisitos; controles do Anexo A entram conforme os riscos (Declaração de Aplicabilidade).
export default {
  ...baseConsultoria,
  slug: "iso-27001-saas",
  base: "iso-27001",
  publico: "empresas SaaS",
  hero: {
    titulo: ["Consultoria ISO 27001 para ", "empresas SaaS", ""],
    sub: "A Templum conduz a implementação a partir do que o seu time já usa: nuvem, controle de acessos, publicação de versões, backup e resposta a incidentes.",
    preco: "",
  },
  canonica: {
    title: "Consultoria ISO 27001 para empresas SaaS | Templum",
    metaDesc: "Consultoria ISO 27001 para empresas SaaS. A partir de R$ 3.200/mês, prazo típico de 6 a 12 meses, case BB Tecnologia e garantia de 200% em contrato.",
    logosTitulo: "Empresas que certificaram com a Templum",
  },
  paraQuem: [
    { icon: "solar:cloud-bold", t: "SaaS B2B" },
    { icon: "solar:card-bold", t: "Fintechs" },
    { icon: "solar:health-bold", t: "Healthtechs" },
    { icon: "solar:users-group-rounded-bold", t: "Softwares de RH e folha" },
    { icon: "solar:document-text-bold", t: "Gestão de documentos" },
    { icon: "solar:server-bold", t: "Hospedagem e dados" },
  ],
  perfil: {
    titulo: ["Para quem é a ISO 27001 em ", "empresas SaaS"],
    sim: "Empresas que guardam ou processam dados de clientes na nuvem e precisam comprovar segurança em contratos, homologações e questionários.",
    nao: "Se o cliente exige um relatório SOC 2, confirme antes se ele aceita a ISO 27001.",
  },
  rotina: {
    titulo: ["A ISO 27001 na rotina de um ", "SaaS"],
    sub: "As cláusulas 4 a 10 são obrigatórias. Os controles do Anexo A entram conforme os riscos da empresa e ficam registrados na Declaração de Aplicabilidade.",
    cols: ["Item da norma", "Do que trata", "Exemplo no seu SaaS"],
    linhas: [
      { r: "Cláusula 4.3", t: "Escopo", pede: "Definir o que o sistema de gestão cobre e o que vai aparecer no certificado.", ex: "O produto que o cliente contrata, com a equipe e a infraestrutura que o mantêm." },
      { r: "Cláusula 6.1", t: "Riscos", pede: "Avaliar os riscos à informação e decidir como tratar cada um.", ex: "Acesso indevido, mistura de dados entre clientes e queda do serviço." },
      { r: "Anexo A 5.15 e 8.2", t: "Acessos", pede: "Controlar quem acessa o quê, com atenção aos acessos privilegiados.", ex: "Acesso à produção por função, com segundo fator e revisão periódica." },
      { r: "Anexo A 5.23", t: "Serviços em nuvem", pede: "Definir como contratar, usar, gerenciar e encerrar serviços em nuvem.", ex: "Registro do que é responsabilidade do provedor e do que é da sua empresa." },
      { r: "Anexo A 8.25 e 8.28", t: "Desenvolvimento seguro", pede: "Incluir segurança no ciclo de desenvolvimento e na escrita do código.", ex: "Revisão de código, checagem de dependências e senhas fora do repositório." },
      { r: "Anexo A 8.31 e 8.32", t: "Ambientes e mudanças", pede: "Separar desenvolvimento, teste e produção e controlar as mudanças.", ex: "Publicação aprovada, com histórico e caminho para voltar à versão anterior." },
      { r: "Anexo A 8.13", t: "Backup", pede: "Manter cópias de segurança e testá-las com regularidade.", ex: "Teste de restauração agendado, com o resultado registrado." },
      { r: "Anexo A 5.24 e 5.26", t: "Incidentes", pede: "Planejar e executar a resposta a incidentes de segurança.", ex: "Responsáveis definidos, passos combinados e critério para avisar o cliente." },
    ],
  },
  compara: {
    tag: "Certificado ou relatório",
    titulo: ["ISO 27001 ou SOC 2: ", "qual o seu cliente está pedindo?"],
    sub: "As duas aparecem em questionários de segurança, mas entregam documentos diferentes.",
    cols: ["ISO 27001", "SOC 2"],
    linhas: [
      { l: "O que é", a: "Norma internacional de gestão da segurança da informação.", b: "Modelo de relatório de auditoria criado pela AICPA, dos Estados Unidos." },
      { l: "O que a empresa recebe", a: "Certificado emitido por uma certificadora, válido por 3 anos, com auditorias anuais.", b: "Relatório emitido por uma firma de auditoria sobre os controles avaliados." },
      { l: "Quando o cliente pede", a: "Contratos, editais e homologação de fornecedores no Brasil e no exterior.", b: "Principalmente em vendas para clientes dos Estados Unidos." },
    ],
    nota: "A Templum atende à ISO 27001. Se o cliente também avalia a qualidade do desenvolvimento, veja a",
    link: { href: "/consultoria/iso-9001-software/", t: "consultoria ISO 9001 para empresas de software" },
  },
  detalhes: {
    titulo: "Dúvidas de empresas SaaS sobre a ISO 27001",
    sub: "Para quem vende software em nuvem e precisa comprovar segurança.",
    faq: [
      { q: "Uma empresa SaaS pequena pode ter ISO 27001?", a: "Sim. A norma vale para empresas de qualquer porte. O escopo e os controles são definidos conforme o negócio e os riscos, então uma equipe enxuta pode ter um sistema simples e completo." },
      { q: "Meu provedor de nuvem já tem ISO 27001. Isso cobre o meu SaaS?", a: "Não. O certificado do provedor cobre os serviços dele. Acessos, código, configuração da nuvem, equipe e atendimento a incidentes continuam sob a sua responsabilidade e precisam do seu próprio certificado." },
      { q: "Posso certificar só o produto, e não a empresa inteira?", a: "Pode, desde que o escopo seja coerente e inclua as pessoas, os processos e a infraestrutura que mantêm o produto. O certificado precisa cobrir o serviço que o cliente contrata, ou ele não responde à exigência." },
      { q: "Qual é a diferença entre ISO 27001 e SOC 2?", a: "A ISO 27001 gera um certificado do sistema de gestão, reconhecido internacionalmente. O SOC 2 gera um relatório de auditoria e é pedido principalmente por clientes dos Estados Unidos. Confirme com o cliente qual ele aceita." },
      { q: "A ISO 27001 dispensa o questionário de segurança do cliente?", a: "Depende do cliente. Alguns aceitam o certificado no lugar de parte das perguntas, outros mantêm o questionário. Em qualquer caso, as respostas ficam prontas, porque políticas, controles e registros já estão organizados." },
      { q: "A ISO 27001 exige pentest?", a: "A norma não cita o pentest como obrigatório. Ela trata de vulnerabilidades e de testes de segurança, e a empresa define como atender conforme os riscos. Alguns clientes pedem o teste em contrato." },
      { q: "ISO 27001 é o mesmo que estar em conformidade com a LGPD?", a: "Não. A ISO 27001 organiza a segurança da informação e ajuda na proteção de dados pessoais, mas a LGPD tem obrigações próprias, como base legal e atendimento aos titulares." },
      { q: "O time precisa parar o desenvolvimento para implantar a norma?", a: "Não. A Templum elabora os documentos, e o cronograma considera a rotina da empresa. O time participa das decisões, aplica os controles e gera as evidências." },
      { q: "Qual versão da ISO 27001 vale hoje?", a: "A ISO/IEC 27001:2022, com 93 controles de referência no Anexo A." },
      { q: "Qual é a validade da certificação ISO 27001?", a: "O certificado vale 3 anos, com auditorias de manutenção anuais." },
    ],
  },
  motivos: [
    { t: "Responder à exigência do cliente", d: "Empresas que contratam software em nuvem podem pedir a ISO 27001 na homologação. O certificado responde a essa etapa com a avaliação de uma certificadora independente." },
    { t: "Questionários com resposta pronta", d: "Políticas, controles e registros ficam organizados em um só lugar. O time comercial deixa de montar cada resposta do zero." },
    { t: "Menos risco para os dados do cliente", d: "A empresa sabe quais são os riscos, quem cuida de cada um e o que fazer quando algo dá errado." },
  ],
};
