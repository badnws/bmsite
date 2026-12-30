export type DepartmentSlug = "publico" | "privado";

export const departments: { slug: DepartmentSlug; name: string; lead: string }[] = [
  { slug: "publico", name: "Departamento público", lead: "Matheus Barbosa" },
  { slug: "privado", name: "Departamento privado", lead: "Anthony Mortari" },
];
