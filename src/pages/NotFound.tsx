// src/pages/NotFound.tsx
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-7xl font-bold text-gray-200 mb-4">404</h1>
        <h2 className="text-3xl font-semibold mb-4">Trang không tồn tại</h2>
        <p className="text-gray-600 mb-8">Xin lỗi, trang bạn đang tìm không tồn tại.</p>
        <Link 
          to="/" 
          className="bg-black text-white px-8 py-4 rounded-2xl inline-block hover:bg-gray-800 transition"
        >
          Về Trang chủ
        </Link>
      </div>
    </div>
  );
};

export default NotFound;