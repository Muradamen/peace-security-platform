"use client";

import { useEffect, useState } from "react";
import styles from "./BackToTop.module.css";

interface BackToTopProps {
  label: string;
}

export default function BackToTop({ label }: BackToTopProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const syncScroll = () => {
      setVisible(window.scrollY > 420);
    };
    window.addEventListener("scroll", syncScroll, { passive: true });
    syncScroll();
    return () => window.removeEventListener("scroll", syncScroll);
  }, []);

  return (
    <a
      href="#top"
      className={`${styles.backToTopBtn} ${visible ? styles.isVisible : ""}`}
      aria-label={label}
      title={label}
    >
      ↑
    </a>
  );
}
