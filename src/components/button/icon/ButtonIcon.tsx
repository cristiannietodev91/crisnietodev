"use client";

import React from "react";
import cx from "classnames";
import { FaDesktop, FaLightbulb, FaRegLightbulb } from "react-icons/fa";
import styles from "./ButtonIcon.module.css";
import { Button } from "@cristian.nieto.dev/cs-forms";
import useTheme from "@/hooks/useTheme";
import { useMessages } from "@/lib/messages-context";
import { interpolate } from "@/lib/locale";

function ButtonIcon() {
  const { preference, cyclePreference } = useTheme();
  const { messages } = useMessages();
  const Icon =
    preference === "dark"
      ? FaLightbulb
      : preference === "light"
        ? FaRegLightbulb
        : FaDesktop;
  const nextMode =
    preference === "system" ? "light" : preference === "light" ? "dark" : "system";
  const label = interpolate(messages.theme.label, {
    preference: messages.theme[preference],
    next: messages.theme[nextMode],
  });

  return (
    <Button
      variant="plain"
      onClick={cyclePreference}
      size="md"
      style={{ margin: 0, padding: 0 }}
      aria-label={label}
      title={label}
    >
      <Icon
        className={cx(styles.icon, {
          [styles.isDark]: preference === "dark",
        })}
      />
    </Button>
  );
}

export default ButtonIcon;
