import Image from "next/image";

// Vector lockup traced from the supplied logo artwork. The reversed file swaps the charcoal ink
// for white so it holds up on the footer and over photos; the mark's orange stays the same.
const name = "Nairobi Cabro and Concrete";
const lockup = { width: 1353, height: 232 };

export function BrandLogo({ reversed = false, eager = false, className = "" }: { reversed?: boolean; eager?: boolean; className?: string }) {
  const loading = eager ? "eager" : undefined;
  if (reversed) return <Image src="/brand/logo-reversed.svg" alt={name} {...lockup} loading={loading} className={className} />;

  // Follows the theme. Both files are small and cached, and letting CSS pick one means the right
  // logo is there on first paint, before React knows the theme. Only the visible one is announced.
  return (
    <>
      <Image src="/brand/logo.svg" alt={name} {...lockup} loading={loading} className={`${className} dark:hidden`} />
      <Image src="/brand/logo-reversed.svg" alt={name} {...lockup} loading={loading} className={`${className} hidden dark:block`} />
    </>
  );
}
