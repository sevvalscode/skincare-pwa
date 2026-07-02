import Link from "next/link";
import AppLogo from "@/components/ui/AppLogo";
import { ButtonLink } from "@/components/ui/PrimaryButton";
import GlassCard from "@/components/ui/GlassCard";
import ProductVisual from "@/components/ui/ProductVisual";
import StatusBadge from "@/components/ui/StatusBadge";
import { products } from "@/lib/mock-data";

const steps = [
  {
    title: "Understand your skin",
    body: "Start with a structured profile that captures skin type, sensitivity, goals, and preferences.",
  },
  {
    title: "Add your products",
    body: "Build a calm product library that focuses on formula context rather than shopping noise.",
  },
  {
    title: "Build morning and evening routines",
    body: "Arrange each step in an order that is easy to scan and adjust.",
  },
  {
    title: "Decode ingredients",
    body: "Translate long ingredient lists into plain-language roles and possible considerations.",
  },
  {
    title: "Receive clear routine insights",
    body: "See hydration support, active overlap, missing information, and gentle cautions.",
  },
  {
    title: "Learn from the community",
    body: "Browse public routines and thoughtful notes without exposing private profile details.",
  },
];

export default function HowItWorksPage() {
  const previewProducts = products.slice(0, 3);

  return (
    <main className="min-h-screen bg-[linear-gradient(135deg,#fffaf4,#eadcc9)] text-[#28211d]">
      <header className="sticky top-0 z-40 border-b border-white/45 bg-[#fffaf4]/82 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          <AppLogo />
          <div className="flex items-center gap-2">
            <Link
              href="/how-it-works"
              className="hidden rounded-full px-4 py-2 text-sm font-semibold text-[#6d4f32] sm:inline-flex"
            >
              How it works
            </Link>
            <Link
              href="/login"
              className="rounded-full px-4 py-2 text-sm font-semibold text-[#6d4f32] hover:bg-[#ead6bf]/35"
            >
              Log in
            </Link>
            <ButtonLink href="/signup" className="hidden sm:inline-flex">
              Start your profile
            </ButtonLink>
          </div>
        </nav>
      </header>

      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:py-28">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[#9a6d32]">
            How it works
          </p>
          <h1 className="mt-5 max-w-3xl text-5xl font-semibold leading-tight sm:text-7xl">
            A quieter way to understand what touches your skin.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--app-muted)]">
            Lumiere Skin turns products, ingredients, and routines into a
            personal review space built for clarity rather than certainty.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/signup">Start your profile</ButtonLink>
            <ButtonLink href="/" variant="secondary">
              Home
            </ButtonLink>
          </div>
        </div>
        <GlassCard className="p-5">
          <div className="grid gap-4 sm:grid-cols-3">
            {previewProducts.map((product) => (
              <article key={product.slug} className="rounded-[1.2rem] bg-white/52 p-3">
                <ProductVisual
                  name={product.name}
                  color={product.color}
                  className="h-40"
                />
                <h2 className="mt-4 text-sm font-semibold">{product.name}</h2>
                <p className="mt-1 text-xs text-[var(--app-muted)]">
                  {product.category}
                </p>
              </article>
            ))}
          </div>
        </GlassCard>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {steps.map((step, index) => (
            <GlassCard key={step.title} as="article" className="p-6">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#28211d] text-sm font-semibold text-white">
                {index + 1}
              </span>
              <h2 className="mt-6 text-2xl font-semibold">{step.title}</h2>
              <p className="mt-3 leading-7 text-[var(--app-muted)]">
                {step.body}
              </p>
            </GlassCard>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-6 px-5 pb-24 sm:px-8 lg:grid-cols-3">
        <GlassCard className="p-6 lg:col-span-2">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#9a6d32]">
            Routine preview
          </p>
          <div className="mt-6 space-y-4">
            {["Cleanser", "Essence", "Serum", "Moisturizer", "SPF"].map(
              (step, index) => (
                <div
                  key={step}
                  className="flex items-center gap-4 rounded-2xl bg-white/58 p-4"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#ead6bf] text-sm font-semibold">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="font-semibold">{step}</h3>
                    <p className="text-sm text-[var(--app-muted)]">
                      Clear order, gentle notes, editable later.
                    </p>
                  </div>
                </div>
              ),
            )}
          </div>
        </GlassCard>
        <GlassCard className="p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#9a6d32]">
            Analysis preview
          </p>
          <div className="mt-6 space-y-4">
            <StatusBadge tone="positive">Hydration support</StatusBadge>
            <StatusBadge tone="positive">Barrier care</StatusBadge>
            <StatusBadge tone="caution">Active overlap</StatusBadge>
            <StatusBadge tone="info">Information needed</StatusBadge>
          </div>
          <p className="mt-6 text-sm leading-6 text-[var(--app-muted)]">
            Insights use careful language and stay educational until real
            backend and AI review are implemented.
          </p>
        </GlassCard>
      </section>

      <section className="bg-[#28211d] px-5 py-16 text-center text-white sm:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[#d6ad73]">
          Ready to review the prototype
        </p>
        <h2 className="mx-auto mt-4 max-w-3xl text-4xl font-semibold sm:text-5xl">
          Build the profile, add the routine, and see the product vision.
        </h2>
        <div className="mt-8">
          <ButtonLink href="/signup" variant="secondary">
            Start your profile
          </ButtonLink>
        </div>
      </section>
    </main>
  );
}
