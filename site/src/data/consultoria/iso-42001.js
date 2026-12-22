import { baseConsultoria } from "./_base.js";

// Redações exatas aprovadas pela Raquel em 22/12/2026. Valem só para a página canônica
// /consultoria/iso-42001/ (bloco `canonica`, lido por [slug].astro). A LP de Ads não usa.
const GARANTIA_42001 =
  "Se a empresa concluir todas as etapas da consultoria e ainda assim não obtiver a certificação, a Templum devolve 200% do valor investido na consultoria, nas condições do contrato.";
const PRECO_42001 =
  "Na Templum, a consultoria para implantação da ISO 42001 parte de R$ 3.200/mês. O valor final depende do escopo, do número de sistemas de IA e da maturidade da empresa. O custo do organismo certificador é contratado à parte.";

export default {
  ...baseConsultoria,
  slug: "iso-42001",
  hero: {
    titulo: ["Do diagnóstico à certificação ISO 42001: a ", "inteligência artificial", " da sua empresa sob governança."],
    sub: "Certificamos sua empresa com garantia em contrato.",
    preco: "",
  },
  paraQuem: [
    { icon: "solar:code-square-bold", t: "Tecnologia e software" },
    { icon: "solar:card-bold", t: "Bancos e fintechs" },
    { icon: "solar:health-bold", t: "Saúde e dados sensíveis" },
    { icon: "solar:users-group-rounded-bold", t: "RH e recrutamento" },
    { icon: "solar:factory-bold", t: "Indústria e automação" },
    { icon: "solar:buildings-3-bold", t: "Setor público e regulados" },
  ],
  detalhes: {
    titulo: "A ISO 42001 em detalhes",
    sub: "Governança de inteligência artificial para empresas que desenvolvem, fornecem ou simplesmente usam IA e precisam provar controle.",
    faq: [
      { q: "O que é a ISO 42001?", a: "É a primeira norma internacional certificável de Sistema de Gestão de Inteligência Artificial (SGIA). Publicada em 2023, ela estabelece como a empresa deve governar o ciclo de vida da IA que desenvolve ou utiliza: política, papéis, avaliação de riscos, avaliação de impacto sobre pessoas, qualidade dos dados, transparência e controle de fornecedores." },
      { q: "Minha empresa só usa IA de terceiros. Ainda assim preciso da 42001?", a: "Sim, e esse é o caso mais comum. A norma se aplica a quem desenvolve, fornece ou usa sistemas de IA. Se a sua empresa roda um copiloto no atendimento, um modelo de score, uma triagem de currículos ou qualquer ferramenta de IA sobre dado de cliente, a responsabilidade pelo resultado é sua, não do fornecedor." },
      { q: "Qual a diferença entre a ISO 42001 e a ISO 27001?", a: "A 27001 protege a informação: confidencialidade, integridade e disponibilidade. A 42001 governa a decisão que a IA toma com essa informação: viés, explicabilidade, impacto sobre pessoas e sociedade, supervisão humana. São complementares: quem já tem a 27001 aproveita boa parte da estrutura e certifica a 42001 em menos tempo." },
      { q: "A ISO 42001 ajuda no Marco Legal da IA e no EU AI Act?", a: "Ajuda, e muito. A norma organiza exatamente as evidências que essas regulações cobram: inventário de sistemas de IA, avaliação de risco e de impacto, documentação técnica, supervisão humana e rastreabilidade. Quem já tem o sistema de gestão rodando chega na regulação com o dever de casa feito, e não correndo atrás." },
      { q: "Quanto tempo leva para conseguir a certificação?", a: "Depende do tamanho da empresa, de quantos sistemas de IA estão no escopo e da maturidade atual. No diagnóstico inicial apresentamos um cronograma realista. O método e a plataforma Templum OS encurtam o caminho." },
      { q: "Preciso ter time de dados ou cientistas de IA?", a: "Não. Conduzimos a implementação e elaboramos os documentos. O envolvimento de quem cuida de TI, dados ou jurídico ajuda a mapear os sistemas, mas não é pré-requisito para começar." },
      { q: "A certificação é mesmo garantida por contrato?", a: "Sim. Se você concluir todas as etapas do método e ainda assim não certificar, devolvemos 200% do investimento." },
      { q: "E se eu não passar na auditoria?", a: "Acompanhamos a auditoria do início ao fim e tratamos eventuais não-conformidades até a certificação, coberto pela garantia." },
      { q: "Já tenho ISO 9001 ou 27001. Isso ajuda ou atrapalha?", a: "Ajuda muito. A 42001 segue a mesma estrutura de alto nível das outras normas ISO, então contexto, liderança, auditoria interna e análise crítica são aproveitados. Na prática, você integra a IA ao sistema de gestão que já roda em vez de criar um segundo sistema paralelo." },
      { q: "Qual é a validade da certificação?", a: "3 anos, com auditorias de manutenção anuais." },
      { q: "O investimento é por projeto ou por hora?", a: "Por projeto, sem limite de horas. Você sabe o valor do início ao fim e não paga a mais por dúvidas ou reuniões extras." },
      { q: "A plataforma substitui reuniões presenciais?", a: "Sim. A consultoria é 100% online: pela plataforma Templum OS você acompanha tarefas, documentos e checkpoints, com o consultor disponível em tempo real no horário comercial." },
    ],
  },
  canonica: {
    title: "Consultoria ISO 42001 com a Templum | Gestão de IA",
    metaDesc: "Consultoria ISO 42001 da Templum: implantação do sistema de gestão de inteligência artificial, 100% online, a partir de R$ 3.200/mês. Peça uma proposta.",
    ogImage: "/assets/og/consultoria-iso-42001.jpg",
    heroSub: "A Templum conduz e orienta a implantação do sistema de gestão de inteligência artificial na sua empresa.",
    garantia: GARANTIA_42001,
    preco: PRECO_42001,
    precoCurto: "A partir de R$ 3.200/mês",
    chips: ["30 anos de experiência", "Atendimento 100% online", "Resultados comprovados"],
    incluso: [
      "Consultor dedicado",
      "Plataforma Templum OS para organizar toda a gestão",
      "Todos os documentos elaborados por nós",
      "Suporte diário com especialistas em horário comercial",
      "Selo “Estamos Implementando” para exibir ao mercado",
      `Garantia de 200% em contrato. ${GARANTIA_42001}`,
    ],
    logosTitulo: "Empresas que certificaram com a Templum",
    orgDescription: "Consultoria de certificações ISO com método próprio: há mais de 30 anos organiza a gestão de empresas do diagnóstico à auditoria, com atendimento 100% online em todo o Brasil.",
    // Respostas que substituem as do FAQ compartilhado, pela pergunta original.
    faqTroca: {
      "A certificação é mesmo garantida por contrato?": { q: "Como funciona a garantia de 200%?", a: `${GARANTIA_42001} O certificado é emitido por um organismo certificador independente.` },
      "E se eu não passar na auditoria?": { q: "E se eu não passar na auditoria?", a: `Acompanhamos a auditoria do início ao fim e orientamos o tratamento das não conformidades. ${GARANTIA_42001}` },
      "O investimento é por projeto ou por hora?": { q: "O investimento é por projeto ou por hora?", a: "O investimento é mensal, a partir de R$ 3.200/mês. O valor final depende do escopo, do número de sistemas de IA e da maturidade da empresa." },
    },
  },
  motivos: [
    { t: "A exigência já chegou aos contratos", d: "Cliente grande, banco e órgão público começaram a perguntar como você governa a IA que roda sobre o dado deles. Sem uma resposta auditável, a due diligence trava a venda. O concorrente que tem o certificado passa na frente." },
    { t: "Conformidade regulatória com prova, não com promessa", d: "Marco Legal da IA no Brasil, EU AI Act para quem exporta ou atende cliente europeu, LGPD e ANPD no dia a dia. A 42001 organiza inventário, avaliação de impacto e documentação técnica: é a evidência que o regulador pede, pronta antes de ele pedir." },
    { t: "Risco de IA deixa de ser opinião", d: "A norma exige avaliação formal de risco e de impacto do sistema de IA, inclusive sobre as pessoas afetadas pela decisão automatizada. Viés, alucinação e erro deixam de ser descobertos pelo cliente e passam a ser tratados antes de virar incidente." },
    { t: "Governança do dado que alimenta o modelo", d: "Proveniência, qualidade, preparação e uso do dado de treinamento passam a ter regra e responsável. Menos modelo aprendendo com base suja, menos retrabalho, menos exposição jurídica sobre o que entrou no treinamento." },
    { t: "Supervisão humana onde ela importa", d: "A 42001 obriga definir quem decide, quem revisa e onde a máquina não decide sozinha. Isso protege a empresa quando a IA erra, porque existe processo documentado, e não uma caixa-preta sem dono." },
    { t: "Integra ao sistema de gestão que você já tem", d: "Mesma estrutura de alto nível da ISO 9001, 14001, 27001 e 45001. Quem já é certificado aproveita contexto, liderança, auditoria interna e análise crítica: um sistema só, uma auditoria só, sem duplicar burocracia." },
    { t: "Diferenciação enquanto ainda é raro", d: "A 42001 é recente e o número de empresas certificadas no Brasil ainda é pequeno. Certificar agora coloca sua marca como referência de IA responsável no seu setor. É uma janela que fecha à medida que o mercado se move." },
    { t: "Confiança de quem compra, investe e regula", d: "Investidor, seguradora e comitê de compliance passaram a olhar risco de IA na hora de avaliar a empresa. Um certificado internacional responde a todos eles com o mesmo documento e reduz fricção em cada mesa." },
  ],
};
