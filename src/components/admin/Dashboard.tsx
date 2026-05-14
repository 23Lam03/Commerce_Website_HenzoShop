// src/pages/admin/AdminDashboard.tsx
import { useEffect, useState } from 'react';
import { useAuthStore } from '../../store/useAuthStore';
import ProductTable from './ProductTable';
import ProductForm from './ProductForm';
import type { Product, ProductFormData } from '../../types';
import axiosInstance from '../../lib/axiosInstance';
import { Plus } from 'lucide-react';
import { toast } from 'react-hot-toast';

const AdminDashboard = () => {
  const { user } = useAuthStore();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Kiểm tra quyền Admin
  if (user?.role !== 'admin') {
    return <div className="text-center py-20 text-xl">Bạn không có quyền truy cập trang Admin.</div>;
  }

  const fetchProducts = async () => {
    try {
      const res = await axiosInstance.get('/products');
      setProducts(res.data.data || []);
    } catch (error) {
      toast.error('Không thể tải danh sách sản phẩm');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setShowForm(true);
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Bạn chắc chắn muốn xóa sản phẩm này?')) return;

    try {
      await axiosInstance.delete(`/products/${id}`);
      toast.success('Xóa sản phẩm thành công');
      fetchProducts();
    } catch (error) {
      toast.error('Không thể xóa sản phẩm');
    }
  };

  const handleFormSubmit = async (data: ProductFormData) => {
    try {
      if (editingProduct) {
        await axiosInstance.put(`/products/${editingProduct.id}`, data);
        toast.success('Cập nhật thành công');
      } else {
        await axiosInstance.post('/products', data);
        toast.success('Thêm sản phẩm thành công');
      }
      fetchProducts();
    } catch (error) {
      toast.error('Có lỗi xảy ra');
    }
  };

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold">Quản lý sản phẩm</h1>
          <p className="text-gray-600">Tổng số: {products.length} sản phẩm</p>
        </div>
        <button
          onClick={() => { setEditingProduct(null); setShowForm(true); }}
          className="flex items-center gap-2 bg-black text-white px-6 py-3 rounded-2xl hover:bg-gray-800"
        >
          <Plus size={20} />
          Thêm sản phẩm mới
        </button>
      </div>

      {loading ? (
        <p>Đang tải...</p>
      ) : (
        <ProductTable 
          products={products} 
          onEdit={handleEdit} 
          onDelete={handleDelete} 
        />
      )}

      {showForm && (
        <ProductForm
          product={editingProduct}
          onSubmit={handleFormSubmit}
          onClose={() => {
            setShowForm(false);
            setEditingProduct(null);
          }}
        />
      )}
    </div>
  );
};

export default AdminDashboard;