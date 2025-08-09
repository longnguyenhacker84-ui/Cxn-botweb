import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import ProductCard from "@/components/product/product-card";
import { api } from "@/lib/api";

export default function Home() {
  const { data: products = [] } = useQuery({
    queryKey: ["/api/products"],
    queryFn: () => api.getProducts(),
  });

  const scrollToProducts = () => {
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen" data-testid="page-home">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center relative pt-20" data-testid="section-hero">
        <div className="container mx-auto px-4 text-center">
          <div className="animate-float">
            <h1 className="text-6xl md:text-8xl font-bold gradient-text mb-6" data-testid="text-hero-title">
              CxN Store
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto" data-testid="text-hero-description">
              Nơi cung cấp các giải pháp gaming chuyên nghiệp, cheat tools và services chất lượng cao
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                onClick={scrollToProducts}
                className="glow-button bg-gradient-to-r from-purple-600 via-blue-600 to-yellow-500 px-8 py-4 rounded-lg text-lg font-semibold hover:shadow-2xl transition-all"
                data-testid="button-explore-products"
              >
                Khám phá sản phẩm
              </Button>
              <Button 
                variant="ghost"
                className="glass-card px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white hover:bg-opacity-20 transition-all"
                data-testid="button-contact"
              >
                Liên hệ tư vấn
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-20" data-testid="section-products">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-4" data-testid="text-products-title">
              Sản phẩm của chúng tôi
            </h2>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto" data-testid="text-products-description">
              Khám phá bộ sưu tập tools và services gaming hàng đầu với công nghệ tiên tiến
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8" data-testid="grid-products">
            {products.slice(0, 4).map((product: any) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {products.length > 4 && (
            <div className="text-center mt-12">
              <Link href="/products" data-testid="link-view-all-products">
                <Button className="glow-button bg-gradient-to-r from-purple-600 to-blue-600 px-8 py-4 rounded-lg text-lg font-semibold">
                  Xem tất cả sản phẩm
                </Button>
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-black bg-opacity-30" data-testid="section-features">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold gradient-text mb-4" data-testid="text-features-title">
              Tại sao chọn CxN Store?
            </h2>
            <p className="text-gray-300 text-lg" data-testid="text-features-description">
              Những ưu điểm vượt trội khiến chúng tôi khác biệt
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8" data-testid="grid-features">
            <div className="glass-card rounded-xl p-8 text-center hover:scale-105 transition-transform" data-testid="card-feature-security">
              <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <i className="fas fa-shield-alt text-3xl" data-testid="icon-feature-security"></i>
              </div>
              <h3 className="text-xl font-bold mb-4" data-testid="text-feature-security-title">Bảo mật tuyệt đối</h3>
              <p className="text-gray-400" data-testid="text-feature-security-description">
                Advanced encryption và anti-detection technology đảm bảo an toàn tuyệt đối
              </p>
            </div>

            <div className="glass-card rounded-xl p-8 text-center hover:scale-105 transition-transform" data-testid="card-feature-support">
              <div className="w-20 h-20 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <i className="fas fa-headset text-3xl" data-testid="icon-feature-support"></i>
              </div>
              <h3 className="text-xl font-bold mb-4" data-testid="text-feature-support-title">Support 24/7</h3>
              <p className="text-gray-400" data-testid="text-feature-support-description">
                Đội ngũ kỹ thuật chuyên nghiệp hỗ trợ 24/7 qua Discord và Telegram
              </p>
            </div>

            <div className="glass-card rounded-xl p-8 text-center hover:scale-105 transition-transform" data-testid="card-feature-updates">
              <div className="w-20 h-20 bg-gradient-to-r from-yellow-500 to-red-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <i className="fas fa-rocket text-3xl" data-testid="icon-feature-updates"></i>
              </div>
              <h3 className="text-xl font-bold mb-4" data-testid="text-feature-updates-title">Cập nhật liên tục</h3>
              <p className="text-gray-400" data-testid="text-feature-updates-description">
                Regular updates với features mới và fixes để luôn dẫn đầu thị trường
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
