// src/pages/Cart.tsx
import { useEffect } from 'react';
import { useCartStore } from '../store/useCartStore';
import { useAuthStore } from '../store/useAuthStore';
import { Trash2, Plus, Minus, ShoppingBag } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';

const Cart = () => {
  const { items, totalItems, totalPrice, removeFromCart, updateQuantity, clearCart, fetchCart } = useCartStore();
  const { isAuthenticated } = useAuthStore();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      fetchCart();
    }
  }, [isAuthenticated, fetchCart]);

  const handleQuantityChange = (productId: number, newQuantity: number) => {
    if (newQuantity < 1) return;
    updateQuantity(productId, newQuantity);
  };

  const handleCheckout = () => {
    if (!isAuthenticated) {
      toast.error("Vui lòng đăng nhập để thanh toán");
      navigate('/login');
      return;
    }
    navigate('/checkout'); // Sau này sẽ tạo
  };

  if (items.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-4">
        <ShoppingBag size={80} className="text-gray-300 mb-6" />
        <h2 className="text-3xl font-semibold mb-3">Giỏ hàng trống</h2>
        <p className="text-gray-500 mb-8 text-center max-w-md">
          Bạn chưa có sản phẩm nào trong giỏ hàng. Hãy bắt đầu mua sắm ngay!
        </p>
        <Link
          to="/shop"
          className="bg-black text-white px-10 py-4 rounded-2xl font-medium hover:bg-gray-800 transition"
        >
          Tiếp tục mua sắm
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h1 className="text-4xl font-bold mb-2">Giỏ hàng</h1>
      <p className="text-gray-600 mb-10">{totalItems} sản phẩm</p>

      <div className="grid lg:grid-cols-12 gap-10">
        {/* Danh sách sản phẩm */}
        <div className="lg:col-span-8">
          <div className="bg-white rounded-3xl shadow-sm border">
            {items.map((item) => {
              const product = item.product;
              const price = product.sale_price || product.price;

              return (
                <div key={item.product_id} className="flex gap-6 p-6 border-b last:border-b-0">
                  {/* Ảnh */}
                  <div className="w-28 h-28 flex-shrink-0">
                    <img
                      src={product.image_url}
                      alt={product.name}
                      className="w-full h-full object-cover rounded-2xl"
                    />
                  </div>

                  {/* Thông tin */}
                  <div className="flex-1">
                    <div className="flex justify-between">
                      <div>
                        <h3 className="font-semibold text-lg leading-tight">{product.name}</h3>
                        <p className="text-sm text-gray-500 mt-1">Kho: {product.stock}</p>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.product_id)}
                        className="text-red-500 hover:text-red-700 p-1"
                      >
                        <Trash2 size={20} />
                      </button>
                    </div>

                    <div className="mt-4 flex items-center justify-between">
                      <div className="font-bold text-xl">
                        {price.toLocaleString()}đ
                      </div>

                      {/* Điều chỉnh số lượng */}
                      <div className="flex items-center border rounded-2xl">
                        <button
                          onClick={() => handleQuantityChange(item.product_id, item.quantity - 1)}
                          className="w-10 h-10 flex items-center justify-center hover:bg-gray-100 rounded-l-2xl"
                        >
                          <Minus size={18} />
                        </button>
                        <span className="w-12 text-center font-medium">{item.quantity}</span>
                        <button
                          onClick={() => handleQuantityChange(item.product_id, item.quantity + 1)}
                          className="w-10 h-10 flex items-center justify-center hover:bg-gray-100 rounded-r-2xl"
                        >
                          <Plus size={18} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <button
            onClick={clearCart}
            className="mt-6 text-red-600 hover:text-red-700 text-sm font-medium flex items-center gap-2"
          >
            <Trash2 size={18} /> Xóa toàn bộ giỏ hàng
          </button>
        </div>

        {/* Tóm tắt đơn hàng */}
        <div className="lg:col-span-4">
          <div className="bg-white rounded-3xl p-8 sticky top-24 border shadow-sm">
            <h3 className="font-semibold text-xl mb-6">Tóm tắt đơn hàng</h3>

            <div className="space-y-4">
              <div className="flex justify-between text-lg">
                <span>Tạm tính</span>
                <span>{totalPrice.toLocaleString()}đ</span>
              </div>
              <div className="flex justify-between text-lg">
                <span>Phí vận chuyển</span>
                <span className="text-green-600">Miễn phí</span>
              </div>
              <div className="border-t pt-4 flex justify-between text-xl font-bold">
                <span>Tổng cộng</span>
                <span>{totalPrice.toLocaleString()}đ</span>
              </div>
            </div>

            <button
              onClick={handleCheckout}
              className="w-full mt-8 bg-black text-white py-4 rounded-2xl text-lg font-semibold hover:bg-gray-800 transition"
            >
              Tiến hành thanh toán
            </button>

            <Link
              to="/shop"
              className="block text-center mt-4 text-gray-600 hover:text-black"
            >
              ← Tiếp tục mua sắm
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;