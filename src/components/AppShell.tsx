import React, { useState } from 'react';
import {
  BarChart3,
  Bell,
  Car as CarIcon,
  ChevronDown,
  CreditCard,
  Eye,
  EyeOff,
  Home,
  Menu,
  Search,
  Send,
  Settings,
  Users,
  X,
} from 'lucide-react';
import { useRebh } from '../context/RebhContext';
import type { PageId } from '../types/rebh';
import { formatCurrency } from '../utils/format';

interface NavItem {
  id: PageId;
  label: string;
  icon: React.FC<{ className?: string }>;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'dashboard', label: 'الرئيسية', icon: Home },
  { id: 'cars', label: 'السيارات', icon: CarIcon },
  { id: 'suppliers', label: 'الموردين', icon: Users },
  { id: 'expenses-sales', label: 'المصروفات والمبيعات', icon: CreditCard },
  { id: 'reports', label: 'التقارير', icon: BarChart3 },
];

export const AppShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const {
    currentPage,
    setCurrentPage,
    guestMode,
    toggleGuestMode,
    increaseFont,
    decreaseFont,
    searchQuery,
    setSearchQuery,
    cars,
    suppliers,
    openCarDetail,
    setSelectedSupplierId,
    notifications,
    markAllNotificationsRead,
    setTelegramOpen,
    toasts,
  } = useRebh();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const isNavActive = (id: PageId) => {
    if (id === 'cars' && (currentPage === 'car-detail' || currentPage === 'add-car')) {
      return true;
    }
    return currentPage === id;
  };

  const trimmedSearch = searchQuery.trim().toLowerCase();
  const matchedCars = trimmedSearch
    ? cars
        .filter(
          (c) =>
            `${c.brand} ${c.model} ${c.year}`.toLowerCase().includes(trimmedSearch) ||
            c.chassisNumber.toLowerCase().includes(trimmedSearch) ||
            c.supplierName.toLowerCase().includes(trimmedSearch)
        )
        .slice(0, 4)
    : [];

  const matchedSuppliers = trimmedSearch
    ? suppliers.filter((s) => s.name.toLowerCase().includes(trimmedSearch)).slice(0, 3)
    : [];

  const handleNavClick = (id: PageId) => {
    setCurrentPage(id);
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen flex bg-[#F4F6F9] text-[#0F172A]">
      {/* Mobile Overlay */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Right Sidebar (RTL) */}
      <aside
        className={`no-print fixed lg:sticky top-0 right-0 z-50 h-screen w-64 bg-white border-l border-slate-200 flex flex-col justify-between transition-transform duration-200 ${
          mobileMenuOpen ? 'translate-x-0' : 'translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="p-5">
          {/* Brand Header */}
          <div className="flex items-start justify-between mb-6 pb-4 border-b border-slate-100">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-extrabold tracking-tight text-[#0F172A]">
                  ربح
                </span>
                <span className="text-slate-300 font-light text-2xl">|</span>
                <span className="text-xl font-extrabold tracking-wider text-[#0F172A]">
                  REBH
                </span>
              </div>
              <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">
                نظام مرن لإدارة معارض وتجارة واستيراد السيارات
              </p>
            </div>
            <button
              className="lg:hidden p-1 text-slate-400 hover:text-slate-700"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="إغلاق القائمة"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Primary Nav */}
          <nav className="space-y-1.5">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = isNavActive(item.id);
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                    active
                      ? 'bg-[#1E6CEB] text-white shadow-sm shadow-blue-500/25'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <Icon className="w-5 h-5 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Pinned Settings & Telegram Quick Trigger */}
        <div className="p-4 border-t border-slate-100 space-y-2">
          <button
            onClick={() => setTelegramOpen(true)}
            className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold bg-sky-50 text-sky-700 hover:bg-sky-100 transition-colors cursor-pointer"
          >
            <span className="flex items-center gap-2">
              <Send className="w-4 h-4" />
              معاينة بوت تليجرام
            </span>
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          </button>

          <button
            onClick={() => handleNavClick('settings')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
              currentPage === 'settings'
                ? 'bg-[#1E6CEB] text-white shadow-sm shadow-blue-500/25'
                : 'text-slate-700 hover:bg-slate-100'
            }`}
          >
            <Settings className="w-5 h-5 shrink-0" />
            <span>الإعدادات</span>
          </button>
        </div>
      </aside>

      {/* Main Content Column */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <header className="no-print sticky top-0 z-30 h-16 bg-white border-b border-slate-200 px-4 lg:px-6 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 flex-1 max-w-xl relative">
            <button
              className="lg:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="فتح القائمة"
            >
              <Menu className="w-5 h-5" />
            </button>

            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="بحث شامل عن سيارة، مورد، مشتري..."
                className="w-full bg-slate-50 border border-slate-200 rounded-xl pr-10 pl-8 py-2 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-[#1E6CEB] transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  <X className="w-4 h-4" />
                </button>
              )}

              {/* Global Search Dropdown */}
              {trimmedSearch && (
                <div className="absolute top-full right-0 left-0 mt-1.5 bg-white border border-slate-200 rounded-xl shadow-lg p-2 z-50">
                  {matchedCars.length === 0 && matchedSuppliers.length === 0 ? (
                    <div className="p-3 text-center text-xs text-slate-500">
                      لا توجد نتائج مطابقة لـ "{searchQuery}"
                    </div>
                  ) : (
                    <div className="space-y-1">
                      {matchedCars.map((car) => (
                        <button
                          key={car.id}
                          onClick={() => {
                            openCarDetail(car.id);
                            setSearchQuery('');
                          }}
                          className="w-full flex items-center justify-between px-3 py-2 rounded-lg hover:bg-slate-50 text-right text-sm cursor-pointer"
                        >
                          <span className="font-semibold text-slate-800">
                            🚗 {car.brand} {car.model} {car.year}
                          </span>
                          <span className="text-xs text-slate-500 tabular-nums">
                            {formatCurrency(car.askingPrice, guestMode)}
                          </span>
                        </button>
                      ))}
                      {matchedSuppliers.map((sup) => (
                        <button
                          key={sup.id}
                          onClick={() => {
                            setSelectedSupplierId(sup.id);
                            setCurrentPage('suppliers');
                            setSearchQuery('');
                          }}
                          className="w-full flex items-center justify-between px-3 py-2 rounded-lg hover:bg-slate-50 text-right text-sm cursor-pointer"
                        >
                          <span className="font-semibold text-slate-800">👥 {sup.name}</span>
                          <span className="text-xs text-slate-500">{sup.phone}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Left Controls (Guest Mode, Font Size, Bell, User) */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Guest Mode Button */}
            <button
              onClick={toggleGuestMode}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs sm:text-sm font-bold border transition-all cursor-pointer ${
                guestMode
                  ? 'bg-[#D97706] text-white border-[#D97706] shadow-sm'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              {guestMode ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              <span>{guestMode ? 'وضع الضيف مُفعّل' : 'وضع الضيف'}</span>
            </button>

            {/* Font Size A- / A+ */}
            <div className="hidden sm:flex items-center border border-slate-200 rounded-xl bg-white overflow-hidden">
              <button
                onClick={decreaseFont}
                title="تصغير الخط"
                className="px-2.5 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                -A
              </button>
              <div className="w-px h-4 bg-slate-200" />
              <button
                onClick={increaseFont}
                title="تكبير الخط"
                className="px-2.5 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                +A
              </button>
            </div>

            {/* Notification Bell */}
            <div className="relative">
              <button
                onClick={() => {
                  setNotifOpen((o) => !o);
                  setUserMenuOpen(false);
                }}
                className="relative p-2 rounded-xl text-slate-600 hover:bg-slate-100 cursor-pointer"
                aria-label="الإشعارات"
              >
                <Bell className="w-5 h-5" />
                {unreadCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500 ring-2 ring-white" />
                )}
              </button>

              {notifOpen && (
                <div className="absolute left-0 mt-2 w-80 bg-white border border-slate-200 rounded-2xl shadow-xl p-3 z-50">
                  <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-100">
                    <span className="text-sm font-bold text-slate-800">التنبيهات</span>
                    <button
                      onClick={markAllNotificationsRead}
                      className="text-xs text-[#1E6CEB] hover:underline cursor-pointer"
                    >
                      تحديد الكل كمقروء
                    </button>
                  </div>
                  <div className="space-y-2 max-h-64 overflow-y-auto">
                    {notifications.map((n) => (
                      <div
                        key={n.id}
                        className={`p-2.5 rounded-xl text-xs ${
                          n.read ? 'bg-slate-50' : 'bg-blue-50/70 border border-blue-100'
                        }`}
                      >
                        <div className="flex items-center justify-between font-bold text-slate-800 mb-0.5">
                          <span>{n.title}</span>
                          <span className="text-[10px] text-slate-400 font-normal">{n.time}</span>
                        </div>
                        <p className="text-slate-600 leading-relaxed">{n.body}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* User Profile */}
            <div className="relative">
              <button
                onClick={() => {
                  setUserMenuOpen((o) => !o);
                  setNotifOpen(false);
                }}
                className="flex items-center gap-1.5 p-1 rounded-xl hover:bg-slate-100 cursor-pointer"
              >
                <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-xs font-bold text-slate-700">
                  س
                </div>
                <span className="hidden sm:inline text-xs font-semibold text-slate-600">س</span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>

              {userMenuOpen && (
                <div className="absolute left-0 mt-2 w-56 bg-white border border-slate-200 rounded-2xl shadow-xl p-2 z-50 text-sm">
                  <div className="px-3 py-2 border-b border-slate-100 mb-1">
                    <div className="font-bold text-slate-800">صاحب المعرض</div>
                    <div className="text-xs text-slate-500">المدير العام — REBH 2.0</div>
                  </div>
                  <button
                    onClick={() => {
                      setTelegramOpen(true);
                      setUserMenuOpen(false);
                    }}
                    className="w-full text-right px-3 py-2 rounded-lg hover:bg-slate-50 text-slate-700 cursor-pointer"
                  >
                    📱 فتح بوت تليجرام
                  </button>
                  <button
                    onClick={() => {
                      setCurrentPage('settings');
                      setUserMenuOpen(false);
                    }}
                    className="w-full text-right px-3 py-2 rounded-lg hover:bg-slate-50 text-slate-700 cursor-pointer"
                  >
                    ⚙️ إعدادات النظام
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 lg:p-6 max-w-[1400px] w-full mx-auto">{children}</main>
      </div>

      {/* Toast Notifications */}
      <div className="fixed bottom-4 left-4 z-50 space-y-2 no-print">
        {toasts.map((t) => (
          <div
            key={t.id}
            className={`px-4 py-3 rounded-xl shadow-lg text-sm font-semibold text-white flex items-center gap-2 transition-all ${
              t.type === 'error'
                ? 'bg-red-600'
                : t.type === 'warning'
                ? 'bg-amber-600'
                : t.type === 'info'
                ? 'bg-[#1E6CEB]'
                : 'bg-[#15803D]'
            }`}
          >
            <span>{t.message}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
