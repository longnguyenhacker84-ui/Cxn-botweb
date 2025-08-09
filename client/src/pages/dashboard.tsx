import { useEffect } from "react";
import { useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/components/auth/auth-context";
import { api } from "@/lib/api";
import { ORDER_STATUS } from "@/lib/constants";

export default function Dashboard() {
  const { user } = useAuth();
  const [, setLocation] = useLocation();

  useEffect(() => {
    if (!user) {
      setLocation("/login");
    }
  }, [user, setLocation]);

  const { data: orders = [], isLoading } = useQuery({
    queryKey: ["/api/orders"],
    queryFn: () => api.getOrders(),
    enabled: !!user,
  });

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen pt-20 pb-12 px-4" data-testid="page-dashboard">
      <div className="container mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold gradient-text mb-4" data-testid="text-dashboard-title">
            Dashboard
          </h1>
          <p className="text-gray-400" data-testid="text-dashboard-welcome">
            Chào mừng trở lại, {user.username}!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Account Info */}
          <Card className="glass-card border-white/10" data-testid="card-account-info">
            <CardHeader>
              <CardTitle className="text-white flex items-center" data-testid="text-account-title">
                <i className="fas fa-user mr-2"></i>
                Thông tin tài khoản
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-400">Username:</span>
                <span className="text-white font-medium" data-testid="text-username">
                  {user.username}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Email:</span>
                <span className="text-white font-medium" data-testid="text-email">
                  {user.email}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Số dư:</span>
                <span className="text-yellow-400 font-bold" data-testid="text-balance">
                  {(user.balance || 0).toLocaleString('vi-VN')} VNĐ
                </span>
              </div>
            </CardContent>
          </Card>

          {/* Quick Stats */}
          <Card className="glass-card border-white/10" data-testid="card-quick-stats">
            <CardHeader>
              <CardTitle className="text-white flex items-center" data-testid="text-stats-title">
                <i className="fas fa-chart-bar mr-2"></i>
                Thống kê nhanh
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-400">Tổng đơn hàng:</span>
                <span className="text-white font-bold" data-testid="text-total-orders">
                  {orders.length}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Đang xử lý:</span>
                <span className="text-yellow-400 font-bold" data-testid="text-pending-orders">
                  {orders.filter((order: any) => order.status === 'pending').length}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Hoàn thành:</span>
                <span className="text-green-400 font-bold" data-testid="text-completed-orders">
                  {orders.filter((order: any) => order.status === 'completed').length}
                </span>
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className="glass-card border-white/10" data-testid="card-quick-actions">
            <CardHeader>
              <CardTitle className="text-white flex items-center" data-testid="text-actions-title">
                <i className="fas fa-bolt mr-2"></i>
                Thao tác nhanh
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button 
                className="w-full glow-button bg-gradient-to-r from-green-600 to-blue-600"
                onClick={() => setLocation("/products")}
                data-testid="button-browse-products"
              >
                <i className="fas fa-shopping-cart mr-2"></i>
                Mua sắm
              </Button>
              <Button 
                variant="outline" 
                className="w-full border-white/20 text-white hover:bg-white/10"
                data-testid="button-top-up"
              >
                <i className="fas fa-credit-card mr-2"></i>
                Nạp tiền
              </Button>
              <Button 
                variant="outline" 
                className="w-full border-white/20 text-white hover:bg-white/10"
                data-testid="button-support"
              >
                <i className="fas fa-headset mr-2"></i>
                Hỗ trợ
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Recent Orders */}
        <Card className="glass-card border-white/10" data-testid="card-recent-orders">
          <CardHeader>
            <CardTitle className="text-white flex items-center" data-testid="text-orders-title">
              <i className="fas fa-history mr-2"></i>
              Đơn hàng gần đây
            </CardTitle>
            <CardDescription className="text-gray-400">
              Lịch sử mua hàng của bạn
            </CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="text-center py-8" data-testid="loading-orders">
                <i className="fas fa-spinner fa-spin text-2xl text-purple-400 mb-2"></i>
                <p className="text-gray-400">Đang tải đơn hàng...</p>
              </div>
            ) : orders.length === 0 ? (
              <div className="text-center py-8" data-testid="empty-orders">
                <i className="fas fa-shopping-bag text-4xl text-gray-600 mb-4"></i>
                <p className="text-gray-400 mb-4">Bạn chưa có đơn hàng nào</p>
                <Button 
                  onClick={() => setLocation("/products")}
                  className="glow-button bg-gradient-to-r from-purple-600 to-blue-600"
                  data-testid="button-start-shopping"
                >
                  Bắt đầu mua sắm
                </Button>
              </div>
            ) : (
              <div className="space-y-4" data-testid="list-orders">
                {orders.slice(0, 5).map((order: any) => {
                  const status = ORDER_STATUS[order.status as keyof typeof ORDER_STATUS];
                  return (
                    <div 
                      key={order.id} 
                      className="flex items-center justify-between p-4 bg-white/5 rounded-lg"
                      data-testid={`order-item-${order.id}`}
                    >
                      <div>
                        <p className="font-medium text-white" data-testid={`order-id-${order.id}`}>
                          Đơn hàng #{order.id.slice(0, 8)}
                        </p>
                        <p className="text-sm text-gray-400" data-testid={`order-date-${order.id}`}>
                          {new Date(order.createdAt).toLocaleDateString('vi-VN')}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-yellow-400" data-testid={`order-amount-${order.id}`}>
                          {order.totalAmount.toLocaleString('vi-VN')} VNĐ
                        </p>
                        <Badge 
                          className={`mt-1 bg-${status.color}-500/20 text-${status.color}-400 border-${status.color}-500/30`}
                          data-testid={`order-status-${order.id}`}
                        >
                          <i className={`${status.icon} mr-1`}></i>
                          {status.label}
                        </Badge>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
