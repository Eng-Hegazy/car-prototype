import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { useRebh } from '../context/RebhContext';
import type { CarStatus, PaymentMethod } from '../types/rebh';
import { formatCurrency } from '../utils/format';

const STEPS = [
  { num: 1, title: 'بيانات السيارة' },
  { num: 2, title: 'سعر الشراء والمورد' },
  { num: 3, title: 'المصروفات' },
  { num: 4, title: 'مراجعة وحفظ' },
];

export const AddCarPage: React.FC = () => {
  const { suppliers, addCar, setCurrentPage, guestMode } = useRebh();

  // Start on Step 2 or Step 1? Let's start on Step 1, and allow clicking steps or navigating naturally!
  const [step, setStep] = useState<number>(1);

  // Step 1: Car Info
  const [brand, setBrand] = useState('تويوتا');
  const [model, setModel] = useState('كورولا');
  const [year, setYear] = useState(2024);
  const [color, setColor] = useState('فضي');
  const [chassisNumber, setChassisNumber] = useState('A44C8910');
  const [bodyType, setBodyType] = useState<'sedan' | 'suv' | 'luxury'>('sedan');
  const [status, setStatus] = useState<CarStatus>('جاهزة للبيع');

  // Step 2: Purchase & Supplier (pre-filled with Page 3 reference values)
  const [purchasePrice, setPurchasePrice] = useState(1200000);
  const [supplierId, setSupplierId] = useState(
    suppliers.find((s) => s.name.includes('السلام'))?.id ?? suppliers[0]?.id ?? ''
  );
  const [paidToSupplier, setPaidToSupplier] = useState(1000000);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('تحويل بنكي');

  // Step 3: Expenses & Asking Price
  const [customsCost, setCustomsCost] = useState(150000);
  const [shippingCost, setShippingCost] = useState(30000);
  const [prepCost, setPrepCost] = useState(20000);
  const [askingPrice, setAskingPrice] = useState(1650000);

  const remainingForSupplier = Math.max(0, purchasePrice - paidToSupplier);
  const totalCost = purchasePrice + customsCost + shippingCost + prepCost;
  const selectedSupplier = suppliers.find((s) => s.id === supplierId);

  const handleSave = () => {
    addCar({
      brand,
      model,
      year,
      color,
      chassisNumber,
      bodyType,
      status,
      purchasePrice,
      supplierId,
      paidToSupplier,
      paymentMethod,
      customsCost,
      shippingCost,
      prepCost,
      askingPrice,
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-extrabold text-slate-900">
          إضافة سيارة جديدة (معالج خطوات)
        </h1>
        <button
          onClick={() => setCurrentPage('cars')}
          className="text-sm font-semibold text-slate-500 hover:text-slate-800 cursor-pointer"
        >
          إلغاء والعودة
        </button>
      </div>

      {/* Centered Wizard Card */}
      <div className="max-w-3xl mx-auto bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-8">
        {/* 4-Step Horizontal Stepper */}
        <div className="flex items-start justify-between relative">
          <div className="absolute top-4 right-8 left-8 h-0.5 bg-slate-200 -z-0" />
          {STEPS.map((s) => {
            const isCompleted = step > s.num;
            const isActive = step === s.num;
            return (
              <button
                key={s.num}
                type="button"
                onClick={() => setStep(s.num)}
                className="relative z-10 flex flex-col items-center gap-1.5 flex-1 cursor-pointer"
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-extrabold transition-colors ${
                    isCompleted
                      ? 'bg-[#16A34A] text-white'
                      : isActive
                      ? 'bg-[#1E6CEB] text-white ring-4 ring-blue-100'
                      : 'bg-slate-200 text-slate-600'
                  }`}
                >
                  {isCompleted ? <Check className="w-4 h-4" /> : s.num}
                </div>
                <span
                  className={`text-xs sm:text-sm font-bold ${
                    isActive
                      ? 'text-[#1E6CEB]'
                      : isCompleted
                      ? 'text-slate-800'
                      : 'text-slate-400'
                  }`}
                >
                  {s.title}
                </span>
                {isActive && (
                  <span className="text-[11px] text-slate-500">خطوة {step} من 4</span>
                )}
              </button>
            );
          })}
        </div>

        {/* Step 1 Content */}
        {step === 1 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1.5">الماركة</label>
              <input
                type="text"
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                className="w-full border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1.5">الموديل</label>
              <input
                type="text"
                value={model}
                onChange={(e) => setModel(e.target.value)}
                className="w-full border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1.5">سنة الصنع</label>
              <input
                type="number"
                value={year}
                onChange={(e) => setYear(Number(e.target.value) || 2024)}
                className="w-full border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm tabular-nums"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1.5">اللون</label>
              <input
                type="text"
                value={color}
                onChange={(e) => setColor(e.target.value)}
                className="w-full border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1.5">رقم الشاسيه</label>
              <input
                type="text"
                value={chassisNumber}
                onChange={(e) => setChassisNumber(e.target.value)}
                className="w-full border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm tabular-nums"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1.5">الفئة والحالة</label>
              <div className="flex gap-2">
                <select
                  value={bodyType}
                  onChange={(e) => setBodyType(e.target.value as 'sedan' | 'suv' | 'luxury')}
                  className="flex-1 border border-slate-200 rounded-xl px-3 py-2.5 text-sm bg-white"
                >
                  <option value="sedan">سيدان</option>
                  <option value="suv">SUV / دفع رباعي</option>
                  <option value="luxury">فاخرة</option>
                </select>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value as CarStatus)}
                  className="flex-1 border border-slate-200 rounded-xl px-3 py-2.5 text-sm bg-white"
                >
                  <option value="جاهزة للبيع">جاهزة للبيع</option>
                  <option value="في الجمرك">في الجمرك</option>
                  <option value="في الطريق">في الطريق</option>
                  <option value="محجوزة">محجوزة</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Step 2 Content (Exact Page 3 Layout) */}
        {step === 2 && (
          <div className="space-y-5">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1.5">سعر الشراء</label>
              <div className="relative">
                <input
                  type="number"
                  value={purchasePrice}
                  onChange={(e) => setPurchasePrice(Number(e.target.value) || 0)}
                  className="w-full border border-slate-200 rounded-xl px-4 py-3 text-base font-bold tabular-nums"
                />
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-bold text-slate-500">
                  ج.م
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1.5">اسم المورد</label>
                <select
                  value={supplierId}
                  onChange={(e) => setSupplierId(e.target.value)}
                  className="w-full border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm font-semibold bg-white"
                >
                  {suppliers.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1.5">
                  المبلغ المدفوع (اللي دفعناه)
                </label>
                <div className="relative">
                  <input
                    type="number"
                    value={paidToSupplier}
                    onChange={(e) => setPaidToSupplier(Number(e.target.value) || 0)}
                    className="w-full border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm font-bold tabular-nums"
                  />
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-500">
                    ج.م
                  </span>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">طريقة الدفع</label>
              <div className="flex flex-wrap gap-2">
                {(['تحويل بنكي', 'نقدي', 'شيك'] as PaymentMethod[]).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setPaymentMethod(m)}
                    className={`px-5 py-2 rounded-xl text-sm font-bold transition-all cursor-pointer ${
                      paymentMethod === m
                        ? 'bg-[#1E6CEB] text-white shadow-sm'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>

            {/* Remaining Supplier Balance Banner */}
            <div className="bg-[#FEE2E2] text-[#991B1B] rounded-xl py-3 px-4 text-center font-extrabold text-sm tabular-nums">
              اللي باقي للمورد: {formatCurrency(remainingForSupplier, guestMode)}
            </div>
          </div>
        )}

        {/* Step 3 Content */}
        {step === 3 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1.5">جمارك (ج.م)</label>
              <input
                type="number"
                value={customsCost}
                onChange={(e) => setCustomsCost(Number(e.target.value) || 0)}
                className="w-full border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm font-bold tabular-nums"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1.5">
                شحن وتخليص (ج.م)
              </label>
              <input
                type="number"
                value={shippingCost}
                onChange={(e) => setShippingCost(Number(e.target.value) || 0)}
                className="w-full border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm font-bold tabular-nums"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1.5">
                تجهيز وصيانة (ج.م)
              </label>
              <input
                type="number"
                value={prepCost}
                onChange={(e) => setPrepCost(Number(e.target.value) || 0)}
                className="w-full border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm font-bold tabular-nums"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1.5">
                سعر البيع المطلوب (ج.م)
              </label>
              <input
                type="number"
                value={askingPrice}
                onChange={(e) => setAskingPrice(Number(e.target.value) || 0)}
                className="w-full border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm font-bold tabular-nums text-[#1E6CEB]"
              />
            </div>
          </div>
        )}

        {/* Step 4 Content */}
        {step === 4 && (
          <div className="space-y-4">
            <div className="bg-slate-50 rounded-2xl p-5 space-y-2.5 text-sm border border-slate-200">
              <div className="flex justify-between">
                <span className="text-slate-500">السيارة:</span>
                <span className="font-extrabold text-slate-900">
                  {brand} {model} {year} — {color}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">المورد:</span>
                <span className="font-bold text-slate-900">{selectedSupplier?.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">سعر الشراء:</span>
                <span className="font-bold text-slate-900 tabular-nums">
                  {formatCurrency(purchasePrice, guestMode)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">المدفوع ({paymentMethod}):</span>
                <span className="font-bold text-[#15803D] tabular-nums">
                  {formatCurrency(paidToSupplier, guestMode)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">المتبقي للمورد:</span>
                <span className="font-bold text-[#DC2626] tabular-nums">
                  {formatCurrency(remainingForSupplier, guestMode)}
                </span>
              </div>
              <div className="border-t border-slate-200 pt-2.5 flex justify-between text-base">
                <span className="font-extrabold text-slate-900">التكلفة الإجمالية للسيارة:</span>
                <span className="font-black text-[#1E6CEB] tabular-nums">
                  {formatCurrency(totalCost, guestMode)}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Footer Navigation Buttons */}
        <div className="flex items-center justify-between pt-2">
          <button
            type="button"
            onClick={() => (step > 1 ? setStep(step - 1) : setCurrentPage('cars'))}
            className="px-8 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold transition-colors cursor-pointer"
          >
            رجوع
          </button>

          {step < 4 ? (
            <button
              type="button"
              onClick={() => setStep(step + 1)}
              className="px-10 py-2.5 rounded-xl bg-[#1E6CEB] hover:bg-[#1D4ED8] text-white font-bold shadow-sm transition-colors cursor-pointer"
            >
              التالي
            </button>
          ) : (
            <button
              type="button"
              onClick={handleSave}
              className="px-10 py-2.5 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white font-bold shadow-sm transition-colors cursor-pointer"
            >
              حفظ وإضافة للمخزون ✓
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
