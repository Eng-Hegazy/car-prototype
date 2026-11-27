import React, { useState } from 'react';
import { ArrowRight, Calculator, Check, Minus, Plus } from 'lucide-react';
import { CarIllustration } from '../components/CarIllustration';
import { useRebh } from '../context/RebhContext';
import { formatCurrency, getCarTotalCost } from '../utils/format';

export const CarDetailPage: React.FC = () => {
  const {
    cars,
    selectedCarId,
    setCurrentPage,
    guestMode,
    settings,
    confirmCarSale,
  } = useRebh();

  const car = cars.find((c) => c.id === selectedCarId) ?? cars[0];
  const totalCost = getCarTotalCost(car);
  const remainingSupplier = Math.max(0, car.purchasePrice - car.paidToSupplier);

  const [proposedPrice, setProposedPrice] = useState<number>(car.askingPrice);
  const [brokerCommission, setBrokerCommission] = useState<number>(15000);
  const [otherExpenses, setOtherExpenses] = useState<number>(0);
  const [buyerName, setBuyerName] = useState<string>('');

  const effectiveCommission = settings.brokersModule ? brokerCommission : 0;
  const netProfit = proposedPrice - totalCost - effectiveCommission - otherExpenses;
  const profitMarginPct = totalCost > 0 ? (netProfit / totalCost) * 100 : 0;

  const isSold = car.status === 'مباعة';

  const handleConfirmSale = () => {
    if (isSold) return;
    confirmCarSale(car.id, proposedPrice, effectiveCommission, otherExpenses, buyerName);
  };

  return (
    <div className="space-y-5">
      {/* Top Breadcrumb / Back */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setCurrentPage('cars')}
            className="p-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 cursor-pointer"
            title="العودة لقائمة السيارات"
          >
            <ArrowRight className="w-5 h-5" />
          </button>
          <h1 className="text-2xl font-extrabold text-slate-900">ملف السيارة</h1>
        </div>
      </div>

      {/* 2-Column Layout matching Page 8 */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Right Column (7 cols): Car Details */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-xl font-extrabold text-slate-900">
              تفاصيل السيارة: {car.brand} {car.model} {car.year}
            </h2>
            <span
              className={`px-3.5 py-1 rounded-full text-xs font-bold ${
                isSold
                  ? 'bg-slate-200 text-slate-700'
                  : 'bg-[#DCFCE7] text-[#15803D]'
              }`}
            >
              {car.status}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center pb-4 border-b border-slate-100">
            <div className="bg-slate-50 rounded-2xl p-4 flex items-center justify-center">
              <CarIllustration bodyType={car.bodyType} color={car.color} className="w-64 h-32" />
            </div>

            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-500">الماركة:</span>
                <span className="font-bold text-slate-900">{car.brand}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">الموديل:</span>
                <span className="font-bold text-slate-900">{car.model}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">السنة:</span>
                <span className="font-bold text-slate-900 tabular-nums">{car.year}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">اللون:</span>
                <span className="font-bold text-slate-900">{car.color}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">رقم الشاسيه:</span>
                <span className="font-bold text-slate-900 tabular-nums">{car.chassisNumber}</span>
              </div>
            </div>
          </div>

          {/* Purchase Info */}
          <div className="space-y-2 text-sm pb-4 border-b border-slate-100">
            <h3 className="font-extrabold text-slate-900 text-base mb-2">بيانات الشراء</h3>
            <div className="flex justify-between">
              <span className="text-slate-600">سعر الشراء:</span>
              <span className="font-bold text-slate-900 tabular-nums">
                {formatCurrency(car.purchasePrice, guestMode)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">المورد:</span>
              <span className="font-bold text-slate-900">{car.supplierName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">المدفوع:</span>
              <span className="font-bold text-slate-900 tabular-nums">
                {formatCurrency(car.paidToSupplier, guestMode)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">اللي باقي للمورد:</span>
              <span className="font-extrabold text-[#DC2626] tabular-nums">
                {formatCurrency(remainingSupplier, guestMode)}
              </span>
            </div>
          </div>

          {/* Additional Costs */}
          <div className="space-y-2 text-sm">
            <h3 className="font-extrabold text-slate-900 text-base mb-2">التكاليف الإضافية</h3>
            <div className="flex justify-between">
              <span className="text-slate-600">جمارك:</span>
              <span className="font-bold text-slate-900 tabular-nums">
                {formatCurrency(car.customsCost, guestMode)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">شحن وتخليص:</span>
              <span className="font-bold text-slate-900 tabular-nums">
                {formatCurrency(car.shippingCost, guestMode)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">تجهيز وصيانة:</span>
              <span className="font-bold text-slate-900 tabular-nums">
                {formatCurrency(car.prepCost, guestMode)}
              </span>
            </div>
          </div>

          {/* Total Cost Banner */}
          <div className="bg-slate-100 rounded-xl px-4 py-3.5 flex items-center justify-between">
            <span className="font-extrabold text-slate-900">إجمالي التكلفة:</span>
            <span className="text-xl font-black text-slate-900 tabular-nums">
              {formatCurrency(totalCost, guestMode)}
            </span>
          </div>
        </div>

        {/* Left Column (5 cols): Smart Sale Calculator */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-5">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
            <Calculator className="w-5 h-5 text-slate-700" />
            <h2 className="text-lg font-extrabold text-slate-900">
              الحاسبة الذكية — احسب مكسب البيع
            </h2>
          </div>

          <div className="bg-slate-100 rounded-xl px-4 py-3 flex items-center justify-between text-sm">
            <span className="font-bold text-slate-700">إجمالي تكلفة السيارة:</span>
            <span className="font-extrabold text-slate-900 tabular-nums">
              {formatCurrency(totalCost, guestMode)}
            </span>
          </div>

          {/* Proposed Selling Price Stepper */}
          <div className="space-y-2">
            <label className="block text-sm font-bold text-slate-700 text-center">
              سعر البيع المقترح
            </label>
            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                disabled={isSold}
                onClick={() => setProposedPrice((p) => p + 10000)}
                className="w-12 h-12 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 flex items-center justify-center text-[#1E6CEB] cursor-pointer disabled:opacity-40"
                title="زيادة 10,000 ج.م"
              >
                <Plus className="w-5 h-5" />
              </button>

              <input
                type="number"
                disabled={isSold}
                value={proposedPrice}
                onChange={(e) => setProposedPrice(Number(e.target.value) || 0)}
                className="flex-1 text-center text-2xl font-black text-slate-900 tabular-nums border-b-2 border-slate-200 focus:border-[#1E6CEB] focus:outline-none py-1 bg-transparent"
              />

              <button
                type="button"
                disabled={isSold}
                onClick={() => setProposedPrice((p) => Math.max(0, p - 10000))}
                className="w-12 h-12 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 flex items-center justify-center text-slate-700 cursor-pointer disabled:opacity-40"
                title="تخفيض 10,000 ج.م"
              >
                <Minus className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Broker Commission (Conditional on Settings) */}
          {settings.brokersModule && (
            <div className="flex items-center justify-between gap-3">
              <div>
                <label className="block text-sm font-bold text-slate-800">
                  عمولة السمسار (إن وجدت):
                </label>
                <span className="text-xs text-slate-500 tabular-nums">
                  {formatCurrency(brokerCommission, guestMode)}
                </span>
              </div>
              <input
                type="number"
                disabled={isSold}
                value={brokerCommission}
                onChange={(e) => setBrokerCommission(Number(e.target.value) || 0)}
                className="w-36 border border-slate-200 rounded-xl px-3 py-2 text-sm font-bold text-left tabular-nums"
              />
            </div>
          )}

          {/* Other Sale Expenses */}
          <div className="flex items-center justify-between gap-3">
            <label className="text-sm font-bold text-slate-800">مصاريف أخرى للبيعة</label>
            <input
              type="number"
              disabled={isSold}
              value={otherExpenses}
              onChange={(e) => setOtherExpenses(Number(e.target.value) || 0)}
              className="w-36 border border-slate-200 rounded-xl px-3 py-2 text-sm font-bold text-left tabular-nums"
            />
          </div>

          {/* Buyer Name (Optional) */}
          {!isSold && !settings.simpleMode && (
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">
                اسم المشتري (اختياري)
              </label>
              <input
                type="text"
                value={buyerName}
                onChange={(e) => setBuyerName(e.target.value)}
                placeholder="مثال: أ. محمد حسن"
                className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm"
              />
            </div>
          )}

          {/* Live Profit Output Box */}
          <div
            className={`rounded-2xl p-5 text-center space-y-1 ${
              netProfit >= 0 ? 'bg-[#DCFCE7]' : 'bg-[#FEE2E2]'
            }`}
          >
            <div className="text-sm font-bold text-slate-800">
              كسبنا فيها كام (صافي هامش الربح):
            </div>
            <div
              className={`text-3xl font-black tabular-nums ${
                netProfit >= 0 ? 'text-[#15803D]' : 'text-[#DC2626]'
              }`}
            >
              {formatCurrency(netProfit, guestMode)}
            </div>
            <div className="text-sm font-bold text-slate-700 tabular-nums">
              نسبة الربح: {guestMode ? '***%' : `${profitMarginPct.toFixed(1)}%`}
            </div>
          </div>

          {/* Confirm Sale Button */}
          <button
            type="button"
            disabled={isSold}
            onClick={handleConfirmSale}
            className={`w-full py-3.5 rounded-xl font-extrabold text-white flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer ${
              isSold
                ? 'bg-slate-400 cursor-not-allowed'
                : 'bg-[#15803D] hover:bg-[#166534]'
            }`}
          >
            <Check className="w-5 h-5" />
            <span>{isSold ? 'تم بيع هذه السيارة بالفعل' : 'اعتماد البيع'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
