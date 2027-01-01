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


const Hero = () => {
  const socialNetworkIcons = [
    {
      icon: FaLinkedin,
      alt: "LinkedIn Logo",
      width: 30,
      height: 30,
      href: "https://www.linkedin.com/in/cristian-andres-nieto-garcia-14209366/",
    },
    {
      icon: FaInstagram,
      alt: "Instagram Logo",
      width: 30,
      height: 30,
      href: "https://www.instagram.com/cristiannieto91/",
    },
    {
      icon: FaGithub,
      alt: "Git Logo",
      width: 30,
      height: 30,
      href: "https://github.com/cristiannietodev91",
    },
    {
      icon: FaStackOverflow,
      alt: "StackOverFlow Logo",
      width: 30,
      height: 30,
      href: "https://stackoverflow.com/users/3140797/cristian-nieto-dev",
    },
  ];

  return (
    <section className={styles.hero}>
      <div className={styles.contentSm}>
        <Link href="/resume.pdf" target="_blank" size="md" variant="primary" className={styles.downloadButton}>Download CV</Link>
        <Text size="lg" variant="primary">
          Full-stack <br />
          developer
        </Text>
        <Text size="xlg" variant="primary">
          <span className={styles.titleAccent}>Cristian</span>
        </Text>
        <hr className={styles.hr}></hr>
      </div>
      <div className={styles.contentMd}>
        <Link href="/resume.pdf" target="_blank" size="md" variant="primary">Download CV</Link>
        <Text size="xxlg" variant="primary" className={styles.titleHero}>
          Hello, I am <span className={styles.titleAccent}>Cristian</span>, Full-stack
          developer
        </Text>
        <Text size="md" variant="primary">
          I’m a full-stack engineer with 10+ years of experience, used to working at
          companies of every size and in many kinds of businesses. My backend work is in Java and Node.js,
          and on the frontend I use React, Vue, and React Native.
          Working with a wide range of clients and projects has sharpened the engineering skills
          I bring to every new engagement.
        </Text>
      </div>
      <Image
        src="/profile.png"
        alt="Developer picture"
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
