import Image from "next/image";

/**
 * Wordmark, white version for dark backgrounds.
 * Uses the PNG on purpose: the logo-*.svg files of the handoff still need fixing.
 * Served as-is (unoptimized): the 24 KB PNG is already small and stays sharp.
 * Replace with the client's official SVG when it is available.
 */
export function Logo({ href, label, alt, preload }: { href: string; label: string; alt: string; preload?: boolean }) {
  return (
    <a className="logo" href={href} aria-label={label}>
      <Image src="/images/logo-white.png" alt={alt} width={516} height={143} preload={preload} unoptimized />
    </a>
  );
}
