"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import cx from "classnames";
import Image from "next/image";
import styles from "./Header.module.css";
import { Text } from "@cristian.nieto.dev/cs-forms";
import Link from "../next/Link";
import { SHOW_BLOG } from "../../lib/features";
import { useMessages } from "@/lib/messages-context";
import { withLocale } from "@/lib/locale";
import LanguageSwitcher from "./LanguageSwitcher";

const ButtonIcon = dynamic(() => import("../button/icon/ButtonIcon"), {
  ssr: false,
  loading: () => <div className={styles.toggleContainer}></div>,
});

const Header = () => {
  const [visible, setVisible] = useState(false);
  const { locale, messages } = useMessages();

  const items = [
    { href: withLocale(locale, "/#about"), text: messages.header.about },
    { href: withLocale(locale, "/#experience"), text: messages.header.experience },
    { href: withLocale(locale, "/#contact"), text: messages.header.contact },
    ...(SHOW_BLOG
      ? [{ href: withLocale(locale, "/blog"), text: messages.header.blog }]
      : []),
  ];

  return (
    <header className={cx(styles.header)}>
      <Image
        src="/cn.svg"
        alt="CN Logo"
        className={styles.logo}
        width={45}
        height={45}
        priority
      />
      <nav
        className={cx(styles.nav, {
          [styles.navVisible]: visible,
        })}
        onClick={() => setVisible(!visible)}
      >
        <ul className={styles.navList}>
          {items.map((item) => (
            <li key={item.text} className={styles.navItem}>
              <Link
                href={item.href}
                onClick={() => setVisible(!visible)}
                isCustom
                className={styles.linkItem}
              >
                <Text className={styles.textItem}>{item.text}</Text>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <div className={styles.row}>
        <LanguageSwitcher></LanguageSwitcher>
        <ButtonIcon></ButtonIcon>
        <button
          className={styles.navToggle}
          aria-label={messages.header.openNav}
          onClick={() => setVisible(!visible)}
        >
          <span className={styles.hamburger}></span>
        </button>
      </div>
    </header>
  );
};

export default Header;
