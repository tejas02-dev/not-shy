import { LegalH2 } from "@/components/LegalH2";
import { LegalPageShell } from "@/components/LegalPageShell";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cookie Policy — NotShy",
  description: "How NotShy uses cookies and similar technologies on our site.",
};

export default function CookiesPage() {
  return (
    <LegalPageShell title="Cookie Policy">
      <p>
        This Cookie Policy explains how NotShy uses cookies and similar
        technologies when you visit our website. It should be read alongside
        our{" "}
        <a
          href="/privacy"
          className="text-[#8b8df4] underline decoration-[#8b8df4]/40 underline-offset-2 hover:decoration-[#8b8df4]"
        >
          Privacy Policy
        </a>
        .
      </p>

      <LegalH2>What are cookies?</LegalH2>
      <p>
        Cookies are small text files stored on your device. They help sites
        remember preferences, keep you signed in where applicable, and
        understand how visitors use the site. We also use similar technologies
        such as local storage where noted below.
      </p>

      <LegalH2>How we use cookies</LegalH2>
      <ul className="list-disc space-y-2 pl-5">
        <li>
          <strong className="text-[#d1d5db]">Essential:</strong> Required for
          core functionality, security, load balancing, and fraud prevention.
        </li>
        <li>
          <strong className="text-[#d1d5db]">Preferences:</strong> Remember
          choices such as language or region.
        </li>
        <li>
          <strong className="text-[#d1d5db]">Analytics:</strong> Help us
          understand aggregate traffic and feature usage so we can improve the
          product.
        </li>
      </ul>

      <LegalH2>Your choices</LegalH2>
      <p>
        Most browsers let you refuse or delete cookies. If you disable
        essential cookies, parts of the site may not work correctly. You can
        also use industry opt-out tools where available for analytics providers
        we may use.
      </p>

      <LegalH2>Updates</LegalH2>
      <p>
        We may update this Cookie Policy when our practices change. Check this
        page periodically; the &quot;Last updated&quot; date at the top
        reflects the latest revision.
      </p>

      <LegalH2>Contact</LegalH2>
      <p>
        Questions:{" "}
        <a
          href="mailto:support@notshy.com"
          className="text-[#8b8df4] underline decoration-[#8b8df4]/40 underline-offset-2 hover:decoration-[#8b8df4]"
        >
          support@notshy.com
        </a>
        .
      </p>
    </LegalPageShell>
  );
}
