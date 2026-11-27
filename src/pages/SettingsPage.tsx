import React from 'react';
import { Send, Settings as SettingsIcon } from 'lucide-react';
import { useRebh } from '../context/RebhContext';

interface ToggleProps {
  checked: boolean;
  onChange: (next: boolean) => void;
}

const ToggleSwitch: React.FC<ToggleProps> = ({ checked, onChange }) => (
  <button
    type="button"
    role="switch"
    aria-checked={checked}
    onClick={() => onChange(!checked)}
    className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ${
      checked ? 'bg-[#15803D]' : 'bg-slate-300'
    }`}
  >
    <span
      className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-sm transition duration-200 ${
        checked ? '-translate-x-5' : 'translate-x-0'
      }`}
    />
  </button>
);

export const SettingsPage: React.FC = () => {
  const { settings, updateSettings, triggerBackup, setTelegramOpen, showToast } = useRebh();

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-extrabold text-slate-900">إعدادات النظام والخصائص</h1>
        <span className="px-2.5 py-1 rounded-lg bg-slate-200 text-slate-700 text-xs font-bold">
          2.0
        </span>
      </div>

      {/* 2-Column Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-start">
        {/* Card 1: Modular Features */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-5">
          <div className="flex items-center gap-2">
            <SettingsIcon className="w-5 h-5 text-slate-700" />
            <h2 className="text-lg font-extrabold text-slate-900">الوحدات الاختيارية والمرونة</h2>
          </div>

          {/* Simple Mode Highlighted Row */}
          <div className="bg-slate-100 rounded-xl px-4 py-3 flex items-center justify-between">
            <span className="text-sm font-bold text-slate-800">
              الوضع البسيط{' '}
              <span dir="ltr">
                {settings.simpleMode ? 'ACTIVE (Simple Mode)' : '(Simple Mode)'}
              </span>
            </span>
            <ToggleSwitch
              checked={settings.simpleMode}
              onChange={(v) => updateSettings({ simpleMode: v })}
            />
          </div>

          {/* 2-Column Feature Toggles */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
            <div className="flex items-center justify-between gap-2">
              <span className="text-sm font-bold text-slate-800">الشركاء والنسب</span>
              <ToggleSwitch
                checked={settings.partnersModule}
                onChange={(v) => updateSettings({ partnersModule: v })}
              />
            </div>

            <div className="flex items-center justify-between gap-2">
              <span className="text-sm font-bold text-slate-800">العملات الأجنبية</span>
              <ToggleSwitch
                checked={settings.foreignCurrency}
                onChange={(v) => updateSettings({ foreignCurrency: v })}
              />
            </div>

            <div className="flex items-center justify-between gap-2">
              <span className="text-sm font-bold text-slate-800">البيع بالبدل</span>
              <ToggleSwitch
                checked={settings.tradeInModule}
                onChange={(v) => updateSettings({ tradeInModule: v })}
              />
            </div>

            <div className="flex items-center justify-between gap-2">
              <span className="text-sm font-bold text-slate-800">البيع بالتقسيط</span>
              <ToggleSwitch
                checked={settings.installmentsModule}
                onChange={(v) => updateSettings({ installmentsModule: v })}
              />
            </div>

            <div className="flex items-center justify-between gap-2">
              <span className="text-sm font-bold text-slate-800">السماسرة والعمولات</span>
              <ToggleSwitch
                checked={settings.brokersModule}
                onChange={(v) => updateSettings({ brokersModule: v })}
              />
            </div>

            <div className="flex items-center justify-between gap-2">
              <span className="text-sm font-bold text-slate-800">تعدد الفروع</span>
              <ToggleSwitch
                checked={settings.multiBranch}
                onChange={(v) => updateSettings({ multiBranch: v })}
              />
            </div>
          </div>
        </div>

        {/* Card 2: Telegram Bot & Automation */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Send className="w-5 h-5 text-slate-700" />
              <h2 className="text-lg font-extrabold text-slate-900">
                بوت تليجرام والأوتوبيشن المجاني
              </h2>
            </div>
            <span className="px-3 py-1 rounded-full bg-[#DCFCE7] text-[#15803D] text-xs font-bold">
              {settings.telegramConnected ? 'متصل ومُفعّل' : 'غير متصل'}
            </span>
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1.5">
              Chat ID الخاص بصاحب المعرض
            </label>
            <input
              type="text"
              dir="ltr"
              value={settings.telegramChatId}
              onChange={(e) => updateSettings({ telegramChatId: e.target.value })}
              className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm font-bold text-slate-700 tabular-nums"
            />
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-slate-800">ملخص آخر اليوم</span>
              <ToggleSwitch
                checked={settings.dailySummaryEnabled}
                onChange={(v) => updateSettings({ dailySummaryEnabled: v })}
              />
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-slate-800">جرس الأمان الفوري والرقابة</span>
              <ToggleSwitch
                checked={settings.securityAlertsEnabled}
                onChange={(v) => updateSettings({ securityAlertsEnabled: v })}
              />
            </div>
          </div>

          <button
            type="button"
            onClick={() => setTelegramOpen(true)}
            className="w-full py-2.5 rounded-xl bg-sky-50 hover:bg-sky-100 text-sky-700 font-bold text-sm border border-sky-200 transition-colors cursor-pointer"
          >
            📱 فتح محاكاة بوت تليجرام التفاعلي
          </button>
        </div>

        {/* Card 3: Backup & Restore */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
          <h2 className="text-lg font-extrabold text-slate-900">
            النسخ الاحتياطي واستعادة قاعدة البيانات
          </h2>

          <div className="flex items-center gap-2 text-xs text-slate-600">
            <span className="w-2.5 h-2.5 rounded-full bg-[#16A34A]" />
            <span>
              آخر نسخة احتياطية: تم الحفظ تلقائياً عبر تليجرام {settings.lastBackupTime}
            </span>
          </div>

          <div className="space-y-2.5 pt-1">
            <button
              type="button"
              onClick={triggerBackup}
              className="w-full py-3 rounded-xl bg-[#1E6CEB] hover:bg-[#1D4ED8] text-white font-bold text-sm shadow-sm transition-colors cursor-pointer"
            >
              أخذ نسخة احتياطية الآن
            </button>

            <button
              type="button"
              onClick={() =>
                showToast('تم التحقق من سلامة النسخة الاحتياطية وجاهزيتها للاستعادة', 'info')
              }
              className="w-full py-3 rounded-xl bg-white hover:bg-emerald-50 text-[#15803D] border-2 border-[#16A34A] font-bold text-sm transition-colors cursor-pointer"
            >
              استعادة نسخة احتياطية / استيراد قاعدة بيانات قديمة
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
