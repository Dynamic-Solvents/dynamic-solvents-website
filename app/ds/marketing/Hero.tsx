import type { ReactNode } from "react";

export function Hero({ children, media, extras, labelledBy }: {
  children: ReactNode; media?: ReactNode; extras?: ReactNode; labelledBy: string;
}) {
  return <section className="td-hero" data-illustrated={!!media} aria-labelledby={labelledBy}>
    <div className="td-hero-copy">{children}</div>
    {media && <div className="td-hero-visual"><div className="td-hero-photo">{media}</div>{extras}</div>}
  </section>;
}
