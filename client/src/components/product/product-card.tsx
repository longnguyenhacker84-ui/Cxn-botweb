import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PRODUCT_CATEGORIES } from "@/lib/constants";

interface ProductCardProps {
  product: {
    id: string;
    name: string;
    description: string;
    category: string;
    pricing: Array<{
      label: string;
      price: number;
      recommended?: boolean;
    }>;
  };
}

export default function ProductCard({ product }: ProductCardProps) {
  const category = PRODUCT_CATEGORIES[product.category as keyof typeof PRODUCT_CATEGORIES];
  const recommendedPricing = product.pricing.find(p => p.recommended) || product.pricing[0];
  const lowestPrice = Math.min(...product.pricing.map(p => p.price));

  return (
    <div className="product-card glass-card rounded-xl p-6 h-full flex flex-col" data-testid={`card-product-${product.id}`}>
      <div className="text-center mb-4">
        <div className={`w-16 h-16 bg-gradient-to-r ${category?.gradient || 'from-purple-500 to-blue-500'} rounded-full flex items-center justify-center mx-auto mb-4`}>
          <i className={`${category?.icon || 'fas fa-gamepad'} text-2xl`} data-testid={`icon-product-${product.id}`}></i>
        </div>
        <h3 className="text-xl font-bold text-white mb-2" data-testid={`text-product-name-${product.id}`}>
          {product.name}
        </h3>
        <p className="text-gray-400 text-sm mb-4" data-testid={`text-product-description-${product.id}`}>
          {product.description}
        </p>
      </div>

      <div className="space-y-2 mb-6 flex-grow">
        {product.pricing.length === 1 ? (
          <div className="flex justify-between">
            <span className="text-gray-400" data-testid={`text-pricing-label-${product.id}`}>
              {product.pricing[0].label}:
            </span>
            <span className="text-yellow-400 font-bold" data-testid={`text-pricing-amount-${product.id}`}>
              {product.pricing[0].price.toLocaleString('vi-VN')} VNĐ
            </span>
          </div>
        ) : (
          <>
            <div className="flex justify-between">
              <span className="text-gray-400">Giá từ:</span>
              <span className="text-green-400 font-bold" data-testid={`text-price-from-${product.id}`}>
                {lowestPrice.toLocaleString('vi-VN')} VNĐ
              </span>
            </div>
            {recommendedPricing && (
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Khuyến nghị:</span>
                <div className="flex items-center space-x-2">
                  <span className="text-yellow-400 font-bold" data-testid={`text-price-recommended-${product.id}`}>
                    {recommendedPricing.price.toLocaleString('vi-VN')} VNĐ
                  </span>
                  <Badge className="bg-yellow-500 text-black text-xs" data-testid={`badge-recommended-${product.id}`}>
                    Hot
                  </Badge>
                </div>
              </div>
            )}
          </>
        )}
      </div>

      <Link href={`/products/${product.id}`} data-testid={`link-product-detail-${product.id}`}>
        <Button className="w-full glow-button bg-gradient-to-r from-purple-600 to-blue-600 py-3 rounded-lg font-medium">
          Xem chi tiết
        </Button>
      </Link>
    </div>
  );
}
