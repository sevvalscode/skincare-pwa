import Link from "next/link";
import SerumHero from "@/components/SerumHero";

const ingredients = [
  {
    name: "Niacinamide",
    description:
      "Supports the skin barrier and helps balance the appearance of oil.",
    label: "Support",
  },
  {
    name: "Glycerin",
    description: "A humectant that helps attract and retain moisture.",
    label: "Hydration",
  },
  {
    name: "Fragrance",
    description: "May be a concern for users who report sensitive skin.",
    label: "Caution",
  },
];

const routineSteps = [
  "Cleanser",
  "Treatment",
  "Moisturizer",
  "Sunscreen",
];

export default function Home() {
  return (
    <main className="overflow-x-hidden bg-[#fffaf7] text-[#292326]">
      {/* Navigation */}
      <header className="fixed left-0 top-0 z-50 w-full border-b border-white/40 bg-[#fffaf7]/80 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/" className="text-xl font-bold tracking-tight">
            Lumière Skin
          </Link>

          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="hidden rounded-full px-5 py-2 text-sm font-semibold text-[#8c4059] transition hover:bg-[#f8e9ee] sm:block"
            >
              Log in
            </Link>

            <Link
              href="/login"
              className="rounded-full bg-[#8c4059] px-5 py-2 text-sm font-semibold text-white transition hover:scale-105 hover:bg-[#713348]"
            >
              Start your profile
            </Link>
          </div>
        </nav>
      </header>

      {/* Sticky serum hero */}
      <SerumHero />

      {/* Ingredient section */}
      <section
        id="ingredients"
        className="relative min-h-screen bg-[#f8ecef] px-6 py-28"
      >
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#a44e69]">
            Decode the formula
          </p>

          <h2 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight sm:text-6xl">
            Ingredients should feel understandable, not intimidating.
          </h2>

          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {ingredients.map((ingredient) => (
              <article
                key={ingredient.name}
                className="rounded-[2rem] border border-white/60 bg-white/65 p-7 shadow-sm backdrop-blur-md transition hover:-translate-y-2 hover:shadow-xl"
              >
                <span className="rounded-full bg-[#f5dde5] px-3 py-1 text-xs font-semibold text-[#8c4059]">
                  {ingredient.label}
                </span>

                <h3 className="mt-6 text-2xl font-semibold">
                  {ingredient.name}
                </h3>

                <p className="mt-4 leading-7 text-[#6e6266]">
                  {ingredient.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Routine section */}
      <section className="relative min-h-screen bg-[#fffaf7] px-6 py-28">
        <div className="mx-auto max-w-6xl">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#78906c]">
                Build your ritual
              </p>

              <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-6xl">
                See how every product fits together.
              </h2>

              <p className="mt-6 max-w-xl text-lg leading-8 text-[#665d61]">
                Organize morning and evening routines and understand where
                ingredients may support or conflict with each other.
              </p>
            </div>

            <div className="rounded-[2.5rem] bg-[#26332b] p-8 text-white shadow-2xl">
              <p className="text-sm uppercase tracking-[0.3em] text-[#bac9b5]">
                Morning routine
              </p>

              <div className="mt-8 space-y-4">
                {routineSteps.map((step, index) => (
                  <div
                    key={step}
                    className="flex items-center gap-4 rounded-2xl bg-white/10 p-4"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#dce8d8] font-bold text-[#26332b]">
                      {index + 1}
                    </div>

                    <span className="font-medium">{step}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AI section */}
      <section className="relative min-h-screen bg-[#2d2529] px-6 py-28 text-white">
        <div className="mx-auto max-w-6xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#e3a9ba]">
            Personalized explanations
          </p>

          <h2 className="mx-auto mt-5 max-w-4xl text-4xl font-semibold tracking-tight sm:text-6xl">
            AI that explains your routine instead of judging it.
          </h2>

          <p className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-white/65">
            The assistant uses your chosen profile, routine and verified
            ingredient information to provide understandable guidance.
          </p>

          <div className="mx-auto mt-14 max-w-3xl rounded-[2rem] border border-white/10 bg-white/5 p-8 text-left backdrop-blur-xl">
            <p className="text-sm text-[#e3a9ba]">Routine insight</p>

            <p className="mt-4 text-xl leading-8">
              Your routine contains several moisturizing ingredients. Two
              treatment products may be intensive when used on the same
              evening.
            </p>
          </div>
        </div>
      </section>

      {/* Final section */}
      <section className="relative flex min-h-[80vh] items-center overflow-hidden bg-[#f4dce4] px-6 py-28">
        <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/40 blur-3xl" />

        <div className="relative mx-auto max-w-4xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#8c4059]">
            Begin your skincare story
          </p>

          <h2 className="mt-5 text-5xl font-semibold tracking-tight sm:text-7xl">
            Make every drop meaningful.
          </h2>

          <p className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-[#665d61]">
            Create your profile, add your products and start understanding your
            routine.
          </p>

          <Link
            href="/login"
            className="mt-10 inline-block rounded-full bg-[#8c4059] px-8 py-4 font-semibold text-white transition hover:-translate-y-1 hover:bg-[#713348]"
          >
            Create my profile
          </Link>
        </div>
      </section>
    </main>
  );
}
