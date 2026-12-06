"use client";

import { useEffect, useState } from "react";
import { whatsappHref } from "@/lib/format";
import Icon from "./Icon";
import styles from "./WhatsAppFab.module.css";

/**
 * Floating WhatsApp button (desktop; mobile uses MobileBar). Hidden when no number is set,
 * and while an element marked `data-fab-hide` (the hero, the footer) is on screen, since
 * those already show a WhatsApp button. Without JavaScript it simply stays visible.
 * Hidden on pages with their own contact buttons (`data-no-site-contact`, see globals.css).
 */
export default function WhatsAppFab({ phone, text, label }: { phone: string; text: string; label: string }) {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const targets = document.querySelectorAll("[data-fab-hide]");
    if (targets.length === 0 || !("IntersectionObserver" in window)) return;
    const onScreen = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) onScreen.add(entry.target);
        else onScreen.delete(entry.target);
      }
      setHidden(onScreen.size > 0);
    });
    targets.forEach((t) => observer.observe(t));
    return () => observer.disconnect();
  }, []);

  if (!phone) return null;
  return (
    <a
      href={whatsappHref(phone, text)}
      className={`${styles.fab} ${hidden ? styles.hidden : ""}`}
      data-site-contact
      rel="noopener"
      target="_blank"
      aria-hidden={hidden || undefined}
      tabIndex={hidden ? -1 : undefined}
    >
      <Icon name="whatsapp" size={26} />
      <span className={styles.label}>{label}</span>
    </a>
  );
}
