import type { ReactNode } from "react";

export function PhotoBand({ children, media, inset }: { children: ReactNode; media: ReactNode; inset?: ReactNode }) {
  return <section className="td-photo-band">
    <div className="td-photo-backdrop">{media}</div>
    <div className="td-photo-inner">{children}{inset && <div className="td-photo-inset">{inset}</div>}</div>
  </section>;
}
