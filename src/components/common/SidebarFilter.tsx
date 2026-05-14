// src/components/common/SidebarFilter.tsx

interface SidebarFilterProps {
  selectedCategories: number[];
  setSelectedCategories: (cats: number[]) => void;
  priceRange: [number, number];
  setPriceRange: (range: [number, number]) => void;
  searchTerm: string;
  setSearchTerm: (term: string) => void;
}

const categoriesList = [
  { id: 1, name: 'Điện thoại' },
  { id: 2, name: 'Laptop' },
  { id: 3, name: 'Thời trang' },
  { id: 4, name: 'Phụ kiện' },
];

const SidebarFilter = ({
  selectedCategories,
  setSelectedCategories,
  priceRange,
  setPriceRange,
  searchTerm,
  setSearchTerm,
}: SidebarFilterProps) => {
  const toggleCategory = (id: number) => {
    if (selectedCategories.includes(id)) {
      setSelectedCategories(selectedCategories.filter(c => c !== id));
    } else {
      setSelectedCategories([...selectedCategories, id]);
    }
  };

  return (
    <div className="bg-white border rounded-2xl p-6 sticky top-20">
      <h3 className="font-semibold text-lg mb-6">Bộ lọc</h3>

      {/* Tìm kiếm */}
      <div className="mb-8">
        <input
          type="text"
          placeholder="Tìm sản phẩm..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full border rounded-xl px-4 py-3 focus:outline-none"
        />
      </div>

      {/* Danh mục */}
      <div className="mb-8">
        <h4 className="font-medium mb-3">Danh mục</h4>
        <div className="space-y-3">
          {categoriesList.map(cat => (
            <label key={cat.id} className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={selectedCategories.includes(cat.id)}
                onChange={() => toggleCategory(cat.id)}
              />
              {cat.name}
            </label>
          ))}
        </div>
      </div>

      {/* Khoảng giá */}
      <div>
        <h4 className="font-medium mb-4">Khoảng giá</h4>
        <div className="flex gap-3 items-center">
          <input
            type="number"
            value={priceRange[0]}
            onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
            className="border rounded-xl px-3 py-2 w-full"
            placeholder="Từ"
          />
          <span className="text-gray-400">-</span>
          <input
            type="number"
            value={priceRange[1]}
            onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
            className="border rounded-xl px-3 py-2 w-full"
            placeholder="Đến"
          />
        </div>
      </div>
    </div>
  );
};

export default SidebarFilter;