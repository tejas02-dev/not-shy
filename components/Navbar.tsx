import { plusJakartaSans } from "@/app/fonts";
import Link from "next/link";

const links = [
  { href: "#experience", label: "Experience" },
  { href: "#methodology", label: "Methodology" },
  { href: "#pricing", label: "Pricing" },
];

export function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.06] bg-[#0b0b0b]/80 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className={`${plusJakartaSans.className} text-lg font-bold tracking-tight text-white`}
        >
          NotShy
        </Link>

        <ul className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-10 md:flex">
          {links.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                className="text-sm text-[#9ca3af] transition-colors hover:text-white"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        <Link
          href="#waitlist"
          className={`${plusJakartaSans.className} rounded-full bg-[#8b8df4] px-5 py-2.5 text-sm font-semibold text-[#0b0b0b] transition-opacity hover:opacity-90`}
        >
          Join Waitlist
        </Link>
      </nav>
    </header>
  );
}
