import type { ReactNode } from "react";

export function PhotoStrip({ children, label }: { children: ReactNode; label: string }) {
  return <div className="td-photo-strip" role="region" aria-label={label} tabIndex={0}>{children}</div>;
}
