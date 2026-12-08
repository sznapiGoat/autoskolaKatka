"use client";

import { Analytics as VercelAnalytics } from "@vercel/analytics/next";
import { track } from "@vercel/analytics";
import { useEffect } from "react";

// Měření návštěvnosti bez cookies. Navíc počítá kliknutí na telefon, WhatsApp a e-mail,
// ať jsou odkazy kdekoli na webu, bez úprav jednotlivých tlačítek.
export function Analytics() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href]");
      if (!a) return;
      const href = a.getAttribute("href") ?? "";
      const kanal = href.startsWith("tel:")
        ? "telefon"
        : href.includes("wa.me")
          ? "whatsapp"
          : href.startsWith("mailto:")
            ? "email"
            : null;
      if (kanal) track("Kontakt", { kanal, stranka: location.pathname });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return <VercelAnalytics />;
}
