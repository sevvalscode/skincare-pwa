"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import GlassCard from "@/components/ui/GlassCard";
import ProgressIndicator from "@/components/ui/ProgressIndicator";
import { PrimaryButton } from "@/components/ui/PrimaryButton";

const skinTypes = ["Dry", "Oily", "Combination", "Normal", "Unsure"];
const sensitivities = [
  "Rarely sensitive",
  "Sometimes sensitive",
  "Very sensitive",
  "Unsure",
];
const concerns = [
  "Acne",
  "Dryness",
  "Redness",
  "Dark spots",
  "Texture",
  "Fine lines",
  "Oiliness",
  "Enlarged pores",
];
const goals = [
  "Hydration",
  "Barrier support",
  "Brighter appearance",
  "Smoother texture",
  "Oil balance",
  "Fewer breakouts",
  "Gentle anti-aging care",
];

export default function SkinProfileWizard() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [skinType, setSkinType] = useState("");
  const [sensitivity, setSensitivity] = useState("");
  const [selectedConcerns, setSelectedConcerns] = useState<string[]>([]);
  const [selectedGoals, setSelectedGoals] = useState<string[]>([]);
  const [avoid, setAvoid] = useState("High fragrance");
  const [known, setKnown] = useState("Skin feels reactive after harsh scrubs.");
  const [fragrance, setFragrance] = useState("Low fragrance preferred");
  const [experience, setExperience] = useState("Comfortable with simple routines");
  const [notes, setNotes] = useState("");
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);

  const steps = [
    "Skin type",
    "Sensitivity",
    "Concerns",
    "Goals",
    "Preferences",
    "Review",
  ];

  const canContinue =
    (step === 0 && skinType) ||
    (step === 1 && sensitivity) ||
    (step === 2 && selectedConcerns.length > 0) ||
    (step === 3 && selectedGoals.length > 0) ||
    step >= 4;

  const toggle = (
    value: string,
    selected: string[],
    setSelected: (items: string[]) => void,
  ) => {
    setSelected(
      selected.includes(value)
        ? selected.filter((item) => item !== value)
        : [...selected, value],
    );
  };

  const save = () => {
    setSaving(true);
    setMessage("Saving this mock profile...");
    window.setTimeout(() => {
      setMessage("Profile saved for this prototype session.");
      setSaving(false);
      window.setTimeout(() => router.push("/dashboard"), 700);
    }, 800);
  };

  return (
    <GlassCard className="p-5 sm:p-7">
      <ProgressIndicator
        value={Math.round(((step + 1) / steps.length) * 100)}
        label={`Step ${step + 1} of ${steps.length}`}
      />

      <div className="mt-8">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#9a6d32]">
          {steps[step]}
        </p>
        {step === 0 ? (
          <ChoiceGroup
            title="How would you describe your skin most days?"
            options={skinTypes}
            selected={[skinType]}
            onSelect={(value) => setSkinType(value)}
          />
        ) : null}
        {step === 1 ? (
          <ChoiceGroup
            title="How often does your skin feel sensitive?"
            options={sensitivities}
            selected={[sensitivity]}
            onSelect={(value) => setSensitivity(value)}
          />
        ) : null}
        {step === 2 ? (
          <ChoiceGroup
            title="Select the concerns you want to track."
            options={concerns}
            selected={selectedConcerns}
            onSelect={(value) =>
              toggle(value, selectedConcerns, setSelectedConcerns)
            }
            multi
          />
        ) : null}
        {step === 3 ? (
          <ChoiceGroup
            title="What should your routine support?"
            options={goals}
            selected={selectedGoals}
            onSelect={(value) => toggle(value, selectedGoals, setSelectedGoals)}
            multi
          />
        ) : null}
        {step === 4 ? (
          <div>
            <h2 className="mt-3 text-3xl font-semibold">Preferences and notes</h2>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <TextInput label="Ingredients to avoid" value={avoid} onChange={setAvoid} />
              <TextInput label="Known sensitivities" value={known} onChange={setKnown} />
              <TextInput label="Fragrance preference" value={fragrance} onChange={setFragrance} />
              <TextInput label="Routine experience" value={experience} onChange={setExperience} />
              <label className="md:col-span-2">
                <span className="text-sm font-semibold text-[#4c3a2f]">
                  Optional notes
                </span>
                <textarea
                  value={notes}
                  onChange={(event) => setNotes(event.target.value)}
                  rows={4}
                  className="mt-2 w-full rounded-2xl border border-[var(--app-border)] bg-white/70 px-4 py-3 outline-none focus:border-[#d6ad73]"
                />
              </label>
            </div>
          </div>
        ) : null}
        {step === 5 ? (
          <div>
            <h2 className="mt-3 text-3xl font-semibold">Review your profile</h2>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <Summary label="Skin type" value={skinType} />
              <Summary label="Sensitivity" value={sensitivity} />
              <Summary label="Concerns" value={selectedConcerns.join(", ")} />
              <Summary label="Goals" value={selectedGoals.join(", ")} />
              <Summary label="Avoid" value={avoid} />
              <Summary label="Fragrance" value={fragrance} />
            </div>
          </div>
        ) : null}
      </div>

      {!canContinue ? (
        <p className="mt-6 rounded-2xl bg-[#f0d3a6]/45 px-4 py-3 text-sm text-[#6a3c1d]">
          Choose at least one option before continuing.
        </p>
      ) : null}
      {message ? (
        <p className="mt-6 rounded-2xl bg-[#dfe8d2] px-4 py-3 text-sm font-semibold text-[#34402c]">
          {message}
        </p>
      ) : null}

      <div className="mt-8 flex flex-wrap justify-between gap-3">
        <PrimaryButton
          type="button"
          variant="secondary"
          disabled={step === 0}
          onClick={() => setStep((value) => Math.max(value - 1, 0))}
        >
          Previous
        </PrimaryButton>
        {step < steps.length - 1 ? (
          <PrimaryButton
            type="button"
            disabled={!canContinue}
            onClick={() => setStep((value) => value + 1)}
          >
            Next
          </PrimaryButton>
        ) : (
          <PrimaryButton type="button" onClick={save} disabled={saving}>
            {saving ? "Saving..." : "Save mock profile"}
          </PrimaryButton>
        )}
      </div>
    </GlassCard>
  );
}

