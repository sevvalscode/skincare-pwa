import Link from "next/link";

const mobileItems = [
  { href: "/dashboard", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/routine", label: "Routine" },
  { href: "/analysis", label: "Analyze" },
  { href: "/community", label: "Community" },
];

export default function MobileNavigation() {
  return (
    <nav
      className="fixed inset-x-3 bottom-3 z-50 rounded-[1.5rem] border border-[var(--app-border)] bg-[#fffaf4]/92 px-2 py-2 shadow-[0_18px_50px_rgba(42,30,20,0.18)] backdrop-blur-xl lg:hidden"
      aria-label="Mobile application navigation"
    >
      <div className="grid grid-cols-5 gap-1">
        {mobileItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="rounded-2xl px-2 py-2 text-center text-[11px] font-semibold text-[#665347] transition hover:bg-[#ead6bf]/46 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#d6ad73]"
          >
            {item.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
