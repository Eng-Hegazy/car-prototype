import React, { createContext, useContext, useMemo, useState } from 'react';
import {
  INITIAL_CARS,
  INITIAL_EXPENSES,
  INITIAL_NOTIFICATIONS,
  INITIAL_SETTINGS,
  INITIAL_SUPPLIERS,
  INITIAL_TELEGRAM_MESSAGES,
  INITIAL_TRANSACTIONS,
} from '../data/mockData';
import type {
  AppSettings,
  Car,
  GeneralExpense,
  NotificationItem,
  PageId,
  PaymentMethod,
  Supplier,
  TelegramMessage,
  ToastItem,
  Transaction,
} from '../types/rebh';
import { formatNumber, getCarTotalCost, getSupplierTotals } from '../utils/format';

interface AddCarInput {
  brand: string;
  model: string;
  year: number;
  color: string;
  chassisNumber: string;
  bodyType: 'sedan' | 'suv' | 'luxury';
  status: Car['status'];
  purchasePrice: number;
  supplierId: string;
  paidToSupplier: number;
  paymentMethod: PaymentMethod;
  customsCost: number;
  shippingCost: number;
  prepCost: number;
  askingPrice: number;
}

interface RebhContextValue {
  currentPage: PageId;
  setCurrentPage: (page: PageId) => void;
  selectedCarId: string;
  openCarDetail: (carId: string) => void;
  selectedSupplierId: string;
  setSelectedSupplierId: (id: string) => void;
  guestMode: boolean;
  toggleGuestMode: () => void;
  fontScale: number;
  increaseFont: () => void;
  decreaseFont: () => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  telegramOpen: boolean;
  setTelegramOpen: (open: boolean) => void;
  cars: Car[];
  suppliers: Supplier[];
  transactions: Transaction[];
  expenses: GeneralExpense[];
  settings: AppSettings;
  telegramMessages: TelegramMessage[];
  notifications: NotificationItem[];
  toasts: ToastItem[];
  cashBalance: number;
  receivables: number;
  inventoryValue: number;
  totalSupplierDebt: number;
  netWorth: number;
  totalSalesAmount: number;
  realizedNetProfit: number;
  activeCarsCount: number;
  showToast: (message: string, type?: ToastItem['type']) => void;
  addCar: (input: AddCarInput) => void;
  confirmCarSale: (
    carId: string,
    soldPrice: number,
    brokerCommission: number,
    otherExpenses: number,
    buyerName: string
  ) => void;
  recordSupplierPayment: (
    supplierId: string,
    amount: number,
    method: PaymentMethod,
    note?: string
  ) => void;
  addSupplier: (name: string, phone: string) => void;
  collectCustomerPayment: (amount: number, customerName: string, note?: string) => void;
  recordExpense: (
    title: string,
    category: GeneralExpense['category'],
    amount: number,
    note?: string
  ) => void;
  updateSettings: (partial: Partial<AppSettings>) => void;
  sendTelegramQuery: (text: string) => void;
  triggerBackup: () => void;
  markAllNotificationsRead: () => void;
}

const RebhContext = createContext<RebhContextValue | null>(null);

