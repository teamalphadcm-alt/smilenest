"use client";

import { useEffect, useState, type ReactNode } from "react";
import { SITE } from "@/lib/data";

/* Email link that keeps the address out of the server HTML, so simple
   scrapers don't harvest it. The address is assembled from two parts after
   the page mounts; until then the link shows `fallback` and points to the
   contact page. (The address stays in the JSON-LD for search engines.) */

const [USER, DOMAIN] = SITE.email.split("@");
const join = () => [USER, DOMAIN].join("@");

export function useEmail() {
  const [email, setEmail] = useState<string | null>(null);
  useEffect(() => setEmail(join()), []);
  return email;
}

export function EmailLink({
  className = "",
  children,
  fallback = "Email us",
  label,
  showAddress = true,
}: {
  className?: string;
  /** Content shown inside the link (e.g. an icon). Defaults to the address. */
  children?: ReactNode;
  /** Text shown before the address is assembled. */
  fallback?: string;
  label?: string;
  /** Show the address as the link text once mounted. */
  showAddress?: boolean;
}) {
  const email = useEmail();
  return (
    <a
      href={email ? `mailto:${email}` : "/contact"}
      onClick={(e) => {
        // If clicked before mount, still open the mail app.
        if (!email) {
          e.preventDefault();
          window.location.href = `mailto:${join()}`;
        }
      }}
      aria-label={label ?? (email ? `Email us at ${email}` : "Email us")}
      className={className}
    >
      {children ?? (showAddress && email ? email : fallback)}
    </a>
  );
}

/** Just the address as text (assembled after mount), for use inside another link. */
export function EmailText({ className = "", fallback = "Send us an email" }: { className?: string; fallback?: string }) {
  const email = useEmail();
  return <span className={className}>{email ?? fallback}</span>;
}
