import { Link } from "wouter";
import logoPath from "@assets/file_00000000368061f58f473f276eb0e05d_1754684168240.png";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-10 py-12 border-t border-white/10 bg-black/20" data-testid="footer">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <img 
                src={logoPath} 
                alt="CxN Store Logo" 
                className="w-10 h-10 rounded-full"
                data-testid="img-footer-logo"
              />
              <span className="text-xl font-bold gradient-text" data-testid="text-footer-brand">
                CxN Store
              </span>
            </div>
            <p className="text-gray-400 text-sm" data-testid="text-footer-description">
              Nền tảng cung cấp solutions gaming chuyên nghiệp và đáng tin cậy nhất Việt Nam.
            </p>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-semibold mb-4" data-testid="text-footer-products-title">Sản phẩm</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <Link href="/products?category=fivem" className="hover:text-white transition-colors" data-testid="link-footer-fivem">
                  Cheat FiveM
                </Link>
              </li>
              <li>
                <Link href="/products?category=launcher" className="hover:text-white transition-colors" data-testid="link-footer-launcher">
                  Cheat Launcher
                </Link>
              </li>
              <li>
                <Link href="/products?category=accounts" className="hover:text-white transition-colors" data-testid="link-footer-accounts">
                  Rockstar Accounts
                </Link>
              </li>
              <li>
                <Link href="/products?category=services" className="hover:text-white transition-colors" data-testid="link-footer-services">
                  Discord Bots
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-semibold mb-4" data-testid="text-footer-support-title">Hỗ trợ</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <a href="#" className="hover:text-white transition-colors" data-testid="link-footer-guide">
                  Hướng dẫn sử dụng
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors" data-testid="link-footer-faq">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors" data-testid="link-footer-contact">
                  Liên hệ
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors" data-testid="link-footer-policy">
                  Chính sách
                </a>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="font-semibold mb-4" data-testid="text-footer-connect-title">Kết nối</h4>
            <div className="flex space-x-4">
              <a 
                href="#" 
                className="w-10 h-10 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center hover:scale-110 transition-transform"
                data-testid="link-footer-discord"
              >
                <i className="fab fa-discord"></i>
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-full flex items-center justify-center hover:scale-110 transition-transform"
                data-testid="link-footer-telegram"
              >
                <i className="fab fa-telegram"></i>
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center hover:scale-110 transition-transform"
                data-testid="link-footer-facebook"
              >
                <i className="fab fa-facebook"></i>
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-8 pt-8 text-center text-gray-400 text-sm">
          <p data-testid="text-footer-copyright">
            &copy; {currentYear} CxN Store. All rights reserved. Made with ❤️ for gaming community.
          </p>
        </div>
      </div>
    </footer>
  );
}
