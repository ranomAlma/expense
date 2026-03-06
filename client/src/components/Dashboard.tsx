import { Transaction } from '@/hooks/useExpenseTracker';
import { TrendingDown, TrendingUp, Wallet } from 'lucide-react';

interface DashboardProps {
  transactions: Transaction[];
  totalIncome: number;
  totalExpense: number;
  balance: number;
}

export default function Dashboard({
  transactions,
  totalIncome,
  totalExpense,
  balance,
}: DashboardProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('ar-SA', {
      style: 'currency',
      currency: 'SAR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const transactionCount = transactions.length;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {/* Total Income Card */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-gray-600 text-sm font-medium">إجمالي الدخل</h3>
          <div className="bg-green-100 rounded-lg p-2">
            <TrendingUp className="w-5 h-5 text-green-600" />
          </div>
        </div>
        <p className="text-2xl font-bold text-gray-900">{formatCurrency(totalIncome)}</p>
        <p className="text-xs text-gray-500 mt-2">
          {transactions.filter((t) => t.type === 'income').length} عملية
        </p>
      </div>

      {/* Total Expense Card */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-gray-600 text-sm font-medium">إجمالي المصاريف</h3>
          <div className="bg-red-100 rounded-lg p-2">
            <TrendingDown className="w-5 h-5 text-red-600" />
          </div>
        </div>
        <p className="text-2xl font-bold text-gray-900">{formatCurrency(totalExpense)}</p>
        <p className="text-xs text-gray-500 mt-2">
          {transactions.filter((t) => t.type === 'expense').length} عملية
        </p>
      </div>

      {/* Balance Card */}
      <div
        className={`rounded-lg shadow-sm border p-6 hover:shadow-md transition-shadow ${
          balance >= 0
            ? 'bg-green-50 border-green-200'
            : 'bg-red-50 border-red-200'
        }`}
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className={`text-sm font-medium ${balance >= 0 ? 'text-green-700' : 'text-red-700'}`}>
            الرصيد الحالي
          </h3>
          <div className={`rounded-lg p-2 ${balance >= 0 ? 'bg-green-100' : 'bg-red-100'}`}>
            <Wallet className={`w-5 h-5 ${balance >= 0 ? 'text-green-600' : 'text-red-600'}`} />
          </div>
        </div>
        <p className={`text-2xl font-bold ${balance >= 0 ? 'text-green-900' : 'text-red-900'}`}>
          {formatCurrency(balance)}
        </p>
        <p className={`text-xs mt-2 ${balance >= 0 ? 'text-green-600' : 'text-red-600'}`}>
          {balance >= 0 ? 'رصيد موجب' : 'رصيد سالب'}
        </p>
      </div>

      {/* Total Transactions Card */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-gray-600 text-sm font-medium">إجمالي العمليات</h3>
          <div className="bg-blue-100 rounded-lg p-2">
            <Wallet className="w-5 h-5 text-blue-600" />
          </div>
        </div>
        <p className="text-2xl font-bold text-gray-900">{transactionCount}</p>
        <p className="text-xs text-gray-500 mt-2">عملية محفوظة</p>
      </div>
    </div>
  );
}
