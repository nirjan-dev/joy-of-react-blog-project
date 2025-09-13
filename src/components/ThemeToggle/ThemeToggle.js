"use client";
import React from "react";
import { Sun, Moon } from "react-feather";
import VisuallyHidden from "@/components/VisuallyHidden";

import styles from "./ThemeToggle.module.css";
import Cookie from "js-cookie";

function ThemeToggle({ theme: initialTheme }) {
  const [theme, setTheme] = React.useState(initialTheme);

  function updateTheme() {
    const nextTheme = theme === "light" ? "dark" : "light";

    setTheme(nextTheme);

    Cookie.set("color-theme", nextTheme, {
      expires: 1000,
    });

    const root = document.documentElement;
    root.setAttribute("data-color-theme", nextTheme);
  }

  const ButtonIcon = theme === "light" ? Moon : Sun;
  return (
    <button className={styles.button} onClick={updateTheme}>
      <ButtonIcon size="1.5rem" />
      <VisuallyHidden>Toggle dark / light mode</VisuallyHidden>
    </button>
  );
}

export default ThemeToggle;
