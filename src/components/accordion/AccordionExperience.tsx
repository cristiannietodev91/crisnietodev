import React from "react";
import ExperienceCard from "../card/ExperienceCard";
import styles from "./AccordionExperience.module.css";
import cx from "classnames";

type Props = {
  className?: string;
};

const AccordionExperience = ({ className }: Props) => {
  const experiences = [
    {
      id: 1,
      open: true,
      companyName: "Spark Digital",
      clientName: "Macmillan Education",
      dateText: "Nov 2022 -  Present",
      technologies: ["Node JS", "KoaJS", "PostgreSQL", "OpenAPI", "Jest"],
      location: "Remote",
      linkProject: {
        link: "https://achieve.macmillanlearning.com/start",
        text: "Achieve"
      },
      description:
        "Working on the Macmillan client's migration from a domain-oriented architecture to microservices. \
        I migrate functions into Node.js services using Koa and OpenAPI 3.0.",
    },
    {
      id: 2,
      open: true,
      companyName: "Spark Digital",
      clientName: "The knot",
      dateText: "May 2022 - Oct 2022",
      technologies: ["NodeJS", "NestJS" ,"TypeScript", "Contentful"],
      location: "Remote",
      linkProject: {
        link: "https://www.theknot.com/",
        text: "The knot"
      },
      description:
        "Migrated The Knot catalog to Contentful. I built Node.js / NestJS jobs that read the legacy \
        catalog and wrote items through Contentful’s GraphQL Content API. I also worked on The Knot \
        website (React), mainly the Catalog page — fetching items from Contentful and listing them on the page.",
    },
    {
      id: 3,
      open: true,
      companyName: "Deviget LLC",
      clientName: "GoodRx",
      dateText: "Nov 2021 - May 2022",
      technologies: ["React", "Contentful", "TypeScript", "GraphQL", "Styled components", "Chakra UI", "Storybook"],
      location: "Remote",
      linkProject: {
        link: "https://www.goodrx.com/",
        text: "GoodRx"
      },
      description:
        "React developer for two Silicon Valley clients. On both, I built reusable, accessible React \
        components backed by Contentful. We wired Contentful into React 16 with hooks and GraphQL so each \
        component rendered from CMS data.",
    },
    {
      id: 4,
      open: true,
      companyName: "Incredible Web",
      clientName: "Casumo",
      dateText: "Jul 2021 - May 2022",
      technologies: ["React", "Contentful", "Storybook"],
      location: "Malta",
      linkProject: {
        link: "https://www.casumo.com/en",
        text: "Casumo",
      },
      description:
        "At Casumo I built custom React components that extend the Contentful UI. Editors used them \
        to assemble Casumo pages for different countries and languages.",
    },
    {
      id: 5,
      open: true,
      companyName: "Avantica",
      clientName: "Cision",
      dateText: "Nov 2020 - Oct 2021",
      technologies: ["React", "Redux", "TypeScript", "ES6", "Groovy"],
      location: "Colombia",
      linkProject: {
        link: "https://www.cision.com/about/",
        text: "Cision",
      },
      description:
        "I worked for Cision, a U.S. company that helps brands analyze coverage across media \
        and social networks so they can make better market decisions.",
    },
    {
      id: 6,
      open: true,
      companyName: "Dafiti",
      clientName: "Dafiti",
      technologies: ["React"],
      location: "Colombia",
      linkProject: {
        link: "https://www.dafiti.com.co",
        text: "Dafiti",
      },
      description:
        "I contributed to several Dafiti Latam systems — Node.js, PHP, and Java — including the Dafiti Store PWA \
        (React and Redux) and internal tools (Node.js, React, Hooks).",
    },
    {
      id: 7,
      open: true,
      companyName: "4Smart",
      clientName: "daviplata",
      technologies: ["NodeJS", "AWS"],
      location: "Colombia",
      linkProject: {
        link: "#",
        text: "Chatbot Daviplata",
      },
      description:
        "I was the architect and one of the lead developers of a Node.js chatbot for Daviplata customers. \
        It uses Socket.IO (WebSockets) to pass messages among clients, agents, and the bot, and talks to a \
        trained IBM Watson assistant over its API. The system handled around two million messages per hour.",
    },
  ];
  return (
    <div className={cx({ ...(className && { [className]: true }) })}>
      {experiences.map((experience) => (
        <ExperienceCard
          open={experience.open}
          key={experience.id}
          className={styles.item}
          companyName={experience.companyName}
          technologies={experience.technologies}
          description={experience.description}
          clientName={experience.clientName}
          dateText={experience.dateText}
          location={experience.location}
          linkProject={experience.linkProject}
          collapsible={false}
        ></ExperienceCard>
      ))}
    </div>
  );
};

export default AccordionExperience;
