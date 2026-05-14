/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // tailwind.config.js

        'exclusive-red': '#DB4444', // Màu đỏ từ ảnh image_467cfe.png
        'app-surface': '#F5F5F5',
        // Màu nền chính bạn đã chọn
        'app-bg': '#FFFFFF',      // Trắng tinh cho các card, container
        'app-surface': '#F5F5F5', // Xám nhạt cho nền trang (background body)
        
        // Màu chữ để đảm bảo khả năng đọc (Accessibility)
        'text-main': '#1A1A1A',   // Đen gần tuyệt đối cho tiêu đề
        'text-sub': '#666666',    // Xám đậm cho mô tả sản phẩm
        
        // Màu nhấn (Accent) - Bạn có thể thay đổi mã màu này theo ý thích
        'primary': '#000000',      // Màu đen cho nút bấm (rất hợp với trắng/xám)
        'accent': '#E5E7EB',       // Màu xám nhẹ cho đường kẻ (border)
      },
    },
  },
  plugins: [],
  
}