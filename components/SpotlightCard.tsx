"use client";

import type { MouseEvent, ReactNode } from "react";

type SpotlightCardProps = {
  children?: ReactNode;
  className?: string;
  href?: string;
};

export default function SpotlightCard({
  children,
  className = "",
  href,
}: SpotlightCardProps) {
  const sharedProps = {
    className: `fp-spotlight-card ${className}`.trim(),
    onMouseMove: (event: MouseEvent<HTMLElement>) => {
      const bounds = event.currentTarget.getBoundingClientRect();
      const x = event.clientX - bounds.left;
      const y = event.clientY - bounds.top;

      event.currentTarget.style.setProperty("--mouse-x", `${x}px`);
      event.currentTarget.style.setProperty("--mouse-y", `${y}px`);
      event.currentTarget.style.setProperty(
        "--spotlight-rotate-x",
        `${((x / bounds.width) - 0.5) * 2.4}deg`,
      );
      event.currentTarget.style.setProperty(
        "--spotlight-rotate-y",
        `${(0.5 - (y / bounds.height)) * 2.4}deg`,
      );
    },
    onMouseLeave: (event: MouseEvent<HTMLElement>) => {
      event.currentTarget.style.setProperty("--spotlight-rotate-x", "0deg");
      event.currentTarget.style.setProperty("--spotlight-rotate-y", "0deg");
    },
  };

  if (href) {
    return (
      <a {...sharedProps} href={href}>
        {children}
      </a>
    );
  }

  return <article {...sharedProps}>{children}</article>;
}
