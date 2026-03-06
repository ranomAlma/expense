import { Transaction, Category } from '@/hooks/useExpenseTracker';
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

interface ChartsProps {
  transactions: Transaction[];
  categories: Category[];
}

export default function Charts({ transactions, categories }: ChartsProps) {
  const COLORS = ['#10B981', '#3B82F6', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899', '#14B8A6', '#F97316'];

  // Prepare data for expense pie chart
  const expenseByCategory = transactions
    .filter((t) => t.type === 'expense')
    .reduce(
      (acc, t) => {
        const existing = acc.find((item) => item.categoryId === t.category);
        if (existing) {
          existing.value += t.amount;
        } else {
          const category = categories.find((c) => c.id === t.category);
          acc.push({
            categoryId: t.category,
            name: category?.name || t.category,
            value: t.amount,
          });
        }
        return acc;
      },
      [] as Array<{ categoryId: string; name: string; value: number }>
    );

  // Prepare data for income pie chart
  const incomeByCategory = transactions
    .filter((t) => t.type === 'income')
    .reduce(
      (acc, t) => {
        const existing = acc.find((item) => item.categoryId === t.category);
        if (existing) {
          existing.value += t.amount;
        } else {
          const category = categories.find((c) => c.id === t.category);
          acc.push({
            categoryId: t.category,
            name: category?.name || t.category,
            value: t.amount,
          });
        }
        return acc;
      },
      [] as Array<{ categoryId: string; name: string; value: number }>
    );

  // Prepare data for monthly trend
  const monthlyData = transactions.reduce(
    (acc, t) => {
      const date = new Date(t.date);
      const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;

      const existing = acc.find((item) => item.month === monthKey);
      if (existing) {
        if (t.type === 'income') {
          existing.income += t.amount;
        } else {
          existing.expense += t.amount;
        }
      } else {
        acc.push({
          month: monthKey,
          income: t.type === 'income' ? t.amount : 0,
          expense: t.type === 'expense' ? t.amount : 0,
        });
      }
      return acc;
    },
    [] as Array<{ month: string; income: number; expense: number }>
  );

  // Sort monthly data
  monthlyData.sort((a, b) => a.month.localeCompare(b.month));

  // Format month label
  const formatMonthLabel = (monthKey: string) => {
    const [year, month] = monthKey.split('-');
    const date = new Date(parseInt(year), parseInt(month) - 1);
    return new Intl.DateTimeFormat('ar-SA', {
      month: 'short',
      year: '2-digit',
    }).format(date);
  };

  return (
    <div className="space-y-8">
      {/* Monthly Trend */}
      {monthlyData.length > 0 && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-6">الاتجاه الشهري</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis
                dataKey="month"
                tickFormatter={formatMonthLabel}
                tick={{ fill: '#6B7280', fontSize: 12 }}
              />
              <YAxis tick={{ fill: '#6B7280', fontSize: 12 }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#FFFFFF',
                  border: '1px solid #E5E7EB',
                  borderRadius: '8px',
                }}
              />
              <Legend />
              <Bar dataKey="income" fill="#10B981" name="الدخل" />
              <Bar dataKey="expense" fill="#EF4444" name="المصاريف" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Expense Distribution */}
        {expenseByCategory.length > 0 && (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-6">توزيع المصاريف</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={expenseByCategory}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {expenseByCategory.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => `${value}`} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        )}

        {/* Income Distribution */}
        {incomeByCategory.length > 0 && (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-6">توزيع الدخل</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={incomeByCategory}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {incomeByCategory.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => `${value}`} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>

      {/* Empty State */}
      {expenseByCategory.length === 0 && incomeByCategory.length === 0 && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center">
          <p className="text-gray-500 text-lg">لا توجد بيانات كافية لعرض الرسوم البيانية</p>
          <p className="text-gray-400 text-sm mt-2">أضف بعض العمليات لرؤية الرسوم البيانية</p>
        </div>
      )}
    </div>
  );
}
