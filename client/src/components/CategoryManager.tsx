import { useState } from 'react';
import { Category } from '@/hooks/useExpenseTracker';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Plus, Trash2, X } from 'lucide-react';

interface CategoryManagerProps {
  categories: Category[];
  onAddCategory: (category: Omit<Category, 'id'>) => void;
  onDeleteCategory: (id: string) => void;
}

export default function CategoryManager({
  categories,
  onAddCategory,
  onDeleteCategory,
}: CategoryManagerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [newCategoryType, setNewCategoryType] = useState<'income' | 'expense'>('expense');
  const [newCategoryIcon, setNewCategoryIcon] = useState('➕');

  const handleAddCategory = (e: React.FormEvent) => {
    e.preventDefault();

    if (!newCategoryName.trim()) {
      alert('يرجى إدخال اسم التصنيف');
      return;
    }

    onAddCategory({
      name: newCategoryName,
      type: newCategoryType,
      icon: newCategoryIcon,
    });

    // Reset form
    setNewCategoryName('');
    setNewCategoryType('expense');
    setNewCategoryIcon('➕');
  };

  const incomeCats = categories.filter((c) => c.type === 'income');
  const expenseCats = categories.filter((c) => c.type === 'expense');

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-900">إدارة التصنيفات</h2>
        <Button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition"
        >
          {isOpen ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
          {isOpen ? 'إغلاق' : 'إضافة تصنيف'}
        </Button>
      </div>

      {/* Add Category Form */}
      {isOpen && (
        <form onSubmit={handleAddCategory} className="mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                الاسم <span className="text-red-500">*</span>
              </label>
              <Input
                type="text"
                value={newCategoryName}
                onChange={(e) => setNewCategoryName(e.target.value)}
                placeholder="أدخل اسم التصنيف"
                className="w-full"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                النوع <span className="text-red-500">*</span>
              </label>
              <select
                value={newCategoryType}
                onChange={(e) => setNewCategoryType(e.target.value as 'income' | 'expense')}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
              >
                <option value="expense">مصروف</option>
                <option value="income">دخل</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                الأيقونة
              </label>
              <Input
                type="text"
                value={newCategoryIcon}
                onChange={(e) => setNewCategoryIcon(e.target.value)}
                placeholder="اختر أيقونة"
                className="w-full text-center"
                maxLength={2}
              />
            </div>

            <div className="flex items-end">
              <Button
                type="submit"
                className="w-full bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium transition"
              >
                إضافة
              </Button>
            </div>
          </div>
        </form>
      )}

      {/* Categories List */}
      <div className="space-y-6">
        {/* Income Categories */}
        {incomeCats.length > 0 && (
          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-3">تصنيفات الدخل</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {incomeCats.map((cat) => (
                <div
                  key={cat.id}
                  className="flex items-center justify-between p-3 bg-green-50 border border-green-200 rounded-lg"
                >
                  <span className="text-sm font-medium text-gray-900">
                    {cat.icon} {cat.name}
                  </span>
                  {cat.id.startsWith('custom_') && (
                    <Button
                      onClick={() => {
                        if (confirm(`هل تريد حذف التصنيف "${cat.name}"؟`)) {
                          onDeleteCategory(cat.id);
                        }
                      }}
                      variant="ghost"
                      size="sm"
                      className="text-red-600 hover:bg-red-100 hover:text-red-700"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Expense Categories */}
        {expenseCats.length > 0 && (
          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-3">تصنيفات المصاريف</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {expenseCats.map((cat) => (
                <div
                  key={cat.id}
                  className="flex items-center justify-between p-3 bg-red-50 border border-red-200 rounded-lg"
                >
                  <span className="text-sm font-medium text-gray-900">
                    {cat.icon} {cat.name}
                  </span>
                  {cat.id.startsWith('custom_') && (
                    <Button
                      onClick={() => {
                        if (confirm(`هل تريد حذف التصنيف "${cat.name}"؟`)) {
                          onDeleteCategory(cat.id);
                        }
                      }}
                      variant="ghost"
                      size="sm"
                      className="text-red-600 hover:bg-red-100 hover:text-red-700"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
