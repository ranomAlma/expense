import { useState, useEffect } from 'react';
import { Toaster } from '@/components/ui/sonner';
import { TooltipProvider } from '@/components/ui/tooltip';
import { ThemeProvider } from './contexts/ThemeContext';
import ErrorBoundary from './components/ErrorBoundary';
import { useExpenseTracker } from '@/hooks/useExpenseTracker';
import Dashboard from '@/components/Dashboard';
import TransactionForm from '@/components/TransactionForm';
import TransactionTable from '@/components/TransactionTable';
import Charts from '@/components/Charts';
import CategoryManager from '@/components/CategoryManager';
import { Download, Settings } from 'lucide-react';
import { Button } from '@/components/ui/button';

function App() {
  const {
    transactions,
    categories,
    isLoaded,
    addTransaction,
    deleteTransaction,
    addCategory,
    deleteCategory,
    getTotalByType,
    getBalance,
    exportToCSV,
    clearAllData,
  } = useExpenseTracker();

  const [activeTab, setActiveTab] = useState<'overview' | 'transactions' | 'charts' | 'settings'>(
    'overview'
  );
  const [filterType, setFilterType] = useState<'all' | 'income' | 'expense'>('all');

  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
          <p className="text-gray-600 font-medium">جاري تحميل البيانات...</p>
        </div>
      </div>
    );
  }

  const totalIncome = getTotalByType('income');
  const totalExpense = getTotalByType('expense');
  const balance = getBalance();

  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
            {/* Header */}
            <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900">مدير الدخل والمصاريف</h1>
                    <p className="text-gray-600 text-sm mt-1">إدارة أموالك بسهولة وكفاءة</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Button
                      onClick={exportToCSV}
                      className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium transition"
                    >
                      <Download className="w-4 h-4" />
                      تصدير
                    </Button>
                  </div>
                </div>
              </div>
            </header>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
              {/* Tabs */}
              <div className="flex gap-2 mb-8 border-b border-gray-200 overflow-x-auto">
                <button
                  onClick={() => setActiveTab('overview')}
                  className={`px-6 py-3 font-medium border-b-2 transition whitespace-nowrap ${
                    activeTab === 'overview'
                      ? 'border-blue-600 text-blue-600'
                      : 'border-transparent text-gray-600 hover:text-gray-900'
                  }`}
                >
                  نظرة عامة
                </button>
                <button
                  onClick={() => setActiveTab('transactions')}
                  className={`px-6 py-3 font-medium border-b-2 transition whitespace-nowrap ${
                    activeTab === 'transactions'
                      ? 'border-blue-600 text-blue-600'
                      : 'border-transparent text-gray-600 hover:text-gray-900'
                  }`}
                >
                  العمليات
                </button>
                <button
                  onClick={() => setActiveTab('charts')}
                  className={`px-6 py-3 font-medium border-b-2 transition whitespace-nowrap ${
                    activeTab === 'charts'
                      ? 'border-blue-600 text-blue-600'
                      : 'border-transparent text-gray-600 hover:text-gray-900'
                  }`}
                >
                  الرسوم البيانية
                </button>
                <button
                  onClick={() => setActiveTab('settings')}
                  className={`px-6 py-3 font-medium border-b-2 transition whitespace-nowrap flex items-center gap-2 ${
                    activeTab === 'settings'
                      ? 'border-blue-600 text-blue-600'
                      : 'border-transparent text-gray-600 hover:text-gray-900'
                  }`}
                >
                  <Settings className="w-4 h-4" />
                  الإعدادات
                </button>
              </div>

              {/* Overview Tab */}
              {activeTab === 'overview' && (
                <div>
                  <Dashboard
                    transactions={transactions}
                    totalIncome={totalIncome}
                    totalExpense={totalExpense}
                    balance={balance}
                  />
                  <TransactionForm
                    categories={categories}
                    onSubmit={(data) => addTransaction(data)}
                  />
                </div>
              )}

              {/* Transactions Tab */}
              {activeTab === 'transactions' && (
                <div>
                  <div className="mb-6 flex gap-3">
                    <button
                      onClick={() => setFilterType('all')}
                      className={`px-4 py-2 rounded-lg font-medium transition ${
                        filterType === 'all'
                          ? 'bg-blue-600 text-white'
                          : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
                      }`}
                    >
                      الكل
                    </button>
                    <button
                      onClick={() => setFilterType('income')}
                      className={`px-4 py-2 rounded-lg font-medium transition ${
                        filterType === 'income'
                          ? 'bg-green-600 text-white'
                          : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
                      }`}
                    >
                      الدخل
                    </button>
                    <button
                      onClick={() => setFilterType('expense')}
                      className={`px-4 py-2 rounded-lg font-medium transition ${
                        filterType === 'expense'
                          ? 'bg-red-600 text-white'
                          : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
                      }`}
                    >
                      المصاريف
                    </button>
                  </div>
                  <TransactionTable
                    transactions={transactions}
                    categories={categories}
                    filterType={filterType}
                    onDelete={deleteTransaction}
                  />
                </div>
              )}

              {/* Charts Tab */}
              {activeTab === 'charts' && (
                <Charts transactions={transactions} categories={categories} />
              )}

              {/* Settings Tab */}
              {activeTab === 'settings' && (
                <div className="space-y-8">
                  <CategoryManager
                    categories={categories}
                    onAddCategory={addCategory}
                    onDeleteCategory={deleteCategory}
                  />

                  {/* Danger Zone */}
                  <div className="bg-white rounded-lg shadow-sm border border-red-200 p-6">
                    <h2 className="text-xl font-bold text-red-900 mb-4">منطقة الخطر</h2>
                    <p className="text-gray-600 mb-4">
                      هذه الإجراءات لا يمكن التراجع عنها. يرجى التأكد قبل المتابعة.
                    </p>
                    <Button
                      onClick={clearAllData}
                      className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg font-medium transition"
                    >
                      حذف جميع البيانات
                    </Button>
                  </div>
                </div>
              )}
            </main>

            {/* Footer */}
            <footer className="bg-white border-t border-gray-200 mt-12">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                <p className="text-center text-gray-600 text-sm">
                  © 2026 مدير الدخل والمصاريف. جميع البيانات محفوظة محلياً على جهازك.
                </p>
              </div>
            </footer>
          </div>
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
