import React, { useState } from 'react';
import { Calendar, Gauge, Lightbulb, Zap } from 'lucide-react';
import { useRebh } from '../context/RebhContext';
import { formatCurrency } from '../utils/format';

type PeriodKey = 'اليوم' | 'الأسبوع' | 'الشهر' | 'السنة';

const PERIOD_DATA: Record<
  PeriodKey,
  { netProfit: number; generalExpenses: number; soldCost: number; totalSales: number; avgDays: number }
> = {
  اليوم: { netProfit: 45000, generalExpenses: 1500, soldCost: 620000, totalSales: 680000, avgDays: 14 },
  الأسبوع: { netProfit: 185000, generalExpenses: 6500, soldCost: 2258500, totalSales: 2450000, avgDays: 18 },
  الشهر: { netProfit: 425000, generalExpenses: 21000, soldCost: 3480000, totalSales: 3926000, avgDays: 24 },
  السنة: { netProfit: 1840000, generalExpenses: 245000, soldCost: 18500000, totalSales: 20585000, avgDays: 22 },
};

export const ReportsPage: React.FC = () => {
  const { guestMode, showToast } = useRebh();
  const [period, setPeriod] = useState<PeriodKey>('الشهر');
  const [customDateOpen, setCustomDateOpen] = useState(false);

  const stats = PERIOD_DATA[period];

  const turnoverModels = [
    { label: 'تويوتا كورولا', days: 12, pct: 20, color: 'bg-[#16A34A]' },
    { label: 'نيسان صني', days: 15, pct: 25, color: 'bg-[#16A34A]' },
    { label: 'موديلات فاخرة / استيراد', days: 60, pct: 100, color: 'bg-[#E15B4F]' },
  ];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-extrabold text-slate-900">التقارير والتحليلات الذكية</h1>
      </div>

      {/* Period Filter Pills */}
      <div className="flex flex-wrap items-center gap-2">
        {(['اليوم', 'الأسبوع', 'الشهر', 'السنة'] as PeriodKey[]).map((p) => (
          <button
            key={p}
            onClick={() => setPeriod(p)}
            className={`px-4 py-2 rounded-xl text-sm font-bold transition-all cursor-pointer ${
              period === p
                ? 'bg-[#1E6CEB] text-white shadow-sm'
                : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            {p}
          </button>
        ))}

        <button
          onClick={() => setCustomDateOpen((o) => !o)}
          className="px-4 py-2 rounded-xl text-sm font-semibold bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 flex items-center gap-2 cursor-pointer"
        >
          <Calendar className="w-4 h-4 text-slate-500" />
          <span>تحديد تاريخ مخصص</span>
        </button>

        {customDateOpen && (
          <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-xl border border-slate-200">
            <input type="date" className="text-xs border-none focus:outline-none" />
            <span className="text-xs text-slate-400">إلى</span>
            <input type="date" className="text-xs border-none focus:outline-none" />
            <button
              onClick={() => {
                setCustomDateOpen(false);
                showToast('تم تحديث التقرير حسب الفترة المحددة', 'info');
              }}
              className="text-xs bg-[#1E6CEB] text-white px-2.5 py-1 rounded-lg font-bold cursor-pointer"
            >
              تطبيق
            </button>
          </div>
        )}
      </div>

      {/* 4 KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-5 border border-slate-200 border-b-4 border-b-[#16A34A] shadow-xs text-center">
          <div className="text-sm font-bold text-slate-600 mb-1.5">صافي الربح</div>
          <div className="text-2xl font-black text-[#16A34A] tabular-nums">
            {formatCurrency(stats.netProfit, guestMode)}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200 border-b-4 border-b-slate-300 shadow-xs text-center">
          <div className="text-sm font-bold text-slate-600 mb-1.5">المصروفات العامة</div>
          <div className="text-2xl font-black text-slate-900 tabular-nums">
            {formatCurrency(stats.generalExpenses, guestMode)}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200 border-b-4 border-b-[#DC2626] shadow-xs text-center">
          <div className="text-sm font-bold text-slate-600 mb-1.5">تكلفة السيارات المباعة</div>
          <div className="text-2xl font-black text-slate-900 tabular-nums">
            {formatCurrency(stats.soldCost, guestMode)}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200 border-b-4 border-b-[#1E6CEB] shadow-xs text-center">
          <div className="text-sm font-bold text-slate-600 mb-1.5">إجمالي المبيعات</div>
          <div className="text-2xl font-black text-slate-900 tabular-nums">
            {formatCurrency(stats.totalSales, guestMode)}
          </div>
        </div>
      </div>

      {/* Capital Turnover Analytics Card */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-6">
        <div className="flex items-center gap-2">
          <Gauge className="w-6 h-6 text-slate-800" />
          <h2 className="text-lg font-extrabold text-slate-900">
            مؤشر سرعة دوران الفلوس — أي عربية بتكسبني أسرع؟
          </h2>
        </div>

        {/* Horizontal Bar Chart by Model */}
        <div className="space-y-4">
          <h3 className="text-sm font-bold text-slate-700">سرعة دوران الفلوس حسب الموديل</h3>
          <div className="space-y-3">
            {turnoverModels.map((item) => (
              <div key={item.label} className="grid grid-cols-12 items-center gap-3">
                <div className="col-span-4 sm:col-span-3 text-sm font-bold text-slate-800">
                  {item.label}
                </div>
                <div className="col-span-8 sm:col-span-9 flex items-center gap-3 justify-end">
                  <span className="text-xs font-extrabold text-slate-700 tabular-nums shrink-0">
                    {item.days} يوم
                  </span>
                  <div className="flex-1 bg-slate-100 rounded-md h-6 overflow-hidden flex justify-end">
                    <div
                      className={`h-full ${item.color} rounded-md transition-all duration-500`}
                      style={{ width: `${item.pct}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Time Return & Sparkline */}
        <div className="pt-4 border-t border-slate-100">
          <h3 className="text-sm font-bold text-slate-700 mb-3">
            العائد الزمني ورأس المال (الربح مقابل الوقت)
          </h3>
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div className="flex items-center gap-8">
              <div>
                <div className="text-xs text-slate-500 mb-1">متوسط أيام البيع</div>
                <div className="text-2xl font-black text-slate-900 tabular-nums">
                  {stats.avgDays} يومًا
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-500 mb-1">سرعة الدوران</div>
                <div className="text-xl font-extrabold text-[#16A34A] flex items-center gap-1">
                  <span>ممتازة</span>
                  <Zap className="w-5 h-5 fill-amber-400 text-amber-500" />
                </div>
              </div>
            </div>

            {/* Clean SVG Area Sparkline */}
            <div className="w-48 h-16">
              <svg viewBox="0 0 200 60" className="w-full h-full overflow-visible">
                <defs>
                  <linearGradient id="spark-grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#16A34A" stopOpacity="0.25" />
                    <stop offset="100%" stopColor="#16A34A" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d="M0 48 Q 35 42, 60 32 T 115 24 T 165 14 L 200 6 L 200 60 L 0 60 Z"
                  fill="url(#spark-grad)"
                />
                <path
                  d="M0 48 Q 35 42, 60 32 T 115 24 T 165 14 L 200 6"
                  fill="none"
                  stroke="#1E6CEB"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </div>
        </div>

        {/* Smart Purchase Recommendation Banner */}
        <div className="bg-[#1E6CEB] text-white rounded-2xl p-4 flex items-start gap-3 shadow-sm">
          <Lightbulb className="w-6 h-6 shrink-0 text-amber-300 mt-0.5" />
          <p className="text-sm font-semibold leading-relaxed">
            <span className="font-extrabold">توصية شراء ذكية: </span>
            ننصح بالتركيز على استيراد تويوتا كورولا ونيسان صني لسرعة دورانهما العالية (12-15 يوم)
            والحد من استيراد الموديلات الفاخرة ذات العائد الزمني الطويل في المخزون.
          </p>
        </div>
      </div>
    </div>
  );
};
