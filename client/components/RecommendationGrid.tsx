import { ProductCard } from "./ProductCard";

interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  image: string;
  badge?: string;
}

interface RecommendationGridProps {
  products: Product[];
  title: string;
}

export function RecommendationGrid({
  products,
  title,
}: RecommendationGridProps) {
  if (products.length === 0) return null;

  return (
    <div className="w-full">
      <h2 className="text-2xl font-bold mb-6 text-center">{title}</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
