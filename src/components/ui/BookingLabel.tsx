"use client";

import type { ReactNode } from "react";
import { BOOKING_URL } from "@/lib/links";

// The site-wide booking label. Narrow buttons wrap it, and a browser may break
// after any hyphen ("One-on-" / "One"), so the hyphenated words are each kept
// on one line.
export default function BookingLabel() {
  return (
    <>
      Book Your FREE <span className="whitespace-nowrap">15-Minute</span>{" "}
      <span className="whitespace-nowrap">One-on-One</span> Session
    </>
  );
}

// Every booking button and link: opens Calendly in a new tab and records the
// GA4 booking click (bare, like the site's other events).
export function BookingLink({
  className,
  onClick,
  children = <BookingLabel />,
}: {
  className?: string;
  onClick?: () => void;
  children?: ReactNode;
}) {
  return (
    <a
      href={BOOKING_URL}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => {
        window.gtag?.("event", "booking_click");
        onClick?.();
      }}
      className={className}
    >
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
