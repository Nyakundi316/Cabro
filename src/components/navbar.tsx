"use client";

import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, MotionConfig, motion, type TargetAndTransition, type Variants } from "framer-motion";
import { Moon, PhoneCall, Sun } from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";
import { site } from "@/site.config";

// Water-bubble menu: liquid-glass pills (see .water in globals.css). Desktop shows the links in
// the bar; phones open a pop-out of big droplets. Bubbles wobble like jelly when pointed at.

const links = [
  { label: "Home", href: "/", tilt: -5 },
  { label: "Services", href: "/services", tilt: 4 },
  { label: "Products", href: "/products", tilt: -3 },
  { label: "Projects", href: "/projects", tilt: 5 },
  { label: "About", href: "/about", tilt: -4 },
  { label: "Contact", href: "/contact", tilt: 3 },
];

const overlay: Variants = {
  open: { opacity: 1, transition: { duration: 0.2, staggerChildren: 0.06, delayChildren: 0.05 } },
  closed: { opacity: 0, transition: { duration: 0.2, when: "afterChildren", staggerChildren: 0.03, staggerDirection: -1 } },
};

// Low damping so the droplets overshoot and settle with a wobble
const droplet: Variants = {
  closed: { scale: 0.3, opacity: 0, rotate: 0 },
  open: (tilt: number) => ({
    scale: 1,
    opacity: 1,
    rotate: tilt,
    transition: { type: "spring", stiffness: 380, damping: 11 },
  }),
};

// Squash and stretch, like poking a drop of water
const jelly: TargetAndTransition = {
  rotate: 0,
  scaleX: [1, 1.1, 0.95, 1.03, 1],
  scaleY: [1, 0.9, 1.05, 0.98, 1],
  transition: { duration: 0.6, ease: "easeOut" },
};
const squish: TargetAndTransition = { scale: 0.93 };

// Light glass with dark text reads over the hero photo and the cream pages alike
const clearGlass = "water bg-surface/55 text-ink";
// Small white text needs the rust nearly solid to stay readable
const rustGlass = "water border-white/40 bg-rust/95 text-white";

// The theme lives on <html data-theme>, put there before paint by the script in layout.tsx.
// Reading it as an external store keeps the button honest without a second copy in state.
const watchTheme = (onChange: () => void) => {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
};
const isDarkTheme = () => document.documentElement.dataset.theme === "dark";

function ThemeToggle() {
  const dark = useSyncExternalStore(watchTheme, isDarkTheme, () => false);

  // React's dev-only remount resets <html> to its JSX attributes, dropping the saved theme
  useLayoutEffect(() => {
    try {
      const saved = localStorage.getItem("theme");
      if (saved === "dark" || saved === "light") document.documentElement.dataset.theme = saved;
    } catch {
      // storage blocked: the page stays on the server default
    }
  }, []);

  const flip = () => {
    const next = dark ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      // storage blocked: the switch still works, it just won't be remembered
    }
  };

  // Both icons render and CSS picks one, so the right icon is there before hydration
  return (
    <motion.button
      type="button"
      aria-label="Dark mode"
      aria-pressed={dark}
      onClick={flip}
      whileTap={squish}
      className={`grid size-10.5 place-items-center rounded-full ${clearGlass}`}
    >
      <Moon className="col-start-1 row-start-1 size-4.5 transition-transform duration-300 dark:scale-0 dark:-rotate-90" />
      <Sun className="col-start-1 row-start-1 size-4.5 scale-0 rotate-90 text-rust-light transition-transform duration-300 dark:scale-100 dark:rotate-0" />
    </motion.button>
  );
}

