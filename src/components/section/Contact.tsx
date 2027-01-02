"use client";

import React from "react";
import { Text } from "@cristian.nieto.dev/cs-forms";
import styles from "./Contact.module.css";
import IconsCard from "../card/IconsCard";
import {
  FaInstagram,
  FaLinkedin,
  FaGithub,
  FaStackOverflow,
} from "react-icons/fa";
import Link from "../next/Link";
import { useMessages } from "@/lib/messages-context";

const Contact = () => {
  const { messages } = useMessages();
  const socialNetworkIcons = [
    {
      icon: FaLinkedin,
      alt: messages.alts.linkedin,
      width: 40,
      height: 40,
      href: "https://www.linkedin.com/in/cristian-andres-nieto-garcia-14209366/",
    },
    {
      icon: FaInstagram,
      alt: messages.alts.instagram,
      width: 40,
      height: 40,
      href: "https://www.instagram.com/cristiannieto91/",
    },
    {
      icon: FaGithub,
      alt: messages.alts.github,
      width: 40,
      height: 40,
      href: "https://github.com/cristiannietodev91",
    },
    {
      icon: FaStackOverflow,
      alt: messages.alts.stackoverflow,
      width: 40,
      height: 40,
      href: "https://stackoverflow.com/users/3140797/cristian-nieto-dev",
    },
  ];
  return (
    <div id="contact" className={styles.container}>
      <Text size="xlg" variant="primary" textAlign="center">
        {messages.contact.title}
      </Text>
      <Text
        size="lg"
        variant="primary"
        textAlign="center"
        className={styles.middleText}
      >
        {messages.contact.subtitle}
      </Text>
      <Text
        size="md"
        variant="primary"
        textAlign="center"
        className={styles.detail}
      >
        {messages.contact.detail}
      </Text>
      <Link size="lg" href="mailto:cristianandresnieto@gmail.com" target="_top">
        {messages.contact.cta}
      </Link>
      <IconsCard
        items={socialNetworkIcons}
        itemPerRow={4}
        className={styles.iconsContainer}
        classNameRow={styles.iconsRow}
      ></IconsCard>
    </div>
  );
};

export default Contact;
