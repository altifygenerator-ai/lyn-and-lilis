import Link from "next/link";
import { FaPhone } from "react-icons/fa6";

export default function Header() {
  return (
    <header className="fixed top-0 z-50 w-full border-b border-black/5 bg-white/85 backdrop-blur-xl">
      <div className="container-custom flex h-20 items-center justify-between px-5">
        <Link
          href="/"
          className="leading-none"
          aria-label="Lyn and Lili's Tidy House Home Services"
        >
          <div className="font-script text-3xl text-[var(--gray-dark)]">
            Lyn & Lili’s
          </div>
          <div className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--gray-mid)]">
            Tidy House Home Services
          </div>
        </Link>

        <nav className="hidden items-center gap-4 text-sm font-semibold text-black/70 lg:flex">
          <Link href="/#services" className="hover:text-[var(--pink)]">
            Services
          </Link>
          <Link href="/about" className="hover:text-[var(--pink)]">
            About
          </Link>
          <Link href="/#gallery" className="hover:text-[var(--pink)]">
            Gallery
          </Link>
          <Link href="/#areas" className="hover:text-[var(--pink)]">
            Areas
          </Link>
          <Link href="/faq" className="hover:text-[var(--pink)]">
            FAQ
          </Link>
          <a href="tel:8702604536" className="inline-flex items-center gap-2 whitespace-nowrap font-bold text-[var(--gray-dark)]"><FaPhone /> (870) 260-4536</a>
          <Link href="/#quote" className="btn-primary">
            Get a Quote
          </Link>
        </nav>

        <a href="tel:8702604536" className="btn-primary lg:hidden">
          <FaPhone /> Call
        </a>
      </div>
    </header>
  );
}