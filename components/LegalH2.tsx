import { plusJakartaSans } from "@/app/fonts";
import type { ReactNode } from "react";

export function LegalH2({ children }: { children: ReactNode }) {
  return (
    <h2
      className={`${plusJakartaSans.className} mt-10 text-lg font-semibold text-white`}
    >
      {children}
    </h2>
  );
}
