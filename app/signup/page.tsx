import Link from "next/link";
import SignupForm from "@/components/public/SignupForm";
import AppLogo from "@/components/ui/AppLogo";

export default function SignupPage() {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_80%_10%,rgba(214,173,115,0.22),transparent_28%),linear-gradient(135deg,#fffaf4,#eadcc9)] px-5 py-6 text-[#28211d]">
      <div className="mx-auto grid min-h-[calc(100vh-3rem)] max-w-6xl gap-8 rounded-[2rem] border border-white/45 bg-[#fffaf4]/74 p-6 shadow-[0_30px_90px_rgba(45,30,17,0.14)] backdrop-blur-xl lg:grid-cols-[0.92fr_1fr] lg:p-10">
        <section className="relative overflow-hidden rounded-[1.7rem] bg-[#28211d] p-8 text-white">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,247,237,0.2),transparent_26%),radial-gradient(circle_at_80%_65%,rgba(214,173,115,0.25),transparent_30%)]" />
          <div className="relative z-10 flex h-full min-h-[24rem] flex-col justify-between">
            <AppLogo href="/" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#d6ad73]">
                Start your profile
              </p>
              <h1 className="mt-4 max-w-lg text-4xl font-semibold leading-tight sm:text-5xl">
                Create a personal routine map before the backend arrives.
              </h1>
              <p className="mt-5 max-w-md leading-7 text-white/72">
                Signup is simulated. The next step builds your skincare profile
                with local state only.
              </p>
            </div>
            <Link href="/" className="text-sm font-semibold text-[#f2d8bd]">
              Back to homepage
            </Link>
          </div>
        </section>
        <section className="flex items-center">
          <div className="mx-auto w-full max-w-md">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#9a6d32]">
              Signup
            </p>
            <h2 className="mt-3 text-4xl font-semibold leading-tight">
              Begin with a clear skin profile.
            </h2>
            <p className="mt-3 text-sm leading-6 text-[var(--app-muted)]">
              No account is created yet. This only demonstrates the intended
              frontend flow.
            </p>
            <SignupForm />
          </div>
        </section>
      </div>
    </main>
  );
}
