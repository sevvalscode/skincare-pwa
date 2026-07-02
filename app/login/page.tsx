import Link from "next/link";
import LoginForm from "@/components/public/LoginForm";
import AppLogo from "@/components/ui/AppLogo";

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_18%_12%,rgba(214,173,115,0.24),transparent_30%),linear-gradient(135deg,#fffaf4_0%,#eee0cf_48%,#1c1714_48%,#1c1714_100%)] px-5 py-6 text-[#28211d]">
      <div className="mx-auto grid min-h-[calc(100vh-3rem)] max-w-6xl overflow-hidden rounded-[2rem] border border-white/35 bg-[#fffaf4]/72 shadow-[0_30px_90px_rgba(45,30,17,0.18)] backdrop-blur-xl lg:grid-cols-[1fr_0.9fr]">
        <section className="relative hidden min-h-[38rem] overflow-hidden bg-[#211916] p-10 text-white lg:block">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_60%_20%,rgba(242,216,189,0.3),transparent_28%),linear-gradient(140deg,rgba(35,27,23,0.2),rgba(0,0,0,0.46))]" />
          <div className="relative z-10 flex h-full flex-col justify-between">
            <AppLogo href="/" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[#d6ad73]">
                Welcome back
              </p>
              <h1 className="mt-4 max-w-lg text-5xl font-semibold leading-tight">
                Return to a calmer way to understand your routine.
              </h1>
              <p className="mt-5 max-w-md leading-7 text-white/70">
                This mock login opens the prototype dashboard so the product
                flow can be reviewed before authentication is connected.
              </p>
            </div>
            <Link href="/" className="text-sm font-semibold text-[#f2d8bd]">
              Back to homepage
            </Link>
          </div>
        </section>
        <section className="flex items-center p-6 sm:p-10">
          <div className="mx-auto w-full max-w-md">
            <div className="mb-10 lg:hidden">
              <AppLogo href="/" />
            </div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#9a6d32]">
              Login
            </p>
            <h2 className="mt-3 text-4xl font-semibold leading-tight">
              Your skincare space is ready.
            </h2>
            <p className="mt-3 text-sm leading-6 text-[var(--app-muted)]">
              Use any valid-looking email and a 6+ character password to enter
              the frontend prototype.
            </p>
            <LoginForm />
          </div>
        </section>
      </div>
    </main>
  );
}
