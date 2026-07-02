type PrototypeNoticeProps = {
  children: React.ReactNode;
};

export default function PrototypeNotice({ children }: PrototypeNoticeProps) {
  return (
    <p className="rounded-2xl border border-[#d6ad73]/28 bg-[#fff7ee]/72 px-4 py-3 text-sm leading-6 text-[#6d4f32]">
      {children}
    </p>
  );
}
