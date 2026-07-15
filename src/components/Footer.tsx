import Image from "next/image";
import Link from "next/link";

const columns = [
  {
    title: "Company",
    links: [
      ["About", "/about"],
      ["Careers", "/careers"],
      ["Partners", "/partners"],
    ],
  },
  {
    title: "Products",
    links: [
      ["Visitor Pro", "/product"],
      ["Nextune Score", "/nextune-score"],
    ],
  },
  {
    title: "Support",
    links: [
      ["Documentation", "/documentation"],
      ["FAQs", "/faqs"],
      ["Privacy Policy", "/privacy-policy"],
      ["Terms of Service", "/terms-of-service"],
      ["Refund Policy", "/refund-policy"],
    ],
  },
  {
    title: "Social",
    links: [
      ["LinkedIn", "/contact"],
      ["Twitter/X", "/contact"],
      ["YouTube", "/contact"],
      ["Contact Form", "/contact"],
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-[#e4ebf5] bg-white">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_2fr]">
          <div>
            <Image
              src="/brand/nextune-logo-clear.png"
              alt="Nextune Technologies Pvt Ltd logo"
              width={221}
              height={50}
              className="h-[41px] w-auto object-contain"
            />
            <p className="mt-5 max-w-sm text-sm leading-6 text-[#5c6678]">
              AI-powered SaaS products for smarter, safer, and more connected workplaces.
            </p>
          </div>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {columns.map((column) => (
              <div key={column.title}>
                <h3 className="text-sm font-black text-[#111827]">{column.title}</h3>
                <ul className="mt-4 space-y-3">
                  {column.links.map(([label, href]) => (
                    <li key={label}>
                      <Link
                        href={href}
                        className="text-sm font-semibold text-[#647084] transition hover:text-[#4f5cf6]"
                      >
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-10 flex flex-col gap-4 border-t border-[#edf2f7] pt-6 text-sm font-semibold text-[#697386] sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; 2025 Nextune Technologies. All rights reserved.</p>
          <p>Nextune Technologies Pvt Ltd</p>
        </div>
      </div>
    </footer>
  );
}
