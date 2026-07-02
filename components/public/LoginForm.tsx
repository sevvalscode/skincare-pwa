"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { PrimaryButton } from "@/components/ui/PrimaryButton";

type LoginErrors = {
  email?: string;
  password?: string;
};

export default function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("maya@example.com");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<LoginErrors>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");
  const [formMessage, setFormMessage] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: LoginErrors = {};

    if (!email.includes("@")) {
      nextErrors.email = "Enter a valid email address.";
    }

    if (password.length < 6) {
      nextErrors.password = "Use at least 6 characters for this mock login.";
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setFormMessage("Please review the highlighted fields.");
      return;
    }

    setStatus("loading");
    setFormMessage("Checking the prototype session...");
    window.setTimeout(() => {
      setStatus("success");
      setFormMessage("Mock login complete. Opening your dashboard...");
      window.setTimeout(() => router.push("/dashboard"), 650);
    }, 750);
  };

  return (
    <form className="mt-8 space-y-5" onSubmit={handleSubmit} noValidate>
      <div>
        <label htmlFor="email" className="text-sm font-semibold text-[#4c3a2f]">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          aria-describedby={errors.email ? "email-error" : undefined}
          className="mt-2 w-full rounded-2xl border border-[var(--app-border)] bg-white/72 px-4 py-3 text-[#28211d] shadow-inner outline-none transition focus:border-[#d6ad73]"
        />
        {errors.email ? (
          <p id="email-error" className="mt-2 text-sm text-[#8c4059]">
            {errors.email}
          </p>
        ) : null}
      </div>

      <div>
        <div className="flex items-center justify-between gap-4">
          <label
            htmlFor="password"
            className="text-sm font-semibold text-[#4c3a2f]"
          >
            Password
          </label>
          <button
            type="button"
            className="text-sm font-semibold text-[#8d6538] hover:text-[#513d2e]"
            onClick={() => setShowPassword((value) => !value)}
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        </div>
        <input
          id="password"
          name="password"
          type={showPassword ? "text" : "password"}
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          aria-describedby={errors.password ? "password-error" : undefined}
          className="mt-2 w-full rounded-2xl border border-[var(--app-border)] bg-white/72 px-4 py-3 text-[#28211d] shadow-inner outline-none transition focus:border-[#d6ad73]"
        />
        {errors.password ? (
          <p id="password-error" className="mt-2 text-sm text-[#8c4059]">
            {errors.password}
          </p>
        ) : null}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <label className="flex items-center gap-2 text-sm font-medium text-[#665347]">
          <input
            type="checkbox"
            checked={remember}
            onChange={(event) => setRemember(event.target.checked)}
            className="h-4 w-4 rounded border-[#b89d80] accent-[#28211d]"
          />
          Remember this prototype session
        </label>
        <span className="text-sm font-semibold text-[#8d6538]">
          Forgot password
        </span>
      </div>

      {formMessage ? (
        <p
          className="rounded-2xl bg-[#ead6bf]/50 px-4 py-3 text-sm font-medium text-[#5d432a]"
          role="status"
        >
          {formMessage}
        </p>
      ) : null}

      <PrimaryButton
        type="submit"
        className="w-full"
        disabled={status === "loading" || status === "success"}
      >
        {status === "loading" ? "Opening dashboard..." : "Log in"}
      </PrimaryButton>

      <p className="text-center text-sm text-[var(--app-muted)]">
        New to Lumiere Skin?{" "}
        <Link href="/signup" className="font-semibold text-[#704f30]">
          Create an account
        </Link>
      </p>
    </form>
  );
}
