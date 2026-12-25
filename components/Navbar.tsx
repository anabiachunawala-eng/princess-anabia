"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCartItemCount } from "@/store/cartStore";
import { STORE_INFO } from "@/lib/storeConfig";
import SearchOverlay from "./SearchOverlay";
import MobileNav from "./MobileNav";

export default function Navbar() {
  const pathname = usePathname();
  const itemCount = useCartItemCount();
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // Track cart item count increments for micro-interaction bump
  const prevCountRef = useRef(itemCount);
  const [badgeBump, setBadgeBump] = useState(false);

  useEffect(() => {
    if (itemCount > prevCountRef.current) {
      setBadgeBump(true);
      const timer = setTimeout(() => setBadgeBump(false), 450);
      return () => clearTimeout(timer);
    }
    prevCountRef.current = itemCount;
  }, [itemCount]);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 w-full z-50 bg-[var(--bg)]/90 backdrop-blur-md border-b border-[var(--line)]">
        <div className="h-14 max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between relative">
          {/* Left: Hamburger (mobile) + Wordmark */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <button
              type="button"
              aria-label="Open menu"
              onClick={() => setMobileMenuOpen(true)}
              className="md:hidden text-[var(--ink)] hover:text-[var(--muted)] active:scale-95 transition-all duration-150 p-1 flex items-center justify-center cursor-pointer select-none"
            >
              <svg
                width="20"
                height="20"
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3.75 6.75h16.5M3.75 12h16.5M3.75 17.25h16.5"
                />
              </svg>
            </button>

            {/* Wordmark Left - scaled gracefully for mobile and desktop */}
            <Link
              href="/"
              className="font-serif text-[20px] sm:text-[23px] lg:text-[26px] leading-none whitespace-nowrap select-none text-[var(--ink)] hover:opacity-80 transition-opacity"
            >
              Princess Anabia
            </Link>
          </div>

          {/* Links Center */}
          <nav aria-label="Primary" className="hidden md:flex absolute left-1/2 -translate-x-1/2 items-center gap-6 lg:gap-8">
            <Link
              href="/"
              aria-current={pathname === "/" ? "page" : undefined}
              className={`text-[13px] transition-colors pb-0.5 whitespace-nowrap ${
                pathname === "/"
                  ? "text-[var(--ink)] border-b-2 border-[var(--accent)] font-medium"
                  : "text-[var(--muted)] hover:text-[var(--accent)]"
              }`}
            >
              Shop
            </Link>
            <Link
              href="/about"
              aria-current={pathname === "/about" ? "page" : undefined}
              className={`text-[13px] transition-colors pb-0.5 whitespace-nowrap ${
                pathname === "/about"
                  ? "text-[var(--ink)] border-b-2 border-[var(--accent)] font-medium"
                  : "text-[var(--muted)] hover:text-[var(--accent)]"
              }`}
            >
              About
            </Link>
            <Link
              href="/contact"
              aria-current={pathname === "/contact" ? "page" : undefined}
              className={`text-[13px] transition-colors pb-0.5 whitespace-nowrap ${
                pathname === "/contact"
                  ? "text-[var(--ink)] border-b-2 border-[var(--accent)] font-medium"
                  : "text-[var(--muted)] hover:text-[var(--accent)]"
              }`}
            >
              Contact
            </Link>
          </nav>

          {/* Right: Instagram + Search + Cart Badge */}
          <div className="flex items-center gap-3 sm:gap-4 shrink-0">
            <a
              href={STORE_INFO.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Check out our Instagram"
              className="hidden sm:inline-flex items-center gap-1.5 text-[12px] text-[var(--muted)] hover:text-[var(--accent)] transition-colors whitespace-nowrap"
            >
              <svg
                width="16"
                height="16"
                className="w-4 h-4 shrink-0"
                fill="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" />
              </svg>
              <span className="hidden lg:inline">Check out our Instagram</span>
            </a>
            <button
              type="button"
              aria-label="Search catalog"
              onClick={() => setSearchOpen(!searchOpen)}
              className="text-[var(--ink)] hover:text-[var(--accent)] active:scale-95 transition-all p-1 flex items-center justify-center cursor-pointer select-none"
            >
              <svg
                width="20"
                height="20"
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
                />
              </svg>
            </button>

            <Link
              href="/cart"
              aria-label="Shopping bag"
              style={{ color: "inherit" }}
              className="relative text-[var(--ink)] hover:text-[var(--accent)] active:scale-95 transition-all p-1 flex items-center justify-center select-none"
            >
              <svg
                width="20"
                height="20"
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25c-.67 0-1.19-.578-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007z"
                />
              </svg>
              {itemCount > 0 && (
                <span
                  key={itemCount}
                  className={`absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[var(--accent)] text-white text-[10px] leading-none flex items-center justify-center font-medium animate-badge-in ${
                    badgeBump ? "animate-badge-bump" : ""
                  }`}
                >
                  {itemCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </header>

      {/* Search Overlay */}
      <SearchOverlay isOpen={searchOpen} onClose={() => setSearchOpen(false)} />

      {/* Mobile Navigation Drawer */}
      <MobileNav isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />
    </>
  );
}
