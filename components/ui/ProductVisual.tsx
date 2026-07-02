type ProductVisualProps = {
  color: string;
  name: string;
  className?: string;
};

export default function ProductVisual({
  color,
  name,
  className = "",
}: ProductVisualProps) {
  return (
    <div
      className={`relative overflow-hidden rounded-[1.25rem] bg-gradient-to-br ${color} ${className}`}
      aria-label={`${name} product visual`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.45),transparent_26%),linear-gradient(120deg,rgba(255,255,255,0.16),transparent_40%)]" />
      <div className="absolute bottom-5 left-1/2 h-24 w-12 -translate-x-1/2 rounded-t-[1.4rem] rounded-b-lg border border-white/42 bg-white/24 shadow-[0_20px_40px_rgba(30,20,12,0.18)] backdrop-blur-sm" />
      <div className="absolute bottom-28 left-1/2 h-5 w-8 -translate-x-1/2 rounded-t-md bg-white/35" />
    </div>
  );
}
