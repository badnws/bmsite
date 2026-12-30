export type Member = { name: string; initials: string; role: string; oab: string; bio: string[]; focus: string[]; photo?: string; credentials: string; practice: string };

export const team: Member[] = [
  {
    name: "Matheus Barbosa",
    initials: "MB",
    role: "Sócio · Departamento público",
    oab: "OAB/PR 132.397",
    photo: "assets/matheus.webp",
    bio: [
      "Graduado em Direito pela Universidade Estadual de Londrina (UEL) e pós-graduado em Direito Público. Atuou no Poder Judiciário como assessor de juiz em Vara da Fazenda Pública e em Vara Cível.",
      "Está à frente do departamento público do escritório: servidores públicos e policiais militares, precatórios, previdenciário, improbidade administrativa, licitações, saúde pública (SUS) e terceiro setor. Membro fundador do Grupo de Estudos em Processo Civil da UEL.",
    ],
    credentials: "Graduado em Direito pela Universidade Estadual de Londrina (UEL) e pós-graduado em Direito Público. Foi assessor de juiz em Vara da Fazenda Pública e em Vara Cível. Cursa Ciência de Dados e Inteligência Artificial na UEL.",
    practice: "À frente do departamento público: servidores e policiais militares, precatórios, previdenciário e direito administrativo.",
    focus: ["Direito Público", "Improbidade", "Licitações", "SUS", "Servidores", "Policiais militares", "Precatórios", "Previdenciário", "Terceiro Setor"],
  },
  {
    name: "Anthony Mortari",
    initials: "AM",
    role: "Sócio · Departamento privado",
    oab: "OAB/PR 130.304",
    photo: "assets/anthony.webp",
    bio: [
      "Bacharel em Direito pela Universidade Estadual de Londrina (UEL). Está à frente do departamento privado do escritório: família e sucessões (divórcios, alimentos, inventários e partilhas), bancário, cível, empresarial, trabalhista, condomínios e imóveis.",
      "Presidente do Grupo de Estudos em Processo Civil da UEL.",
    ],
    credentials: "Bacharel em Direito pela Universidade Estadual de Londrina (UEL). Presidente do Grupo de Estudos em Processo Civil da UEL.",
    practice: "À frente do departamento privado: família e sucessões, bancário e golpe do PIX, cível, empresas, trabalhista, condomínios e imóveis.",
    focus: ["Direito Privado", "Civil", "Família", "Inventários", "Bancário", "Empresarial", "Trabalhista", "Condominial", "Imobiliário"],
  },
];
