import Image from "next/image";
import Link from "next/link";

export default function SerumHero() {
  return (
    <section className="relative h-[180vh] bg-[#f3efe8]">
      <div className="sticky top-0 h-screen overflow-hidden">
        {/* Serum image */}
        <div className="absolute inset-y-0 right-0 w-full md:w-[62%]">
          <Image
            src="/serum-background.jpg"
            alt="A skincare serum bottle with a glass dropper"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 62vw"
            className="object-cover object-center"
          />

          {/* Temporary test point */}
          <div
            aria-label="Temporary pipette position"
            className="absolute left-[44%] top-[37%] z-30 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-white bg-red-500 shadow-lg"
          />
        </div>

        {/* Text readability overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#f3efe8] via-[#f3efe8]/90 to-transparent md:via-[#f3efe8]/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#eee7dc]/30 via-transparent to-white/10" />

        {/* Hero text */}
        <div className="relative z-10 mx-auto flex h-full max-w-6xl items-center px-6 pt-24">
          <div className="max-w-xl rounded-[2rem] bg-[#f3efe8]/80 p-7 backdrop-blur-sm md:bg-transparent md:p-0 md:backdrop-blur-none">
            <p className="text-sm font-semibold uppercase tracking-[0.32em] text-[#9d6f32]">
              Every formula begins with a drop
            </p>

            <h1 className="mt-5 text-5xl font-semibold leading-[1.02] tracking-tight text-[#26221f] sm:text-6xl lg:text-7xl">
              Understand what your
              <span className="block italic text-[#aa7c32]">
                skin receives.
              </span>
            </h1>

            <p className="mt-7 max-w-lg text-lg leading-8 text-[#625c55]">
              Explore skincare ingredients, organize your routine and receive
              clear explanations based on the products you use.
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/login"
                className="rounded-full bg-[#2d2a25] px-7 py-4 text-center font-semibold text-white shadow-lg transition hover:-translate-y-1 hover:bg-[#151412]"
              >
                Build my routine
              </Link>

              <a
                href="#ingredients"
                className="rounded-full border border-[#bcae9a] bg-white/40 px-7 py-4 text-center font-semibold text-[#514a42] backdrop-blur-sm transition hover:bg-white/70"
              >
                Explore ingredients
              </a>
            </div>
          </div>
        </div>

        {/* Scroll hint */}
        <div className="absolute bottom-7 left-1/2 z-20 -translate-x-1/2 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#625c55]">
            Scroll to continue
          </p>

          <div className="mx-auto mt-3 h-10 w-px animate-pulse bg-[#9d6f32]" />
        </div>
      </div>
    </section>
  );
}