import Image from "next/image";
import Link from "next/link";
import { navLinks } from "@/data/site";
import { CTAButton } from "./CTAButton";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-[#e8eef7]/80 bg-white/88 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center">
          <Image
            src="/brand/nextune-logo-clear.png"
            alt="Nextune Technologies Pvt Ltd logo"
            width={255}
            height={58}
            priority
            className="h-[41px] w-auto object-contain sm:h-12"
          />
        </Link>
        <nav className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-bold text-[#303849] transition hover:text-[#4f5cf6]"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="hidden lg:block">
          <CTAButton href="/contact">Start Free Trial</CTAButton>
        </div>
        <details className="group relative lg:hidden">
          <summary className="flex size-11 cursor-pointer list-none items-center justify-center rounded-full border border-[#dce5f1] bg-white text-[#111827] shadow-sm">
            <span className="sr-only">Open menu</span>
            <span className="h-0.5 w-5 rounded-full bg-current before:block before:h-0.5 before:w-5 before:-translate-y-1.5 before:rounded-full before:bg-current before:content-[''] after:block after:h-0.5 after:w-5 after:translate-y-1 after:rounded-full after:bg-current after:content-['']" />
          </summary>
          <div className="absolute right-0 mt-3 w-72 rounded-2xl border border-[#e4ebf5] bg-white p-3 shadow-[0_24px_60px_rgba(15,23,42,0.14)]">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block rounded-xl px-4 py-3 text-sm font-bold text-[#303849] hover:bg-[#f2f7ff] hover:text-[#4f5cf6]"
              >
                {link.label}
              </Link>
            ))}
            <CTAButton href="/contact" className="mt-3 w-full">
              Start Free Trial
            </CTAButton>
          </div>
        </details>
      </div>
    </header>
  );
}