export const RebhProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentPage, setCurrentPage] = useState<PageId>('dashboard');
  const [selectedCarId, setSelectedCarId] = useState<string>('car-corolla-2024');
  const [selectedSupplierId, setSelectedSupplierId] = useState<string>('sup-agamy');
  const [guestMode, setGuestMode] = useState<boolean>(false);
  const [fontScale, setFontScale] = useState<number>(100);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [telegramOpen, setTelegramOpen] = useState<boolean>(false);

  const [cars, setCars] = useState<Car[]>(INITIAL_CARS);
  const [suppliers, setSuppliers] = useState<Supplier[]>(INITIAL_SUPPLIERS);
  const [transactions, setTransactions] = useState<Transaction[]>(INITIAL_TRANSACTIONS);
  const [expenses, setExpenses] = useState<GeneralExpense[]>(INITIAL_EXPENSES);
  const [settings, setSettings] = useState<AppSettings>(INITIAL_SETTINGS);
  const [telegramMessages, setTelegramMessages] = useState<TelegramMessage[]>(
    INITIAL_TELEGRAM_MESSAGES
  );
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const [cashBalance, setCashBalance] = useState<number>(1820000);
  const [receivables, setReceivables] = useState<number>(150000);

  const showToast = (message: string, type: ToastItem['type'] = 'success') => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3500);
  };

  const pushTelegramAlert = (title: string, body: string) => {
    if (!settings.telegramConnected || !settings.securityAlertsEnabled) return;
    const now = new Date();
    const timeStr = now.toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' });
    setTelegramMessages((prev) => [
      ...prev,
      { id: `tg-${Date.now()}`, sender: 'bot', title, body, time: timeStr },
    ]);
    setNotifications((prev) => [
      { id: `notif-${Date.now()}`, title, body, time: 'الآن', read: false },
      ...prev,
    ]);
  };

  const openCarDetail = (carId: string) => {
    setSelectedCarId(carId);
    setCurrentPage('car-detail');
  };

  const toggleGuestMode = () => {
    const next = !guestMode;
    setGuestMode(next);
    showToast(
      next ? 'تم تفعيل وضع الضيف — تم إخفاء جميع الأرقام المالية' : 'تم إيقاف وضع الضيف',
      'info'
    );
  };

  const increaseFont = () => setFontScale((s) => Math.min(115, s + 5));
  const decreaseFont = () => setFontScale((s) => Math.max(90, s - 5));

  const activeCars = useMemo(() => cars.filter((c) => c.status !== 'مباعة'), [cars]);
  const soldCars = useMemo(() => cars.filter((c) => c.status === 'مباعة'), [cars]);

  const inventoryValue = useMemo(
    () => activeCars.reduce((sum, car) => sum + getCarTotalCost(car), 0),
    [activeCars]
  );

  const totalSupplierDebt = useMemo(
    () => suppliers.reduce((sum, sup) => sum + Math.max(0, getSupplierTotals(sup).remaining), 0),
    [suppliers]
  );

  const netWorth = cashBalance + inventoryValue + receivables - totalSupplierDebt;

  const totalSalesAmount = useMemo(
    () => soldCars.reduce((sum, c) => sum + (c.soldPrice ?? 0), 0),
    [soldCars]
  );

  const realizedNetProfit = useMemo(
    () =>
      soldCars.reduce((sum, c) => {
        const cost = getCarTotalCost(c);
        const sold = c.soldPrice ?? 0;
        const comm = c.brokerCommission ?? 0;
        const other = c.otherSaleExpenses ?? 0;
        return sum + (sold - cost - comm - other);
      }, 0),
    [soldCars]
  );

  const addCar = (input: AddCarInput) => {
    const supplier = suppliers.find((s) => s.id === input.supplierId);
    const supplierName = supplier?.name ?? 'مورد خارجي';
    const newId = `car-${Date.now()}`;
    const newCar: Car = {
      ...input,
      id: newId,
      supplierName,
      daysInStock: 1,
    };

    setCars((prev) => [newCar, ...prev]);

    const today = new Date().toISOString().slice(0, 10);
    if (supplier) {
      setSuppliers((prev) =>
        prev.map((s) => {
          if (s.id !== supplier.id) return s;
          const newEntries = [
            ...s.entries,
            {
              id: `ent-${Date.now()}-p`,
              date: today,
              description: `شراء ${input.brand} ${input.model} ${input.year}`,
              purchaseAmount: input.purchasePrice,
              paymentAmount: 0,
              type: 'شراء' as const,
            },
          ];
          if (input.paidToSupplier > 0) {
            newEntries.push({
              id: `ent-${Date.now()}-pay`,
              date: today,
              description: `${input.paymentMethod} — دفعة شراء ${input.brand} ${input.model}`,
              purchaseAmount: 0,
              paymentAmount: input.paidToSupplier,
              type: 'دفعة' as const,
            });
          }
          return { ...s, entries: newEntries };
        })
      );
    }

    const totalOutflow =
      input.paidToSupplier + input.customsCost + input.shippingCost + input.prepCost;
    setCashBalance((c) => c - totalOutflow);

    const remaining = input.purchasePrice - input.paidToSupplier;
    setTransactions((prev) => [
      {
        id: `tx-${Date.now()}`,
        type: 'شراء',
        detail: `شراء ${input.brand} ${input.model} ${input.year} (${input.chassisNumber})`,
        date: today,
        amount: input.purchasePrice,
        status: remaining > 0 ? 'آجل' : 'مسددة',
      },
      ...prev,
    ]);

    pushTelegramAlert(
      '🚗 تسجيل سيارة جديدة',
      `تمت إضافة ${input.brand} ${input.model} ${input.year} بتكلفة إجمالية ${formatNumber(
        getCarTotalCost(newCar)
      )} ج.م.`
    );
    showToast(`تمت إضافة ${input.brand} ${input.model} ${input.year} إلى المخزون بنجاح`);
    setCurrentPage('cars');
  };

  const confirmCarSale = (
    carId: string,
    soldPrice: number,
    brokerCommission: number,
    otherExpenses: number,
    buyerName: string
  ) => {
    const car = cars.find((c) => c.id === carId);
    if (!car) return;

    const today = new Date().toISOString().slice(0, 10);
    const totalCost = getCarTotalCost(car);
    const netProfit = soldPrice - totalCost - brokerCommission - otherExpenses;

    setCars((prev) =>
      prev.map((c) =>
        c.id === carId
          ? {
              ...c,
              status: 'مباعة',
              soldPrice,
              soldDate: today,
              brokerCommission,
              otherSaleExpenses: otherExpenses,
              buyerName: buyerName || 'عميل نقدي',
            }
          : c
      )
    );

    setCashBalance((c) => c + soldPrice - brokerCommission - otherExpenses);

    setTransactions((prev) => [
      {
        id: `tx-${Date.now()}`,
        type: 'بيع',
        detail: `بيع ${car.brand} ${car.model} ${car.year} — ${buyerName || 'عميل نقدي'}`,
        date: today,
        amount: soldPrice,
        status: 'مسددة',
      },
      ...prev,
    ]);

    pushTelegramAlert(
      '✅ تم اعتماد بيعة جديدة',
      `تم بيع ${car.brand} ${car.model} ${car.year} بمبلغ ${formatNumber(
        soldPrice
      )} ج.م بصافي ربح ${formatNumber(netProfit)} ج.م.`
    );

    showToast(`تم اعتماد بيع ${car.brand} ${car.model} بنجاح!`);
    setCurrentPage('cars');
  };

  const recordSupplierPayment = (
    supplierId: string,
    amount: number,
    method: PaymentMethod,
    note?: string
  ) => {
    const sup = suppliers.find((s) => s.id === supplierId);
    if (!sup || amount <= 0) return;

    const today = new Date().toISOString().slice(0, 10);
    const desc = note?.trim() ? `${method} — ${note.trim()}` : `${method} — دفعة سداد للمورد`;

    setSuppliers((prev) =>
      prev.map((s) =>
        s.id === supplierId
          ? {
              ...s,
              entries: [
                ...s.entries,
                {
                  id: `ent-${Date.now()}`,
                  date: today,
                  description: desc,
                  purchaseAmount: 0,
                  paymentAmount: amount,
                  type: 'دفعة',
                },
              ],
            }
          : s
      )
    );

    setCashBalance((c) => c - amount);
    setTransactions((prev) => [
      {
        id: `tx-${Date.now()}`,
        type: 'دفع',
        detail: `دفعة للمورد: ${sup.name}`,
        date: today,
        amount,
        status: 'مسددة',
      },
      ...prev,
    ]);

    pushTelegramAlert(
      '💸 دفعة صادرة لمورد',
      `تم سداد مبلغ ${formatNumber(amount)} ج.م إلى ${sup.name} (${method}).`
    );
    showToast(`تم تسجيل دفعة بمبلغ ${formatNumber(amount)} ج.م للمورد`);
  };

  const addSupplier = (name: string, phone: string) => {
    const id = `sup-${Date.now()}`;
    setSuppliers((prev) => [
      ...prev,
      { id, name, phone, openingPurchases: 0, openingPayments: 0, entries: [] },
    ]);
    setSelectedSupplierId(id);
    showToast(`تمت إضافة المورد ${name} بنجاح`);
  };

  const collectCustomerPayment = (amount: number, customerName: string, note?: string) => {
    if (amount <= 0) return;
    const today = new Date().toISOString().slice(0, 10);
    setCashBalance((c) => c + amount);
    setReceivables((r) => Math.max(0, r - amount));
    setTransactions((prev) => [
      {
        id: `tx-${Date.now()}`,
        type: 'إسترداد',
        detail: `تحصيل من ${customerName}${note ? ` — ${note}` : ''}`,
        date: today,
        amount,
        status: 'مسددة',
      },
      ...prev,
    ]);
    pushTelegramAlert(
      '🔔 تنبيه أمان فوري',
      `تم تحصيل مبلغ ${formatNumber(amount)} ج.م من العميل ${customerName}.`
    );
    showToast(`تم تسجيل تحصيل ${formatNumber(amount)} ج.م بنجاح`);
  };

  const recordExpense = (
    title: string,
    category: GeneralExpense['category'],
    amount: number,
    note?: string
  ) => {
    if (amount <= 0) return;
    const today = new Date().toISOString().slice(0, 10);
    setExpenses((prev) => [
      { id: `exp-${Date.now()}`, title, category, date: today, amount, note },
      ...prev,
    ]);
    setCashBalance((c) => c - amount);
    setTransactions((prev) => [
      {
        id: `tx-${Date.now()}`,
        type: 'دفع',
        detail: `مصروف (${category}): ${title}`,
        date: today,
        amount,
        status: 'مسددة',
      },
      ...prev,
    ]);
    showToast(`تم تسجيل مصروف "${title}" بقيمة ${formatNumber(amount)} ج.م`);
  };

  const updateSettings = (partial: Partial<AppSettings>) => {
    setSettings((prev) => ({ ...prev, ...partial }));
    showToast('تم حفظ إعدادات النظام', 'info');
  };

  const triggerBackup = () => {
    const timeStr = new Date().toLocaleTimeString('ar-EG', {
      hour: '2-digit',
      minute: '2-digit',
    });
    setSettings((prev) => ({ ...prev, lastBackupTime: `اليوم ${timeStr}` }));
    pushTelegramAlert(
      '💾 نسخة احتياطية جديدة',
      `تم أخذ نسخة احتياطية كاملة لقاعدة البيانات وحفظها بنجاح الساعة ${timeStr}.`
    );
    showToast('تم إنشاء نسخة احتياطية وإرسالها عبر تليجرام بنجاح');
  };

  const sendTelegramQuery = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const timeStr = new Date().toLocaleTimeString('ar-EG', {
      hour: '2-digit',
      minute: '2-digit',
    });

    const userMsg: TelegramMessage = {
      id: `tg-u-${Date.now()}`,
      sender: 'user',
      body: trimmed,
      time: timeStr,
    };

    let botReply: TelegramMessage;
    const readyCars = cars.filter((c) => c.status === 'جاهزة للبيع');

    if (trimmed.includes('الجاهزة') || trimmed.includes('العربيات')) {
      botReply = {
        id: `tg-b-${Date.now() + 1}`,
        sender: 'bot',
        title: `🚗 العربيات الجاهزة للبيع (${readyCars.length} سيارة)`,
        body: '',
        bullets: readyCars.map(
          (c) => `${c.brand} ${c.model} ${c.year} — المطلوب: ${formatNumber(c.askingPrice)} ج.م`
        ),
        time: timeStr,
      };
    } else if (trimmed.includes('فلوسي')) {
      botReply = {
        id: `tg-b-${Date.now() + 1}`,
        sender: 'bot',
        title: '💰 ملخص السيولة وصافي رأس المال الآن',
        body: '',
        bullets: [
          `كاش في الخزائن: ${formatNumber(cashBalance)} ج.م`,
          `قيمة المخزون بالتكلفة: ${formatNumber(inventoryValue)} ج.م`,
          `مستحقات عند المشترين: ${formatNumber(receivables)} ج.م`,
          `اللي عليّا للموردين: ${formatNumber(totalSupplierDebt)} ج.م`,
          `صافي رأس المال: ${formatNumber(netWorth)} ج.م`,
        ],
        time: timeStr,
      };
    } else if (trimmed.includes('مكسب')) {
      botReply = {
        id: `tg-b-${Date.now() + 1}`,
        sender: 'bot',
        title: '📈 مكسب الشهر ده',
        body: '',
        bullets: [
          `إجمالي المبيعات: ${formatNumber(totalSalesAmount)} ج.م`,
          `صافي الربح المحقق: ${formatNumber(realizedNetProfit)} ج.م`,
          `عدد السيارات المباعة: ${soldCars.length} سيارة`,
        ],
        time: timeStr,
      };
    } else if (trimmed.includes('للموردين')) {
      botReply = {
        id: `tg-b-${Date.now() + 1}`,
        sender: 'bot',
        title: `📋 المستحق للموردين (${formatNumber(totalSupplierDebt)} ج.م)`,
        body: '',
        bullets: suppliers.map((s) => {
          const { remaining } = getSupplierTotals(s);
          return `${s.name}: ${formatNumber(remaining)} ج.م`;
        }),
        time: timeStr,
      };
    } else if (trimmed.includes('أسرع')) {
      botReply = {
        id: `tg-b-${Date.now() + 1}`,
        sender: 'bot',
        title: '⚡ أسرع العربيات مبيعاً',
        body: 'متوسط سرعة الدوران للموديلات الاقتصادية ممتاز:',
        bullets: [
          'تويوتا كورولا: 12 يوم (الأسرع)',
          'نيسان صني: 15 يوم',
          'موديلات فاخرة / استيراد: 60 يوم',
        ],
        time: timeStr,
      };
    } else {
      botReply = {
        id: `tg-b-${Date.now() + 1}`,
        sender: 'bot',
        title: '🤖 بوت ربح | REBH',
        body: `تم استلام استفسارك: "${trimmed}". يمكنك استخدام الأزرار السريعة بالأسفل للحصول على تقارير لحظية من المعرض.`,
        time: timeStr,
      };
    }

    setTelegramMessages((prev) => [...prev, userMsg, botReply]);
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  return (
    <RebhContext.Provider
      value={{
        currentPage,
        setCurrentPage,
        selectedCarId,
        openCarDetail,
        selectedSupplierId,
        setSelectedSupplierId,
        guestMode,
        toggleGuestMode,
        fontScale,
        increaseFont,
        decreaseFont,
        searchQuery,
        setSearchQuery,
        telegramOpen,
        setTelegramOpen,
        cars,
        suppliers,
        transactions,
        expenses,
        settings,
        telegramMessages,
        notifications,
        toasts,
        cashBalance,
        receivables,
        inventoryValue,
        totalSupplierDebt,
        netWorth,
        totalSalesAmount,
        realizedNetProfit,
        activeCarsCount: activeCars.length,
        showToast,
        addCar,
        confirmCarSale,
        recordSupplierPayment,
        addSupplier,
        collectCustomerPayment,
        recordExpense,
        updateSettings,
        sendTelegramQuery,
        triggerBackup,
        markAllNotificationsRead,
      }}
    >
      {children}
    </RebhContext.Provider>
  );
};

export function useRebh() {
  const ctx = useContext(RebhContext);
  if (!ctx) throw new Error('useRebh must be used inside RebhProvider');
  return ctx;
}
