export const neighborhoods = [
  "Adrianópolis",
  "Aleixo",
  "Centro",
  "Cidade Nova",
  "Flores",
  "Parque 10 de Novembro",
  "Ponta Negra",
  "Outro bairro",
] as const;

export type Neighborhood = (typeof neighborhoods)[number];

export const neighborhoodsOptions = neighborhoods.map((name) => ({
  value: name,
  label: name,
}));
