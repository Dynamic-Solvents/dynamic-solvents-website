import type { ReactNode } from "react";

export function PageTemplate({ children }: { children: ReactNode }) {
  return <div className="tideline">{children}</div>;
}
