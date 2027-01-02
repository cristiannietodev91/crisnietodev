export type ExperienceLocationKey = "remote" | "malta" | "colombia";

export type ExperienceCopyKey =
  | "sparkMacmillan"
  | "sparkKnot"
  | "goodrx"
  | "casumo"
  | "cision"
  | "dafiti"
  | "daviplata";

export type ExperienceItem = {
  id: ExperienceCopyKey;
  open: boolean;
  companyName: string;
  clientName: string;
  technologies: string[];
  locationKey: ExperienceLocationKey;
  linkProject: {
    link: string;
    text: string;
  };
};

export const experiences: ExperienceItem[] = [
  {
    id: "sparkMacmillan",
    open: true,
    companyName: "Spark Digital",
    clientName: "Macmillan Education",
    technologies: ["Node JS", "KoaJS", "PostgreSQL", "OpenAPI", "Jest"],
    locationKey: "remote",
    linkProject: {
      link: "https://achieve.macmillanlearning.com/start",
      text: "Achieve",
    },
  },
  {
    id: "sparkKnot",
    open: true,
    companyName: "Spark Digital",
    clientName: "The knot",
    technologies: ["NodeJS", "NestJS", "TypeScript", "Contentful"],
    locationKey: "remote",
    linkProject: {
      link: "https://www.theknot.com/",
      text: "The knot",
    },
  },
  {
    id: "goodrx",
    open: true,
    companyName: "Deviget LLC",
    clientName: "GoodRx",
    technologies: [
      "React",
      "Contentful",
      "TypeScript",
      "GraphQL",
      "Styled components",
      "Chakra UI",
      "Storybook",
    ],
    locationKey: "remote",
    linkProject: {
      link: "https://www.goodrx.com/",
      text: "GoodRx",
    },
  },
  {
    id: "casumo",
    open: true,
    companyName: "Incredible Web",
    clientName: "Casumo",
    technologies: ["React", "Contentful", "Storybook"],
    locationKey: "malta",
    linkProject: {
      link: "https://www.casumo.com/en",
      text: "Casumo",
    },
  },
  {
    id: "cision",
    open: true,
    companyName: "Avantica",
    clientName: "Cision",
    technologies: ["React", "Redux", "TypeScript", "ES6", "Groovy"],
    locationKey: "colombia",
    linkProject: {
      link: "https://www.cision.com/about/",
      text: "Cision",
    },
  },
  {
    id: "dafiti",
    open: true,
    companyName: "Dafiti",
    clientName: "Dafiti",
    technologies: ["React"],
    locationKey: "colombia",
    linkProject: {
      link: "https://www.dafiti.com.co",
      text: "Dafiti",
    },
  },
  {
    id: "daviplata",
    open: true,
    companyName: "4Smart",
    clientName: "daviplata",
    technologies: ["NodeJS", "AWS"],
    locationKey: "colombia",
    linkProject: {
      link: "#",
      text: "Chatbot Daviplata",
    },
  },
];
