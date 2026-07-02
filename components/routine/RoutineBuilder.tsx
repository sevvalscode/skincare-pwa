"use client";

import { useMemo, useState } from "react";
import GlassCard from "@/components/ui/GlassCard";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import SectionHeader from "@/components/ui/SectionHeader";
import StatusBadge from "@/components/ui/StatusBadge";
import { products, routines } from "@/lib/mock-data";
import type { RoutineStep, RoutineTime } from "@/lib/types";

type RoutineState = Record<RoutineTime, RoutineStep[]>;

const initialRoutines: RoutineState = {
  morning: routines.find((routine) => routine.time === "morning")?.steps ?? [],
  evening: routines.find((routine) => routine.time === "evening")?.steps ?? [],
};

export default function RoutineBuilder() {
  const [active, setActive] = useState<RoutineTime>("morning");
  const [routineState, setRoutineState] = useState<RoutineState>(initialRoutines);
  const [expanded, setExpanded] = useState("m-serum");
  const [message, setMessage] = useState("");
  const [dirty, setDirty] = useState(false);

  const steps = routineState[active];

  const summary = useMemo(() => {
    const activeCount = steps.filter((step) => step.category === "Treatment").length;
    const cautionCount = steps.filter((step) => step.status === "caution").length;
    const infoCount = steps.filter((step) => step.status === "info").length;
    return {
      hydration: "Strong",
      barrier: "Strong",
      activeCount,
      cautionCount,
      infoCount,
    };
  }, [steps]);

  const updateSteps = (nextSteps: RoutineStep[]) => {
    setRoutineState((current) => ({ ...current, [active]: nextSteps }));
    setDirty(true);
  };

  const move = (index: number, direction: -1 | 1) => {
    const nextIndex = index + direction;
    if (nextIndex < 0 || nextIndex >= steps.length) return;
    const next = [...steps];
    const [item] = next.splice(index, 1);
    next.splice(nextIndex, 0, item);
    updateSteps(next);
  };

  const remove = (id: string) => {
    updateSteps(steps.filter((step) => step.id !== id));
  };

  const addProduct = () => {
    const candidate = products.find(
      (product) => !steps.some((step) => step.productSlug === product.slug),
    );

    if (!candidate) {
      setMessage("All mock products are already in this routine.");
      return;
    }

    updateSteps([
      ...steps,
      {
        id: `${active}-${candidate.slug}`,
        productSlug: candidate.slug,
        productName: candidate.name,
        category: candidate.category,
        notes: candidate.usage.position,
        status: candidate.status,
      },
    ]);
    setMessage(`${candidate.name} was added to the mock ${active} routine.`);
  };

  const save = () => {
    setMessage("Routine saved for this prototype session.");
    setDirty(false);
  };

  return (
    <div className="grid gap-6 xl:grid-cols-[1fr_22rem]">
      <GlassCard className="p-5 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="rounded-full border border-[var(--app-border)] bg-white/60 p-1">
            {(["morning", "evening"] as RoutineTime[]).map((time) => (
              <button
                key={time}
                type="button"
                onClick={() => setActive(time)}
                className={`rounded-full px-5 py-2 text-sm font-semibold capitalize transition ${
                  active === time
                    ? "bg-[#28211d] text-white"
                    : "text-[#5d4b3e] hover:bg-[#ead6bf]/45"
                }`}
              >
                {time}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap gap-3">
            <PrimaryButton type="button" variant="secondary" onClick={addProduct}>
              Add product
            </PrimaryButton>
            <PrimaryButton type="button" onClick={save} disabled={!dirty}>
              {dirty ? "Save routine" : "Saved"}
            </PrimaryButton>
          </div>
        </div>

        {dirty ? (
          <p className="mt-5 rounded-2xl bg-[#f0d3a6]/50 px-4 py-3 text-sm font-semibold text-[#6a3c1d]">
            You have unsaved routine changes.
          </p>
        ) : null}
        {message ? (
          <p className="mt-5 rounded-2xl bg-[#ead6bf]/58 px-4 py-3 text-sm font-semibold text-[#5d432a]">
            {message}
          </p>
        ) : null}

        <div className="mt-7 space-y-4">
          {steps.map((step, index) => {
            const open = expanded === step.id;
            return (
              <article
                key={step.id}
                className="rounded-[1.25rem] border border-[var(--app-border)] bg-white/58 p-4"
              >
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                  <button
                    type="button"
                    className="flex min-w-0 items-center gap-4 text-left"
                    onClick={() => setExpanded(open ? "" : step.id)}
                    aria-expanded={open}
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#28211d] text-sm font-semibold text-white">
                      {index + 1}
                    </span>
                    <span>
                      <span className="block font-semibold">{step.productName}</span>
                      <span className="block text-sm text-[var(--app-muted)]">
                        {step.category}
                      </span>
                    </span>
                  </button>
                  <div className="flex flex-wrap items-center gap-2">
                    <StatusBadge tone={step.status}>{step.status}</StatusBadge>
                    <PrimaryButton
                      type="button"
                      variant="ghost"
                      onClick={() => move(index, -1)}
                      disabled={index === 0}
                    >
                      Move up
                    </PrimaryButton>
                    <PrimaryButton
                      type="button"
                      variant="ghost"
                      onClick={() => move(index, 1)}
                      disabled={index === steps.length - 1}
                    >
                      Move down
                    </PrimaryButton>
                    <PrimaryButton
                      type="button"
                      variant="secondary"
                      onClick={() => remove(step.id)}
                    >
                      Remove
                    </PrimaryButton>
                  </div>
                </div>
                {open ? (
                  <p className="mt-4 rounded-2xl bg-[#fffaf4]/72 p-4 text-sm leading-6 text-[var(--app-muted)]">
                    {step.notes}
                  </p>
                ) : null}
              </article>
            );
          })}
        </div>
      </GlassCard>

      <GlassCard className="p-5 sm:p-7">
        <SectionHeader
          eyebrow="Summary"
          title={`${active[0].toUpperCase()}${active.slice(1)} routine`}
          description="A local readout of the current mock routine."
        />
        <div className="mt-6 space-y-4">
          {[
            ["Hydration support", summary.hydration],
            ["Barrier support", summary.barrier],
            ["Active count", String(summary.activeCount)],
            ["Caution count", String(summary.cautionCount)],
            ["Missing information", String(summary.infoCount)],
          ].map(([label, value]) => (
            <div
              key={label}
              className="flex items-center justify-between rounded-2xl bg-white/58 p-4"
            >
              <span className="text-sm font-semibold text-[#5d4b3e]">
                {label}
              </span>
              <span className="text-sm font-semibold text-[#28211d]">
                {value}
              </span>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}
