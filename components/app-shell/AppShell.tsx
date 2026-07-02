import type { ReactNode } from "react";
import AppSidebar from "./AppSidebar";
import AppTopbar from "./AppTopbar";
import MobileNavigation from "./MobileNavigation";

type AppShellProps = {
  children: ReactNode;
};

export default function AppShell({ children }: AppShellProps) {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_12%_8%,rgba(214,173,115,0.22),transparent_28%),linear-gradient(135deg,#fffaf4_0%,#f2e5d5_44%,#e7d4bd_100%)] text-[var(--app-text)]">
      <div className="flex min-h-screen">
        <AppSidebar />
        <div className="flex min-w-0 flex-1 flex-col">
          <AppTopbar />
          <main className="mx-auto w-full max-w-7xl flex-1 px-5 pb-28 pt-8 sm:px-8 lg:px-10 lg:pb-12 lg:pt-8">
            {children}
          </main>
        </div>
      </div>
      <MobileNavigation />
    </div>
  );
}
