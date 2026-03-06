import { useState, useEffect, useCallback } from 'react';

export interface Transaction {
  id: string;
  type: 'income' | 'expense';
  category: string;
  amount: number;
  date: string;
  notes: string;
}

export interface Category {
  id: string;
  name: string;
  type: 'income' | 'expense';
  icon?: string;
}

const DEFAULT_INCOME_CATEGORIES: Category[] = [
  { id: 'salary', name: 'الراتب', type: 'income', icon: '💼' },
  { id: 'freelance', name: 'عمل حر', type: 'income', icon: '💻' },
  { id: 'investment', name: 'استثمارات', type: 'income', icon: '📈' },
  { id: 'bonus', name: 'مكافأة', type: 'income', icon: '🎁' },
  { id: 'other_income', name: 'أخرى', type: 'income', icon: '➕' },
];

const DEFAULT_EXPENSE_CATEGORIES: Category[] = [
  { id: 'food', name: 'الطعام والمشروبات', type: 'expense', icon: '🍔' },
  { id: 'transport', name: 'المواصلات', type: 'expense', icon: '🚗' },
  { id: 'utilities', name: 'الفواتير والخدمات', type: 'expense', icon: '💡' },
  { id: 'entertainment', name: 'الترفيه', type: 'expense', icon: '🎬' },
  { id: 'shopping', name: 'التسوق', type: 'expense', icon: '🛍️' },
  { id: 'health', name: 'الصحة والعناية', type: 'expense', icon: '⚕️' },
  { id: 'education', name: 'التعليم', type: 'expense', icon: '📚' },
  { id: 'other_expense', name: 'أخرى', type: 'expense', icon: '➖' },
];

export const useExpenseTracker = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load data from localStorage on mount
  useEffect(() => {
    const savedTransactions = localStorage.getItem('transactions');
    const savedCategories = localStorage.getItem('categories');

    if (savedTransactions) {
      setTransactions(JSON.parse(savedTransactions));
    }

    if (savedCategories) {
      setCategories(JSON.parse(savedCategories));
    } else {
      const defaultCategories = [...DEFAULT_INCOME_CATEGORIES, ...DEFAULT_EXPENSE_CATEGORIES];
      setCategories(defaultCategories);
      localStorage.setItem('categories', JSON.stringify(defaultCategories));
    }

    setIsLoaded(true);
  }, []);

  // Save transactions to localStorage whenever they change
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('transactions', JSON.stringify(transactions));
    }
  }, [transactions, isLoaded]);

  // Save categories to localStorage whenever they change
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('categories', JSON.stringify(categories));
    }
  }, [categories, isLoaded]);

  const addTransaction = useCallback((transaction: Omit<Transaction, 'id'>) => {
    const newTransaction: Transaction = {
      ...transaction,
      id: Date.now().toString(),
    };
    setTransactions((prev) => [newTransaction, ...prev]);
    return newTransaction;
  }, []);

  const deleteTransaction = useCallback((id: string) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const updateTransaction = useCallback((id: string, updates: Partial<Transaction>) => {
    setTransactions((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...updates } : t))
    );
  }, []);

  const addCategory = useCallback((category: Omit<Category, 'id'>) => {
    const newCategory: Category = {
      ...category,
      id: `custom_${Date.now()}`,
    };
    setCategories((prev) => [...prev, newCategory]);
    return newCategory;
  }, []);

  const deleteCategory = useCallback((id: string) => {
    // Don't allow deleting default categories
    if (!id.startsWith('custom_')) {
      console.warn('Cannot delete default categories');
      return;
    }
    setCategories((prev) => prev.filter((c) => c.id !== id));
  }, []);

  const updateCategory = useCallback((id: string, updates: Partial<Category>) => {
    setCategories((prev) =>
      prev.map((c) => (c.id === id ? { ...c, ...updates } : c))
    );
  }, []);

  const getTransactionsByType = useCallback((type: 'income' | 'expense') => {
    return transactions.filter((t) => t.type === type);
  }, [transactions]);

  const getTotalByType = useCallback((type: 'income' | 'expense') => {
    return getTransactionsByType(type).reduce((sum, t) => sum + t.amount, 0);
  }, [getTransactionsByType]);

  const getBalance = useCallback(() => {
    const income = getTotalByType('income');
    const expense = getTotalByType('expense');
    return income - expense;
  }, [getTotalByType]);

  const getCategoriesByType = useCallback((type: 'income' | 'expense') => {
    return categories.filter((c) => c.type === type);
  }, [categories]);

  const getTransactionsByCategory = useCallback((categoryId: string) => {
    return transactions.filter((t) => t.category === categoryId);
  }, [transactions]);

  const getCategoryById = useCallback((id: string) => {
    return categories.find((c) => c.id === id);
  }, [categories]);

  const exportToCSV = useCallback(() => {
    const headers = ['النوع', 'التصنيف', 'المبلغ', 'التاريخ', 'الملاحظات'];
    const rows = transactions.map((t) => [
      t.type === 'income' ? 'دخل' : 'مصروف',
      getCategoryById(t.category)?.name || t.category,
      t.amount,
      t.date,
      t.notes,
    ]);

    const csv = [headers, ...rows].map((row) => row.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `expense_tracker_${new Date().toISOString().split('T')[0]}.csv`);
    link.click();
  }, [transactions, getCategoryById]);

  const clearAllData = useCallback(() => {
    if (confirm('هل أنت متأكد من حذف جميع البيانات؟ هذا الإجراء لا يمكن التراجع عنه.')) {
      setTransactions([]);
      localStorage.removeItem('transactions');
    }
  }, []);

  return {
    transactions,
    categories,
    isLoaded,
    addTransaction,
    deleteTransaction,
    updateTransaction,
    addCategory,
    deleteCategory,
    updateCategory,
    getTransactionsByType,
    getTotalByType,
    getBalance,
    getCategoriesByType,
    getTransactionsByCategory,
    getCategoryById,
    exportToCSV,
    clearAllData,
  };
};
