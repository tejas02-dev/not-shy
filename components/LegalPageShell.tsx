import { plusJakartaSans } from "@/app/fonts";
import { Navbar } from "@/components/Navbar";
import type { ReactNode } from "react";

type LegalPageShellProps = {
  title: string;
  children: ReactNode;
};

export function LegalPageShell({ title, children }: LegalPageShellProps) {
  return (
    <>
      <Navbar />
      <main className="flex-1 pt-24 pb-20">
        <article className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h1
            className={`${plusJakartaSans.className} text-3xl font-bold tracking-tight text-white sm:text-4xl`}
          >
            {title}
          </h1>
          <p className="mt-2 text-sm text-[#6b7280]">
            Last updated: April 5, 2026
          </p>
          <div className="mt-10 space-y-6 text-[15px] leading-relaxed text-[#9ca3af] sm:text-base">
            {children}
          </div>
        </article>
      </main>
    </>
  );
}
