"use client";

import React from "react";
import ExperienceCard from "../card/ExperienceCard";
import styles from "./AccordionExperience.module.css";
import cx from "classnames";
import { experiences } from "@/data/experience";
import { useMessages } from "@/lib/messages-context";

type Props = {
  className?: string;
};

const AccordionExperience = ({ className }: Props) => {
  const { messages } = useMessages();

  return (
    <div className={cx({ ...(className && { [className]: true }) })}>
      {experiences.map((experience) => (
        <ExperienceCard
          open={experience.open}
          key={experience.id}
          className={styles.item}
          companyName={experience.companyName}
          technologies={experience.technologies}
          description={messages.experience[experience.id].description}
          clientName={experience.clientName}
          dateText={messages.experience[experience.id].date}
          location={messages.experience.locations[experience.locationKey]}
          linkProject={experience.linkProject}
          collapsible={false}
        ></ExperienceCard>
      ))}
    </div>
  );
};

export default AccordionExperience;
