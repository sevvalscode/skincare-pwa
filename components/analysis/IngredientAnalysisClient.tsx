"use client";

import { useState } from "react";
import GlassCard from "@/components/ui/GlassCard";
import PrototypeNotice from "@/components/ui/PrototypeNotice";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import SectionHeader from "@/components/ui/SectionHeader";
import StatusBadge from "@/components/ui/StatusBadge";
import { analysisFindings, skinProfile } from "@/lib/mock-data";

const exampleList =
  "Aqua, Glycerin, Niacinamide, Panthenol, Sodium Hyaluronate, Ceramide NP, Squalane, Fragrance";

const resultIngredients = [
  {
    name: "Glycerin",
    category: "Hydration",
    status: "positive" as const,
    relevance: "Useful for Maya's hydration goal.",
    explanation: "May help attract and hold water at the skin surface.",
  },
  {
    name: "Niacinamide",
    category: "Barrier support",
    status: "positive" as const,
    relevance: "Relevant to oil balance and barrier support.",
    explanation: "Could support the look of balanced, comfortable skin.",
  },
  {
    name: "Fragrance",
    category: "Potential sensitivity",
    status: "caution" as const,
    relevance: "Worth monitoring because fragrance preference is low.",
    explanation: "May be tolerated by some users but can be a sensitivity factor.",
  },
];

export default function IngredientAnalysisClient() {
  const [productName, setProductName] = useState("Luminous Barrier Serum");
  const [ingredientList, setIngredientList] = useState(exampleList);
  const [analyzing, setAnalyzing] = useState(false);
  const [hasResults, setHasResults] = useState(false);

  const analyze = () => {
    if (!ingredientList.trim()) return;
    setAnalyzing(true);
    setHasResults(false);
    window.setTimeout(() => {
      setAnalyzing(false);
      setHasResults(true);
    }, 850);
  };

  return (
    <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
      <GlassCard className="p-5 sm:p-7">
        <SectionHeader
          eyebrow="Input"
          title="Analyze an ingredient list"
          description="This returns deterministic mock results. No AI service is called."
        />
        <div className="mt-6 space-y-4">
          <label className="block">
            <span className="text-sm font-semibold text-[#4c3a2f]">
              Product name, optional
            </span>
            <input
              value={productName}
              onChange={(event) => setProductName(event.target.value)}
              className="mt-2 w-full rounded-2xl border border-[var(--app-border)] bg-white/70 px-4 py-3 outline-none focus:border-[#d6ad73]"
            />
          </label>
          <label className="block">
            <span className="text-sm font-semibold text-[#4c3a2f]">
              Ingredient list
            </span>
            <textarea
              value={ingredientList}
              onChange={(event) => setIngredientList(event.target.value)}
              rows={9}
              className="mt-2 w-full rounded-2xl border border-[var(--app-border)] bg-white/70 px-4 py-3 outline-none focus:border-[#d6ad73]"
            />
          </label>
          <div className="flex flex-wrap gap-3">
            <PrimaryButton type="button" onClick={analyze} disabled={analyzing}>
              {analyzing ? "Analyzing..." : "Analyze"}
            </PrimaryButton>
            <PrimaryButton
              type="button"
              variant="secondary"
              onClick={() => setIngredientList(exampleList)}
            >
              Use example list
            </PrimaryButton>
            <PrimaryButton
              type="button"
              variant="ghost"
              onClick={() => {
                setIngredientList("");
                setHasResults(false);
              }}
            >
              Clear
            </PrimaryButton>
          </div>
        </div>
      </GlassCard>

      <div className="space-y-6">
        {!hasResults ? (
          <GlassCard className="p-7">
            <h2 className="text-2xl font-semibold">Results will appear here.</h2>
            <p className="mt-3 leading-7 text-[var(--app-muted)]">
              Paste an ingredient list and run the mock analysis to preview the
              educational explanation pattern.
            </p>
          </GlassCard>
        ) : (
          <>
            <GlassCard className="p-5 sm:p-7">
              <SectionHeader
                eyebrow="Formula summary"
                title={
                  productName
                    ? `${productName} mainly supports hydration and barrier care.`
                    : "This formula mainly supports hydration and barrier care."
                }
                description={`Matched against a fictional ${skinProfile.skinType.toLowerCase()} skin profile.`}
              />
              <div className="mt-6 flex flex-wrap gap-2">
                {["Hydration", "Barrier support", "Antioxidants", "Exfoliation", "Potential sensitivity"].map(
                  (category) => (
                    <span
                      key={category}
                      className="rounded-full bg-[#ead6bf]/58 px-3 py-1 text-xs font-semibold text-[#5d432a]"
                    >
                      {category}
                    </span>
                  ),
                )}
              </div>
            </GlassCard>

            <GlassCard className="p-5 sm:p-7">
              <SectionHeader eyebrow="Ingredients" title="Individual readout" />
              <div className="mt-6 grid gap-4">
                {resultIngredients.map((ingredient) => (
                  <article
                    key={ingredient.name}
                    className="rounded-2xl bg-white/58 p-4"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h3 className="font-semibold">{ingredient.name}</h3>
                        <p className="text-sm text-[var(--app-muted)]">
                          {ingredient.category}
                        </p>
                      </div>
                      <StatusBadge tone={ingredient.status}>
                        {ingredient.status}
                      </StatusBadge>
                    </div>
                    <p className="mt-3 text-sm leading-6 text-[var(--app-muted)]">
                      {ingredient.explanation} {ingredient.relevance}
                    </p>
                  </article>
                ))}
              </div>
            </GlassCard>

            <GlassCard className="p-5 sm:p-7">
              <SectionHeader eyebrow="Routine compatibility" title="What this could mean" />
              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                {analysisFindings.slice(0, 3).map((finding) => (
                  <div key={finding.title} className="rounded-2xl bg-white/58 p-4">
                    <StatusBadge tone={finding.status}>{finding.value}</StatusBadge>
                    <h3 className="mt-3 font-semibold">{finding.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-[var(--app-muted)]">
                      {finding.summary}
                    </p>
                  </div>
                ))}
              </div>
              <div className="mt-6">
                <PrototypeNotice>
                  This explanation is educational and does not diagnose skin
                  conditions or replace advice from a qualified professional.
                  Ingredient order was available, concentrations are unknown,
                  and usage frequency is missing.
                </PrototypeNotice>
              </div>
            </GlassCard>
          </>
        )}
      </div>
    </div>
  );
}
