import type { DepartmentSlug } from "@/data/departments";

export type Member = {
  name: "Matheus Barbosa" | "Anthony Mortari";
  oab: string;
  department: DepartmentSlug;
  /** Foto 4:5 em public/assets, em WebP, com cópia .jpg para os dados do Google (ver CLAUDE.md). */
  photo: string;
  /** Página inicial e página do departamento. */
  short: string;
  /** Página da equipe. */
  bio: string[];
};

export const team: Member[] = [
  {
    name: "Matheus Barbosa",
    oab: "OAB/PR 132.397",
    department: "publico",
    photo: "assets/matheus.webp",
    short:
      "Foi assessor de juiz em Vara da Fazenda Pública, onde correm as ações contra o Estado e o município, e em Vara Cível. É formado em Direito pela UEL e pós-graduado em Direito Público.",
    bio: [
      "Está à frente do departamento público. Atende servidores, policiais militares, segurados do INSS e credores de precatórios.",
      "Foi assessor de juiz em Vara da Fazenda Pública, onde correm as ações contra o Estado e o município, e em Vara Cível.",
      "É formado em Direito pela Universidade Estadual de Londrina (UEL), pós-graduado em Direito Público e membro fundador do Grupo de Estudos em Processo Civil da UEL. Hoje cursa Ciência de Dados e Inteligência Artificial, também na UEL, e cuida da tecnologia do escritório.",
    ],
  },
  {
    name: "Anthony Mortari",
    oab: "OAB/PR 130.304",
    department: "privado",
    photo: "assets/anthony.webp",
    short:
      "Atende famílias em divórcios e inventários, vítimas de fraude bancária e empresas em ações cíveis e trabalhistas. É formado em Direito pela UEL e preside o Grupo de Estudos em Processo Civil da universidade.",
    bio: [
      "Está à frente do departamento privado. Atende famílias em divórcios, pensões e inventários, vítimas de fraude bancária e empresas em ações cíveis e trabalhistas.",
      "É formado em Direito pela Universidade Estadual de Londrina (UEL) e preside o Grupo de Estudos em Processo Civil da UEL.",
    ],
  },
];

export const memberByName = (name: string) => team.find((m) => m.name === name);
