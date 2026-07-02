import AppShell from "@/components/app-shell/AppShell";
import ProductBrowser from "@/components/products/ProductBrowser";
import PageHeader from "@/components/ui/PageHeader";
import { products } from "@/lib/mock-data";

export default function ProductsPage() {
  return (
    <AppShell>
      <div className="space-y-8">
        <PageHeader
          eyebrow="Products"
          title="Your product library."
          description="Review saved products, understand their roles, and see where each formula fits in the routine."
        />
        <ProductBrowser products={products} />
      </div>
    </AppShell>
  );
}
