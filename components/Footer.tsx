import { plusJakartaSans } from "@/app/fonts";
import Link from "next/link";

const footerLinks: { href: string; label: string }[] = [
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Service" },
  { href: "/cookies", label: "Cookie Policy" },
  { href: "mailto:support@notshy.com", label: "Contact Support" },
  { href: "https://twitter.com", label: "Twitter" },
  { href: "https://www.linkedin.com", label: "LinkedIn" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-b-2 border-[#8b8df4] bg-[#0a0a0a]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="flex flex-col gap-12 lg:flex-row lg:items-start lg:justify-between lg:gap-16">
          <div className="max-w-md">
            <Link
              href="/"
              className={`${plusJakartaSans.className} text-xl font-bold text-[#8b8df4] transition-opacity hover:opacity-90`}
            >
              NotShy
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-[#9ca3af]">
              © {year} NotShy. All rights reserved. Built for the eloquent
              shadow, designed for quiet strength.
            </p>
          </div>

          <nav aria-label="Footer">
            <ul className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-x-8 sm:gap-y-3 lg:justify-end">
              {footerLinks.map(({ href, label }) => {
                const className =
                  "text-sm text-[#e5e7eb] transition-colors hover:text-white";
                const isInternal = href.startsWith("/");

                if (isInternal) {
                  return (
                    <li key={href}>
                      <Link href={href} className={className}>
                        {label}
                      </Link>
                    </li>
                  );
                }

                return (
                  <li key={href}>
                    <a
                      href={href}
                      className={className}
                      {...(href.startsWith("http")
                        ? {
                            target: "_blank",
                            rel: "noopener noreferrer",
                          }
                        : {})}
                    >
                      {label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
