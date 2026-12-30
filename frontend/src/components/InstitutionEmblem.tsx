"use client";

import { useState } from "react";

interface InstitutionEmblemProps {
  logo?: string;
  logoAlt?: string;
  name: string;
  icon?: "shield" | "scale" | "building";
  wrapperClassName?: string;
  fallbackClassName?: string;
}

export default function InstitutionEmblem({
  logo,
  logoAlt,
  name,
  icon = "shield",
  wrapperClassName,
  fallbackClassName,
}: InstitutionEmblemProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div className={wrapperClassName} aria-hidden={logo && !failed ? undefined : true}>
      {logo && !failed ? (
        <img
          src={logo}
          alt={logoAlt || name}
          width={56}
          height={56}
          loading="eager"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
        />
      ) : (
        <div className={fallbackClassName}>
          {icon === "scale" ? (
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" />
              <path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" />
              <path d="M7 21h10" />
              <path d="M12 3v18" />
              <path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2" />
            </svg>
          ) : icon === "building" ? (
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 21h18" />
              <path d="M5 21V7l7-4 7 4v14" />
              <path d="M9 21v-6h6v6" />
              <path d="M9 10h.01" />
              <path d="M15 10h.01" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              <path d="m9 12 2 2 4-4" />
            </svg>
          )}
        </div>
      )}
    </div>
  );
}
