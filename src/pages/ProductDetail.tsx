// src/pages/ProductDetail.tsx
import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCartStore } from '../store/useCartStore';
import type { Product } from '../types';
import axiosInstance from '../lib/axiosInstance';
import { ShoppingCart, Heart, ArrowLeft, Star } from 'lucide-react';
import { toast } from 'react-hot-toast';

const ProductDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);

  const { addToCart } = useCartStore();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const res = await axiosInstance.get(`/products/slug/${slug}`);
        setProduct(res.data.data);
        
        // Nếu backend chưa hỗ trợ slug, dùng ID tạm thời
        // const res = await axiosInstance.get(`/products/${id}`);
      } catch (error) {
        console.error('Lỗi tải chi tiết sản phẩm:', error);
        toast.error('Không tìm thấy sản phẩm');
        navigate('/shop');
      } finally {
        setLoading(false);
      }
    };

    if (slug) fetchProduct();
  }, [slug, navigate]);

  const handleAddToCart = () => {
    if (!product) return;
    addToCart(product, quantity);
    toast.success(`Đã thêm ${quantity} ${product.name} vào giỏ hàng`);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin w-12 h-12 border-4 border-black border-t-transparent rounded-full"></div>
      </div>
    );
  }

  if (!product) {
    return <div>Không tìm thấy sản phẩm</div>;
  }

  const currentPrice = product.sale_price || product.price;
  const discount = product.sale_price 
    ? Math.round(((product.price - product.sale_price) / product.price) * 100) 
    : 0;

  // Hình ảnh (ảnh chính + ảnh phụ)
  const images = [product.image_url, ...(product.images || [])];

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-gray-600 hover:text-black mb-8"
      >
        <ArrowLeft size={20} /> Quay lại
      </button>

      <div className="grid md:grid-cols-2 gap-12">
        {/* Phần hình ảnh */}
        <div>
          <div className="aspect-square bg-gray-100 rounded-3xl overflow-hidden mb-4">
            <img 
              src={images[selectedImage]} 
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Thumbnail */}
          <div className="grid grid-cols-5 gap-3">
            {images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedImage(idx)}
                className={`aspect-square rounded-2xl overflow-hidden border-2 transition ${selectedImage === idx ? 'border-black' : 'border-transparent'}`}
              >
                <img src={img} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Thông tin sản phẩm */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            {product.category && (
              <span className="text-sm text-blue-600 font-medium">{product.category.name}</span>
            )}
            {product.is_featured && (
              <span className="bg-yellow-100 text-yellow-700 text-xs px-3 py-1 rounded-full">Nổi bật</span>
            )}
          </div>

          <h1 className="text-4xl font-bold leading-tight mb-4">{product.name}</h1>

          {/* Giá */}
          <div className="flex items-center gap-4 mb-6">
            <span className="text-4xl font-bold">{currentPrice.toLocaleString()}đ</span>
            {discount > 0 && (
              <>
                <span className="text-2xl text-gray-400 line-through">{product.price.toLocaleString()}đ</span>
                <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-medium">-{discount}%</span>
              </>
            )}
          </div>

          {/* Mô tả */}
          <div className="prose text-gray-600 mb-8">
            <p>{product.description || 'Sản phẩm chất lượng cao từ ShopVN.'}</p>
          </div>

          {/* Kho */}
          <div className="mb-8">
            <p className="text-sm">
              Tình trạng: 
              <span className={`font-medium ml-2 ${product.stock > 0 ? 'text-green-600' : 'text-red-600'}`}>
                {product.stock > 0 ? `Còn ${product.stock} sản phẩm` : 'Hết hàng'}
              </span>
            </p>
          </div>

          {/* Chọn số lượng */}
          <div className="flex items-center gap-6 mb-8">
            <span className="font-medium">Số lượng:</span>
            <div className="flex items-center border rounded-2xl">
              <button 
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-12 h-12 flex items-center justify-center hover:bg-gray-100 rounded-l-2xl"
              >
                -
              </button>
              <span className="w-16 text-center font-semibold">{quantity}</span>
              <button 
                onClick={() => setQuantity(quantity + 1)}
                className="w-12 h-12 flex items-center justify-center hover:bg-gray-100 rounded-r-2xl"
              >
                +
              </button>
            </div>
          </div>

          {/* Nút hành động */}
          <div className="flex gap-4">
            <button 
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className="flex-1 bg-black text-white py-4 rounded-2xl font-semibold flex items-center justify-center gap-3 hover:bg-gray-800 transition disabled:bg-gray-400"
            >
              <ShoppingCart size={22} />
              Thêm vào giỏ hàng
            </button>

            <button className="w-14 h-14 border rounded-2xl flex items-center justify-center hover:bg-gray-50">
              <Heart size={24} />
            </button>
          </div>

          {/* Thông tin bổ sung */}
          <div className="mt-10 grid grid-cols-2 gap-6 text-sm">
            <div>
              <p className="font-medium">Vận chuyển</p>
              <p className="text-gray-500">Miễn phí cho đơn trên 500.000đ</p>
            </div>
            <div>
              <p className="font-medium">Bảo hành</p>
              <p className="text-gray-500">12 tháng chính hãng</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;