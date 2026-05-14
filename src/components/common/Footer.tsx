// src/components/common/Footer.tsx
const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-auto">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-white text-xl font-bold mb-4">SHOPVN</h3>
            <p className="text-sm">Nền tảng thương mại điện tử hiện đại với trải nghiệm mua sắm tốt nhất.</p>
          </div>

          <div>
            <h4 className="text-white font-medium mb-3">Liên kết</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white">Trang chủ</a></li>
              <li><a href="#" className="hover:text-white">Sản phẩm</a></li>
              <li><a href="#" className="hover:text-white">Khuyến mãi</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-medium mb-3">Hỗ trợ</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white">Liên hệ</a></li>
              <li><a href="#" className="hover:text-white">Chính sách đổi trả</a></li>
              <li><a href="#" className="hover:text-white">Câu hỏi thường gặp</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-medium mb-3">Theo dõi chúng tôi</h4>
            <p className="text-sm">Cập nhật xu hướng và ưu đãi mới nhất.</p>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-10 pt-6 text-center text-xs">
          © 2026 SHOPVN. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;