import AppShell from "@/components/app-shell/AppShell";
import IngredientAnalysisClient from "@/components/analysis/IngredientAnalysisClient";
import PageHeader from "@/components/ui/PageHeader";

export default function AnalysisPage() {
  return (
    <AppShell>
      <div className="space-y-8">
        <PageHeader
          eyebrow="Analysis"
          title="Decode an ingredient list."
          description="Preview how AI-supported explanations may feel later, using deterministic mock results for now."
        />
        <IngredientAnalysisClient />
      </div>
    </AppShell>
  );
}
