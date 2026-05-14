// src/components/admin/ProductForm.tsx
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import type { Product, ProductFormData } from '../../types';

const productSchema = z.object({
  name: z.string().min(3, "Tên sản phẩm ít nhất 3 ký tự"),
  description: z.string().optional(),
  price: z.number().min(1000, "Giá phải lớn hơn 1.000đ"),
  sale_price: z.number().optional(),
  stock: z.number().min(0),
  category_id: z.number().min(1),
  image_url: z.string().url("Phải là link ảnh hợp lệ"),
  is_featured: z.boolean().optional(),
  is_active: z.boolean().optional(),
});

interface ProductFormProps {
  product?: Product | null;
  onSubmit: (data: ProductFormData) => Promise<void>;
  onClose: () => void;
}

const ProductForm = ({ product, onSubmit, onClose }: ProductFormProps) => {
  const { register, handleSubmit, formState: { errors }, reset } = useForm<ProductFormData>({
    resolver: zodResolver(productSchema),
    defaultValues: product ? {
      name: product.name,
      description: product.description,
      price: product.price,
      sale_price: product.sale_price || undefined,
      stock: product.stock,
      category_id: product.category_id,
      image_url: product.image_url,
      is_featured: product.is_featured,
      is_active: product.is_active,
    } : undefined
  });

  const onFormSubmit = async (data: ProductFormData) => {
    await onSubmit(data);
    reset();
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-auto">
        <div className="p-8">
          <h2 className="text-2xl font-bold mb-6">
            {product ? 'Chỉnh sửa sản phẩm' : 'Thêm sản phẩm mới'}
          </h2>

          <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-6">
            {/* Tên sản phẩm */}
            <div>
              <label className="block text-sm font-medium mb-1">Tên sản phẩm</label>
              <input {...register('name')} className="w-full border rounded-xl px-4 py-3" />
              {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Giá gốc (đ)</label>
                <input type="number" {...register('price', { valueAsNumber: true })} className="w-full border rounded-xl px-4 py-3" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Giá khuyến mãi (đ)</label>
                <input type="number" {...register('sale_price', { valueAsNumber: true })} className="w-full border rounded-xl px-4 py-3" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Số lượng kho</label>
                <input type="number" {...register('stock', { valueAsNumber: true })} className="w-full border rounded-xl px-4 py-3" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">ID Danh mục</label>
                <input type="number" {...register('category_id', { valueAsNumber: true })} className="w-full border rounded-xl px-4 py-3" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Link ảnh chính</label>
              <input {...register('image_url')} className="w-full border rounded-xl px-4 py-3" placeholder="https://..." />
            </div>

            <div className="flex gap-6">
              <label className="flex items-center gap-2">
                <input type="checkbox" {...register('is_featured')} />
                Sản phẩm nổi bật
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" {...register('is_active')} />
                Hiển thị
              </label>
            </div>

            <div className="flex gap-4 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 py-4 border rounded-2xl font-medium"
              >
                Hủy
              </button>
              <button
                type="submit"
                className="flex-1 py-4 bg-black text-white rounded-2xl font-medium hover:bg-gray-800 transition"
              >
                {product ? 'Cập nhật' : 'Thêm sản phẩm'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ProductForm;