"use client";

import React from "react";
import { Text } from "@cristian.nieto.dev/cs-forms";
import Image from "next/image";
import styles from "./Hero.module.css";
import IconsCard from "../card/IconsCard";
import {
  FaInstagram,
  FaLinkedin,
  FaGithub,
  FaStackOverflow,
} from "react-icons/fa";
import Link from "../next/Link";
import { useMessages } from "@/lib/messages-context";

const Hero = () => {
  const { messages } = useMessages();
  const socialNetworkIcons = [
    {
      icon: FaLinkedin,
      alt: messages.alts.linkedin,
      width: 30,
      height: 30,
      href: "https://www.linkedin.com/in/cristian-andres-nieto-garcia-14209366/",
    },
    {
      icon: FaInstagram,
      alt: messages.alts.instagram,
      width: 30,
      height: 30,
      href: "https://www.instagram.com/cristiannieto91/",
    },
    {
      icon: FaGithub,
      alt: messages.alts.github,
      width: 30,
      height: 30,
      href: "https://github.com/cristiannietodev91",
    },
    {
      icon: FaStackOverflow,
      alt: messages.alts.stackoverflow,
      width: 30,
      height: 30,
      href: "https://stackoverflow.com/users/3140797/cristian-nieto-dev",
    },
  ];

  return (
    <section className={styles.hero}>
      <div className={styles.contentSm}>
        <Link
          href="/resume.pdf"
          target="_blank"
          size="md"
          variant="primary"
          className={styles.downloadButton}
        >
          {messages.hero.downloadCv}
        </Link>
        <Text size="lg" variant="primary">
          {messages.hero.roleLine1} <br />
          {messages.hero.roleLine2}
        </Text>
        <Text size="xlg" variant="primary">
          <span className={styles.titleAccent}>Cristian</span>
        </Text>
        <hr className={styles.hr}></hr>
      </div>
      <div className={styles.contentMd}>
        <Link href="/resume.pdf" target="_blank" size="md" variant="primary">
          {messages.hero.downloadCv}
        </Link>
        <Text size="xxlg" variant="primary" className={styles.titleHero}>
          {messages.hero.helloPrefix}{" "}
          <span className={styles.titleAccent}>Cristian</span>
          {messages.hero.helloSuffix}
        </Text>
        <Text size="md" variant="primary">
          {messages.hero.bio}
        </Text>
      </div>
      <Image
        src="/profile.png"
        alt={messages.hero.profileAlt}
        width={550}
        height={934}
        priority
        className={styles.profile}
      />
      <IconsCard
        items={socialNetworkIcons}
        itemPerRow={4}
        className={styles.iconsContainer}
        classNameRow={styles.iconsRow}
        animated={true}
      ></IconsCard>
    </section>
  );
};

export default Hero;
