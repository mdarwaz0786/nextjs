import ProductDetailPage from "@/features/products/pages/ProductDetailPage";
import MainLayout from "@/shared/layout/MainLayout";

export default async function Page({ params }) {
  const { id } = await params;

  console.log("Product ID:", id);

  return (
    <MainLayout>
      <ProductDetailPage productId={id} />
    </MainLayout>
  );
};