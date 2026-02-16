"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <header className="border-b border-neutral-800">
      <div className="max-w-6xl mx-auto px-6 py-5 flex justify-between items-center">
        <Link href="/" className="text-lg font-semibold tracking-wide">
          ZiThandi Holdings
        </Link>

        <nav className="space-x-6 text-sm">
          <Link href="/#about" className="hover:text-gold">
            About
          </Link>

          <Link href="/#divisions" className="hover:text-gold">
            Divisions
          </Link>

          <Link href="/#vision" className="hover:text-gold">
            Vision
          </Link>

          <Link href="/#contact" className="hover:text-gold">
            Contact
          </Link>

          <Link href="/investors" className="hover:text-gold">
            Investors
          </Link>
        </nav>
      </div>
    </header>
  );
}