"use client";

import React from "react";
import { Text } from "@cristian.nieto.dev/cs-forms";
import IconsCard from "../card/IconsCard";
import SoftSkillContainer from "../container/SoftSkillContainer";
import styles from "./About.module.css";
import { FaJs, FaJava, FaNode, FaReact, FaGithub, FaHtml5 } from "react-icons/fa";
import { IconType } from "react-icons/lib";

const About = () => {
  const icons: Array<{
    src?: string;
    alt: string;
    width: number;
    height: number;
    icon?: IconType;
  }> = [
    { icon: FaNode, alt: "NodeJS Logo", width: 50, height: 50 },
    { icon: FaReact, alt: "React Logo", width: 50, height: 50 },
    { icon: FaJava, alt: "Java Logo", width: 50, height: 50 },
    { src: "/android.svg", alt: "Android Logo", width: 50, height: 50 },
    { icon: FaJs, alt: "JS Logo", width: 50, height: 50 },
    { src: "/mysql.svg", alt: "MySql Logo", width: 50, height: 50 },
    { icon: FaGithub, alt: "Git Logo", width: 50, height: 50 },
    { icon: FaHtml5, alt: "Git Logo", width: 50, height: 50 },
  ];
  return (
    <main id="about">
      <Text
        size="xlg"
        variant="primary"
        textAlign="center"
        className={styles.titleAbout}
      >
        About me
      </Text>
      <div className={styles.aboutSection}>
        <section className={styles.rightSection}>
          <Text
            size="lg"
            variant="primary"
            textAlign="center"
            className={styles.subtitleAbout}
          >
            Full stack developer at <span className={styles.subtitleAccent}>Spark Digital</span>
          </Text>
          <Text size="md" variant="primary" textAlign="justify">
            Software engineer based in Bogotá, Colombia. From the start of
            my career I stood out as a developer — and when you’re good at
            something, you fall in love with it. That’s what pushed me to learn a
            wide range of technologies, patterns, and tools.
            <br />
            <br />
            The last few years working with U.S. clients have been the most
            challenging chapter of my career. It’s been a stretch of constant
            learning: taking a career built over many years and adapting it to
            another language — with plenty of lessons along the way.
            <br />
            <br />
            I’m also a passionate football fan. Talking about great players and
            tournaments over a beer is one of the things that makes me happiest,
            and visiting famous stadiums is always on my list.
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
