"use client";

import React from "react";
import { Text } from "@cristian.nieto.dev/cs-forms";
import IconsCard from "../card/IconsCard";
import SoftSkillContainer from "../container/SoftSkillContainer";
import styles from "./About.module.css";
import { FaJs, FaJava, FaNode, FaReact, FaGithub, FaHtml5 } from "react-icons/fa";
import { IconType } from "react-icons/lib";
import { useMessages } from "@/lib/messages-context";

const About = () => {
  const { messages } = useMessages();
  const icons: Array<{
    src?: string;
    alt: string;
    width: number;
    height: number;
    icon?: IconType;
  }> = [
    { icon: FaNode, alt: messages.alts.node, width: 50, height: 50 },
    { icon: FaReact, alt: messages.alts.react, width: 50, height: 50 },
    { icon: FaJava, alt: messages.alts.java, width: 50, height: 50 },
    { src: "/android.svg", alt: messages.alts.android, width: 50, height: 50 },
    { icon: FaJs, alt: messages.alts.js, width: 50, height: 50 },
    { src: "/mysql.svg", alt: messages.alts.mysql, width: 50, height: 50 },
    { icon: FaGithub, alt: messages.alts.github, width: 50, height: 50 },
    { icon: FaHtml5, alt: messages.alts.html5, width: 50, height: 50 },
  ];
  return (
    <main id="about">
      <Text
        size="xlg"
        variant="primary"
        textAlign="center"
        className={styles.titleAbout}
      >
        {messages.about.title}
      </Text>
      <div className={styles.aboutSection}>
        <section className={styles.rightSection}>
          <Text
            size="lg"
            variant="primary"
            textAlign="center"
            className={styles.subtitleAbout}
          >
            {messages.about.rolePrefix}{" "}
            <span className={styles.subtitleAccent}>Spark Digital</span>
          </Text>
          <Text size="md" variant="primary" textAlign="justify">
            {messages.about.p1}
            <br />
            <br />
            {messages.about.p2}
            <br />
            <br />
            {messages.about.p3}
          </Text>
        </section>
        <aside className={styles.sidebar}>
          <IconsCard
            items={icons}
            itemPerRow={4}
            className={styles.iconsContainerSM}
          ></IconsCard>
          <IconsCard
            items={icons}
            itemPerRow={2}
            className={styles.iconsContainer}
          ></IconsCard>
        </aside>
      </div>
      <SoftSkillContainer></SoftSkillContainer>
    </main>
  );
};

export default About;
