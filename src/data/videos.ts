export type Level = "Básico" | "Intermediário" | "Avançado";

export type Video = {
  title: string;
  url: string;
  category: string;
  level: Level;
  featured?: boolean;
};

const youtubeThumb = (url: string) => {
  const id = new URL(url).searchParams.get("v");
  return `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
};

export const videos: Video[] = [
  {
    title: "Excel no Power BI em poucos minutos!",
    url: "https://www.youtube.com/watch?v=iA2tE-dFni4",
    category: "Power BI",
    level: "Intermediário",
    featured: true,
  },
  {
    title: "Como usar a função SOMASE no Excel",
    url: "https://www.youtube.com/watch?v=ZR53xlCEZtA",
    category: "Fórmulas",
    level: "Básico",
    featured: true,
  },
  {
    title: "Quiz rápido de Excel: teste seus conhecimentos básicos",
    url: "https://www.youtube.com/watch?v=jzmpYkOgXF0",
    category: "Quiz",
    level: "Básico",
    featured: true,
  },
  {
    title: "Introdução ao CAPEX: investimentos de capital",
    url: "https://www.youtube.com/watch?v=U8-FBV8VhvQ",
    category: "Gestão",
    level: "Intermediário",
    featured: true,
  },
  {
    title: "OEE: como medir e otimizar equipamentos",
    url: "https://www.youtube.com/watch?v=238HH4B2ZiI",
    category: "Indústria",
    level: "Avançado",
    featured: true,
  },
  {
    title: "Capacidade de equipamentos industriais",
    url: "https://www.youtube.com/watch?v=pqEKgJnz9fU",
    category: "Indústria",
    level: "Intermediário",
    featured: true,
  },
  {
    title: "Cotação atualizada do dólar no Excel em tempo real",
    url: "https://www.youtube.com/watch?v=XmXM4y2zOHM",
    category: "Automação",
    level: "Intermediário",
  },
  {
    title: "Como usar emojis no Excel para mostrar gols",
    url: "https://www.youtube.com/watch?v=979XF2x3pZw",
    category: "Produtividade",
    level: "Básico",
  },
  {
    title: "Listas suspensas e PROCX com supermercado",
    url: "https://www.youtube.com/watch?v=UW5-m0vXSrQ",
    category: "Fórmulas",
    level: "Intermediário",
  },
  {
    title: "Quiz 002 rápido de Excel",
    url: "https://www.youtube.com/watch?v=RWVjXEqjVnE",
    category: "Quiz",
    level: "Básico",
  },
  {
    title: "Modelos de planilhas de orçamento pessoal",
    url: "https://www.youtube.com/watch?v=rKnac82ThNI",
    category: "Planilhas",
    level: "Básico",
  },
  {
    title: "Gráfico comparativo de preços",
    url: "https://www.youtube.com/watch?v=gY6dZdX3lmM",
    category: "Compras",
    level: "Básico",
  },
  {
    title: "Comparando preços com MENOR() e PROCX()",
    url: "https://www.youtube.com/watch?v=GrqIUxG17tg",
    category: "Compras",
    level: "Intermediário",
  },
  {
    title: "Comparando fornecedores e produtos no Excel",
    url: "https://www.youtube.com/watch?v=0kjfoY7MZ9k",
    category: "Compras",
    level: "Intermediário",
  },
];

export const videosWithThumbs = videos.map((video) => ({
  ...video,
  thumbnail: youtubeThumb(video.url),
}));
