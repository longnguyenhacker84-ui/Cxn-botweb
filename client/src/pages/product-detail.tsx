import { useState } from "react";
import { useParams, Link, useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useCart } from "@/components/cart/cart-context";
import { useAuth } from "@/components/auth/auth-context";
import { api } from "@/lib/api";
import { PRODUCT_CATEGORIES } from "@/lib/constants";

export default function ProductDetail() {
  const { id } = useParams();
  const [, setLocation] = useLocation();
  const [selectedOption, setSelectedOption] = useState<string>("");
  const { addItem } = useCart();
  const { user } = useAuth();

  const { data: product, isLoading } = useQuery({
    queryKey: ["/api/products", id],
    queryFn: () => api.getProduct(id!),
    enabled: !!id,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center" data-testid="loading-product">
        <div className="text-center">
          <i className="fas fa-spinner fa-spin text-4xl text-purple-400 mb-4"></i>
          <p className="text-gray-400">Đang tải thông tin sản phẩm...</p>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center" data-testid="product-not-found">
        <div className="text-center">
          <i className="fas fa-exclamation-circle text-4xl text-red-400 mb-4"></i>
          <h2 className="text-2xl font-bold text-white mb-2">Không tìm thấy sản phẩm</h2>
          <p className="text-gray-400 mb-4">Sản phẩm bạn tìm kiếm không tồn tại hoặc đã bị xóa</p>
          <Link href="/products" data-testid="link-back-products">
            <Button className="glow-button bg-gradient-to-r from-purple-600 to-blue-600">
              Quay lại danh sách sản phẩm
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const category = PRODUCT_CATEGORIES[product.category as keyof typeof PRODUCT_CATEGORIES];
  const selectedPricing = selectedOption 
    ? product.pricing.find((p: any) => `${p.label}|${p.price}` === selectedOption)
    : product.pricing[0];

  const handleAddToCart = () => {
    if (!selectedPricing) return;

    addItem({
      productId: product.id,
      name: product.name,
      option: selectedPricing.label,
      price: selectedPricing.price,
    });
  };

  const handleBuyNow = () => {
    if (!user) {
      setLocation("/login");
      return;
    }
    
    handleAddToCart();
    setLocation("/checkout");
  };

  return (
    <div className="min-h-screen pt-20 pb-12 px-4" data-testid="page-product-detail">
      <div className="container mx-auto">
        {/* Breadcrumb */}
        <nav className="mb-8" data-testid="breadcrumb">
          <div className="flex items-center space-x-2 text-sm text-gray-400">
            <Link href="/" className="hover:text-white" data-testid="link-home">Trang chủ</Link>
            <i className="fas fa-chevron-right"></i>
            <Link href="/products" className="hover:text-white" data-testid="link-products">Sản phẩm</Link>
            <i className="fas fa-chevron-right"></i>
            <span className="text-white" data-testid="text-current-product">{product.name}</span>
          </div>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Demo */}
          <div className="space-y-6">
            <Card className="glass-card border-white/10" data-testid="card-product-demo">
              <CardHeader>
                <div className="flex items-center space-x-4">
                  <div className={`w-16 h-16 bg-gradient-to-r ${category?.gradient || 'from-purple-500 to-blue-500'} rounded-full flex items-center justify-center`}>
                    <i className={`${category?.icon || 'fas fa-gamepad'} text-2xl`} data-testid="icon-product"></i>
                  </div>
                  <div>
                    <CardTitle className="text-2xl text-white" data-testid="text-product-name">
                      {product.name}
                    </CardTitle>
                    <CardDescription className="text-gray-400" data-testid="text-product-category">
                      {category?.name || product.category}
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                {/* Mock Gaming Interface */}
                <div className="bg-gradient-to-br from-purple-900/50 to-blue-900/50 rounded-xl p-6 mb-4" data-testid="mock-interface">
                  <div className="text-center text-green-400 font-mono text-sm mb-4">
                    [CxN] System Status: ONLINE
                  </div>
                  <div className="space-y-2 text-sm font-mono">
                    <div className="text-yellow-400">► {product.features[0]}</div>
                    <div className="text-cyan-400">► {product.features[1]}</div>
                    <div className="text-green-400">► {product.features[2]}</div>
                    <div className="text-purple-400">► Anti-Detection: ACTIVE</div>
                  </div>
                </div>
                <p className="text-gray-300" data-testid="text-product-description">
                  {product.description}
                </p>
              </CardContent>
            </Card>

            {/* Features List */}
            <Card className="glass-card border-white/10" data-testid="card-features">
              <CardHeader>
                <CardTitle className="text-white flex items-center" data-testid="text-features-title">
                  <i className="fas fa-list mr-2"></i>
                  Tính năng chính
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3" data-testid="list-features">
                  {product.features.map((feature: string, index: number) => (
                    <li key={index} className="flex items-center space-x-3" data-testid={`feature-${index}`}>
                      <i className="fas fa-check text-green-400"></i>
                      <span className="text-gray-300">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Purchase Section */}
          <div className="space-y-6">
            {/* Pricing */}
            <Card className="glass-card border-white/10" data-testid="card-pricing">
              <CardHeader>
                <CardTitle className="text-white flex items-center" data-testid="text-pricing-title">
                  <i className="fas fa-tag mr-2"></i>
                  Thông tin giá
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {product.pricing.map((item: any, index: number) => (
                  <div 
                    key={index}
                    className={`flex items-center justify-between p-4 rounded-lg ${
                      item.recommended 
                        ? 'bg-purple-500/20 border border-purple-500/50' 
                        : 'bg-white/5'
                    }`}
                    data-testid={`pricing-option-${index}`}
                  >
                    <div>
                      <span className="font-medium text-white">{item.label}</span>
                      {item.recommended && (
                        <Badge className="ml-2 bg-yellow-500 text-black text-xs" data-testid="badge-recommended">
                          Khuyến nghị
                        </Badge>
                      )}
                    </div>
                    <span className="font-bold text-yellow-400" data-testid={`price-${index}`}>
                      {item.price.toLocaleString('vi-VN')} VNĐ
                    </span>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Purchase Options */}
            <Card className="glass-card border-white/10" data-testid="card-purchase">
              <CardHeader>
                <CardTitle className="text-white flex items-center" data-testid="text-purchase-title">
                  <i className="fas fa-shopping-cart mr-2"></i>
                  Tùy chọn mua hàng
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-white mb-2">
                    Chọn gói:
                  </label>
                  <Select value={selectedOption} onValueChange={setSelectedOption}>
                    <SelectTrigger className="bg-white/10 border-white/20 text-white focus:border-purple-500" data-testid="select-pricing-option">
                      <SelectValue placeholder="Chọn gói mua" />
                    </SelectTrigger>
                    <SelectContent className="bg-gray-900 border-white/20">
                      {product.pricing.map((item: any, index: number) => (
                        <SelectItem 
                          key={index} 
                          value={`${item.label}|${item.price}`}
                          data-testid={`option-${index}`}
                        >
                          {item.label} - {item.price.toLocaleString('vi-VN')} VNĐ
                          {item.recommended && " (Khuyến nghị)"}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {selectedPricing && (
                  <div className="bg-white/5 rounded-lg p-4" data-testid="selected-pricing-summary">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-400">Tổng cộng:</span>
                      <span className="text-2xl font-bold text-yellow-400" data-testid="text-total-price">
                        {selectedPricing.price.toLocaleString('vi-VN')} VNĐ
                      </span>
                    </div>
                  </div>
                )}

                <div className="space-y-3">
                  <Button 
                    onClick={handleAddToCart}
                    disabled={!selectedOption}
                    className="w-full glow-button bg-gradient-to-r from-purple-600 to-blue-600 py-4 text-lg font-medium"
                    data-testid="button-add-to-cart"
                  >
                    <i className="fas fa-cart-plus mr-2"></i>
                    Thêm vào giỏ hàng
                  </Button>
                  
                  <Button 
                    onClick={handleBuyNow}
                    disabled={!selectedOption}
                    className="w-full glass-card py-4 text-lg font-medium hover:bg-white/10 transition-all border-2 border-yellow-500/50 hover:border-yellow-500"
                    data-testid="button-buy-now"
                  >
                    <i className="fas fa-bolt mr-2"></i>
                    Mua ngay
                  </Button>
                </div>

                {!user && (
                  <div className="text-center p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg" data-testid="login-prompt">
                    <p className="text-blue-400 mb-2">
                      <i className="fas fa-info-circle mr-2"></i>
                      Đăng nhập để mua hàng nhanh hơn
                    </p>
                    <Link href="/login" data-testid="link-login-from-product">
                      <Button variant="link" className="text-blue-400 hover:text-blue-300">
                        Đăng nhập ngay
                      </Button>
                    </Link>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
