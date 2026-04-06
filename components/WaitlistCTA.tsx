import { plusJakartaSans } from "@/app/fonts";
import { WaitlistSignupForm } from "@/components/WaitlistSignupForm";

export function WaitlistCTA() {
  return (
    <section
      id="pricing"
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#0b0b0b] py-16 sm:py-20 lg:py-24"
      aria-labelledby="waitlist-cta-heading"
    >
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden
      >
        <div className="absolute left-1/2 top-1/2 h-[min(100%,420px)] w-[min(100%,560px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#8b8df4]/[0.06] blur-[100px]" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="waitlist-cta-heading"
            className={`${plusJakartaSans.className} text-2xl font-bold tracking-tight text-white text-balance sm:text-3xl lg:text-4xl`}
          >
            Don&apos;t let the next silence win.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#9ca3af] sm:text-lg">
            Join the waitlist for early access to NotShy—practice with AI,
            real scenarios, and feedback that tells you what to say next.
          </p>

          <div className="mx-auto mt-8 w-full max-w-md space-y-3 sm:mt-10">
            <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-1 backdrop-blur-sm sm:rounded-3xl sm:p-1.5">
              <WaitlistSignupForm
                inputId="email-waitlist-cta"
                formClassName="flex flex-col gap-2 p-2 sm:flex-row sm:items-stretch sm:gap-2 sm:p-2"
                inputClassName="h-11 min-h-12 w-full min-w-0 flex-1 rounded-xl border border-white/10 bg-[#141414] px-4 text-base text-white shadow-inner placeholder:text-[#52525b] outline-none transition-all focus:border-[#8b8df4]/45 focus:ring-2 focus:ring-[#8b8df4]/25 disabled:opacity-60 sm:h-12 sm:rounded-full sm:text-sm"
                buttonClassName={`${plusJakartaSans.className} h-11 min-h-12 w-full shrink-0 rounded-xl bg-[#8b8df4] px-6 text-sm font-semibold text-[#0b0b0b] shadow-[0_0_24px_-4px_rgba(139,141,244,0.45)] transition-[transform,opacity] hover:opacity-95 active:scale-[0.98] enabled:cursor-pointer disabled:opacity-70 sm:h-12 sm:w-auto sm:rounded-full sm:px-8`}
              />
            </div>
            <p className="text-center text-[11px] text-[#6b7280] sm:text-xs">
              Free to join. We&apos;ll only email you about the launch.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
