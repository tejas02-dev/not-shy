import { plusJakartaSans } from "@/app/fonts";
import Image from "next/image";

/** PNGs include the phone frame — no extra device wrapper. */
const shots = [
  {
    src: "/phone_14_01.png",
    alt: "NotShy home with daily mission, streak, and start simulation",
    label: "Your home base",
    caption: "Today’s mission, streaks, and one tap to start",
  },
  {
    src: "/phone_14_04.png",
    alt: "NotShy chat with Maya, relationship level and coaching messages",
    label: "Talk with Maya",
    caption: "Real back-and-forth with an AI that coaches, not judges",
  },
  {
    src: "/phone_14_02.png",
    alt: "NotShy simulation complete screen with overall performance score",
    label: "After you practice",
    caption: "Clear scores and how you improved vs. last time",
  },
  {
    src: "/phone_14_03.png",
    alt: "NotShy feedback with wins and room to polish on real lines you said",
    label: "Feedback that sticks",
    caption: "Wins, open-ended moments, and one line at a time to improve",
  },
  
  
] as const;

export function ScreenshotStrip() {
  return (
    <section
      className="border-t border-white/[0.06] bg-[#0b0b0b] pb-12 pt-10 sm:pb-16 sm:pt-12"
      aria-labelledby="screenshots-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-col gap-2 sm:mb-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              id="screenshots-heading"
              className={`${plusJakartaSans.className} text-xl font-bold tracking-tight text-white sm:text-2xl`}
            >
              Inside the app
            </h2>
            <p className="mt-1 max-w-md text-sm text-[#9ca3af] sm:text-base">
              Real screens from NotShy—swipe or scroll to explore the full
              flow on your phone.
            </p>
          </div>
          <p
            className={`${plusJakartaSans.className} hidden text-xs font-semibold uppercase tracking-wider text-[#6b7280] md:block`}
            aria-hidden
          >
            Scroll →
          </p>
        </div>
      </div>

      <div
        className="scroll-x-snap flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-2 outline-none focus-visible:ring-2 focus-visible:ring-[#8b8df4]/40 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b0b0b] sm:gap-6 sm:px-6 md:gap-7 lg:px-[max(1.5rem,calc((100vw-72rem)/2+1.5rem))]"
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label="App screenshots. Use arrow keys to scroll after focusing."
      >
        {shots.map(({ src, alt, label, caption }, index) => (
          <figure key={src} className="shrink-0 snap-center">
            <Image
              src={src}
              alt={alt}
              width={390}
              height={844}
              className="h-auto max-h-[min(72vh,640px)] w-auto"
              sizes="(min-width: 1024px) 300px, (min-width: 640px) 280px, 85vw"
              priority={index === 0}
              loading={index === 0 ? undefined : "lazy"}
              draggable={false}
            />
            <figcaption className="mt-3 space-y-0.5 text-center sm:text-left">
              <span
                className={`${plusJakartaSans.className} block text-sm font-semibold text-white`}
              >
                {label}
              </span>
              <span className="block text-xs leading-snug text-[#6b7280]">
                {caption}
              </span>
            </figcaption>
          </figure>
        ))}
        <div className="w-2 shrink-0 snap-end sm:w-4" aria-hidden />
      </div>
    </section>
  );
}
