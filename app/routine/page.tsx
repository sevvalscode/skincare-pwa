import AppShell from "@/components/app-shell/AppShell";
import RoutineBuilder from "@/components/routine/RoutineBuilder";
import PageHeader from "@/components/ui/PageHeader";

export default function RoutinePage() {
  return (
    <AppShell>
      <div className="space-y-8">
        <PageHeader
          eyebrow="Routine"
          title="Build morning and evening rituals."
          description="Move products up or down, remove steps, add mock products, and save changes locally for this prototype session."
        />
        <RoutineBuilder />
      </div>
    </AppShell>
  );
}
