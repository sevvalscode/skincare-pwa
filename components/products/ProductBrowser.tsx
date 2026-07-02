"use client";

import { useMemo, useState } from "react";
import EmptyState from "@/components/ui/EmptyState";
import ProductVisual from "@/components/ui/ProductVisual";
import StatusBadge from "@/components/ui/StatusBadge";
import { ButtonLink, PrimaryButton } from "@/components/ui/PrimaryButton";
import type { Product, ProductCategory, RoutineTime, StatusTone } from "@/lib/types";

const categories: Array<ProductCategory | "All"> = [
  "All",
  "Cleanser",
  "Essence",
  "Serum",
  "Treatment",
  "Moisturizer",
  "Sunscreen",
];

const routineFilters: Array<"All" | RoutineTime | "not assigned"> = [
  "All",
  "morning",
  "evening",
  "not assigned",
];

export default function ProductBrowser({ products }: { products: Product[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<(typeof categories)[number]>("All");
  const [routine, setRoutine] = useState<(typeof routineFilters)[number]>("All");
  const [message, setMessage] = useState("");

  const filtered = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch = `${product.name} ${product.brand} ${product.keyIngredients.join(" ")}`
        .toLowerCase()
        .includes(query.toLowerCase());
      const matchesCategory = category === "All" || product.category === category;
      const matchesRoutine =
        routine === "All" ||
        (product.routinePlacement === "not assigned"
          ? routine === "not assigned"
          : routine !== "not assigned" &&
            product.routinePlacement.includes(routine));

      return matchesSearch && matchesCategory && matchesRoutine;
    });
  }, [category, products, query, routine]);

  return (
    <div className="space-y-6">
      <div className="grid gap-3 lg:grid-cols-[1fr_auto_auto]">
        <label>
          <span className="sr-only">Search products</span>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search products or ingredients"
            className="min-h-12 w-full rounded-full border border-[var(--app-border)] bg-white/72 px-5 outline-none focus:border-[#d6ad73]"
          />
        </label>
        <FilterSelect
          label="Category"
          value={category}
          values={categories}
          onChange={(value) => setCategory(value as (typeof categories)[number])}
        />
        <FilterSelect
          label="Routine"
          value={routine}
          values={routineFilters}
          onChange={(value) =>
            setRoutine(value as (typeof routineFilters)[number])
          }
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm font-semibold text-[var(--app-muted)]">
          {filtered.length} of {products.length} products shown
        </p>
        <PrimaryButton
          type="button"
          variant="secondary"
          onClick={() =>
            setMessage("Product creation will be connected in the backend phase.")
          }
        >
          Add product
        </PrimaryButton>
      </div>
      {message ? (
        <p className="rounded-2xl bg-[#ead6bf]/60 px-4 py-3 text-sm font-semibold text-[#5d432a]">
          {message}
        </p>
      ) : null}

      {filtered.length === 0 ? (
        <EmptyState
          title="No products match this filter"
          description="Try a softer search or reset the category and routine filters."
        />
      ) : (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((product) => (
            <article
              key={product.slug}
              className="rounded-[1.4rem] border border-[var(--app-border)] bg-[#fffaf4]/74 p-4 shadow-[var(--app-shadow)] backdrop-blur-xl"
            >
              <ProductVisual
                name={product.name}
                color={product.color}
                className="h-48"
              />
              <div className="mt-5 flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-[#9a6d32]">
                    {product.brand}
                  </p>
                  <h2 className="mt-1 text-xl font-semibold">{product.name}</h2>
                </div>
                <StatusBadge tone={product.status}>
                  {statusLabel(product.status)}
                </StatusBadge>
              </div>
              <p className="mt-3 text-sm leading-6 text-[var(--app-muted)]">
                {product.shortDescription}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {product.keyIngredients.map((ingredient) => (
                  <span
                    key={ingredient}
                    className="rounded-full bg-[#ead6bf]/52 px-3 py-1 text-xs font-semibold text-[#5d432a]"
                  >
                    {ingredient}
                  </span>
                ))}
              </div>
              <div className="mt-5 flex items-center justify-between gap-3">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7a6759]">
                  {Array.isArray(product.routinePlacement)
                    ? product.routinePlacement.join(" + ")
                    : "Not assigned"}
                </p>
                <ButtonLink href={`/products/${product.slug}`} variant="ghost">
                  View details
                </ButtonLink>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

function FilterSelect({
  label,
  value,
  values,
  onChange,
}: {
  label: string;
  value: string;
  values: string[];
  onChange: (value: string) => void;
}) {
  return (
    <label className="min-w-44">
      <span className="sr-only">{label}</span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="min-h-12 w-full rounded-full border border-[var(--app-border)] bg-white/72 px-4 text-sm font-semibold outline-none focus:border-[#d6ad73]"
      >
        {values.map((item) => (
          <option key={item} value={item}>
            {item === "morning"
              ? "Morning"
              : item === "evening"
                ? "Evening"
                : item === "not assigned"
                  ? "Not assigned"
                  : item}
          </option>
        ))}
      </select>
    </label>
  );
}

function statusLabel(status: StatusTone) {
  if (status === "positive") return "Support";
  if (status === "caution") return "Caution";
  if (status === "info") return "Info needed";
  return "Neutral";
}
