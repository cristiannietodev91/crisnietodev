"use client";

import React from "react";
import { Text } from "@cristian.nieto.dev/cs-forms";
import styles from "./Footer.module.css";
import { useMessages } from "@/lib/messages-context";

const Footer = () => {
  const { messages } = useMessages();
  return (
    <span className={styles.footer}>
      <Text size="sm" textAlign="center">
        {messages.footer.copyright}
      </Text>
    </span>
  );
};

export default Footer;
