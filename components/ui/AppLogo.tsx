import Link from "next/link";

type AppLogoProps = {
  href?: string;
  compact?: boolean;
};

export default function AppLogo({ href = "/", compact = false }: AppLogoProps) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-3 rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d6ad73]"
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#d6ad73]/45 bg-[#fff7ee]/70 text-sm font-semibold text-[#513d2e] shadow-sm">
        LS
      </span>
      {!compact ? (
        <span className="text-base font-semibold tracking-tight text-[#28211d]">
          Lumiere Skin
        </span>
      ) : null}
    </Link>
  );
}
