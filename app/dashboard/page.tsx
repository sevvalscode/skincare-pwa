import Link from "next/link";
import AppShell from "@/components/app-shell/AppShell";
import GlassCard from "@/components/ui/GlassCard";
import PageHeader from "@/components/ui/PageHeader";
import ProductVisual from "@/components/ui/ProductVisual";
import StatusBadge from "@/components/ui/StatusBadge";
import { ButtonLink } from "@/components/ui/PrimaryButton";
import {
  analysisFindings,
  currentUser,
  products,
  routines,
  skinProfile,
} from "@/lib/mock-data";

export default function DashboardPage() {
  const morningRoutine = routines.find((routine) => routine.time === "morning");
  const spotlight = products.find((product) =>
    product.keyIngredients.includes("Niacinamide"),
  );

  return (
    <AppShell>
      <div className="space-y-8">
        <PageHeader
          eyebrow="Overview"
          title={`Good morning, ${currentUser.name}.`}
          description="Here is how your routine is looking today."
          actions={
            <>
              <ButtonLink href="/products" variant="secondary">
                Add product
              </ButtonLink>
              <ButtonLink href="/analysis">Analyze ingredients</ButtonLink>
            </>
          }
        />

        <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <GlassCard className="p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#9a6d32]">
              Skin summary
            </p>
            <h2 className="mt-3 text-2xl font-semibold">
              {skinProfile.skinType} skin, {skinProfile.sensitivity.toLowerCase()}
            </h2>
            <div className="mt-5 flex flex-wrap gap-2">
              {skinProfile.concerns.map((concern) => (
                <span
                  key={concern}
                  className="rounded-full bg-[#ead6bf]/58 px-3 py-1 text-xs font-semibold text-[#5d432a]"
                >
                  {concern}
                </span>
              ))}
            </div>
            <p className="mt-5 text-sm leading-6 text-[var(--app-muted)]">
              Current goals: {skinProfile.goals.join(", ")}.
            </p>
            <Link
              href="/skincare-profile"
              className="mt-5 inline-flex text-sm font-semibold text-[#704f30]"
            >
              Update skin profile
            </Link>
          </GlassCard>

          <GlassCard className="p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#9a6d32]">
              Routine insight
            </p>
            <h2 className="mt-3 text-2xl font-semibold">
              Your morning routine supports hydration and barrier care.
            </h2>
            <p className="mt-4 leading-7 text-[var(--app-muted)]">
              Introduce your exfoliating treatment slowly and keep SPF as the
              final daytime step.
            </p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {analysisFindings.slice(0, 2).map((finding) => (
                <div key={finding.title} className="rounded-2xl bg-white/58 p-4">
                  <StatusBadge tone={finding.status}>{finding.value}</StatusBadge>
                  <h3 className="mt-3 font-semibold">{finding.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[var(--app-muted)]">
                    {finding.summary}
                  </p>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>

        <GlassCard className="p-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#9a6d32]">
                Today
              </p>
              <h2 className="mt-3 text-2xl font-semibold">Morning routine</h2>
            </div>
            <ButtonLink href="/routine" variant="ghost">
              Edit routine
            </ButtonLink>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
            {morningRoutine?.steps.map((step, index) => {
              const product = products.find(
                (item) => item.slug === step.productSlug,
              );
              return (
                <article key={step.id} className="rounded-2xl bg-white/58 p-3">
                  {product ? (
                    <ProductVisual
                      name={product.name}
                      color={product.color}
                      className="h-36"
                    />
                  ) : null}
                  <p className="mt-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#9a6d32]">
                    Step {index + 1}
                  </p>
                  <h3 className="mt-2 font-semibold">{step.productName}</h3>
                  <p className="text-sm text-[var(--app-muted)]">
                    {step.category}
                  </p>
                  <div className="mt-3">
                    <StatusBadge tone={step.status}>{step.status}</StatusBadge>
                  </div>
                </article>
              );
            })}
          </div>
        </GlassCard>

        <div className="grid gap-6 lg:grid-cols-3">
          <GlassCard className="p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#9a6d32]">
              Products
            </p>
            <h2 className="mt-3 text-4xl font-semibold">{products.length}</h2>
            <p className="mt-3 text-sm text-[var(--app-muted)]">
              {morningRoutine?.steps.length ?? 0} used this morning, 1 needing
              more information.
            </p>
          </GlassCard>
          <GlassCard className="p-6 lg:col-span-2">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#9a6d32]">
              Ingredient spotlight
            </p>
            <h2 className="mt-3 text-2xl font-semibold">Niacinamide</h2>
            <p className="mt-3 leading-7 text-[var(--app-muted)]">
              Appears in {spotlight?.name}. It may support barrier comfort and
              help balance the look of oiliness in your current morning routine.
            </p>
          </GlassCard>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <ButtonLink href="/products" variant="secondary">
            Add product
          </ButtonLink>
          <ButtonLink href="/routine" variant="secondary">
            Edit routine
          </ButtonLink>
          <ButtonLink href="/skincare-profile" variant="secondary">
            Update skin profile
          </ButtonLink>
          <ButtonLink href="/analysis" variant="secondary">
            Analyze ingredients
          </ButtonLink>
        </div>
      </div>
    </AppShell>
  );
}
