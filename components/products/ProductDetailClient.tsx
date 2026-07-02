"use client";

import { useState } from "react";
import GlassCard from "@/components/ui/GlassCard";
import ProductVisual from "@/components/ui/ProductVisual";
import PrototypeNotice from "@/components/ui/PrototypeNotice";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import SectionHeader from "@/components/ui/SectionHeader";
import StatusBadge from "@/components/ui/StatusBadge";
import type { Product } from "@/lib/types";

export default function ProductDetailClient({ product }: { product: Product }) {
  const [placement, setPlacement] = useState(product.routinePlacement);
  const [openIngredient, setOpenIngredient] = useState(product.ingredients[0]?.name);
  const [message, setMessage] = useState("");

  const updatePlacement = (next: typeof placement, messageText: string) => {
    setPlacement(next);
    setMessage(messageText);
  };

  return (
    <div className="space-y-6">
      <GlassCard className="grid gap-8 p-5 sm:p-7 lg:grid-cols-[0.9fr_1.1fr]">
        <ProductVisual
          name={product.name}
          color={product.color}
          className="min-h-80"
        />
        <div className="flex flex-col justify-center">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#9a6d32]">
            {product.brand} / {product.category}
          </p>
          <h1 className="mt-4 text-4xl font-semibold leading-tight sm:text-5xl">
            {product.name}
          </h1>
          <p className="mt-5 text-lg leading-8 text-[var(--app-muted)]">
            {product.shortDescription}
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {product.keyIngredients.map((ingredient) => (
              <span
                key={ingredient}
                className="rounded-full bg-[#ead6bf]/58 px-3 py-1 text-xs font-semibold text-[#5d432a]"
              >
                {ingredient}
              </span>
            ))}
          </div>
          <p className="mt-6 text-sm font-semibold text-[#5d4b3e]">
            Routine placement:{" "}
            {Array.isArray(placement) ? placement.join(" + ") : "Not assigned"}
          </p>
        </div>
      </GlassCard>

      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <GlassCard className="p-5 sm:p-7">
          <SectionHeader
            eyebrow="Formula"
            title="Formula overview"
            description="A plain-language read of what this product may support."
          />
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {[
              ["Hydration support", "Humectants and emollients support comfort."],
              ["Barrier support", "Barrier helpers appear in the formula context."],
              ["Active ingredients", product.keyIngredients.join(", ")],
              ["Sensitivity considerations", product.usage.cautions],
            ].map(([title, body]) => (
              <div key={title} className="rounded-2xl bg-white/58 p-4">
                <h3 className="font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-[var(--app-muted)]">
                  {body}
                </p>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard className="p-5 sm:p-7">
          <SectionHeader eyebrow="Usage" title="Routine use" />
          <dl className="mt-6 space-y-4">
            {Object.entries(product.usage).map(([key, value]) => (
              <div key={key}>
                <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9a6d32]">
                  {key}
                </dt>
                <dd className="mt-1 text-sm leading-6 text-[var(--app-muted)]">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </GlassCard>
      </div>

      <GlassCard className="p-5 sm:p-7">
        <SectionHeader eyebrow="Ingredients" title="Ingredient list" />
        <div className="mt-6 space-y-3">
          {product.ingredients.map((ingredient) => {
            const open = openIngredient === ingredient.name;
            return (
              <article
                key={ingredient.name}
                className="rounded-2xl border border-[var(--app-border)] bg-white/58 p-4"
              >
                <button
                  type="button"
                  className="flex w-full items-center justify-between gap-4 text-left"
                  onClick={() => setOpenIngredient(open ? "" : ingredient.name)}
                  aria-expanded={open}
                >
                  <div>
                    <h3 className="font-semibold">{ingredient.name}</h3>
                    <p className="text-sm text-[var(--app-muted)]">
                      {ingredient.role}
                    </p>
                  </div>
                  <StatusBadge tone={ingredient.status}>
                    {ingredient.status}
                  </StatusBadge>
                </button>
                {open ? (
                  <p className="mt-4 text-sm leading-6 text-[var(--app-muted)]">
                    {ingredient.explanation}
                  </p>
                ) : null}
              </article>
            );
          })}
        </div>
      </GlassCard>

      <GlassCard className="p-5 sm:p-7">
        <SectionHeader eyebrow="Actions" title="Prototype routine controls" />
        <div className="mt-6 flex flex-wrap gap-3">
          <PrimaryButton
            type="button"
            onClick={() =>
              updatePlacement(["morning"], "Added to the mock morning routine.")
            }
          >
            Add to morning routine
          </PrimaryButton>
          <PrimaryButton
            type="button"
            variant="secondary"
            onClick={() =>
              updatePlacement(["evening"], "Added to the mock evening routine.")
            }
          >
            Add to evening routine
          </PrimaryButton>
          <PrimaryButton
            type="button"
            variant="ghost"
            onClick={() => updatePlacement("not assigned", "Removed from routine.")}
          >
            Remove from routine
          </PrimaryButton>
          <PrimaryButton
            type="button"
            variant="secondary"
            onClick={() => setMessage("Formula analysis is available on the Analysis page.")}
          >
            Analyze this formula
          </PrimaryButton>
        </div>
        {message ? (
          <p className="mt-5 rounded-2xl bg-[#ead6bf]/58 px-4 py-3 text-sm font-semibold text-[#5d432a]">
            {message}
          </p>
        ) : null}
        <div className="mt-6">
          <PrototypeNotice>
            This explanation is educational and does not diagnose skin
            conditions or replace advice from a qualified professional.
          </PrototypeNotice>
        </div>
      </GlassCard>
    </div>
  );
}
