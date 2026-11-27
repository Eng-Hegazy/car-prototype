import React, { useState } from 'react';
import { Plus, X } from 'lucide-react';
import { useRebh } from '../context/RebhContext';
import type { GeneralExpense } from '../types/rebh';
import { formatCurrency } from '../utils/format';

export const ExpensesSalesPage: React.FC = () => {
  const { expenses, cars, guestMode, recordExpense, totalSalesAmount, openCarDetail } = useRebh();
  const [tab, setTab] = useState<'expenses' | 'sales'>('expenses');
  const [modalOpen, setModalOpen] = useState(false);

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<GeneralExpense['category']>('صيانة عامة');
  const [amount, setAmount] = useState('2500');

  const soldCars = cars.filter((c) => c.status === 'مباعة');
  const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const amt = Number(amount);
    if (!title.trim() || isNaN(amt) || amt <= 0) return;
    recordExpense(title.trim(), category, amt);
    setTitle('');
    setAmount('2500');
    setModalOpen(false);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-extrabold text-slate-900">المصروفات والمبيعات</h1>
        <button
          onClick={() => setModalOpen(true)}
          className="bg-[#1E6CEB] hover:bg-[#1D4ED8] text-white font-bold px-4 py-2.5 rounded-xl text-sm flex items-center gap-2 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>تسجيل مصروف عام</span>
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-white rounded-2xl p-5 border border-slate-200 border-b-4 border-b-[#1E6CEB] shadow-xs flex items-center justify-between">
          <span className="text-sm font-bold text-slate-600">إجمالي المبيعات المعتمدة</span>
          <span className="text-2xl font-black text-[#1E6CEB] tabular-nums">
            {formatCurrency(totalSalesAmount, guestMode)}
          </span>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-slate-200 border-b-4 border-b-[#DC2626] shadow-xs flex items-center justify-between">
          <span className="text-sm font-bold text-slate-600">إجمالي المصروفات العامة</span>
          <span className="text-2xl font-black text-[#DC2626] tabular-nums">
            {formatCurrency(totalExpenses, guestMode)}
          </span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2">
        <button
          onClick={() => setTab('expenses')}
          className={`px-5 py-2 rounded-xl text-sm font-bold cursor-pointer ${
            tab === 'expenses'
              ? 'bg-[#1E6CEB] text-white'
              : 'bg-white text-slate-700 border border-slate-200'
          }`}
        >
          المصروفات العامة ({expenses.length})
        </button>
        <button
          onClick={() => setTab('sales')}
          className={`px-5 py-2 rounded-xl text-sm font-bold cursor-pointer ${
            tab === 'sales'
              ? 'bg-[#1E6CEB] text-white'
              : 'bg-white text-slate-700 border border-slate-200'
          }`}
        >
          سجل السيارات المباعة ({soldCars.length})
        </button>
      </div>

      {/* Tables */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        {tab === 'expenses' ? (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-right">
              <thead className="bg-slate-50 text-slate-600 text-xs font-bold">
                <tr>
                  <th className="py-3.5 px-4">البند</th>
                  <th className="py-3.5 px-4">التصنيف</th>
                  <th className="py-3.5 px-4">التاريخ</th>
                  <th className="py-3.5 px-4">المبلغ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {expenses.map((exp) => (
                  <tr key={exp.id} className="hover:bg-slate-50/70">
                    <td className="py-3.5 px-4 font-bold text-slate-900">{exp.title}</td>
                    <td className="py-3.5 px-4">
                      <span className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-bold">
                        {exp.category}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-slate-500 tabular-nums">{exp.date}</td>
                    <td className="py-3.5 px-4 font-extrabold text-[#DC2626] tabular-nums">
                      {formatCurrency(exp.amount, guestMode)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-right">
              <thead className="bg-slate-50 text-slate-600 text-xs font-bold">
                <tr>
                  <th className="py-3.5 px-4">السيارة</th>
                  <th className="py-3.5 px-4">المشتري</th>
                  <th className="py-3.5 px-4">تاريخ البيع</th>
                  <th className="py-3.5 px-4">سعر البيع</th>
                  <th className="py-3.5 px-4">إجراء</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {soldCars.map((car) => (
                  <tr key={car.id} className="hover:bg-slate-50/70">
                    <td className="py-3.5 px-4 font-bold text-slate-900">
                      {car.brand} {car.model} {car.year}
                    </td>
                    <td className="py-3.5 px-4 text-slate-600">{car.buyerName ?? 'عميل نقدي'}</td>
                    <td className="py-3.5 px-4 text-slate-500 tabular-nums">{car.soldDate}</td>
                    <td className="py-3.5 px-4 font-extrabold text-[#15803D] tabular-nums">
                      {formatCurrency(car.soldPrice ?? car.askingPrice, guestMode)}
                    </td>
                    <td className="py-3.5 px-4">
                      <button
                        onClick={() => openCarDetail(car.id)}
                        className="text-xs font-bold text-[#1E6CEB] hover:underline cursor-pointer"
                      >
                        عرض الملف
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Add Expense Modal */}
      {modalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-slate-900">تسجيل مصروف عام جديد</h3>
              <button
                onClick={() => setModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">بيان المصروف</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="مثال: فاتورة كهرباء المعرض"
                  className="w-full border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">التصنيف</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as GeneralExpense['category'])}
                  className="w-full border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm bg-white"
                >
                  <option value="إيجار">إيجار</option>
                  <option value="رواتب">رواتب</option>
                  <option value="كهرباء ومرافق">كهرباء ومرافق</option>
                  <option value="ضيافة وتسويق">ضيافة وتسويق</option>
                  <option value="صيانة عامة">صيانة عامة</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">المبلغ (ج.م)</label>
                <input
                  type="number"
                  min="1"
                  required
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm font-bold tabular-nums"
                />
              </div>
              <div className="flex gap-2 pt-2">
                <button
                  type="submit"
                  className="flex-1 bg-[#1E6CEB] hover:bg-[#1D4ED8] text-white font-bold py-2.5 rounded-xl cursor-pointer"
                >
                  حفظ المصروف
                </button>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl bg-slate-100 text-slate-700 font-semibold cursor-pointer"
                >
                  إلغاء
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
