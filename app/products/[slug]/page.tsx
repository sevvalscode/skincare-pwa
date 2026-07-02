import { notFound } from "next/navigation";
import AppShell from "@/components/app-shell/AppShell";
import ProductDetailClient from "@/components/products/ProductDetailClient";
import { getProductBySlug, products } from "@/lib/mock-data";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return (
    <AppShell>
      <ProductDetailClient product={product} />
    </AppShell>
  );
}
