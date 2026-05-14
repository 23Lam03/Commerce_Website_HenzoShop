// src/components/common/ProductCard.tsx
import { Heart, ShoppingCart } from 'lucide-react';
import type { Product } from '@/types';                    // ← Dùng @/types
import { useCartStore } from '@/store/useCartStore';      // ← Dùng @/store

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const { addToCart } = useCartStore();

  const discount = product.sale_price 
    ? Math.round(((product.price - product.sale_price) / product.price) * 100) 
    : 0;

  return (
    <div className="group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:border-gray-200 transition-all hover:shadow-lg">
      <div className="relative">
        <img 
          src={product.image_url || '/placeholder.jpg'} 
          alt={product.name}
          className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        
        {discount > 0 && (
          <div className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
            -{discount}%
          </div>
        )}

        <button className="absolute top-3 right-3 p-2 bg-white rounded-full shadow hover:bg-gray-100 transition">
          <Heart size={18} />
        </button>
      </div>

      <div className="p-4">
        <p className="text-xs text-gray-500 mb-1">
          {product.category?.name || 'Không có danh mục'}
        </p>
        <h3 className="font-medium line-clamp-2 h-12">{product.name}</h3>

        <div className="flex items-center gap-2 mt-3">
          {product.sale_price ? (
            <>
              <span className="text-lg font-bold">
                {product.sale_price.toLocaleString()}đ
              </span>
              <span className="text-sm text-gray-400 line-through">
                {product.price.toLocaleString()}đ
              </span>
            </>
          ) : (
            <span className="text-lg font-bold">
              {product.price.toLocaleString()}đ
            </span>
          )}
        </div>

        <button 
          onClick={() => addToCart(product)}
          className="mt-4 w-full bg-black text-white py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-gray-800 transition text-sm font-medium disabled:opacity-50"
          disabled={product.stock <= 0}
        >
          <ShoppingCart size={18} />
          Thêm vào giỏ
        </button>
      </div>
    </div>
  );
};

export default ProductCard;