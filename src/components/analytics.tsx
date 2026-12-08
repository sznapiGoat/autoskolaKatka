"use client";

import Script from "next/script";
import { Analytics as VercelAnalytics } from "@vercel/analytics/next";
import { track } from "@vercel/analytics";
import { useEffect } from "react";

const UMAMI_ID = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID;

declare global {
  interface Window {
    umami?: { track: (event: string, data?: Record<string, string>) => void };
  }
}

// Událost pošle do Umami (zdarma i s vlastními událostmi) i do Vercelu (ten je ukáže až na Pro).
export function trackEvent(event: string, data: Record<string, string>) {
  track(event, data);
  window.umami?.track(event, data);
}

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
      if (kanal) trackEvent("Kontakt", { kanal, stranka: location.pathname });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return (
    <>
      <VercelAnalytics />
      {UMAMI_ID && (
        <Script src="https://cloud.umami.is/script.js" data-website-id={UMAMI_ID} strategy="afterInteractive" />
      )}
    </>
  );
}
