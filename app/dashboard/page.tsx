import Link from "next/link";

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-gray-50 px-6 py-12">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-rose-600">
              Dashboard
            </p>

            <h1 className="mt-2 text-3xl font-bold text-gray-900">
              Your skincare space
            </h1>
          </div>

          <Link
            href="/"
            className="font-medium text-rose-600 hover:text-rose-700"
          >
            Return home
          </Link>
        </div>

        <section className="mt-10 rounded-2xl border border-dashed border-gray-300 bg-white p-10 text-center">
          <h2 className="text-xl font-semibold text-gray-900">
            Your dashboard is ready
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-gray-600">
            Authentication, skincare profiles, products, routines, and AI
            analysis will be added in later development stages.
          </p>
        </section>
      </div>
    </main>
  );
}