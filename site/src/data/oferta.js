// Fonte única de preço, prazo e garantia das páginas de consultoria.
// Decisões da Raquel em 21/12/2026: sempre "a partir de", só valor mensal,
// nunca total de projeto; certificadora à parte; prazo em faixa com ressalva.
// Normas sem preço/prazo definidos (PQTA, HACCP, ESG, LGPD) ficam fora: só "pedir proposta".

export const GARANTIA =
  "Se passar por todos os processos e ainda assim não certificar, devolvemos 200% do seu investimento.";

export const RESSALVA_PRAZO =
  "Sua empresa pode certificar antes, conforme a disponibilidade e a dedicação da equipe.";

const P2500 = { mes: "2.500", dia: "83", valor: 2500 };
const P2200 = { mes: "2.200", dia: "73", valor: 2200 };
const P3200 = { mes: "3.200", dia: "107", valor: 3200 };

// prazo: texto da faixa típica; prazoFaq: resposta à pergunta "quanto tempo leva?"
export const OFERTA = {
  "iso-9001": { nome: "ISO 9001", ...P2500, prazo: "6 a 12 meses" },
  "iso-14001": { nome: "ISO 14001", ...P3200, prazo: "6 a 12 meses" },
  "iso-27001": { nome: "ISO 27001", ...P3200, prazo: "6 a 12 meses" },
  "iso-45001": { nome: "ISO 45001", ...P3200, prazo: "6 a 12 meses" },
  "iso-37001": { nome: "ISO 37001", ...P3200, prazo: "6 a 12 meses" },
  "iso-42001": {
    nome: "ISO 42001", ...P3200,
    prazo: "4 a 8 meses para quem já tem ISO 27001, ou 8 a 12 meses partindo do zero",
  },
  "fssc-22000": {
    nome: "FSSC 22000", ...P3200,
    prazo: "6 a 12 meses, ou 3 a 6 meses para quem já tem ISO 22000",
  },
  sgi: {
    nome: "SGI", ...P3200,
    prazo: "8 a 12 meses",
    extra: "O SGI é um pacote de três normas integradas pelo investimento mensal de uma.",
  },
  sassmaq: { nome: "SASSMAQ", ...P3200, prazo: "3 a 6 meses", etapa: "do diagnóstico à primeira avaliação" },
  "pbqp-h": { nome: "PBQP-H", ...P2200, prazo: "4 a 7 meses no nível B e 8 a 14 meses no nível A" },
  geric: {
    nome: "GERIC", ...P2200,
    prazo: "2 a 4 meses",
    ressalva: "A decisão de crédito é da Caixa.",
    certificacao: false,
    etapa: "do diagnóstico à aprovação",
  },
};

function etapaDe(o) {
  return o.etapa || "do diagnóstico à auditoria de certificação";
}

export function ofertaDe(slug) {
  return OFERTA[slug] || null;
}

// Selo curto do topo da página: "A partir de R$ 2.500/mês (≈ R$ 83/dia)"
export function precoCurto(o) {
  return `A partir de R$ ${o.mes}/mês (≈ R$ ${o.dia}/dia)`;
}

// Frase-modelo aprovada, igual em site, blog, anúncio e proposta.
export function fraseModelo(o) {
  const ressalva = o.ressalva || RESSALVA_PRAZO;
  const partes = [
    `Consultoria ${o.nome} da Templum: investimento a partir de R$ ${o.mes}/mês (≈ R$ ${o.dia}/dia) ${o.certificacao === false ? "durante o processo" : "durante a implantação"}, conforme porte e escopo da empresa.`,
    o.extra || "",
    `Prazo típico, ${etapaDe(o)}: ${o.prazo}.`,
    ressalva,
    o.certificacao === false ? "" : "Certificadora cobrada à parte.",
    o.certificacao === false ? "" : GARANTIA,
  ];
  return partes.filter(Boolean).join(" ");
}

// Pergunta do modelo de cobrança (Raquel, 22/12/2026). Substitui "por projeto" nas páginas canônicas;
// a pergunta antiga continua nos dados porque as LPs de Ads os compartilham.
export const FAQ_INVESTIMENTO_ANTIGA = "O investimento é por projeto ou por hora?";
export function faqInvestimento(o) {
  const semCert = o.certificacao === false;
  return {
    q: "O investimento é mensal ou por hora?",
    a: `O investimento é mensal, a partir de R$ ${o.mes}/mês ${semCert ? "durante o processo" : "durante a implantação"}, conforme porte e escopo, sem limite de horas e sem cobrança por hora extra.${semCert ? "" : " Certificadora cobrada à parte."}`,
  };
}

// Perguntas literais para o FAQ (e para o schema FAQPage).
export function faqOferta(o) {
  const itens = [
    {
      q: `Quanto custa a consultoria ${o.nome}?`,
      a: `O investimento é a partir de R$ ${o.mes}/mês (≈ R$ ${o.dia}/dia) ${o.certificacao === false ? "durante o processo" : "durante a implantação"}, conforme porte e escopo da empresa.${o.extra ? " " + o.extra : ""}${o.certificacao === false ? "" : " A certificadora é cobrada à parte."}`,
    },
    {
      q: `Quanto custa a consultoria ${o.nome} no total?`,
      a: `O investimento é mensal, a partir de R$ ${o.mes}/mês ${o.certificacao === false ? "durante o processo" : "durante a implantação"}. O total depende do porte, do escopo e do tempo que a sua empresa leva para ${o.certificacao === false ? "concluir o processo" : "certificar"}. Por isso ele é fechado em proposta, antes da assinatura, sem surpresa depois.${o.certificacao === false ? "" : " A certificadora é contratada à parte."}`,
    },
    faqInvestimento(o),
    {
      q: `Quanto tempo leva ${o.certificacao === false ? "o processo do " + o.nome : "a certificação " + o.nome}?`,
      a: `O prazo típico, ${etapaDe(o)}, é de ${o.prazo}. ${o.ressalva || RESSALVA_PRAZO}`,
    },
  ];
  return itens;
}
