import { instrumentSerif, plusJakartaSans } from "@/app/fonts";
import { WaitlistSignupForm } from "@/components/WaitlistSignupForm";

const avatars = [
  { bg: "from-violet-400 to-fuchsia-500", initials: "A" },
  { bg: "from-sky-400 to-blue-600", initials: "M" },
  { bg: "from-amber-400 to-orange-500", initials: "J" },
];

const scenarioTags = ["Family", "Dating", "School", "Friends"];

export function Hero() {
  return (
    <section
      id="waitlist"
      className="relative overflow-hidden pt-24 pb-14 sm:pt-28 sm:pb-20 md:pt-32 lg:pt-36 lg:pb-24"
    >
      {/* Atmosphere */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden
      >
        <div className="absolute -left-1/4 top-0 h-[min(80%,520px)] w-[min(100%,720px)] rounded-full bg-[#8b8df4]/[0.07] blur-[100px]" />
        <div className="absolute -right-1/4 bottom-0 h-[min(60%,400px)] w-[min(90%,560px)] rounded-full bg-[#6366f1]/[0.06] blur-[90px]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_0%,#0b0b0b_88%,#0b0b0b_100%)]" />
        <div
          className="absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)`,
            backgroundSize: "64px 64px",
            maskImage:
              "linear-gradient(to bottom, black 0%, black 45%, transparent 100%)",
          }}
        />
      </div>

      <div className="relative mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="flex flex-col items-center gap-6 sm:gap-8">
            <header className="w-full space-y-4 sm:space-y-6">
              <div className="flex justify-center">
                <div
                  className={`${plusJakartaSans.className} inline-flex max-w-full items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.04] px-3 py-1.5 text-[10px] font-semibold uppercase leading-tight tracking-[0.16em] text-[#b4b5f5] backdrop-blur-sm sm:text-xs sm:tracking-[0.18em]`}
                >
                  <span
                    className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#8b8df4] shadow-[0_0_12px_#8b8df4]"
                    aria-hidden
                  />
                  <span className="min-w-0">
                    Conversation coach · Waitlist open
                  </span>
                </div>
              </div>

              <h1 className="leading-[1.05] tracking-tight text-balance">
                <span
                  className={`${plusJakartaSans.className} block text-[1.65rem] font-bold text-white min-[380px]:text-[2rem] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.08]`}
                >
                  Learn how to carry a
                </span>
                <span
                  className={`${instrumentSerif.className} mt-1.5 block text-[2.1rem] text-[#8b8df4] sm:mt-2 sm:text-5xl lg:mt-1 lg:text-[4.25rem] lg:leading-none`}
                >
                  conversation
                </span>
              </h1>

              <ul
                className="flex flex-wrap justify-center gap-2"
                aria-label="Practice scenarios"
              >
                {scenarioTags.map((tag) => (
                  <li key={tag}>
                    <span className="inline-flex rounded-md border border-white/[0.06] bg-white/[0.03] px-2.5 py-1 text-xs font-medium text-[#a1a1aa]">
                      {tag}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mx-auto max-w-2xl space-y-3 border-t border-[#8b8df4]/25 pt-6 sm:space-y-4 sm:pt-7">
                <p className="text-base font-medium leading-snug text-[#d4d4d8] sm:text-lg sm:leading-relaxed md:text-xl">
                  For shy and introverted people who go quiet, don&apos;t know
                  what to say next, or freeze when the silence hits.
                </p>
                <p className="text-sm leading-relaxed text-[#9ca3af] sm:text-base">
                  NotShy puts you in lifelike scenarios with an AI that talks
                  with you, reacts to your replies, and shows what you could
                  have said instead—plus daily prompts, tips, and open-ended
                  questions so awkward pauses feel less scary.
                </p>
              </div>
            </header>

            <div className="mx-auto w-full max-w-lg space-y-3 sm:space-y-4">
              <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-1 shadow-[0_24px_80px_-24px_rgba(0,0,0,0.85)] backdrop-blur-md sm:rounded-3xl sm:p-1.5">
                <p
                  className={`${plusJakartaSans.className} px-3 pt-3 text-center text-[11px] font-semibold uppercase tracking-wider text-[#9ca3af] sm:px-4 sm:pt-3.5 sm:text-xs`}
                >
                  Get early access
                </p>
                <WaitlistSignupForm
                  inputId="email-hero-waitlist"
                  formClassName="mt-2 flex flex-col gap-2 p-2 sm:mt-1 sm:flex-row sm:items-stretch sm:gap-2 sm:p-2"
                  inputClassName="h-11 min-h-12 w-full min-w-0 flex-1 rounded-xl border border-white/10 bg-[#141414] px-4 text-base text-white shadow-inner placeholder:text-[#52525b] outline-none ring-[#8b8df4]/0 transition-all focus:border-[#8b8df4]/45 focus:ring-2 focus:ring-[#8b8df4]/25 disabled:opacity-60 sm:h-12 sm:rounded-full sm:text-sm"
                  buttonClassName={`${plusJakartaSans.className} h-11 min-h-12 w-full shrink-0 rounded-xl bg-[#8b8df4] px-6 text-sm font-semibold text-[#0b0b0b] shadow-[0_0_24px_-4px_rgba(139,141,244,0.55)] transition-[transform,box-shadow,opacity] hover:opacity-95 active:scale-[0.98] enabled:cursor-pointer disabled:opacity-70 sm:h-12 sm:w-auto sm:rounded-full sm:px-8`}
                />
              </div>
              <p className="px-0.5 text-center text-[11px] leading-snug text-[#6b7280] sm:text-xs">
                No spam—one line when we&apos;re ready for you. Unsubscribe
                anytime.
              </p>
            </div>

            <div className="flex flex-col items-center gap-4 border-t border-white/[0.06] pt-6 sm:flex-row sm:justify-center sm:gap-5 sm:border-t-0 sm:pt-2">
              <div className="flex -space-x-2.5">
                {avatars.map(({ bg, initials }, i) => (
                  <div
                    key={i}
                    className={`flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br ${bg} text-xs font-semibold text-white ring-2 ring-[#0b0b0b] shadow-md sm:h-10 sm:w-10`}
                    aria-hidden
                  >
                    {initials}
                  </div>
                ))}
              </div>
              <div className="text-center">
                <p className="text-sm font-medium text-[#e5e7eb]">
                  Join 2,400+ people on the waitlist
                </p>
                <p className="mt-0.5 text-xs text-[#6b7280]">
                  Quietly building confidence, one reply at a time.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