export function Navbar() {
  const pathname = usePathname();
  // Remembers the page the menu was opened on, so navigating closes it without an effect
  const [menuOpenOn, setMenuOpenOn] = useState<string | null>(null);
  const isOpen = menuOpenOn === pathname;
  const toggleRef = useRef<HTMLButtonElement>(null);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const close = () => setMenuOpenOn(null);

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setMenuOpenOn(null);
      toggleRef.current?.focus();
    };
    // Widening past the breakpoint swaps in the inline links, so the pop-out has to go
    const desktop = window.matchMedia("(min-width: 64rem)");
    const onDesktop = () => desktop.matches && setMenuOpenOn(null);
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onDesktop);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onDesktop);
    };
  }, [isOpen]);

  return (
    <MotionConfig reducedMotion="user">
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
        <div className="relative z-10 mx-auto max-w-6xl px-3 pt-3 sm:px-4 md:pt-4">
          {/* One glass capsule holds the bubbles, with a light lapping its rim (.orbit-* in globals.css).
              Phones stretch it edge to edge; on desktop it hugs its contents so there are no empty gaps. */}
          <div className="water pointer-events-auto flex items-center justify-between gap-3 rounded-full border-white/30 bg-white/10 p-1.5 lg:mx-auto lg:w-fit lg:justify-start lg:gap-4">
            <span aria-hidden="true" className="orbit-halo">
              <span className="orbit-ring">
                <span className="orbit-beam" />
              </span>
            </span>
            <span aria-hidden="true" className="orbit-ring">
              <span className="orbit-beam" />
            </span>

            <Link href="/" onClick={close} className={`pointer-events-auto shrink-0 rounded-full py-2.5 pr-3.5 pl-3 ${clearGlass}`}>
              <BrandLogo eager className="h-5 w-auto" />
            </Link>

            {/* Desktop shows the links as small bubbles in the bar; below lg they live in the pop-out */}
            <nav aria-label="Main" className="pointer-events-auto hidden lg:block">
              <ul className="flex items-center gap-1.5">
                {links.map((link) => (
                  <motion.li
                    key={link.href}
                    initial={false}
                    animate={{ rotate: link.tilt * 0.4 }}
                    whileHover={jelly}
                    whileTap={squish}
                  >
                    <Link
                      href={link.href}
                      aria-current={isActive(link.href) ? "page" : undefined}
                      className={`block rounded-full px-4 py-3 text-[0.92rem] leading-none font-semibold transition-colors duration-200 ${
                        isActive(link.href) ? rustGlass : `${clearGlass} hover:border-white/40 hover:bg-rust/95 hover:text-white`
                      }`}
                    >
                      {link.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </nav>

            <div className="pointer-events-auto flex items-center gap-2">
              <ThemeToggle />
              <Link
                href="/quote"
                onClick={close}
                className={`hidden rounded-full px-5 py-3 text-sm leading-none font-bold transition-colors hover:bg-[#ad4527]/95 sm:inline-flex ${rustGlass}`}
              >
                Get a Quote
              </Link>

              <motion.button
                ref={toggleRef}
                type="button"
                aria-label={isOpen ? "Close menu" : "Open menu"}
                aria-expanded={isOpen}
                aria-controls="bubble-menu"
                onClick={() => setMenuOpenOn(isOpen ? null : pathname)}
                whileTap={squish}
                className={`grid size-[2.625rem] place-items-center rounded-full transition-colors lg:hidden ${
                  isOpen ? rustGlass : clearGlass
                }`}
              >
                <span
                  className={`absolute h-0.5 w-[18px] rounded-full transition-transform duration-300 ${
                    isOpen ? "rotate-45 bg-white" : "-translate-y-[3.5px] bg-ink"
                  }`}
                />
                <span
                  className={`absolute h-0.5 w-[18px] rounded-full transition-transform duration-300 ${
                    isOpen ? "-rotate-45 bg-white" : "translate-y-[3.5px] bg-ink"
                  }`}
                />
              </motion.button>
            </div>
          </div>
        </div>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              key="bubble-menu"
              id="bubble-menu"
              variants={overlay}
              initial="closed"
              animate="open"
              exit="closed"
              onClick={close}
              className="pointer-events-auto fixed inset-0 flex overflow-x-hidden overflow-y-auto bg-charcoal/70 backdrop-blur-md"
            >
              <nav aria-label="Main" className="m-auto w-full max-w-4xl px-5 pt-24 pb-28 sm:px-8">
                {/* Phones stack the droplets in a loose zig-zag; full-width tilted pills would collide */}
                <ul className="flex flex-col items-center gap-4 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-5">
                  {links.map((link, i) => (
                    <motion.li
                      key={link.href}
                      custom={link.tilt}
                      variants={droplet}
                      whileHover={jelly}
                      whileTap={squish}
                      className="max-sm:odd:mr-12 max-sm:even:ml-12"
                    >
                      {/* Big type only needs 3:1, so these droplets can stay properly see-through */}
                      <Link
                        href={link.href}
                        autoFocus={i === 0}
                        aria-current={isActive(link.href) ? "page" : undefined}
                        className={`water block rounded-full px-8 py-4 text-center font-display text-[clamp(1.75rem,4.4vw,3.25rem)] leading-none font-extrabold tracking-[-0.03em] text-white transition-colors sm:px-11 sm:py-6 ${
                          isActive(link.href)
                            ? "border-white/45 bg-rust/75"
                            : "border-white/35 bg-white/12 hover:bg-rust/60"
                        }`}
                      >
                        {link.label}
                      </Link>
                    </motion.li>
                  ))}
                </ul>

                <motion.a
                  href={`tel:${site.phone.e164}`}
                  variants={{ closed: { opacity: 0, y: 10 }, open: { opacity: 1, y: 0 } }}
                  className="water mx-auto mt-9 flex w-fit items-center gap-2 rounded-full border-white/30 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/20"
                >
                  <PhoneCall className="h-4 w-4 text-rust-light" />
                  Call {site.phone.display}
                </motion.a>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </MotionConfig>
  );
}
