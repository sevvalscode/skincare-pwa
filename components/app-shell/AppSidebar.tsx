import Link from "next/link";
import AppLogo from "@/components/ui/AppLogo";

const navItems = [
  { href: "/dashboard", label: "Overview" },
  { href: "/skincare-profile", label: "My Skin" },
  { href: "/products", label: "Products" },
  { href: "/routine", label: "Routine" },
  { href: "/analysis", label: "Analysis" },
  { href: "/community", label: "Community" },
];

export default function AppSidebar() {
  return (
    <aside className="sticky top-0 hidden h-screen w-72 shrink-0 border-r border-[var(--app-border)] bg-[#fff7ee]/76 px-5 py-6 backdrop-blur-xl lg:block">
      <AppLogo href="/dashboard" />
      <nav className="mt-10 space-y-1" aria-label="Application navigation">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="block rounded-full px-4 py-3 text-sm font-semibold text-[#5d4b3e] transition hover:bg-[#ead6bf]/48 hover:text-[#2b221d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#d6ad73]"
          >
            {item.label}
          </Link>
        ))}
      </nav>
      <div className="absolute bottom-6 left-5 right-5 rounded-[1.25rem] border border-[#d6ad73]/20 bg-[#28211d] p-4 text-[#fffaf4]">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#d6ad73]">
          Prototype
        </p>
        <p className="mt-2 text-sm leading-6 text-white/72">
          All content uses local mock data and can be replaced during backend
          development.
        </p>
      </div>
    </aside>
  );
}
