import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useAuth } from "@/components/auth/auth-context";
import { useCart } from "@/components/cart/cart-context";
import logoPath from "@assets/file_00000000368061f58f473f276eb0e05d_1754684168240.png";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [location] = useLocation();
  const { user, logout } = useAuth();
  const { itemCount } = useCart();

  const navigation = [
    { name: "Trang chủ", href: "/" },
    { name: "Sản phẩm", href: "/products" },
    { name: "Giỏ hàng", href: "/cart" },
  ];

  const isActive = (href: string) => location === href;

  return (
    <nav className="fixed top-0 w-full z-50 glass-card border-b border-white/10" data-testid="navbar">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3" data-testid="link-logo">
            <img 
              src={logoPath} 
              alt="CxN Store Logo" 
              className="w-12 h-12 rounded-full animate-pulse-glow"
              data-testid="img-logo"
            />
            <span className="text-2xl font-bold gradient-text" data-testid="text-brand">
              CxN Store
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`transition-colors hover:text-purple-400 ${
                  isActive(item.href) ? "text-purple-400" : "text-white"
                }`}
                data-testid={`link-${item.name.toLowerCase().replace(' ', '-')}`}
              >
                {item.name}
                {item.href === "/cart" && itemCount > 0 && (
                  <Badge className="ml-2 bg-yellow-500 text-black" data-testid="badge-cart-count">
                    {itemCount}
                  </Badge>
                )}
              </Link>
            ))}
          </div>

          {/* User Actions */}
          <div className="flex items-center space-x-4">
            {user ? (
              <div className="hidden md:flex items-center space-x-4">
                <Link href="/dashboard" data-testid="link-dashboard">
                  <Button variant="ghost" className="text-white hover:text-purple-400">
                    <i className="fas fa-user mr-2"></i>
                    {user.username}
                  </Button>
                </Link>
                <Button 
                  variant="ghost" 
                  onClick={logout}
                  className="text-white hover:text-red-400"
                  data-testid="button-logout"
                >
                  <i className="fas fa-sign-out-alt mr-2"></i>
                  Đăng xuất
                </Button>
              </div>
            ) : (
              <div className="hidden md:flex items-center space-x-4">
                <Link href="/login" data-testid="link-login">
                  <Button variant="ghost" className="text-white hover:text-purple-400">
                    Đăng nhập
                  </Button>
                </Link>
                <Link href="/register" data-testid="link-register">
                  <Button className="glow-button galaxy-gradient" data-testid="button-register">
                    Đăng ký
                  </Button>
                </Link>
              </div>
            )}

            {/* Mobile Menu */}
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden" data-testid="button-mobile-menu">
                  <i className="fas fa-bars text-xl"></i>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="glass-card border-white/10">
                <div className="flex flex-col space-y-4 mt-8">
                  {navigation.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className={`text-lg transition-colors hover:text-purple-400 ${
                        isActive(item.href) ? "text-purple-400" : "text-white"
                      }`}
                      data-testid={`mobile-link-${item.name.toLowerCase().replace(' ', '-')}`}
                    >
                      {item.name}
                      {item.href === "/cart" && itemCount > 0 && (
                        <Badge className="ml-2 bg-yellow-500 text-black">
                          {itemCount}
                        </Badge>
                      )}
                    </Link>
                  ))}
                  
                  <div className="border-t border-white/10 pt-4">
                    {user ? (
                      <>
                        <Link
                          href="/dashboard"
                          onClick={() => setIsOpen(false)}
                          className="block text-lg text-white hover:text-purple-400 mb-4"
                          data-testid="mobile-link-dashboard"
                        >
                          <i className="fas fa-user mr-2"></i>
                          {user.username}
                        </Link>
                        <Button 
                          variant="ghost" 
                          onClick={() => {
                            logout();
                            setIsOpen(false);
                          }}
                          className="w-full justify-start text-white hover:text-red-400"
                          data-testid="mobile-button-logout"
                        >
                          <i className="fas fa-sign-out-alt mr-2"></i>
                          Đăng xuất
                        </Button>
                      </>
                    ) : (
                      <>
                        <Link
                          href="/login"
                          onClick={() => setIsOpen(false)}
                          className="block text-lg text-white hover:text-purple-400 mb-4"
                          data-testid="mobile-link-login"
                        >
                          Đăng nhập
                        </Link>
                        <Link
                          href="/register"
                          onClick={() => setIsOpen(false)}
                          data-testid="mobile-link-register"
                        >
                          <Button className="w-full glow-button galaxy-gradient">
                            Đăng ký
                          </Button>
                        </Link>
                      </>
                    )}
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
}
