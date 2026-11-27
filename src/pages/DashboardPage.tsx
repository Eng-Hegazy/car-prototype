import React, { useState } from 'react';
import { Plus, X } from 'lucide-react';
import { useRebh } from '../context/RebhContext';
import type { PaymentMethod } from '../types/rebh';
import { formatCurrency } from '../utils/format';

export const DashboardPage: React.FC = () => {
  const {
    guestMode,
    cashBalance,
    inventoryValue,
    receivables,
    totalSupplierDebt,
    netWorth,
    activeCarsCount,
    realizedNetProfit,
    totalSalesAmount,
    transactions,
    suppliers,
    cars,
    setCurrentPage,
    openCarDetail,
    recordSupplierPayment,
    collectCustomerPayment,
  } = useRebh();

  const [payModalOpen, setPayModalOpen] = useState(false);
  const [collectModalOpen, setCollectModalOpen] = useState(false);
  const [sellSelectModalOpen, setSellSelectModalOpen] = useState(false);

  // Pay Supplier Form
  const [paySupplierId, setPaySupplierId] = useState(suppliers[0]?.id ?? '');
  const [payAmount, setPayAmount] = useState('100000');
  const [payMethod, setPayMethod] = useState<PaymentMethod>('تحويل بنكي');
  const [payNote, setPayNote] = useState('');

  // Collect Payment Form
  const [collectCustomer, setCollectCustomer] = useState('أحمد عبد العزيز');
  const [collectAmount, setCollectAmount] = useState('50000');
  const [collectNote, setCollectNote] = useState('دفعة مستحقة');

  const readyToSellCars = cars.filter((c) => c.status !== 'مباعة');

  const handlePaySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const amt = Number(payAmount);
    if (!paySupplierId || isNaN(amt) || amt <= 0) return;
    recordSupplierPayment(paySupplierId, amt, payMethod, payNote);
    setPayModalOpen(false);
    setPayNote('');
  };

  const handleCollectSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const amt = Number(collectAmount);
    if (!collectCustomer.trim() || isNaN(amt) || amt <= 0) return;
    collectCustomerPayment(amt, collectCustomer, collectNote);
    setCollectModalOpen(false);
  };

  return (
    <div className="space-y-5">
      {/* Hero Net Worth Equation Card */}
      <section className="bg-gradient-to-l from-[#1E6CEB] to-[#1D4ED8] rounded-2xl p-5 text-white shadow-md">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-lg sm:text-xl font-bold">
            فلوسي فين النهارده؟ (صافي رأس المال في لمحة)
          </h1>
          <span className="px-2.5 py-0.5 rounded-lg bg-white/15 text-xs font-bold">2.0</span>
        </div>

        <div className="flex flex-wrap xl:flex-nowrap items-center justify-between gap-2">
          {/* 1. Cash */}
          <div className="flex-1 min-w-[120px] bg-[#DCFCE7] text-[#0F172A] rounded-xl p-3 text-center shadow-sm">
            <div className="text-xs font-semibold text-slate-700 mb-1">
              كاش في إيدي (الخزائن)
            </div>
            <div className="text-base sm:text-lg font-extrabold text-[#15803D] tabular-nums">
              {formatCurrency(cashBalance, guestMode)}
            </div>
          </div>

          <span className="text-xl font-bold text-white/90 px-1">+</span>

          {/* 2. Inventory */}
          <div className="flex-1 min-w-[140px] bg-[#DCFCE7] text-[#0F172A] rounded-xl p-3 text-center shadow-sm">
            <div className="text-xs font-semibold text-slate-700 mb-1">
              قيمة العربيات اللي واقفة (بالتكلفة)
            </div>
            <div className="text-base sm:text-lg font-extrabold text-[#15803D] tabular-nums">
              {formatCurrency(inventoryValue, guestMode)}
            </div>
          </div>

          <span className="text-xl font-bold text-white/90 px-1">+</span>

          {/* 3. Receivables */}
          <div className="flex-1 min-w-[140px] bg-[#FEE2E2] text-[#0F172A] rounded-xl p-3 text-center shadow-sm">
            <div className="text-xs font-semibold text-slate-700 mb-1">
              الفلوس اللي لينا عند المشترين
            </div>
            <div className="text-base sm:text-lg font-extrabold text-[#B91C1C] tabular-nums">
              {formatCurrency(receivables, guestMode)}
            </div>
          </div>

          <span className="text-xl font-bold text-white/90 px-1">-</span>

          {/* 4. Supplier Debt */}
          <div className="flex-1 min-w-[140px] bg-[#FEE2E2] text-[#0F172A] rounded-xl p-3 text-center shadow-sm">
            <div className="text-xs font-semibold text-slate-700 mb-1">اللي عليّا للموردين</div>
            <div className="text-base sm:text-lg font-extrabold text-[#B91C1C] tabular-nums">
              {formatCurrency(totalSupplierDebt, guestMode)}
            </div>
          </div>

          <span className="text-xl font-bold text-white/90 px-1">=</span>

          {/* 5. Net Worth */}
          <div className="flex-1 min-w-[160px] bg-white text-[#0F172A] rounded-xl p-3 text-center shadow-md">
            <div className="text-xs font-bold text-slate-700 mb-1">صافي رأس مالك النهارده</div>
            <div className="text-lg sm:text-xl font-black text-[#15803D] tabular-nums">
              {formatCurrency(netWorth, guestMode)}
            </div>
          </div>
        </div>
      </section>

      {/* 5 KPI Summary Cards */}
      <section className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
        <div className="bg-white rounded-2xl p-4 border border-slate-200 border-b-4 border-b-[#1E6CEB] shadow-xs text-center">
          <div className="text-xs font-semibold text-slate-500 mb-1.5">السيولة المتاحة</div>
          <div className="text-lg font-extrabold text-slate-900 tabular-nums">
            {formatCurrency(cashBalance, guestMode)}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-4 border border-slate-200 border-b-4 border-b-slate-300 shadow-xs text-center">
          <div className="text-xs font-semibold text-slate-500 mb-1.5">العربيات بالمخزون</div>
          <div className="text-lg font-extrabold text-slate-900 tabular-nums">
            {activeCarsCount} سيارة
          </div>
        </div>

        <div className="bg-white rounded-2xl p-4 border border-slate-200 border-b-4 border-b-[#DC2626] shadow-xs text-center">
          <div className="text-xs font-semibold text-slate-500 mb-1.5">اللي عليّا للموردين</div>
          <div className="text-lg font-extrabold text-[#DC2626] tabular-nums">
            {formatCurrency(totalSupplierDebt, guestMode)}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-4 border border-slate-200 border-b-4 border-b-[#15803D] shadow-xs text-center">
          <div className="text-xs font-semibold text-slate-500 mb-1.5">صافي الربح المحقق</div>
          <div className="text-lg font-extrabold text-[#15803D] tabular-nums">
            {formatCurrency(realizedNetProfit, guestMode)}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-4 border border-slate-200 border-b-4 border-b-[#1E6CEB] shadow-xs text-center col-span-2 sm:col-span-1">
          <div className="text-xs font-semibold text-slate-500 mb-1.5">إجمالي المبيعات</div>
          <div className="text-lg font-extrabold text-slate-900 tabular-nums">
            {formatCurrency(totalSalesAmount, guestMode)}
          </div>
        </div>
      </section>

      {/* 4 Quick Action Buttons */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <button
          onClick={() => setCurrentPage('add-car')}
          className="bg-[#1E6CEB] hover:bg-[#1D4ED8] text-white font-bold py-3.5 px-4 rounded-xl shadow-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
        >
          <Plus className="w-5 h-5" />
          <span>اشتريت عربية</span>
        </button>

        <button
          onClick={() => setPayModalOpen(true)}
          className="bg-[#15803D] hover:bg-[#166534] text-white font-bold py-3.5 px-4 rounded-xl shadow-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
        >
          <Plus className="w-5 h-5" />
          <span>دفعت فلوس</span>
        </button>

        <button
          onClick={() => setCollectModalOpen(true)}
          className="bg-[#DC2626] hover:bg-[#B91C1C] text-white font-bold py-3.5 px-4 rounded-xl shadow-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
        >
          <Plus className="w-5 h-5" />
          <span>قبضت فلوس</span>
        </button>

        <button
          onClick={() => setSellSelectModalOpen(true)}
          className="bg-[#1E6CEB] hover:bg-[#1D4ED8] text-white font-bold py-3.5 px-4 rounded-xl shadow-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
        >
          <Plus className="w-5 h-5" />
          <span>بعت عربية</span>
        </button>
      </section>

      {/* Recent Transactions Table */}
      <section className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
          <h2 className="text-base font-bold text-slate-900">آخر العمليات</h2>
          <button
            onClick={() => setCurrentPage('expenses-sales')}
            className="text-xs font-semibold text-[#1E6CEB] hover:underline cursor-pointer"
          >
            عرض السجل الكامل
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-right">
            <thead className="bg-slate-50 text-slate-500 text-xs font-bold">
              <tr>
                <th className="py-3 px-4">نوع العمليات</th>
                <th className="py-3 px-4">التفصيل</th>
                <th className="py-3 px-4">التاريخ</th>
                <th className="py-3 px-4">المبلغ</th>
                <th className="py-3 px-4">الحالة</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {transactions.slice(0, 8).map((tx) => (
                <tr key={tx.id} className="hover:bg-slate-50/70 transition-colors">
                  <td className="py-3.5 px-4 font-bold text-slate-800">{tx.type}</td>
                  <td className="py-3.5 px-4 text-slate-600">{tx.detail}</td>
                  <td className="py-3.5 px-4 text-slate-500 tabular-nums">{tx.date}</td>
                  <td className="py-3.5 px-4 font-bold text-slate-900 tabular-nums">
                    {formatCurrency(tx.amount, guestMode)}
                  </td>
                  <td className="py-3.5 px-4">
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${
                        tx.status === 'مسددة'
                          ? 'bg-[#DCFCE7] text-[#15803D]'
                          : 'bg-[#DBEAFE] text-[#1E6CEB]'
                      }`}
                    >
                      {tx.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Modal: Pay Supplier */}
      {payModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-slate-900">تسجيل دفعة فلوس لمورد</h3>
              <button
                onClick={() => setPayModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handlePaySubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">المورد</label>
                <select
                  value={paySupplierId}
                  onChange={(e) => setPaySupplierId(e.target.value)}
                  className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm bg-white"
                >
                  {suppliers.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  المبلغ (ج.م)
                </label>
                <input
                  type="number"
                  min="1"
                  required
                  value={payAmount}
                  onChange={(e) => setPayAmount(e.target.value)}
                  className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm tabular-nums"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">طريقة الدفع</label>
                <div className="flex gap-2">
                  {(['تحويل بنكي', 'نقدي', 'شيك'] as PaymentMethod[]).map((m) => (
                    <button
                      type="button"
                      key={m}
                      onClick={() => setPayMethod(m)}
                      className={`flex-1 py-2 rounded-xl text-xs font-bold border cursor-pointer ${
                        payMethod === m
                          ? 'bg-[#1E6CEB] text-white border-[#1E6CEB]'
                          : 'bg-slate-50 text-slate-700 border-slate-200'
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">ملاحظة</label>
                <input
                  type="text"
                  value={payNote}
                  onChange={(e) => setPayNote(e.target.value)}
                  placeholder="مثال: سداد جزء من الحساب"
                  className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm"
                />
              </div>
              <div className="flex gap-2 pt-2">
                <button
                  type="submit"
                  className="flex-1 bg-[#15803D] hover:bg-[#166534] text-white font-bold py-2.5 rounded-xl cursor-pointer"
                >
                  تأكيد الدفع
                </button>
                <button
                  type="button"
                  onClick={() => setPayModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl bg-slate-100 text-slate-700 font-semibold cursor-pointer"
                >
                  إلغاء
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Collect Money */}
      {collectModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-slate-900">تسجيل تحصيل فلوس (قبض)</h3>
              <button
                onClick={() => setCollectModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleCollectSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  اسم العميل / المشتري
                </label>
                <input
                  type="text"
                  required
                  value={collectCustomer}
                  onChange={(e) => setCollectCustomer(e.target.value)}
                  className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  المبلغ المحصّل (ج.م)
                </label>
                <input
                  type="number"
                  min="1"
                  required
                  value={collectAmount}
                  onChange={(e) => setCollectAmount(e.target.value)}
                  className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm tabular-nums"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">البيان</label>
                <input
                  type="text"
                  value={collectNote}
                  onChange={(e) => setCollectNote(e.target.value)}
                  className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm"
                />
              </div>
              <div className="flex gap-2 pt-2">
                <button
                  type="submit"
                  className="flex-1 bg-[#DC2626] hover:bg-[#B91C1C] text-white font-bold py-2.5 rounded-xl cursor-pointer"
                >
                  تأكيد التحصيل
                </button>
                <button
                  type="button"
                  onClick={() => setCollectModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl bg-slate-100 text-slate-700 font-semibold cursor-pointer"
                >
                  إلغاء
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Select Car to Sell */}
      {sellSelectModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-slate-900">
                اختر السيارة لفتح الحاسبة الذكية وإتمام البيع
              </h3>
              <button
                onClick={() => setSellSelectModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-2 max-h-80 overflow-y-auto">
              {readyToSellCars.map((car) => (
                <button
                  key={car.id}
                  onClick={() => {
                    setSellSelectModalOpen(false);
                    openCarDetail(car.id);
                  }}
                  className="w-full flex items-center justify-between p-3.5 rounded-xl border border-slate-200 hover:border-[#1E6CEB] hover:bg-blue-50/50 transition-all text-right cursor-pointer"
                >
                  <div>
                    <div className="font-bold text-slate-900">
                      {car.brand} {car.model} {car.year}
                    </div>
                    <div className="text-xs text-slate-500">
                      الحالة: {car.status} • شاسيه: {car.chassisNumber}
                    </div>
                  </div>
                  <div className="text-sm font-extrabold text-[#1E6CEB] tabular-nums">
                    {formatCurrency(car.askingPrice, guestMode)}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
