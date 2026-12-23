// "Para quem é / quando não é o melhor caminho" por norma, só nas páginas canônicas.
export const PERFIL = {
  "iso-27001": {
    sim: "Empresas que tratam dados de clientes e precisam comprovar segurança da informação em contratos.",
    nao: "Se a necessidade é só adequar a empresa à LGPD, veja a",
    link: { href: "/consultoria/lgpd/", t: "consultoria LGPD" },
    segmento: { q: "Sua empresa vende software em nuvem?", href: "/consultoria/iso-27001-saas/", t: "consultoria ISO 27001 para empresas SaaS" },
  },
  "iso-9001": {
    sim: "Empresas que precisam organizar processos, atender a exigência de um cliente ou participar de licitações.",
    nao: "Se a empresa quer só o certificado, sem mudar a rotina.",
    segmento: { q: "Sua empresa desenvolve software?", href: "/consultoria/iso-9001-software/", t: "consultoria ISO 9001 para empresas de software" },
  },
  "pbqp-h": {
    artigo: "o",
    sim: "Construtoras que querem acessar programas habitacionais e financiamentos que exigem o nível A ou B.",
    nao: "Se a empresa não executa obras, veja a",
    link: { href: "/consultoria/iso-9001/", t: "consultoria ISO 9001" },
  },
  sassmaq: {
    artigo: "o",
    segmento: { q: "Sua empresa é uma transportadora?", href: "/consultoria/sassmaq-transportadoras/", t: "consultoria SASSMAQ para transportadoras" },
    sim: "Transportadoras e operadores logísticos que movimentam produtos químicos.",
    nao: "Se a empresa não transporta produtos químicos, veja a",
    link: { href: "/consultoria/iso-9001/", t: "consultoria ISO 9001" },
  },
  "fssc-22000": {
    sim: "Indústrias de alimentos e de embalagens cujos clientes pedem a certificação.",
    nao: "Se o cliente pede só o HACCP, veja a",
    link: { href: "/consultoria/haccp/", t: "consultoria HACCP" },
  },
  "iso-37001": {
    sim: "Empresas que vendem ao setor público ou a grandes empresas e precisam comprovar controles antissuborno.",
    nao: "Se a direção ainda não apoia a aplicação dos controles na rotina.",
  },
};