function ChoiceGroup({
  title,
  options,
  selected,
  onSelect,
  multi = false,
}: {
  title: string;
  options: string[];
  selected: string[];
  onSelect: (value: string) => void;
  multi?: boolean;
}) {
  return (
    <div>
      <h2 className="mt-3 text-3xl font-semibold">{title}</h2>
      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {options.map((option) => {
          const active = selected.includes(option);
          return (
            <button
              key={option}
              type="button"
              aria-pressed={active}
              onClick={() => onSelect(option)}
              className={`rounded-2xl border px-4 py-4 text-left font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#d6ad73] ${
                active
                  ? "border-[#d6ad73] bg-[#28211d] text-white"
                  : "border-[var(--app-border)] bg-white/60 text-[#4c3a2f] hover:bg-white"
              }`}
            >
              {option}
              {multi ? <span className="sr-only"> toggle option</span> : null}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function TextInput({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label>
      <span className="text-sm font-semibold text-[#4c3a2f]">{label}</span>
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-2 w-full rounded-2xl border border-[var(--app-border)] bg-white/70 px-4 py-3 outline-none focus:border-[#d6ad73]"
      />
    </label>
  );
}

function Summary({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-white/58 p-4">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9a6d32]">
        {label}
      </p>
      <p className="mt-2 text-sm leading-6 text-[#4c3a2f]">
        {value || "Not provided"}
      </p>
    </div>
  );
}
