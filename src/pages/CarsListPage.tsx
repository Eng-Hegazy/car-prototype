import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { CarIllustration } from '../components/CarIllustration';
import { useRebh } from '../context/RebhContext';
import type { CarStatus } from '../types/rebh';
import { formatCurrency, getCarTotalCost } from '../utils/format';

const STATUS_TABS: Array<'الكل' | CarStatus> = [
  'الكل',
  'في الطريق',
  'في الجمرك',
  'جاهزة للبيع',
  'محجوزة',
  'مباعة',
];

function getStatusBadgeClass(status: CarStatus): string {
  switch (status) {
    case 'جاهزة للبيع':
      return 'bg-[#DCFCE7] text-[#15803D]';
    case 'في الجمرك':
      return 'bg-[#FEF3C7] text-[#B45309]';
    case 'محجوزة':
      return 'bg-[#DBEAFE] text-[#1E6CEB]';
    case 'في الطريق':
      return 'bg-purple-100 text-purple-700';
    case 'مباعة':
      return 'bg-slate-200 text-slate-700';
  }
}

export const CarsListPage: React.FC = () => {
  const { cars, guestMode, openCarDetail, setCurrentPage } = useRebh();
  const [activeTab, setActiveTab] = useState<'الكل' | CarStatus>('جاهزة للبيع');

  const filteredCars =
    activeTab === 'الكل' ? cars : cars.filter((car) => car.status === activeTab);

  return (
    <div className="space-y-5">
      {/* Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-extrabold text-slate-900">قائمة السيارات</h1>

        <button
          onClick={() => setCurrentPage('add-car')}
          className="bg-[#16A34A] hover:bg-[#15803D] text-white font-bold px-5 py-2.5 rounded-xl shadow-sm flex items-center gap-2 transition-colors cursor-pointer"
        >
          <Plus className="w-5 h-5" />
          <span>إضافة سيارة جديدة</span>
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2">
        {STATUS_TABS.map((tab) => {
          const isActive = activeTab === tab;
          const count =
            tab === 'الكل' ? cars.length : cars.filter((c) => c.status === tab).length;
          return (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-xl text-sm font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                isActive
                  ? 'bg-[#1E6CEB] text-white shadow-sm'
                  : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              <span>{tab}</span>
              <span
                className={`text-xs px-1.5 py-0.5 rounded-full ${
                  isActive ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* 3-Column Car Grid */}
      {filteredCars.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center text-slate-500">
          لا توجد سيارات في حالة "{activeTab}" حالياً.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filteredCars.map((car) => {
            const totalCost = getCarTotalCost(car);
            const badgeClass = getStatusBadgeClass(car.status);
            return (
              <div
                key={car.id}
                onClick={() => openCarDetail(car.id)}
                className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs hover:shadow-md hover:border-blue-300 transition-all cursor-pointer group"
              >
                {/* Top Status & Days Row */}
                <div className="flex items-center justify-between mb-2">
                  <div className="text-right">
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${badgeClass}`}
                    >
                      {car.status}
                    </span>
                    <div className="text-xs text-slate-500 mt-1">
                      {car.daysInStock} يوم بالمخزون
                    </div>
                  </div>
                </div>

                {/* Studio Car Illustration */}
                <div className="my-3 flex items-center justify-center bg-slate-50/70 rounded-xl py-2 group-hover:scale-[1.02] transition-transform">
                  <CarIllustration bodyType={car.bodyType} color={car.color} className="w-60 h-28" />
                </div>

                {/* Title & Secondary Status Pill */}
                <div className="flex items-center justify-between gap-2 mt-3 mb-2">
                  <h3 className="text-lg font-extrabold text-slate-900">
                    {car.brand} {car.model} {car.year}
                  </h3>
                  <span className={`px-2.5 py-0.5 rounded-lg text-xs font-bold ${badgeClass}`}>
                    {car.status}
                  </span>
                </div>

                {/* Pricing Lines */}
                <div className="space-y-1 text-sm">
                  <div className="flex items-center justify-between text-slate-600">
                    <span>العربية واقفة علينا بكام:</span>
                    <span className="font-bold text-slate-900 tabular-nums">
                      {formatCurrency(totalCost, guestMode)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-slate-600">
                    <span>{car.status === 'مباعة' ? 'سعر البيع الفعلي:' : 'سعر البيع المطلوب:'}</span>
                    <span className="font-extrabold text-[#1E6CEB] tabular-nums">
                      {formatCurrency(
                        car.status === 'مباعة' ? (car.soldPrice ?? car.askingPrice) : car.askingPrice,
                        guestMode
                      )}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
