"use client";

import Link from "next/link";
import { useRef, useState } from "react";

const navigation = [
  { href: "/shop", label: "The collection" },
  { href: "/#story", label: "Our story" },
];

export function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  function closeMenu() {
    setIsMenuOpen(false);
    menuButtonRef.current?.focus();
  }

  return (
    <header className="sticky top-0 z-40 border-b border-stone/70 bg-ivory/95 backdrop-blur-md">
      <div className="border-b border-stone/50 bg-espresso px-4 py-2 text-center text-[9px] tracking-[0.2em] text-ivory sm:text-[10px]">
        CONSIDERED OBJECTS. EVERYDAY RITUALS.
      </div>

      <div className="mx-auto grid max-w-[1440px] grid-cols-3 items-center px-5 py-4 sm:px-8 lg:px-12">
        <nav aria-label="Main navigation" className="hidden items-center gap-8 md:flex">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-[11px] tracking-[0.08em] text-muted transition-colors duration-200 hover:text-espresso"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/"
          aria-label="AUREL home"
          className="col-start-2 justify-self-center font-display text-[27px] leading-none tracking-[0.2em] text-espresso sm:text-[30px]"
        >
          AUREL
        </Link>

        <div className="hidden justify-self-end md:block">
          <Link
            href="/shop"
            className="inline-flex min-h-10 items-center border-b border-champagne px-1 text-[10px] tracking-[0.16em] text-espresso transition-colors hover:border-espresso"
          >
            DISCOVER THE EDIT
          </Link>
        </div>

        <button
          ref={menuButtonRef}
          type="button"
          className="col-start-3 inline-flex min-h-10 items-center gap-2 justify-self-end text-[10px] tracking-[0.14em] text-espresso md:hidden"
          aria-controls="aurel-mobile-navigation"
          aria-expanded={isMenuOpen}
          aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          <span>{isMenuOpen ? "CLOSE" : "MENU"}</span>
          <svg aria-hidden="true" viewBox="0 0 20 20" className="h-4 w-4" fill="none">
            {isMenuOpen ? (
              <path d="M4 4l12 12M16 4L4 16" stroke="currentColor" strokeWidth="1.2" />
            ) : (
              <path d="M2.5 6.5h15M2.5 13.5h15" stroke="currentColor" strokeWidth="1.2" />
            )}
          </svg>
        </button>
      </div>

      {isMenuOpen ? (
        <nav
          id="aurel-mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-stone/70 bg-ivory px-5 py-5 md:hidden"
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              closeMenu();
            }
          }}
        >
          <div className="mx-auto flex max-w-[1440px] flex-col">
            {navigation.map((item, index) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                className="flex min-h-12 items-center justify-between border-b border-stone/70 font-display text-2xl text-espresso"
              >
                <span>{item.label}</span>
                <span aria-hidden="true" className="font-sans text-sm text-champagne">
                  0{index + 1}
                </span>
              </Link>
            ))}
          </div>
        </nav>
      ) : null}
    </header>
  );
}
