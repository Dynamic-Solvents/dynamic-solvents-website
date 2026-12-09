import type { ReactNode } from "react";

export function Bento({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={className ? `td-bento ${className}` : "td-bento"}>{children}</div>;
}
