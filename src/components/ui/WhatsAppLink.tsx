"use client";

import type { ReactNode } from "react";
import { WHATSAPP_URL } from "@/lib/links";

// GA4 WhatsApp click, bare like the site's other events.
const trackWhatsApp = () => window.gtag?.("event", "whatsapp_click");

// Every WhatsApp text link: opens the pre-filled chat in a new tab.
export default function WhatsAppLink({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      onClick={trackWhatsApp}
      className={className}
    >
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

// Blog articles are stored HTML, so their WhatsApp links can't carry a handler;
// clicks on them are caught here as they bubble up.
export function BlogArticle({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <article
      className={className}
      onClick={(e) => {
        const link = (e.target as Element).closest("a");
        if (link?.getAttribute("href") === WHATSAPP_URL) trackWhatsApp();
      }}
    >
      {children}
    </article>
  );
}
