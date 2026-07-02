"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useMemo, useState } from "react";
import { PrimaryButton } from "@/components/ui/PrimaryButton";

type SignupErrors = {
  name?: string;
  email?: string;
  password?: string;
  confirm?: string;
  terms?: string;
};

export default function SignupForm() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [accepted, setAccepted] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<SignupErrors>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");
  const [message, setMessage] = useState("");

  const strength = useMemo(() => {
    let score = 0;
    if (password.length >= 8) score += 1;
    if (/[A-Z]/.test(password)) score += 1;
    if (/[0-9]/.test(password)) score += 1;
    if (/[^A-Za-z0-9]/.test(password)) score += 1;
    return score;
  }, [password]);

  const strengthLabel = ["Very soft", "Getting there", "Balanced", "Strong", "Very strong"][
    strength
  ];

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: SignupErrors = {};

    if (name.trim().length < 2) nextErrors.name = "Enter your full name.";
    if (!email.includes("@")) nextErrors.email = "Enter a valid email address.";
    if (password.length < 8) nextErrors.password = "Use at least 8 characters.";
    if (password !== confirm) nextErrors.confirm = "Passwords must match.";
    if (!accepted) nextErrors.terms = "Accept the prototype terms to continue.";

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setMessage("Please review the highlighted fields.");
      return;
    }

    setStatus("loading");
    setMessage("Creating a local prototype profile...");
    window.setTimeout(() => {
      setStatus("success");
      setMessage("Mock signup complete. Let us shape your skin profile.");
      window.setTimeout(() => router.push("/skincare-profile"), 700);
    }, 850);
  };

  return (
    <form className="mt-8 space-y-5" onSubmit={handleSubmit} noValidate>
      <Field
        id="name"
        label="Full name"
        value={name}
        onChange={setName}
        error={errors.name}
        autoComplete="name"
      />
      <Field
        id="signup-email"
        label="Email"
        type="email"
        value={email}
        onChange={setEmail}
        error={errors.email}
        autoComplete="email"
      />
      <div>
        <div className="flex items-center justify-between gap-4">
          <label
            htmlFor="signup-password"
            className="text-sm font-semibold text-[#4c3a2f]"
          >
            Password
          </label>
          <button
            type="button"
            className="text-sm font-semibold text-[#8d6538]"
            onClick={() => setShowPassword((value) => !value)}
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        </div>
        <input
          id="signup-password"
          type={showPassword ? "text" : "password"}
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          aria-describedby="password-guidance"
          className="mt-2 w-full rounded-2xl border border-[var(--app-border)] bg-white/72 px-4 py-3 text-[#28211d] shadow-inner outline-none transition focus:border-[#d6ad73]"
        />
        <div id="password-guidance" className="mt-2">
          <div className="h-2 overflow-hidden rounded-full bg-[#eadbca]">
            <div
              className="h-full rounded-full bg-[#d6ad73] transition-all"
              style={{ width: `${Math.max(strength, 1) * 25}%` }}
            />
          </div>
          <p className="mt-2 text-sm text-[var(--app-muted)]">
            Strength: {strengthLabel}. Add length, a number, and a symbol.
          </p>
        </div>
        {errors.password ? (
          <p className="mt-2 text-sm text-[#8c4059]">{errors.password}</p>
        ) : null}
      </div>

      <Field
        id="confirm-password"
        label="Confirm password"
        type={showPassword ? "text" : "password"}
        value={confirm}
        onChange={setConfirm}
        error={errors.confirm}
        autoComplete="new-password"
      />

      <label className="flex items-start gap-3 text-sm leading-6 text-[#665347]">
        <input
          type="checkbox"
          checked={accepted}
          onChange={(event) => setAccepted(event.target.checked)}
          className="mt-1 h-4 w-4 rounded border-[#b89d80] accent-[#28211d]"
        />
        <span>
          I understand this is a frontend prototype and no real account will be
          created yet.
        </span>
      </label>
      {errors.terms ? (
        <p className="text-sm text-[#8c4059]">{errors.terms}</p>
      ) : null}

      {message ? (
        <p
          className="rounded-2xl bg-[#ead6bf]/50 px-4 py-3 text-sm font-medium text-[#5d432a]"
          role="status"
        >
          {message}
        </p>
      ) : null}

      <PrimaryButton
        type="submit"
        className="w-full"
        disabled={status === "loading" || status === "success"}
      >
        {status === "loading" ? "Preparing profile..." : "Start your profile"}
      </PrimaryButton>

      <p className="text-center text-sm text-[var(--app-muted)]">
        Already have an account?{" "}
        <Link href="/login" className="font-semibold text-[#704f30]">
          Log in
        </Link>
      </p>
    </form>
  );
}

function Field({
  id,
  label,
  value,
  onChange,
  error,
  type = "text",
  autoComplete,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  type?: string;
  autoComplete?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-semibold text-[#4c3a2f]">
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        autoComplete={autoComplete}
        onChange={(event) => onChange(event.target.value)}
        className="mt-2 w-full rounded-2xl border border-[var(--app-border)] bg-white/72 px-4 py-3 text-[#28211d] shadow-inner outline-none transition focus:border-[#d6ad73]"
      />
      {error ? <p className="mt-2 text-sm text-[#8c4059]">{error}</p> : null}
    </div>
  );
}
