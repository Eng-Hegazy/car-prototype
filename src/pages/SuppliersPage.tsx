import React, { useState } from 'react';
import { FileDown, MessageCircle, Plus, Printer, UserPlus, X } from 'lucide-react';
import { useRebh } from '../context/RebhContext';
import type { PaymentMethod } from '../types/rebh';
import { formatCurrency, getSupplierTotals } from '../utils/format';

export const SuppliersPage: React.FC = () => {
  const {
    suppliers,
    selectedSupplierId,
    setSelectedSupplierId,
    guestMode,
    recordSupplierPayment,
    addSupplier,
    showToast,
  } = useRebh();

  const supplier = suppliers.find((s) => s.id === selectedSupplierId) ?? suppliers[0];
  const { totalPurchases, totalPaid, remaining } = getSupplierTotals(supplier);

  const [paymentModalOpen, setPaymentModalOpen] = useState(false);
  const [newSupplierModalOpen, setNewSupplierModalOpen] = useState(false);

  const [payAmount, setPayAmount] = useState('250000');
  const [payMethod, setPayMethod] = useState<PaymentMethod>('تحويل بنكي');
  const [payNote, setPayNote] = useState('دفعة سداد للمورد');

  const [supName, setSupName] = useState('');
  const [supPhone, setSupPhone] = useState('');

  // Calculate running balance per entry
  let runningBalance = supplier.openingPurchases - supplier.openingPayments;
  const rowsWithBalance = supplier.entries.map((entry) => {
    runningBalance += entry.purchaseAmount - entry.paymentAmount;
    return { ...entry, balanceAfter: runningBalance };
  });

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const amt = Number(payAmount);
    if (isNaN(amt) || amt <= 0) return;
    recordSupplierPayment(supplier.id, amt, payMethod, payNote);
    setPaymentModalOpen(false);
  };

  const handleAddSupplier = (e: React.FormEvent) => {
    e.preventDefault();
    if (!supName.trim()) return;
    addSupplier(supName.trim(), supPhone.trim() || '01000000000');
    setSupName('');
    setSupPhone('');
    setNewSupplierModalOpen(false);
  };

  const handleWhatsAppShare = () => {
    showToast(`تم تجهيز ملخص كشف حساب "${supplier.name}" لإرساله عبر واتساب`, 'info');
  };

  return (
    <div className="space-y-5">
      {/* Page Title & Supplier Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-extrabold text-slate-900">ملف المورد وكشف الحساب</h1>

        <div className="flex flex-wrap items-center gap-2 no-print">
          {suppliers.map((s) => (
            <button
              key={s.id}
              onClick={() => setSelectedSupplierId(s.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                s.id === supplier.id
                  ? 'bg-[#1E6CEB] text-white shadow-sm'
                  : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              {s.name}
            </button>
          ))}
          <button
            onClick={() => setNewSupplierModalOpen(true)}
            className="px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-800 text-white hover:bg-slate-900 flex items-center gap-1.5 cursor-pointer"
          >
            <UserPlus className="w-4 h-4" />
            <span>مورد جديد</span>
          </button>
        </div>
      </div>

      {/* Supplier Header Card */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900">{supplier.name}</h2>
          <p className="text-sm text-slate-600 mt-1 tabular-nums">تليفون: {supplier.phone}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 no-print">
          <button
            onClick={() => window.print()}
            className="px-4 py-2 rounded-xl bg-slate-500 hover:bg-slate-600 text-white text-sm font-bold flex items-center gap-2 cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>طباعة</span>
          </button>
          <button
            onClick={() => showToast('تم تصدير كشف الحساب بصيغة PDF بنجاح')}
            className="px-4 py-2 rounded-xl bg-[#1E6CEB] hover:bg-[#1D4ED8] text-white text-sm font-bold flex items-center gap-2 cursor-pointer"
          >
            <FileDown className="w-4 h-4" />
            <span>تصدير PDF</span>
          </button>
          <button
            onClick={handleWhatsAppShare}
            className="px-4 py-2 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-sm font-bold flex items-center gap-2 cursor-pointer"
          >
            <MessageCircle className="w-4 h-4" />
            <span>ملخص واتساب</span>
          </button>
        </div>
      </div>

      {/* 3 Supplier KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl p-5 border border-slate-200 border-b-4 border-b-[#1E6CEB] shadow-xs text-center">
          <div className="text-sm font-bold text-slate-600 mb-1.5">إجمالي المشتريات</div>
          <div className="text-2xl font-black text-[#1E6CEB] tabular-nums">
            {formatCurrency(totalPurchases, guestMode)}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200 border-b-4 border-b-[#16A34A] shadow-xs text-center">
          <div className="text-sm font-bold text-slate-600 mb-1.5">
            اللي دفعناه (إجمالي المسدد)
          </div>
          <div className="text-2xl font-black text-[#16A34A] tabular-nums">
            {formatCurrency(totalPaid, guestMode)}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200 border-b-4 border-b-[#DC2626] shadow-xs text-center">
          <div className="text-sm font-bold text-slate-600 mb-1.5">
            اللي باقي للمورد (الرصيد الدائن)
          </div>
          <div className="text-2xl font-black text-[#DC2626] tabular-nums">
            {formatCurrency(remaining, guestMode)}
          </div>
        </div>
      </div>

      {/* Detailed Statement Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-lg font-extrabold text-slate-900">كشف الحساب التفصيلي</h3>
          <button
            onClick={() => setPaymentModalOpen(true)}
            className="no-print bg-[#16A34A] hover:bg-[#15803D] text-white font-bold px-4 py-2 rounded-xl text-sm flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>تسجيل دفعة للمورد</span>
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-right">
            <thead className="bg-slate-50 text-slate-600 text-xs font-bold">
              <tr>
                <th className="py-3.5 px-4">التاريخ</th>
                <th className="py-3.5 px-4">البيان</th>
                <th className="py-3.5 px-4">شراء</th>
                <th className="py-3.5 px-4">دفعة</th>
                <th className="py-3.5 px-4">الرصيد بعد الحركة</th>
                <th className="py-3.5 px-4">النوع</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {rowsWithBalance.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-slate-400">
                    لا توجد حركات مسجلة لهذا المورد حتى الآن.
                  </td>
                </tr>
              ) : (
                rowsWithBalance.map((row) => (
                  <tr key={row.id} className="hover:bg-slate-50/70">
                    <td className="py-3.5 px-4 text-slate-600 tabular-nums">{row.date}</td>
                    <td className="py-3.5 px-4 font-semibold text-slate-900">
                      {row.description}
                    </td>
                    <td className="py-3.5 px-4 font-bold text-slate-800 tabular-nums">
                      {row.purchaseAmount > 0
                        ? formatCurrency(row.purchaseAmount, guestMode)
                        : '—'}
                    </td>
                    <td className="py-3.5 px-4 font-bold text-[#15803D] tabular-nums">
                      {row.paymentAmount > 0
                        ? formatCurrency(row.paymentAmount, guestMode)
                        : '—'}
                    </td>
                    <td className="py-3.5 px-4 font-extrabold text-slate-900 tabular-nums">
                      {formatCurrency(row.balanceAfter, guestMode)}
                    </td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${
                          row.type === 'شراء'
                            ? 'bg-[#DBEAFE] text-[#1E6CEB]'
                            : 'bg-[#DCFCE7] text-[#15803D]'
                        }`}
                      >
                        {row.type}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal: Record Supplier Payment */}
      {paymentModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-slate-900">
                تسجيل دفعة للمورد: {supplier.name}
              </h3>
              <button
                onClick={() => setPaymentModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handlePaymentSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  المبلغ المدفوع (ج.م)
                </label>
                <input
                  type="number"
                  min="1"
                  required
                  value={payAmount}
                  onChange={(e) => setPayAmount(e.target.value)}
                  className="w-full border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm font-bold tabular-nums"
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
                <label className="block text-xs font-bold text-slate-700 mb-1">البيان</label>
                <input
                  type="text"
                  value={payNote}
                  onChange={(e) => setPayNote(e.target.value)}
                  className="w-full border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm"
                />
              </div>
              <div className="flex gap-2 pt-2">
                <button
                  type="submit"
                  className="flex-1 bg-[#16A34A] hover:bg-[#15803D] text-white font-bold py-2.5 rounded-xl cursor-pointer"
                >
                  حفظ الدفعة
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl bg-slate-100 text-slate-700 font-semibold cursor-pointer"
                >
                  إلغاء
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Add New Supplier */}
      {newSupplierModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-slate-900">إضافة مورد جديد</h3>
              <button
                onClick={() => setNewSupplierModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleAddSupplier} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">اسم المورد</label>
                <input
                  type="text"
                  required
                  value={supName}
                  onChange={(e) => setSupName(e.target.value)}
                  placeholder="مثال: شركة المتحدة للاستيراد"
                  className="w-full border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">رقم التليفون</label>
                <input
                  type="text"
                  value={supPhone}
                  onChange={(e) => setSupPhone(e.target.value)}
                  placeholder="010xxxxxxxx"
                  className="w-full border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm tabular-nums"
                />
              </div>
              <div className="flex gap-2 pt-2">
                <button
                  type="submit"
                  className="flex-1 bg-[#1E6CEB] hover:bg-[#1D4ED8] text-white font-bold py-2.5 rounded-xl cursor-pointer"
                >
                  إضافة المورد
                </button>
                <button
                  type="button"
                  onClick={() => setNewSupplierModalOpen(false)}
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
