import { LegalH2 } from "@/components/LegalH2";
import { LegalPageShell } from "@/components/LegalPageShell";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy — NotShy",
  description:
    "How NotShy collects, uses, and protects your information when you use our AI coaching service.",
};

export default function PrivacyPage() {
  return (
    <LegalPageShell title="Privacy Policy">
      <p>
        NotShy (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) respects
        your privacy. This Privacy Policy explains what information we collect,
        how we use it, and the choices you have when you use our website and AI
        coaching experiences. If you do not agree with this policy, please do
        not use our services.
      </p>

      <LegalH2>Information we collect</LegalH2>
      <p>
        We may collect information you provide directly, such as your email
        address when you join a waitlist, account details if you create an
        account, and messages or inputs you choose to share with our AI coach
        during simulations. We also collect limited technical data automatically,
        including device type, browser, general location (country or region),
        and usage data such as pages viewed and session duration, to improve
        reliability and performance.
      </p>

      <LegalH2>How we use information</LegalH2>
      <p>
        We use your information to provide and improve NotShy, personalize
        your experience where appropriate, send service-related communications
        (such as waitlist or product updates), analyze usage in aggregate to
        understand what works, detect abuse or security issues, and comply with
        legal obligations. We do not sell your personal information.
      </p>

      <LegalH2>AI interactions</LegalH2>
      <p>
        Conversations or roleplay sessions with our AI may be processed by
        third-party model providers under strict terms. We configure services to
        minimize retention where possible and to avoid using your content to
        train public models unless we clearly disclose otherwise and obtain
        consent where required. Do not share sensitive health, financial, or
        government ID information in free-form chat unless a feature explicitly
        requires it and explains how it is protected.
      </p>

      <LegalH2>Cookies and similar technologies</LegalH2>
      <p>
        We use cookies and similar technologies for essential site operation,
        preferences, and analytics. You can control cookies through your
        browser settings. See our{" "}
        <a
          href="/cookies"
          className="text-[#8b8df4] underline decoration-[#8b8df4]/40 underline-offset-2 hover:decoration-[#8b8df4]"
        >
          Cookie Policy
        </a>{" "}
        for more detail.
      </p>

      <LegalH2>Data retention</LegalH2>
      <p>
        We retain information only as long as needed for the purposes above,
        unless a longer period is required by law. You may request deletion of
        your account data where applicable, subject to legitimate business or
        legal retention needs.
      </p>

      <LegalH2>Your rights</LegalH2>
      <p>
        Depending on where you live, you may have rights to access, correct,
        delete, or export your personal data, or to object to certain
        processing. To exercise these rights, contact us at{" "}
        <a
          href="mailto:support@notshy.com"
          className="text-[#8b8df4] underline decoration-[#8b8df4]/40 underline-offset-2 hover:decoration-[#8b8df4]"
        >
          support@notshy.com
        </a>
        . We will respond within a reasonable timeframe.
      </p>

      <LegalH2>International transfers</LegalH2>
      <p>
        If you access NotShy from outside the country where we operate
        servers, your information may be transferred across borders. We use
        appropriate safeguards consistent with applicable law.
      </p>

      <LegalH2>Children</LegalH2>
      <p>
        NotShy is not directed at children under 13 (or the minimum age in your
        jurisdiction). We do not knowingly collect personal information from
        children. If you believe we have, please contact us so we can delete
        it.
      </p>

      <LegalH2>Changes to this policy</LegalH2>
      <p>
        We may update this Privacy Policy from time to time. We will post the
        revised version on this page and update the &quot;Last updated&quot;
        date. Continued use after changes constitutes acceptance of the updated
        policy.
      </p>

      <LegalH2>Contact</LegalH2>
      <p>
        Questions about this Privacy Policy:{" "}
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
