// src/components/admin/ProductTable.tsx
import { Edit, Trash2, Eye } from 'lucide-react';
import type { Product } from '../../types';

interface ProductTableProps {
  products: Product[];
  onEdit: (product: Product) => void;
  onDelete: (id: number) => void;
}

const ProductTable = ({ products, onEdit, onDelete }: ProductTableProps) => {
  return (
    <div className="overflow-x-auto bg-white rounded-2xl shadow">
      <table className="w-full">
        <thead>
          <tr className="border-b">
            <th className="text-left p-4 font-medium">Hình ảnh</th>
            <th className="text-left p-4 font-medium">Tên sản phẩm</th>
            <th className="text-left p-4 font-medium">Danh mục</th>
            <th className="text-right p-4 font-medium">Giá</th>
            <th className="text-center p-4 font-medium">Kho</th>
            <th className="text-center p-4 font-medium">Trạng thái</th>
            <th className="text-center p-4 font-medium">Hành động</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.id} className="border-b hover:bg-gray-50">
              <td className="p-4">
                <img 
                  src={product.image_url} 
                  alt={product.name}
                  className="w-12 h-12 object-cover rounded-lg"
                />
              </td>
              <td className="p-4 font-medium">{product.name}</td>
              <td className="p-4 text-gray-600">{product.category?.name}</td>
              <td className="p-4 text-right font-semibold">
                {product.sale_price 
                  ? product.sale_price.toLocaleString() 
                  : product.price.toLocaleString()}đ
              </td>
              <td className="p-4 text-center">
                <span className={`px-3 py-1 rounded-full text-sm ${product.stock > 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                  {product.stock}
                </span>
              </td>
              <td className="p-4 text-center">
                <span className={`px-3 py-1 rounded-full text-sm ${product.is_active ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-600'}`}>
                  {product.is_active ? 'Hoạt động' : 'Ẩn'}
                </span>
              </td>
              <td className="p-4">
                <div className="flex items-center justify-center gap-2">
                  <button 
                    onClick={() => onEdit(product)}
                    className="p-2 hover:bg-blue-50 text-blue-600 rounded-lg transition"
                  >
                    <Edit size={18} />
                  </button>
                  <button 
                    onClick={() => onDelete(product.id)}
                    className="p-2 hover:bg-red-50 text-red-600 rounded-lg transition"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ProductTable;