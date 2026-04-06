import { plusJakartaSans } from "@/app/fonts";

function LotusIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <path
        fill="currentColor"
        d="M12 3.5c.8 1.9 2.3 3.4 4.2 4.2-1.9.8-3.4 2.3-4.2 4.2-.8-1.9-2.3-3.4-4.2-4.2 1.9-.8 3.4-2.3 4.2-4.2Z"
        opacity="0.85"
      />
      <path
        fill="currentColor"
        d="M12 8.5c.6 1.4 1.7 2.5 3.1 3.1-1.4.6-2.5 1.7-3.1 3.1-.6-1.4-1.7-2.5-3.1-3.1 1.4-.6 2.5-1.7 3.1-3.1Z"
        opacity="0.5"
      />
      <ellipse cx="12" cy="18" rx="2" ry="1" fill="currentColor" opacity="0.35" />
    </svg>
  );
}

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="12"
      height="12"
      viewBox="0 0 12 12"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <path
        d="M10 3L4.5 8.5L2 6"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const features = [
  "Daily conversation prompts and open-ended questions to build the habit.",
  "Tips and streaks so you see progress—not just another app you abandoned.",
];

export function DailyGrowthSection() {
  return (
    <section
      id="experience"
      className="border-t border-white/[0.06] bg-[#0b0b0b] py-16 sm:py-20 lg:py-28"
      aria-labelledby="daily-growth-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center lg:mx-0 lg:max-w-3xl lg:text-left">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#8b8df4]/25 bg-[#8b8df4]/[0.08] px-3.5 py-1.5">
            <LotusIcon className="text-[#b4b5f5]" />
            <span
              className={`${plusJakartaSans.className} text-[11px] font-semibold tracking-[0.2em] text-[#c4c5fa] sm:text-xs`}
            >
              DAILY PRACTICE
            </span>
          </div>

          <h2
            id="daily-growth-heading"
            className={`${plusJakartaSans.className} mt-5 text-[1.65rem] font-bold leading-tight tracking-tight text-white text-balance sm:mt-6 sm:text-3xl md:text-4xl lg:mt-8 lg:text-[2.65rem] lg:leading-[1.12]`}
          >
            A little every day
            <span className="mt-1 block bg-gradient-to-r from-[#8b8df4] via-[#a78bfa] to-[#7dd3fc] bg-clip-text text-transparent">
              beats one big panic.
            </span>
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-[#9ca3af] sm:mt-5 sm:text-base sm:text-lg">
            When you don&apos;t know how to keep a chat going, consistency
            matters more than charisma. Your home base shows what you&apos;ve
            practiced, nudges you with fresh questions, and surfaces tips and
            prompts so you&apos;re never starting from zero—whether it&apos;s
            a text thread or a room full of relatives.
          </p>

          <ul className="mx-auto mt-8 max-w-lg space-y-4 text-left lg:mx-0 lg:max-w-none">
            {features.map((item) => (
              <li key={item} className="flex gap-3">
                <span
                  className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#8b8df4]/20 text-[#8b8df4]"
                  aria-hidden
                >
                  <CheckIcon className="text-[#c4c5fa]" />
                </span>
                <span className="text-[15px] leading-relaxed text-[#d1d5db] sm:text-base">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
