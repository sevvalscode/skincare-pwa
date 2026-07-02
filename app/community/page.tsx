import AppShell from "@/components/app-shell/AppShell";
import CommunityClient from "@/components/community/CommunityClient";
import PageHeader from "@/components/ui/PageHeader";

export default function CommunityPage() {
  return (
    <AppShell>
      <div className="space-y-8">
        <PageHeader
          eyebrow="Community"
          title="Thoughtful public skincare notes."
          description="Browse calm public routines and product experiences. Private account details and sensitive notes are not shown."
        />
        <CommunityClient />
      </div>
    </AppShell>
  );
}
