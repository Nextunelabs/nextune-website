import Link from "next/link";
import type { ReactNode } from "react";

type CTAButtonProps = {
  children: ReactNode;
  href: string;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
};

export function CTAButton({
  children,
  href,
  variant = "primary",
  className = "",
}: CTAButtonProps) {
  const variants = {
    primary:
      "bg-[#4f5cf6] text-white shadow-[0_16px_34px_rgba(79,92,246,0.24)] hover:-translate-y-0.5 hover:bg-[#3348e9]",
    secondary:
      "border border-[#d7e0ef] bg-white text-[#111827] shadow-sm hover:-translate-y-0.5 hover:border-[#9facff] hover:text-[#3348e9]",
    ghost:
      "text-[#3348e9] hover:bg-[#eef6ff]",
  };

  return (
    <Link
      href={href}
      className={`inline-flex min-h-11 items-center justify-center rounded-full px-5 text-sm font-bold transition duration-200 ${variants[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}
