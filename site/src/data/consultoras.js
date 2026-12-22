// Consultoras nomeadas nas páginas canônicas /consultoria/<norma>/ (não usar nos dados das LPs de Ads).
// LinkedIn: só o da direção técnica aparece no site (Raquel, 22/12/2026); não incluir o das consultoras aqui.
// Textos dos questionários respondidos por elas; uso de foto e texto no site autorizado (Raquel, 22/12/2026).
export const consultoras = {
  jennifer: {
    nome: "Jennifer Dantas",
    cargo: "Consultora de segurança da informação e compliance",
    foto: "/assets/img/consultoras/jennifer.webp",
    bio: "Há 8 anos na área, atua com implementação e auditoria de sistemas de gestão em ISO 27001, ISO 27701 e LGPD, além de ISO 37001 e ISO 37301. Atende empresas de tecnologia e prestadoras de serviços.",
    frase: "Não espere um incidente acontecer para agir.",
    normas: ["ISO 27001", "ISO 27701", "LGPD", "ISO 37001", "ISO 37301"],
  },
};

// Direção técnica: aparece em todas as páginas de norma, abaixo da consultora.
export const direcaoTecnica = {
  id: "daniela-albuquerque",
  nome: "Daniela Albuquerque",
  cargo: "Diretora técnica",
  foto: "/assets/img/consultoras/daniela.webp",
  frase: "Supervisiona o trabalho da consultoria e responde pela qualidade e pelo método de todas as implementações da Templum.",
  normas: ["ISO 9001", "ISO 14001", "ISO 45001", "ISO 27001", "ISO 27701"],
  linkedin: "https://www.linkedin.com/in/danialboliveira/",
};

// Por enquanto só a ISO 27001 mostra a consultora. As demais voltam quando houver a imagem
// com todas elas (Raquel, 22/12/2026); basta incluir a pessoa acima e a norma aqui.
export const CONSULTORAS_POR_NORMA = {
  "iso-27001": ["jennifer"],
};

export const consultorasDe = (slug) => (CONSULTORAS_POR_NORMA[slug] || []).map((id) => ({ id, ...consultoras[id] }));

export const personSchema = (p, site) => ({
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${site}/#consultora-${p.id}`,
  name: p.nome,
  jobTitle: p.cargo,
  description: p.bio || p.frase,
  image: `${site}${p.foto}`,
  worksFor: { "@id": `${site}/#organization` },
  knowsAbout: p.normas,
  ...(p.linkedin ? { sameAs: [p.linkedin] } : {}),
});
