// src/components/common/Navbar.tsx
import { ShoppingCart, User, LogOut, Menu } from 'lucide-react';
import { useState } from 'react';
import { useAuthStore } from '../../store/useAuthStore';
import { useCartStore } from '../../store/useCartStore';
import { Link } from 'react-router-dom'; // Sẽ thêm router sau

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  const { user, logout } = useAuthStore();
  const { totalItems } = useCartStore();

  const handleLogout = () => {
    logout();
    window.location.reload(); // Tạm thời
  };

  return (
    <nav className="bg-white border-b sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4">
        <div className="h-16 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="text-2xl font-bold text-black tracking-tight">
            HENZO<span className="text-blue-600">SHOP</span>
          </Link>

          {/* Menu Desktop */}
          <div className="hidden md:flex items-center gap-8">
            <Link to="/" className="hover:text-blue-600 transition">Trang chủ</Link>
            <Link to="/shop" className="hover:text-blue-600 transition">Cửa hàng</Link>
            <Link to="/about" className="hover:text-blue-600 transition">Về chúng tôi</Link>
          </div>

          {/* Right Side */}
          <div className="flex items-center gap-4">
            {/* Giỏ hàng */}
            <Link 
              to="/cart" 
              className="relative p-2 hover:bg-gray-100 rounded-full transition"
            >
              <ShoppingCart size={22} />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-medium w-5 h-5 rounded-full flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Link>

            {/* Tài khoản */}
            {user ? (
              <div className="flex items-center gap-2">
                <div className="hidden md:block text-sm">
                  <p className="font-medium">{user.full_name}</p>
                  <p className="text-xs text-gray-500">{user.role}</p>
                </div>
                <button
                  onClick={handleLogout}
                  className="p-2 hover:bg-gray-100 rounded-full transition"
                >
                  <LogOut size={20} />
                </button>
              </div>
            ) : (
              <Link 
                to="/login"
                className="flex items-center gap-2 px-4 py-2 border rounded-full hover:bg-gray-50 transition"
              >
                <User size={20} />
                <span className="hidden md:inline">Đăng nhập</span>
              </Link>
            )}

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden border-t bg-white">
          <div className="px-4 py-4 flex flex-col gap-4">
            <Link to="/" className="py-2">Trang chủ</Link>
            <Link to="/shop" className="py-2">Cửa hàng</Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;