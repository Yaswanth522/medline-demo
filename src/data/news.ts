export type NewsItem = {
  id: string;
  date: string;
  title: string;
  href: string;
};

/** Pulled from the reference snapshot (newsroom.medline.com). */
export const newsItems: NewsItem[] = [
  {
    id: "151289",
    date: "May 6, 2026",
    title: "Medline reports first-quarter 2026 results",
    href: "https://newsroom.medline.com/releases/medline-q1-2026-results/",
  },
  {
    id: "151252",
    date: "May 5, 2026",
    title:
      "Medline announces completion of new commercial solar installation in Grayslake, Ill.",
    href: "https://newsroom.medline.com/releases/new-solar-grayslake/",
  },
  {
    id: "151226",
    date: "May 4, 2026",
    title:
      "Medline officially launches Mpower™, a digital control tower designed to predict, respond and resolve supply chain risks",
    href: "https://newsroom.medline.com/releases/official-launch-mpower/",
  },
];
