// src/pages/Home.tsx
import { useEffect, useState } from 'react';
import ProductCard from '../components/common/ProductCard';
import type { Product } from '../types';
import axiosInstance from '../lib/axiosInstance';
import { ArrowRight, Star } from 'lucide-react';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  // Lấy sản phẩm nổi bật
  useEffect(() => {
    const fetchFeaturedProducts = async () => {
      try {
        setLoading(true);
        const res = await axiosInstance.get('/products?featured=true&limit=8');
        setFeaturedProducts(res.data.data || []);
      } catch (error) {
        console.error('Lỗi khi tải sản phẩm nổi bật:', error);
        // Dùng dữ liệu mẫu tạm thời nếu backend chưa có
        setFeaturedProducts([
          // Có thể xóa sau khi backend chạy
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchFeaturedProducts();
  }, []);

  return (
    <div>
      {/* ==================== HERO BANNER ==================== */}
      <section className="relative h-[600px] bg-gradient-to-r from-gray-900 to-black overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://picsum.photos/id/1015/2000/1200')] bg-cover bg-center opacity-60"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 h-full flex items-center">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md text-white text-sm px-4 py-2 rounded-full mb-6">
              <Star className="w-4 h-4" /> Bộ sưu tập mùa hè 2026
            </div>

            <h1 className="text-6xl md:text-7xl font-bold text-white leading-tight mb-6">
              Phong cách<br />không giới hạn
            </h1>

            <p className="text-xl text-gray-200 mb-8">
              Khám phá hàng ngàn sản phẩm chất lượng cao với giá tốt nhất
            </p>

            <div className="flex gap-4">
              <a
                href="/shop"
                className="bg-white text-black px-8 py-4 rounded-2xl font-semibold flex items-center gap-2 hover:bg-gray-100 transition"
              >
                Mua sắm ngay
                <ArrowRight />
              </a>
              <a
                href="#featured"
                className="border border-white/70 text-white px-8 py-4 rounded-2xl font-semibold hover:bg-white/10 transition"
              >
                Khám phá
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== CATEGORIES ==================== */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-10">Danh mục nổi bật</h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {['Điện thoại', 'Laptop', 'Thời trang', 'Phụ kiện'].map((cat, idx) => (
              <div
                key={idx}
                className="group relative h-64 bg-gray-100 rounded-3xl overflow-hidden cursor-pointer"
              >
                <img 
                  src={`https://picsum.photos/id/${100 + idx}/600/400`} 
                  alt={cat}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-6">
                  <h3 className="text-white text-2xl font-semibold">{cat}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== FEATURED PRODUCTS ==================== */}
      <section id="featured" className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h2 className="text-3xl font-bold">Sản phẩm nổi bật</h2>
              <p className="text-gray-600 mt-2">Những sản phẩm được yêu thích nhất</p>
            </div>
            <a href="/shop" className="flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium">
              Xem tất cả <ArrowRight size={18} />
            </a>
          </div>

          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="bg-white rounded-2xl h-96 animate-pulse"></div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {featuredProducts.length > 0 ? (
                featuredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))
              ) : (
                <p className="col-span-full text-center text-gray-500 py-10">
                  Chưa có sản phẩm nào. Hãy thêm sản phẩm trong Admin.
                </p>
              )}
            </div>
          )}
        </div>
      </section>

      {/* ==================== BANNER KHUYẾN MÃI ==================== */}
      <section className="py-16 bg-black text-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="max-w-2xl mx-auto">
            <p className="uppercase tracking-widest text-blue-400 text-sm mb-4">ƯU ĐÃI ĐẶC BIỆT</p>
            <h2 className="text-5xl font-bold mb-6">Giảm đến 50% cho đơn hàng đầu tiên</h2>
            <p className="text-gray-400 text-lg mb-8">
              Đăng ký ngay hôm nay để nhận mã giảm giá và cập nhật xu hướng mới nhất
            </p>
            <button className="bg-white text-black px-10 py-4 rounded-2xl font-semibold text-lg hover:bg-gray-200 transition">
              Nhận ưu đãi ngay
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;