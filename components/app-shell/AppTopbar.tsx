"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import AppLogo from "@/components/ui/AppLogo";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { currentUser } from "@/lib/mock-data";

export default function AppTopbar() {
  const router = useRouter();
  const [message, setMessage] = useState("");

  const handleLogout = () => {
    setMessage("Mock logout complete. Returning home...");
    window.setTimeout(() => router.push("/"), 650);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--app-border)] bg-[#fffaf4]/82 backdrop-blur-xl lg:static lg:bg-transparent">
      <div className="flex min-h-16 items-center justify-between gap-4 px-5 py-3 lg:px-0 lg:py-0">
        <div className="lg:hidden">
          <AppLogo href="/dashboard" compact />
        </div>
        <div className="hidden lg:block">
          <p className="text-sm text-[var(--app-muted)]">
            Personal skincare workspace
          </p>
        </div>
        <div className="flex items-center gap-3">
          {message ? (
            <span className="hidden rounded-full bg-[#ead6bf]/60 px-3 py-1 text-xs font-semibold text-[#5d432a] sm:inline-flex">
              {message}
            </span>
          ) : null}
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--app-border)] bg-[#fff7ee]/70 text-lg transition hover:bg-white"
            aria-label="Notifications placeholder"
            title="Notifications will be connected later"
          >
            <span aria-hidden="true">!</span>
          </button>
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#28211d] text-sm font-semibold text-white">
            {currentUser.avatarInitials}
          </div>
          <PrimaryButton
            type="button"
            variant="ghost"
            className="hidden sm:inline-flex"
            onClick={handleLogout}
          >
            Log out
          </PrimaryButton>
        </div>
      </div>
    </header>
  );
}
