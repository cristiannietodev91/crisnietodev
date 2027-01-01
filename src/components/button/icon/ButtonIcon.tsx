"use client";

import React from "react";
import cx from "classnames";
import { FaDesktop, FaLightbulb, FaRegLightbulb } from "react-icons/fa";
import styles from "./ButtonIcon.module.css";
import { Button } from "@cristian.nieto.dev/cs-forms";
import useTheme from "@/hooks/useTheme";

const nextModeLabel: Record<"light" | "dark" | "system", string> = {
  system: "light",
  light: "dark",
  dark: "system",
};

function ButtonIcon() {
  const { preference, cyclePreference } = useTheme();
  const Icon =
    preference === "dark"
      ? FaLightbulb
      : preference === "light"
        ? FaRegLightbulb
        : FaDesktop;
  const nextMode = nextModeLabel[preference];

  return (
    <Button
      variant="plain"
      onClick={cyclePreference}
      size="md"
      style={{ margin: 0, padding: 0 }}
      aria-label={`Using ${preference} theme. Switch to ${nextMode} mode`}
      title={`Using ${preference} theme. Switch to ${nextMode} mode`}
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
