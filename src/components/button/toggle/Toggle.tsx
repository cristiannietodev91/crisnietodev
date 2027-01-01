"use client";

import React from "react";
import cx from "classnames";
import styles from "../toggle/Toggle.module.css";
import useTheme from "@/hooks/useTheme";

const nextModeLabel: Record<"light" | "dark" | "system", string> = {
  system: "light",
  light: "dark",
  dark: "system",
};

const ToggleButton = () => {
  const { preference, resolved, cyclePreference } = useTheme();
  const nextMode = nextModeLabel[preference];

  return (
    <button
      type="button"
      className={styles.button}
      onClick={cyclePreference}
      aria-label={`Using ${preference} theme. Switch to ${nextMode} mode`}
      title={`Using ${preference} theme. Switch to ${nextMode} mode`}
    >
      <span
        aria-hidden={true}
        className={cx(styles.toggleThumb, {
          [styles.isDark]: resolved === "dark",
        })}
      ></span>
    </button>
  );
};

export default ToggleButton;
