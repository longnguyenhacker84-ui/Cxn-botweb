import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { useCart } from "@/components/cart/cart-context";
import { useAuth } from "@/components/auth/auth-context";
import { useToast } from "@/hooks/use-toast";
import { api } from "@/lib/api";
import { PAYMENT_METHODS } from "@/lib/constants";

const checkoutSchema = z.object({
  paymentMethod: z.string().min(1, "Vui lòng chọn phương thức thanh toán"),
});

type CheckoutForm = z.infer<typeof checkoutSchema>;

export default function Checkout() {
  const [, setLocation] = useLocation();
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);
  const [orderId, setOrderId] = useState<string>("");
  
  const { items, totalAmount, clearCart } = useCart();
  const { user } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const form = useForm<CheckoutForm>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      paymentMethod: "",
    },
  });

  // Redirect if not logged in or cart is empty
  useEffect(() => {
    if (!user) {
      setLocation("/login");
    } else if (items.length === 0) {
      setLocation("/cart");
    }
  }, [user, items.length, setLocation]);

  const createOrderMutation = useMutation({
    mutationFn: api.createOrder,
    onSuccess: (data) => {
      setOrderId(data.id);
      setOrderComplete(true);
      clearCart();
      queryClient.invalidateQueries({ queryKey: ["/api/orders"] });
      queryClient.invalidateQueries({ queryKey: ["/api/auth/me"] });
      toast({
        title: "Đặt hàng thành công!",
        description: "Đơn hàng của bạn đang được xử lý",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Lỗi đặt hàng",
        description: error.message || "Không thể tạo đơn hàng",
        variant: "destructive",
      });
    },
  });

  const onSubmit = async (data: CheckoutForm) => {
    if (!user || items.length === 0) return;

    setIsProcessing(true);
    
    try {
      // Simulate payment processing delay
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      await createOrderMutation.mutateAsync({
        items: items.map(item => ({
          productId: item.productId,
          name: item.name,
          option: item.option,
          price: item.price,
          quantity: item.quantity,
        })),
        totalAmount,
      });
    } catch (error) {
      console.error("Checkout error:", error);
    } finally {
      setIsProcessing(false);
    }
  };

  if (!user || items.length === 0) {
    return null;
  }

  if (orderComplete) {
    return (
      <div className="min-h-screen pt-20 pb-12 px-4" data-testid="page-checkout-success">
        <div className="container mx-auto max-w-2xl">
          <Card className="glass-card border-white/10 text-center" data-testid="card-order-success">
            <CardContent className="p-12">
              <div className="w-24 h-24 bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <i className="fas fa-check text-4xl text-white" data-testid="icon-success"></i>
              </div>
              <h1 className="text-3xl font-bold gradient-text mb-4" data-testid="text-success-title">
                Đặt hàng thành công!
              </h1>
              <p className="text-gray-400 mb-6" data-testid="text-success-description">
                Cảm ơn bạn đã tin tưởng CxN Store. Đơn hàng của bạn đang được xử lý và sẽ được giao sớm nhất.
              </p>
              
              <div className="bg-white/5 rounded-lg p-4 mb-6" data-testid="order-info">
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Mã đơn hàng:</span>
                  <span className="font-mono text-purple-400" data-testid="text-order-id">
                    #{orderId.slice(0, 8).toUpperCase()}
                  </span>
                </div>
                <div className="flex justify-between items-center mt-2">
                  <span className="text-gray-400">Tổng tiền:</span>
                  <span className="font-bold text-yellow-400" data-testid="text-order-total">
                    {totalAmount.toLocaleString('vi-VN')} VNĐ
                  </span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  onClick={() => setLocation("/dashboard")}
                  className="glow-button bg-gradient-to-r from-purple-600 to-blue-600"
                  data-testid="button-view-orders"
                >
                  <i className="fas fa-list mr-2"></i>
                  Xem đơn hàng
                </Button>
                <Button 
                  onClick={() => setLocation("/products")}
                  variant="outline"
                  className="border-white/20 text-white hover:bg-white/10"
                  data-testid="button-continue-shopping"
                >
                  <i className="fas fa-shopping-cart mr-2"></i>
                  Tiếp tục mua sắm
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20 pb-12 px-4" data-testid="page-checkout">
      <div className="container mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold gradient-text mb-4" data-testid="text-checkout-title">
            Thanh toán
          </h1>
          <p className="text-gray-400" data-testid="text-checkout-description">
            Hoàn tất đơn hàng của bạn
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Payment Form */}
          <div className="space-y-6">
            <Card className="glass-card border-white/10" data-testid="card-payment-method">
              <CardHeader>
                <CardTitle className="text-white flex items-center" data-testid="text-payment-title">
                  <i className="fas fa-credit-card mr-2"></i>
                  Phương thức thanh toán
                </CardTitle>
                <CardDescription className="text-gray-400">
                  Chọn cách thức thanh toán phù hợp
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4" data-testid="form-checkout">
                  <div>
                    <Select 
                      value={form.watch("paymentMethod")} 
                      onValueChange={(value) => form.setValue("paymentMethod", value)}
                    >
                      <SelectTrigger className="bg-white/10 border-white/20 text-white focus:border-purple-500" data-testid="select-payment-method">
                        <SelectValue placeholder="Chọn phương thức thanh toán" />
                      </SelectTrigger>
                      <SelectContent className="bg-gray-900 border-white/20">
                        {PAYMENT_METHODS.map((method) => (
                          <SelectItem key={method.id} value={method.id} data-testid={`option-${method.id}`}>
                            <div className="flex items-center space-x-3">
                              <i className={`${method.icon} text-purple-400`}></i>
                              <div>
                                <div className="font-medium">{method.name}</div>
                                <div className="text-sm text-gray-400">{method.description}</div>
                              </div>
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {form.formState.errors.paymentMethod && (
                      <p className="text-red-400 text-sm mt-1" data-testid="error-payment-method">
                        {form.formState.errors.paymentMethod.message}
                      </p>
                    )}
                  </div>

                  {form.watch("paymentMethod") && (
                    <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4" data-testid="payment-instructions">
                      <div className="flex items-start space-x-3">
                        <i className="fas fa-info-circle text-blue-400 mt-1"></i>
                        <div>
                          <h4 className="font-medium text-blue-400 mb-2">Hướng dẫn thanh toán</h4>
                          <p className="text-gray-300 text-sm">
                            Sau khi xác nhận đơn hàng, bạn sẽ được chuyển đến trang thanh toán. 
                            Vui lòng hoàn tất thanh toán trong vòng 15 phút để giữ chỗ đơn hàng.
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  <Button 
                    type="submit" 
                    className="w-full glow-button bg-gradient-to-r from-green-600 to-blue-600 py-4 text-lg font-semibold"
                    disabled={isProcessing || !form.watch("paymentMethod")}
                    data-testid="button-place-order"
                  >
                    {isProcessing ? (
                      <>
                        <i className="fas fa-spinner fa-spin mr-2"></i>
                        Đang xử lý...
                      </>
                    ) : (
                      <>
                        <i className="fas fa-lock mr-2"></i>
                        Xác nhận đặt hàng
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Security Notice */}
            <Card className="glass-card border-white/10" data-testid="card-security">
              <CardContent className="p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <i className="fas fa-shield-alt text-green-400 text-xl"></i>
                  <h3 className="font-semibold text-white">Thanh toán an toàn</h3>
                </div>
                <ul className="space-y-2 text-sm text-gray-400">
                  <li className="flex items-center space-x-2">
                    <i className="fas fa-check text-green-400"></i>
                    <span>Mã hóa SSL 256-bit</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <i className="fas fa-check text-green-400"></i>
                    <span>Bảo mật thông tin cá nhân</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <i className="fas fa-check text-green-400"></i>
                    <span>Hỗ trợ 24/7</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Order Summary */}
          <div>
            <Card className="glass-card border-white/10 sticky top-24" data-testid="card-checkout-summary">
              <CardHeader>
                <CardTitle className="text-white flex items-center" data-testid="text-summary-title">
                  <i className="fas fa-receipt mr-2"></i>
                  Chi tiết đơn hàng
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Items List */}
                <div className="space-y-3" data-testid="checkout-items">
                  {items.map((item) => (
                    <div key={item.id} className="flex justify-between items-start" data-testid={`checkout-item-${item.id}`}>
                      <div className="flex-1">
                        <h4 className="font-medium text-white" data-testid={`checkout-item-name-${item.id}`}>
                          {item.name}
                        </h4>
                        <p className="text-sm text-gray-400" data-testid={`checkout-item-option-${item.id}`}>
                          {item.option}
                        </p>
                        <p className="text-xs text-gray-500">
                          Số lượng: {item.quantity}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-medium text-white" data-testid={`checkout-item-total-${item.id}`}>
                          {(item.price * item.quantity).toLocaleString('vi-VN')} VNĐ
                        </p>
                        <p className="text-xs text-gray-400">
                          {item.price.toLocaleString('vi-VN')} VNĐ/cái
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <Separator className="bg-white/10" />

                {/* Price Breakdown */}
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Tạm tính:</span>
                    <span className="text-white" data-testid="text-checkout-subtotal">
                      {totalAmount.toLocaleString('vi-VN')} VNĐ
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Phí xử lý:</span>
                    <span className="text-green-400" data-testid="text-checkout-fee">
                      Miễn phí
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Giảm giá:</span>
                    <span className="text-green-400" data-testid="text-checkout-discount">
                      0 VNĐ
                    </span>
                  </div>
                </div>

                <Separator className="bg-white/10" />

                {/* Total */}
                <div className="flex justify-between items-center">
                  <span className="text-lg font-semibold text-white">Tổng cộng:</span>
                  <span className="text-2xl font-bold gradient-text" data-testid="text-checkout-total">
                    {totalAmount.toLocaleString('vi-VN')} VNĐ
                  </span>
                </div>

                {/* User Balance */}
                {user && (
                  <div className="bg-white/5 rounded-lg p-3" data-testid="user-balance-info">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-400">Số dư tài khoản:</span>
                      <span className={`font-medium ${
                        (user.balance || 0) >= totalAmount ? 'text-green-400' : 'text-red-400'
                      }`} data-testid="text-user-balance">
                        {(user.balance || 0).toLocaleString('vi-VN')} VNĐ
                      </span>
                    </div>
                    {(user.balance || 0) < totalAmount && (
                      <p className="text-red-400 text-xs mt-2">
                        Số dư không đủ. Vui lòng nạp thêm {(totalAmount - (user.balance || 0)).toLocaleString('vi-VN')} VNĐ
                      </p>
                    )}
                  </div>
                )}

                {/* Trust Badges */}
                <div className="pt-4 border-t border-white/10" data-testid="checkout-trust-badges">
                  <div className="flex justify-center space-x-2">
                    <Badge className="bg-green-500/20 text-green-400 border-green-500/30 text-xs" data-testid="badge-secure-payment">
                      <i className="fas fa-shield-alt mr-1"></i>
                      Bảo mật
                    </Badge>
                    <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30 text-xs" data-testid="badge-instant-delivery">
                      <i className="fas fa-bolt mr-1"></i>
                      Tức thì
                    </Badge>
                    <Badge className="bg-purple-500/20 text-purple-400 border-purple-500/30 text-xs" data-testid="badge-support">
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
