import { site } from "@/config/sites";

/** The logo file next to the site name. Decorative: the name beside it is the link text. */
export function LogoMark({ className = "size-9" }: { className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={site.logo.mark} alt="" aria-hidden="true" width={36} height={36} className={`shrink-0 ${className}`} />;
}
