import AppShell from "@/components/app-shell/AppShell";
import SkinProfileWizard from "@/components/profile/SkinProfileWizard";
import PageHeader from "@/components/ui/PageHeader";

export default function SkincareProfilePage() {
  return (
    <AppShell>
      <div className="space-y-8">
        <PageHeader
          eyebrow="My skin"
          title="Shape your skincare profile."
          description="This multi-step form uses local state only. It shows how the future profile workflow will feel before backend storage is connected."
        />
        <SkinProfileWizard />
      </div>
    </AppShell>
  );
}
