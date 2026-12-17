/**
 * PORTFÓLIO — como adicionar novas imagens
 * 1. Copie o arquivo (JPG/PNG/WebP) para `frontend/public/portfolio/`.
 * 2. Adicione um item na lista abaixo (src começa com /portfolio/...).
 * 3. `category` deve ser um dos valores de `portfolioCategories`.
 * Os itens abaixo são recortes do folder institucional e servem de exemplo:
 * troque por fotos reais de obras, treinamentos, laudos e documentos.
 */
export const portfolioCategories = [
  "Todos",
  "Institucional",
  "Serviços",
  "Equipe",
] as const;

export type PortfolioItem = {
  src: string;
  title: string;
  description: string;
  category: Exclude<(typeof portfolioCategories)[number], "Todos">;
  /** proporção da miniatura: "wide" | "tall" | "square" */
  shape?: "wide" | "tall" | "square";
};

export const portfolio: PortfolioItem[] = [
  {
    src: "/portfolio/folder-institucional.jpg",
    title: "Folder institucional",
    description: "Apresentação completa da consultoria, serviços e contatos.",
    category: "Institucional",
    shape: "tall",
  },
  {
    src: "/portfolio/epi-helmet.jpg",
    title: "Gestão de EPI",
    description: "Seleção, controle e treinamento para o uso correto de EPI.",
    category: "Serviços",
    shape: "square",
  },
  {
    src: "/portfolio/servicos.jpg",
    title: "Portfólio de serviços",
    description: "Do PGR ao acompanhamento de obras: nove frentes de atuação.",
    category: "Serviços",
    shape: "wide",
  },
  {
    src: "/portfolio/responsaveis.jpg",
    title: "Responsáveis técnicas",
    description: "Engenheiras de Segurança do Trabalho com registro no CREA-MG.",
    category: "Equipe",
    shape: "wide",
  },
  {
    src: "/portfolio/capa.jpg",
    title: "Identidade SeguraMais",
    description: "Marca e posicionamento: cuidar de pessoas é proteger o presente.",
    category: "Institucional",
    shape: "wide",
  },
  {
    src: "/portfolio/valores.jpg",
    title: "Nossos valores",
    description: "Ética, excelência, compromisso e conformidade em cada entrega.",
    category: "Institucional",
    shape: "wide",
  },
];
