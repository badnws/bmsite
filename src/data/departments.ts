import type { Member } from "@/data/team";

export type DepartmentSlug = "publico" | "privado";
export type Department = {
  slug: DepartmentSlug;
  path: string;
  name: string;
  lead: Member["name"];
  /** Uma frase, na página inicial. */
  line: string;
  /** Abertura da página do departamento. */
  intro: string[];
  seoTitle: string;
  description: string;
};

export const departments: Department[] = [
  {
    slug: "publico",
    path: "/departamento-publico",
    name: "Departamento público",
    lead: "Matheus Barbosa",
    line: "Quando do outro lado está o Estado, o município, o INSS ou outro órgão público.",
    intro: [
      "Cuida dos casos em que uma das partes é o poder público: o servidor que discute a aposentadoria, o policial militar que pede remoção, o segurado com benefício negado no INSS, o credor de um precatório.",
      "O trabalho começa no requerimento administrativo e, quando preciso, segue para a Justiça Estadual ou Federal.",
    ],
    seoTitle: "Servidor público, precatórios e INSS: advogado em Londrina/PR",
    description: "Departamento público do Barbosa & Mortari, com Matheus Barbosa à frente: servidores, policiais militares, precatórios, INSS, licitações e improbidade.",
  },
  {
    slug: "privado",
    path: "/departamento-privado",
    name: "Departamento privado",
    lead: "Anthony Mortari",
    line: "Família, bancos, contratos, empresas e imóveis.",
    intro: [
      "Cuida das relações entre particulares: o divórcio e o inventário, o golpe bancário, a dívida que não foi paga, a empresa que responde a um processo, o condomínio com cotas em atraso.",
      "Parte do trabalho é feita fora do processo, em cartório, em acordos e na revisão de contratos antes da assinatura.",
    ],
    seoTitle: "Família, bancário, cível e empresas: advogado em Londrina/PR",
    description: "Departamento privado do Barbosa & Mortari, com Anthony Mortari à frente: família e inventário, golpe do PIX, cível, empresas, trabalhista e condomínios.",
  },
];

export const departmentBySlug = (slug: DepartmentSlug) => departments.find((d) => d.slug === slug)!;
