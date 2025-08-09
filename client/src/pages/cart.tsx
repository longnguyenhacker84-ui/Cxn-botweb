import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useCart } from "@/components/cart/cart-context";
import { useAuth } from "@/components/auth/auth-context";

export default function Cart() {
  const { items, itemCount, totalAmount, removeItem, updateQuantity, clearCart } = useCart();
  const { user } = useAuth();

  if (items.length === 0) {
    return (
      <div className="min-h-screen pt-20 pb-12 px-4" data-testid="page-cart">
        <div className="container mx-auto">
          <div className="mb-8">
            <h1 className="text-4xl font-bold gradient-text mb-4" data-testid="text-cart-title">
              Giỏ hàng
            </h1>
            <p className="text-gray-400" data-testid="text-cart-description">
              Quản lý các sản phẩm bạn muốn mua
            </p>
          </div>

          <div className="text-center py-12" data-testid="empty-cart">
            <i className="fas fa-shopping-cart text-6xl text-gray-600 mb-6"></i>
            <h3 className="text-2xl font-bold text-white mb-4">Giỏ hàng trống</h3>
            <p className="text-gray-400 mb-8 max-w-md mx-auto">
              Bạn chưa có sản phẩm nào trong giỏ hàng. Hãy khám phá các sản phẩm tuyệt vời của chúng tôi!
            </p>
            <Link href="/products" data-testid="link-browse-products">
              <Button className="glow-button bg-gradient-to-r from-purple-600 to-blue-600 px-8 py-4 text-lg">
                <i className="fas fa-search mr-2"></i>
                Khám phá sản phẩm
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20 pb-12 px-4" data-testid="page-cart">
      <div className="container mx-auto">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold gradient-text mb-4" data-testid="text-cart-title">
              Giỏ hàng
            </h1>
            <p className="text-gray-400" data-testid="text-cart-description">
              Bạn có {itemCount} sản phẩm trong giỏ hàng
            </p>
          </div>
          <Button
            variant="outline"
            onClick={clearCart}
            className="border-red-500/50 text-red-400 hover:bg-red-500/10 hover:border-red-500"
            data-testid="button-clear-cart"
          >
            <i className="fas fa-trash mr-2"></i>
            Xóa tất cả
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4" data-testid="cart-items-list">
            {items.map((item) => (
              <Card key={item.id} className="glass-card border-white/10" data-testid={`cart-item-${item.id}`}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-white mb-2" data-testid={`item-name-${item.id}`}>
                        {item.name}
                      </h3>
                      <p className="text-gray-400 mb-3" data-testid={`item-option-${item.id}`}>
                        {item.option}
                      </p>
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center space-x-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="w-8 h-8 p-0 border-white/20 text-white hover:bg-white/10"
                            data-testid={`button-decrease-${item.id}`}
                          >
                            <i className="fas fa-minus text-xs"></i>
                          </Button>
                          <span className="w-8 text-center font-medium text-white" data-testid={`quantity-${item.id}`}>
                            {item.quantity}
                          </span>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="w-8 h-8 p-0 border-white/20 text-white hover:bg-white/10"
                            data-testid={`button-increase-${item.id}`}
                          >
                            <i className="fas fa-plus text-xs"></i>
                          </Button>
                        </div>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => removeItem(item.id)}
                          className="border-red-500/50 text-red-400 hover:bg-red-500/10 hover:border-red-500"
                          data-testid={`button-remove-${item.id}`}
                        >
                          <i className="fas fa-trash text-xs"></i>
                        </Button>
                      </div>
                    </div>
                    <div className="text-right ml-6">
                      <p className="text-sm text-gray-400">Đơn giá</p>
                      <p className="text-lg font-medium text-yellow-400" data-testid={`unit-price-${item.id}`}>
                        {item.price.toLocaleString('vi-VN')} VNĐ
                      </p>
                      <p className="text-sm text-gray-400 mt-2">Tổng</p>
                      <p className="text-xl font-bold text-white" data-testid={`total-price-${item.id}`}>
                        {(item.price * item.quantity).toLocaleString('vi-VN')} VNĐ
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card className="glass-card border-white/10 sticky top-24" data-testid="card-order-summary">
              <CardHeader>
                <CardTitle className="text-white flex items-center" data-testid="text-summary-title">
                  <i className="fas fa-receipt mr-2"></i>
                  Tóm tắt đơn hàng
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Số lượng:</span>
                    <span className="text-white" data-testid="text-total-items">
                      {itemCount} sản phẩm
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Tạm tính:</span>
                    <span className="text-white" data-testid="text-subtotal">
                      {totalAmount.toLocaleString('vi-VN')} VNĐ
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Phí xử lý:</span>
                    <span className="text-green-400" data-testid="text-processing-fee">
                      Miễn phí
                    </span>
                  </div>
                </div>
                
                <div className="border-t border-white/10 pt-4">
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-semibold text-white">Tổng cộng:</span>
                    <span className="text-2xl font-bold gradient-text" data-testid="text-grand-total">
                      {totalAmount.toLocaleString('vi-VN')} VNĐ
                    </span>
                  </div>
                </div>

                <div className="space-y-3 pt-4">
                  {user ? (
                    <Link href="/checkout" data-testid="link-checkout">
                      <Button className="w-full glow-button bg-gradient-to-r from-green-600 to-blue-600 py-4 text-lg font-semibold">
                        <i className="fas fa-credit-card mr-2"></i>
                        Thanh toán
                      </Button>
                    </Link>
                  ) : (
                    <div className="space-y-3">
                      <Link href="/login" data-testid="link-login-checkout">
                        <Button className="w-full glow-button bg-gradient-to-r from-green-600 to-blue-600 py-4 text-lg font-semibold">
                          <i className="fas fa-sign-in-alt mr-2"></i>
                          Đăng nhập để thanh toán
                        </Button>
                      </Link>
                      <p className="text-xs text-gray-400 text-center">
                        Hoặc{" "}
                        <Link href="/register" className="text-purple-400 hover:underline" data-testid="link-register-checkout">
                          tạo tài khoản mới
                        </Link>
                      </p>
                    </div>
                  )}
                  
                  <Link href="/products" data-testid="link-continue-shopping">
                    <Button variant="outline" className="w-full border-white/20 text-white hover:bg-white/10">
                      <i className="fas fa-arrow-left mr-2"></i>
                      Tiếp tục mua sắm
                    </Button>
                  </Link>
                </div>

                {/* Trust Badges */}
                <div className="pt-4 border-t border-white/10" data-testid="trust-badges">
                  <p className="text-xs text-gray-400 mb-3 text-center">Thanh toán an toàn với:</p>
                  <div className="flex justify-center space-x-4">
                    <Badge className="bg-green-500/20 text-green-400 border-green-500/30" data-testid="badge-secure">
                      <i className="fas fa-shield-alt mr-1"></i>
                      Bảo mật
                    </Badge>
                    <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30" data-testid="badge-instant">
                      <i className="fas fa-bolt mr-1"></i>
                      Tức thì
                    </Badge>
                    <Badge className="bg-purple-500/20 text-purple-400 border-purple-500/30" data-testid="badge-support">
                      <i className="fas fa-headset mr-1"></i>
                      24/7
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
