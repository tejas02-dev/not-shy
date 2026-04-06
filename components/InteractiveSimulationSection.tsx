import { plusJakartaSans } from "@/app/fonts";

function SpeechBubblesIcon({ className }: { className?: string }) {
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
        d="M6 4.5h8a2 2 0 012 2v4.5a2 2 0 01-2 2h-2.2L9 16.5v-2H6a2 2 0 01-2-2v-6a2 2 0 012-2z"
        opacity="0.95"
      />
      <path
        fill="currentColor"
        d="M11.5 8.5h5a1.5 1.5 0 011.5 1.5v3.5a1.5 1.5 0 01-1.5 1.5h-1.3L13.5 17v-1.5H11.5A1.5 1.5 0 0110 13.5V10a1.5 1.5 0 011.5-1.5z"
        opacity="0.65"
      />
    </svg>
  );
}

function LightningIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <path d="M13 2L3 14h7l-1 8 10-12h-7l1-8z" />
    </svg>
  );
}

export function InteractiveSimulationSection() {
  return (
    <section
      id="methodology"
      className="border-t border-white/[0.06] bg-[#0b0b0b] py-16 sm:py-20 lg:py-28"
      aria-labelledby="simulation-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center lg:mx-0 lg:max-w-3xl lg:text-left">
          <div className="inline-flex items-center gap-2 rounded-full border border-rose-400/15 bg-[#3a1f2a]/90 px-3.5 py-1.5">
            <SpeechBubblesIcon className="text-rose-200/90" />
            <span
              className={`${plusJakartaSans.className} text-[11px] font-semibold tracking-[0.18em] text-rose-100/95 sm:text-xs`}
            >
              INTERACTIVE SIMULATION
            </span>
          </div>

          <h2
            id="simulation-heading"
            className={`${plusJakartaSans.className} mt-5 text-[1.65rem] font-bold leading-tight tracking-tight text-white text-balance sm:mt-6 sm:text-3xl md:text-4xl lg:mt-8 lg:text-[2.65rem] lg:leading-[1.12]`}
          >
            Rehearse the chat
            <span className="mt-1 block bg-gradient-to-r from-pink-500 via-fuchsia-400 to-rose-300 bg-clip-text text-transparent">
              before the room goes quiet.
            </span>
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-[#9ca3af] sm:mt-5 sm:text-base sm:text-lg">
            Step into scenarios you actually worry about—family dinners,
            dating, school hallways, hanging with friends—and have a real
            back-and-forth with our AI. It listens to what you type or say,
            responds like another person would, then reviews your answers and
            suggests clearer, warmer, or braver ways you could have kept the
            flow going. No audience, no judgment—just reps.
          </p>

          <div className="mx-auto mt-8 max-w-lg text-left lg:mx-0 lg:max-w-none">
            <div className="rounded-2xl border border-white/[0.07] bg-white/[0.04] p-4 sm:p-6">
              <div className="flex items-start gap-3">
                <LightningIcon className="mt-0.5 shrink-0 text-pink-400" />
                <div>
                  <h3
                    className={`${plusJakartaSans.className} text-base font-bold text-white sm:text-lg`}
                  >
                    Feedback on what you actually said
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#9ca3af] sm:text-[15px]">
                    See where a reply landed flat, where you could ask an
                    open-ended question, or how to recover when a topic dies—so
                    the next real conversation feels a little less terrifying.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
