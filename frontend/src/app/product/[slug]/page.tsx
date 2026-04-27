import { ProductDetails, ProductReviews } from "@/components/products";
import { productsService } from "@/services/products.service";

export const dynamic = "force-dynamic";

type ProductDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export default async function ProductDetailPage({ params }: ProductDetailPageProps) {
  const { slug } = await params;
  const product = await productsService.detail(slug);

  return (
    <>
      <ProductDetails product={product} />
      <ProductReviews productId={product.id} productSlug={product.slug} reviews={product.reviews} />
    </>
  );
}
