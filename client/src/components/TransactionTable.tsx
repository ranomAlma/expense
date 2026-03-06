import { Transaction, Category } from '@/hooks/useExpenseTracker';
import { Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface TransactionTableProps {
  transactions: Transaction[];
  categories: Category[];
  filterType?: 'income' | 'expense' | 'all';
  onDelete: (id: string) => void;
}

export default function TransactionTable({
  transactions,
  categories,
  filterType = 'all',
  onDelete,
}: TransactionTableProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('ar-SA', {
      style: 'currency',
      currency: 'SAR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('ar-SA', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(date);
  };

  const getCategoryName = (categoryId: string) => {
    const category = categories.find((c) => c.id === categoryId);
    return category ? `${category.icon} ${category.name}` : categoryId;
  };

  const filteredTransactions =
    filterType === 'all'
      ? transactions
      : transactions.filter((t) => t.type === filterType);

  if (filteredTransactions.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center">
        <p className="text-gray-500 text-lg">لا توجد عمليات لعرضها</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-right text-xs font-semibold text-gray-700">النوع</th>
              <th className="px-6 py-3 text-right text-xs font-semibold text-gray-700">
                التصنيف
              </th>
              <th className="px-6 py-3 text-right text-xs font-semibold text-gray-700">المبلغ</th>
              <th className="px-6 py-3 text-right text-xs font-semibold text-gray-700">التاريخ</th>
              <th className="px-6 py-3 text-right text-xs font-semibold text-gray-700">
                الملاحظات
              </th>
              <th className="px-6 py-3 text-right text-xs font-semibold text-gray-700">الإجراء</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {filteredTransactions.map((transaction) => (
              <tr
                key={transaction.id}
                className="hover:bg-gray-50 transition-colors"
              >
                <td className="px-6 py-4">
                  <span
                    className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${
                      transaction.type === 'income'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-red-100 text-red-800'
                    }`}
                  >
                    {transaction.type === 'income' ? 'دخل' : 'مصروف'}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-gray-900">
                  {getCategoryName(transaction.category)}
                </td>
                <td
                  className={`px-6 py-4 text-sm font-semibold ${
                    transaction.type === 'income' ? 'text-green-600' : 'text-red-600'
                  }`}
                >
                  {transaction.type === 'income' ? '+' : '-'}
                  {formatCurrency(transaction.amount)}
                </td>
                <td className="px-6 py-4 text-sm text-gray-700">
                  {formatDate(transaction.date)}
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">
                  {transaction.notes || '-'}
                </td>
                <td className="px-6 py-4">
                  <Button
                    onClick={() => {
                      if (confirm('هل أنت متأكد من حذف هذه العملية؟')) {
                        onDelete(transaction.id);
                      }
                    }}
                    variant="ghost"
                    size="sm"
                    className="text-red-600 hover:bg-red-50 hover:text-red-700"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
