import { useState } from "react";
import { useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import ProductCard from "@/components/product/product-card";
import { api } from "@/lib/api";
import { PRODUCT_CATEGORIES } from "@/lib/constants";

export default function Products() {
  const [location] = useLocation();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  // Get category from URL params
  const urlParams = new URLSearchParams(location.split('?')[1] || '');
  const categoryFromUrl = urlParams.get('category');

  const { data: products = [], isLoading } = useQuery({
    queryKey: ["/api/products", categoryFromUrl || selectedCategory],
    queryFn: () => {
      const category = categoryFromUrl || (selectedCategory === "all" ? undefined : selectedCategory);
      return api.getProducts(category);
    },
  });

  const filteredProducts = products.filter((product: any) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen pt-20 pb-12 px-4" data-testid="page-products">
      <div className="container mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold gradient-text mb-4" data-testid="text-products-title">
            Sản phẩm
          </h1>
          <p className="text-gray-400" data-testid="text-products-description">
            Khám phá bộ sưu tập gaming tools và services chuyên nghiệp
          </p>
        </div>

        {/* Filters */}
        <div className="mb-8 grid grid-cols-1 md:grid-cols-2 gap-4" data-testid="filters-section">
          <div>
            <Input
              placeholder="Tìm kiếm sản phẩm..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-white/10 border-white/20 text-white placeholder:text-gray-400 focus:border-purple-500"
              data-testid="input-search"
            />
          </div>
          <div>
            <Select 
              value={categoryFromUrl || selectedCategory} 
              onValueChange={setSelectedCategory}
            >
              <SelectTrigger className="bg-white/10 border-white/20 text-white focus:border-purple-500" data-testid="select-category">
                <SelectValue placeholder="Chọn danh mục" />
              </SelectTrigger>
              <SelectContent className="bg-gray-900 border-white/20">
                <SelectItem value="all" data-testid="option-all">Tất cả danh mục</SelectItem>
                {Object.entries(PRODUCT_CATEGORIES).map(([key, category]) => (
                  <SelectItem key={key} value={key} data-testid={`option-${key}`}>
                    {category.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Category Pills */}
        <div className="mb-8 flex flex-wrap gap-3" data-testid="category-pills">
          <Button
            variant={selectedCategory === "all" ? "default" : "outline"}
            onClick={() => setSelectedCategory("all")}
            className={`${
              selectedCategory === "all" 
                ? "glow-button galaxy-gradient" 
                : "border-white/20 text-white hover:bg-white/10"
            }`}
            data-testid="pill-all"
          >
            Tất cả
          </Button>
          {Object.entries(PRODUCT_CATEGORIES).map(([key, category]) => (
            <Button
              key={key}
              variant={selectedCategory === key ? "default" : "outline"}
              onClick={() => setSelectedCategory(key)}
              className={`${
                selectedCategory === key 
                  ? "glow-button galaxy-gradient" 
                  : "border-white/20 text-white hover:bg-white/10"
              }`}
              data-testid={`pill-${key}`}
            >
              <i className={`${category.icon} mr-2`}></i>
              {category.name}
            </Button>
          ))}
        </div>

        {/* Products Grid */}
        {isLoading ? (
          <div className="text-center py-12" data-testid="loading-products">
            <i className="fas fa-spinner fa-spin text-4xl text-purple-400 mb-4"></i>
            <p className="text-gray-400">Đang tải sản phẩm...</p>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="text-center py-12" data-testid="empty-products">
            <i className="fas fa-search text-4xl text-gray-600 mb-4"></i>
            <h3 className="text-xl font-semibold text-white mb-2">Không tìm thấy sản phẩm</h3>
            <p className="text-gray-400 mb-4">
              {searchTerm 
                ? `Không có sản phẩm nào khớp với "${searchTerm}"`
                : "Không có sản phẩm nào trong danh mục này"
              }
            </p>
            <Button 
              onClick={() => {
                setSearchTerm("");
                setSelectedCategory("all");
              }}
              variant="outline"
              className="border-white/20 text-white hover:bg-white/10"
              data-testid="button-clear-filters"
            >
              Xóa bộ lọc
            </Button>
          </div>
        ) : (
          <>
            <div className="mb-6">
              <p className="text-gray-400" data-testid="text-products-count">
                Hiển thị {filteredProducts.length} sản phẩm
                {searchTerm && ` cho "${searchTerm}"`}
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" data-testid="grid-products">
              {filteredProducts.map((product: any) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
