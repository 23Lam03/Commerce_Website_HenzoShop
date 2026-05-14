// src/pages/Checkout.tsx
import { useState } from 'react';
import { useCartStore } from '../store/useCartStore';
import { useAuthStore } from '../store/useAuthStore';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, CreditCard, Truck } from 'lucide-react';
import { toast } from 'react-hot-toast';

const Checkout = () => {
  const { items, totalPrice, clearCart } = useCartStore();
  const { user } = useAuthStore();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: user?.full_name || '',
    phone: user?.phone || '',
    address: user?.address || '',
    note: '',
    paymentMethod: 'cod' as 'cod' | 'bank',
  });

  const [isProcessing, setIsProcessing] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.address || !formData.phone) {
      toast.error("Vui lòng nhập đầy đủ địa chỉ và số điện thoại");
      return;
    }

    setIsProcessing(true);

    try {
      // Gọi API tạo đơn hàng (sẽ kết nối với backend sau)
      // const res = await axiosInstance.post('/orders', {
      //   items,
      //   shipping_address: formData.address,
      //   phone: formData.phone,
      //   note: formData.note,
      //   payment_method: formData.paymentMethod,
      // });

      await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate API call

      toast.success("Đặt hàng thành công! Cảm ơn bạn đã mua hàng.");
      clearCart();
      navigate('/'); // Hoặc trang lịch sử đơn hàng
    } catch (error) {
      toast.error("Đặt hàng thất bại. Vui lòng thử lại.");
    } finally {
      setIsProcessing(false);
    }
  };

  if (items.length === 0) {
    navigate('/cart');
    return null;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <button 
        onClick={() => navigate('/cart')}
        className="flex items-center gap-2 text-gray-600 hover:text-black mb-8"
      >
        <ArrowLeft size={20} /> Quay lại giỏ hàng
      </button>

      <h1 className="text-4xl font-bold mb-10">Thanh toán</h1>

      <div className="grid lg:grid-cols-12 gap-10">
        {/* Form thông tin */}
        <div className="lg:col-span-7">
          <form onSubmit={handleSubmit} className="space-y-8">
            <div>
              <h2 className="text-2xl font-semibold mb-6">Thông tin giao hàng</h2>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Họ và tên</label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    className="w-full border rounded-2xl px-5 py-4 focus:outline-none focus:border-black"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">Số điện thoại</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full border rounded-2xl px-5 py-4 focus:outline-none focus:border-black"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Địa chỉ nhận hàng</label>
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    placeholder="Số nhà, đường, phường, quận, thành phố"
                    className="w-full border rounded-2xl px-5 py-4 focus:outline-none focus:border-black"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Ghi chú (tùy chọn)</label>
                  <textarea
                    name="note"
                    value={formData.note}
                    onChange={handleInputChange}
                    rows={4}
                    className="w-full border rounded-3xl px-5 py-4 focus:outline-none focus:border-black resize-y"
                    placeholder="Ghi chú cho người giao hàng..."
                  />
                </div>
              </div>
            </div>

            {/* Phương thức thanh toán */}
            <div>
              <h2 className="text-2xl font-semibold mb-6">Phương thức thanh toán</h2>
              <div className="space-y-4">
                <label className="flex items-center gap-4 border rounded-3xl p-6 cursor-pointer hover:border-black transition">
                  <input 
                    type="radio" 
                    name="paymentMethod" 
                    value="cod" 
                    checked={formData.paymentMethod === 'cod'}
                    onChange={handleInputChange}
                  />
                  <div className="flex items-center gap-4">
                    <Truck className="text-green-600" size={28} />
                    <div>
                      <p className="font-medium">Thanh toán khi nhận hàng (COD)</p>
                      <p className="text-sm text-gray-500">Thanh toán bằng tiền mặt khi nhận hàng</p>
                    </div>
                  </div>
                </label>

                <label className="flex items-center gap-4 border rounded-3xl p-6 cursor-pointer hover:border-black transition opacity-60">
                  <input 
                    type="radio" 
                    name="paymentMethod" 
                    value="bank" 
                    checked={formData.paymentMethod === 'bank'}
                    onChange={handleInputChange}
                    disabled
                  />
                  <div className="flex items-center gap-4">
                    <CreditCard className="text-blue-600" size={28} />
                    <div>
                      <p className="font-medium">Chuyển khoản ngân hàng</p>
                      <p className="text-sm text-gray-500">Đang phát triển...</p>
                    </div>
                  </div>
                </label>
              </div>
            </div>
          </form>
        </div>

        {/* Tóm tắt đơn hàng */}
        <div className="lg:col-span-5">
          <div className="bg-white border rounded-3xl p-8 sticky top-24">
            <h3 className="font-semibold text-xl mb-6">Tóm tắt đơn hàng</h3>

            <div className="max-h-[400px] overflow-auto pr-2 space-y-6 mb-8">
              {items.map((item) => {
                const price = item.product.sale_price || item.product.price;
                return (
                  <div key={item.product_id} className="flex gap-4">
                    <img 
                      src={item.product.image_url} 
                      alt={item.product.name}
                      className="w-20 h-20 object-cover rounded-2xl"
                    />
                    <div className="flex-1">
                      <p className="font-medium line-clamp-2">{item.product.name}</p>
                      <p className="text-sm text-gray-500">Số lượng: {item.quantity}</p>
                      <p className="font-semibold mt-1">{(price * item.quantity).toLocaleString()}đ</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="border-t pt-6 space-y-4">
              <div className="flex justify-between">
                <span>Tạm tính</span>
                <span>{totalPrice.toLocaleString()}đ</span>
              </div>
              <div className="flex justify-between">
                <span>Phí vận chuyển</span>
                <span className="text-green-600">Miễn phí</span>
              </div>
              <div className="flex justify-between text-xl font-bold border-t pt-4">
                <span>Tổng thanh toán</span>
                <span>{totalPrice.toLocaleString()}đ</span>
              </div>
            </div>

            <button
              onClick={handleSubmit}
              disabled={isProcessing}
              className="w-full mt-8 bg-black text-white py-5 rounded-2xl text-lg font-semibold hover:bg-gray-800 transition disabled:opacity-70"
            >
              {isProcessing ? 'Đang xử lý...' : 'Hoàn tất đặt hàng'}
            </button>

            <p className="text-center text-xs text-gray-500 mt-6">
              Bằng việc đặt hàng, bạn đồng ý với Điều khoản & Chính sách của chúng tôi.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;