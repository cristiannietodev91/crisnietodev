"use client";

import React from "react";
import { usePathname } from "next/navigation";
import cx from "classnames";
import styles from "./LanguageSwitcher.module.css";
import { useMessages } from "@/lib/messages-context";
import {
  LOCALE_COOKIE,
  stripLocalePrefix,
  withLocale,
  type Locale,
} from "@/lib/locale";

function persistLocale(locale: Locale) {
  document.cookie = `${LOCALE_COOKIE}=${locale}; Path=/; Max-Age=31536000; SameSite=Lax`;
}

const LanguageSwitcher = () => {
  const pathname = usePathname();
  const { locale, messages } = useMessages();
  const path = stripLocalePrefix(pathname);

  const switchTo = (next: Locale) => {
    if (next === locale) {
      return;
    }
    persistLocale(next);
    const hash = window.location.hash;
    window.location.assign(withLocale(next, path) + hash);
  };

  return (
    <div className={styles.switcher} role="group" aria-label={messages.locale.group}>
      <button
        type="button"
        className={cx(styles.button, { [styles.active]: locale === "en" })}
        aria-label={messages.locale.switchToEn}
        aria-current={locale === "en" ? "true" : undefined}
        onClick={() => switchTo("en")}
      >
        {messages.locale.en}
      </button>
      <span className={styles.divider} aria-hidden="true">
        |
      </span>
      <button
        type="button"
        className={cx(styles.button, { [styles.active]: locale === "es" })}
        aria-label={messages.locale.switchToEs}
        aria-current={locale === "es" ? "true" : undefined}
        onClick={() => switchTo("es")}
      >
        {messages.locale.es}
      </button>
    </div>
  );
};

export default LanguageSwitcher;
