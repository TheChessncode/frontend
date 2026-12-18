export interface FiscalHost {
  name: string;
  logoUrl: string;
  description: string;
  stats: { title: string; value: string }[];
  scholars: string;
  graduates: string;
  graduateHighlight: string;
  website: string;
  note: string;
}

export const promotingQueensFiscalHost: FiscalHost = {
  name: "Promoting Queens",
  logoUrl: "/promoting-queens.svg",
  description:
    "Promoting Queens teaches girls chess to build confidence, focus and critical thinking. As ChessNCode’s fiscal host, Promoting Queens helps us carry that foundation forward into coding, data science and machine learning. Founded by Promoting Queens’ project manager, ChessNCode creates a pathway from the chessboard into technology careers.",
  stats: [
    { title: "Girls engaged through programs", value: "1,500+" },
    { title: "Regions reached", value: "4+" },
  ],
  scholars: "4",
  graduates: "2",
  graduateHighlight: "Our first graduate completed all five modules and earned three certificates.",
  website: "https://www.promotingqueens.org/",
  note: "Together, we’re building a brighter future for the next generation of female leaders.",
};
