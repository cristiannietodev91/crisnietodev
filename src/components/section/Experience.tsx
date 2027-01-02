"use client";

import React from "react";
import { Text } from "@cristian.nieto.dev/cs-forms";
import styles from "./Experience.module.css";
import AccordionExperience from "../accordion/AccordionExperience";
import { useMessages } from "@/lib/messages-context";

const Experience = () => {
  const { messages } = useMessages();
  return (
    <section id="experience">
      <Text size="xlg" variant="primary" textAlign="center" className={styles.title}>
        {messages.experience.title}
      </Text>
      <AccordionExperience className={styles.experienceContainer}></AccordionExperience>
    </section>
  );
};

export default Experience;
