import { baseConsultoria } from "./_base.js";

// Página de segmento: SASSMAQ (módulo Rodoviário) para transportadoras. Usa cor, preço, prazo e case do SASSMAQ (`base`).
// Regras do portal sassmaq.org.br e da Abiquim; o que vem de certificadoras está atribuído no texto.
export default {
  ...baseConsultoria,
  slug: "sassmaq-transportadoras",
  base: "sassmaq",
  publico: "transportadoras",
  hero: {
    titulo: ["Consultoria SASSMAQ para ", "transportadoras", ""],
    sub: "A Templum conduz a preparação da sua transportadora para a avaliação: licenças, frota, motoristas, agregados, indicadores e resposta a emergências.",
    preco: "",
  },
  canonica: {
    title: "Consultoria SASSMAQ para transportadoras | Templum",
    metaDesc: "Consultoria SASSMAQ para transportadoras. A partir de R$ 3.200/mês, prazo típico de 3 a 6 meses até a primeira avaliação e garantia de 200% em contrato.",
    logosTitulo: "Empresas que certificaram com a Templum",
    prazoNota: "Ainda não mede indicadores? Comece os registros no início do projeto. A avaliação pede histórico de indicadores e, na primeira avaliação, os dados são fornecidos a cada 6 meses.",
  },
  paraQuem: [
    { icon: "solar:delivery-bold", t: "Carga química a granel" },
    { icon: "solar:box-bold", t: "Carga química embalada" },
    { icon: "solar:danger-triangle-bold", t: "Produtos perigosos" },
    { icon: "solar:shield-check-bold", t: "Produtos não perigosos" },
    { icon: "solar:traffic-bold", t: "Frota própria e agregada" },
    { icon: "solar:users-group-rounded-bold", t: "Cooperativas de transporte" },
  ],
  perfil: {
    titulo: ["Para quem é o SASSMAQ em ", "transportadoras"],
    sim: "Transportadoras com frota própria e registro na ANTT que levam produtos químicos, perigosos ou não, e precisam atender à exigência da indústria química.",
    nao: "O transportador autônomo (TAC) não pode se certificar no módulo Rodoviário. Se a empresa não transporta produtos químicos, veja a",
    link: { href: "/consultoria/iso-9001/", t: "consultoria ISO 9001" },
  },
  rotina: {
    titulo: ["O SASSMAQ na rotina da ", "transportadora"],
    sub: "O questionário do módulo Rodoviário avalia gestão, segurança, veículos, operação e proteção da carga. Veja como isso aparece no dia a dia.",
    cols: ["Área avaliada", "O que é avaliado", "Exemplo na sua transportadora"],
    linhas: [
      { r: "Pré-requisito", t: "Licenças", pede: "Licenças federais, estaduais e municipais válidas. Protocolo não é aceito.", ex: "RNTRC, AVCB, licença ambiental e autorização do Ibama, com alerta de vencimento." },
      { r: "Gerenciamento", t: "Indicadores", pede: "Resultados medidos por trimestre, com histórico.", ex: "Acidentes e treinamentos registrados por pelo menos 6 meses antes da primeira avaliação." },
      { r: "Gerenciamento", t: "Álcool e drogas", pede: "Política definida e conhecida por funcionários e subcontratados.", ex: "Política entregue e assinada na integração de cada motorista." },
      { r: "Saúde e segurança", t: "Motoristas e agregados", pede: "Saúde e treinamento de quem participa da operação.", ex: "Exames e treinamentos em dia, inclusive dos agregados." },
      { r: "Saúde, segurança e meio ambiente", t: "Emergências", pede: "Preparo para acidentes e vazamentos.", ex: "Kit de emergência no veículo, contatos definidos e simulado registrado." },
      { r: "Veículos e equipamentos", t: "Frota", pede: "Inspeção, manutenção e certificados dos veículos.", ex: "Checklist antes da viagem, plano de manutenção e controle de pneus, CIV e CIPP." },
      { r: "Planejamento das operações", t: "Viagem e carga", pede: "Rotinas e controles do carregamento à descarga.", ex: "Rota planejada, documentos conferidos e registro de cada etapa." },
      { r: "Proteção patrimonial", t: "Carga e informações", pede: "Proteção da carga, das instalações e dos dados do cliente.", ex: "Controle de acesso ao pátio, prevenção de roubo de carga e sigilo sobre rotas." },
    ],
  },
  entregaveis: {
    titulo: ["O que a sua transportadora ", "recebe"],
    sub: "Documentos e controles preparados com a sua equipe e organizados no Templum OS.",
    itens: [
      { t: "Diagnóstico pelo questionário", d: "O que a empresa já atende, o que atende em parte e o que falta, com um plano de ação." },
      { t: "Inventário de licenças", d: "Licenças da empresa e certificados da frota em um só lugar, com validade e responsável." },
      { t: "Matriz de riscos", d: "Riscos da operação ligados aos controles e às evidências que o auditor vai procurar." },
      { t: "Políticas e procedimentos", d: "Álcool e drogas, inspeção e manutenção da frota, emergências e qualificação de agregados." },
      { t: "Painel de indicadores", d: "Indicadores trimestrais com meta, fonte e responsável, para formar o histórico exigido." },
      { t: "Preparação para a auditoria", d: "Evidências revisadas antes da visita e apoio do consultor até a avaliação." },
    ],
  },
  compara: {
    tag: "Transição para a 4ª edição",
    titulo: ["SASSMAQ 4ª edição: ", "a transição vai até 11/03/2027"],
    sub: "A 4ª edição foi lançada pela Abiquim em 11/09/2026. Veja qual edição vale para a sua auditoria.",
    cols: ["Até 11/03/2027", "Depois de 11/03/2027"],
    linhas: [
      { l: "Primeira certificação", a: "3ª ou 4ª edição, conforme acordo com a certificadora.", b: "Somente a 4ª edição." },
      { l: "Recertificação", a: "3ª ou 4ª edição, conforme acordo com a certificadora.", b: "Somente a 4ª edição." },
      { l: "Certificado já emitido na 3ª edição", a: "Continua válido.", b: "Vale até a data de vencimento." },
      { l: "O que preparar", a: "Combinar a edição com a certificadora e comparar a operação com o novo questionário.", b: "Atender aos temas da 4ª edição: ESG, segurança de processos e proteção empresarial." },
    ],
    nota: "Quer ver todas as mudanças? Acesse a página da",
    link: { href: "/consultoria/sassmaq-4-0/", t: "SASSMAQ 4ª edição" },
  },
  detalhes: {
    titulo: "Dúvidas de transportadoras sobre o SASSMAQ",
    sub: "Para quem transporta produtos químicos por rodovia.",
    faq: [
      { q: "O SASSMAQ é obrigatório para transportadoras?", a: "Nenhuma lei exige o SASSMAQ. Quem exige é a indústria química: muitas empresas pedem o certificado para cotar frete, renovar contrato ou aprovar a transportadora como fornecedora." },
      { q: "Quais transportadoras podem se certificar?", a: "No módulo Rodoviário, podem se certificar empresas de transporte de cargas, transportadores de carga própria e cooperativas, com frota própria e registro na ANTT. O transportador autônomo (TAC) não pode." },
      { q: "Dá para fazer a primeira avaliação em 3 meses?", a: "Dá, se a transportadora já tiver licenças válidas e indicadores registrados. A primeira avaliação pede pelo menos 6 meses de histórico. Quem ainda não mede precisa começar os registros logo no início do projeto, porque esse item define a data da auditoria." },
      { q: "Devo certificar na 3ª ou na 4ª edição?", a: "Até 11/03/2027, a escolha é feita com a certificadora. Depois dessa data, novas auditorias seguem somente a 4ª edição. Se a sua auditoria deve acontecer perto do fim da transição, vale se preparar direto pela 4ª." },
      { q: "Meu certificado da 3ª edição perde a validade?", a: "Não. O certificado emitido na 3ª edição continua válido até a data de vencimento impressa nele." },
      { q: "Qual é a pontuação mínima do SASSMAQ?", a: "Na primeira certificação, a empresa precisa atender 100% das questões mandatórias e 70% das questões de indústria. Nas recertificações, são 100% das mandatórias, 85% das de indústria e 40% das desejáveis." },
      { q: "Agregados e motoristas MEI entram na avaliação?", a: "Sim, quando participam da operação com produtos químicos. Segundo certificadoras, na 4ª edição eles cumprem as mesmas exigências da frota própria, como exames, condições do veículo e itens mandatórios." },
      { q: "Existe idade máxima para a frota?", a: "Sim. O portal do programa informa até 10 anos para tração de carga a granel e até 15 anos para carga embalada." },
      { q: "Quais custos existem além da consultoria?", a: "A auditoria é cobrada à parte pela certificadora. O portal do SASSMAQ também informa uma taxa de análise de cadastro, de R$ 3.540, para transportadoras não associadas à Abiquim, vigente desde 01/06/2026. Confirme o valor vigente no portal antes de se cadastrar." },
      { q: "Qual é a validade do certificado SASSMAQ?", a: "O portal do programa informa 2 anos. Segundo certificadoras, a 4ª edição adota um ciclo de 3 anos, com auditorias de manutenção aos 12 e aos 24 meses. Confirme o calendário com a certificadora." },
      { q: "Quem já tem ISO 9001 aproveita o que está pronto?", a: "Sim. Política, riscos, indicadores, auditoria interna e ação corretiva servem de base. Ainda é preciso atender ao questionário do SASSMAQ, que trata de frota, motoristas e transporte de produtos químicos." },
    ],
  },
  motivos: [
    { t: "Atender à indústria química", d: "Muitos embarcadores só cotam frete com transportadora certificada. O SASSMAQ responde a essa exigência com uma avaliação reconhecida pelo setor." },
    { t: "Operação mais segura", d: "Inspeção da frota, treinamento e resposta a emergências passam a ter rotina, responsável e registro." },
    { t: "Agregados sob controle", d: "Exames, documentos e condições do veículo dos agregados são acompanhados com o mesmo cuidado da frota própria." },
  ],
};
