"use client";

import { useEffect } from "react";

const measurementId = "G-WDQXHG67QS";

declare global {
  interface Window {
    dataLayer?: IArguments[];
    gtag?: (...args: unknown[]) => void;
  }
}

function aiSource() {
  const source = new URLSearchParams(location.search).get("utm_source");
  const host = document.referrer ? new URL(document.referrer).hostname : "";
  const services = {
    chatgpt: ["chatgpt.com", "chat.openai.com"],
    perplexity: ["perplexity.ai"],
    gemini: ["gemini.google.com"],
    copilot: ["copilot.microsoft.com"],
    claude: ["claude.ai"],
    grok: ["grok.com"],
  };
  for (const [name, domains] of Object.entries(services)) {
    if (source === name || domains.some(d => source === d || host === d || host.endsWith("." + d))) {
      return name;
    }
  }
}

export default function Analytics() {
  useEffect(() => {
    if (location.hostname !== "kyusyuji-koenji.com" || location.pathname !== "/") return;
    if (!window.gtag) {
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () {
        window.dataLayer!.push(arguments);
      };
      window.gtag("js", new Date());
      window.gtag("config", measurementId, {
        allow_google_signals: false,
        allow_ad_personalization_signals: false,
      });
      const script = document.createElement("script");
      script.async = true;
      script.src = "https://www.googletagmanager.com/gtag/js?id=" + measurementId;
      document.head.appendChild(script);
      const service = aiSource();
      if (service) window.gtag("event", "ai_referral", { ai_service: service });
    }

    function trackPhone(event: MouseEvent) {
      if (!(event.target instanceof Element)) return;
      const link = event.target.closest<HTMLAnchorElement>('a[data-phone-position][href^="tel:"]');
      if (link) window.gtag?.("event", "phone_click", {
        phone_position: link.dataset.phonePosition,
      });
    }
    document.addEventListener("click", trackPhone, true);
    return () => document.removeEventListener("click", trackPhone, true);
  }, []);
  return null;
}
