export type PageId =
  | 'dashboard'
  | 'cars'
  | 'car-detail'
  | 'add-car'
  | 'suppliers'
  | 'expenses-sales'
  | 'reports'
  | 'settings';

export type CarStatus = 'في الطريق' | 'في الجمرك' | 'جاهزة للبيع' | 'محجوزة' | 'مباعة';

export type PaymentMethod = 'تحويل بنكي' | 'نقدي' | 'شيك';

export interface Car {
  id: string;
  brand: string;
  model: string;
  year: number;
  color: string;
  chassisNumber: string;
  bodyType: 'sedan' | 'suv' | 'luxury';
  status: CarStatus;
  daysInStock: number;
  purchasePrice: number;
  supplierId: string;
  supplierName: string;
  paidToSupplier: number;
  paymentMethod: PaymentMethod;
  customsCost: number;
  shippingCost: number;
  prepCost: number;
  askingPrice: number;
  soldPrice?: number;
  soldDate?: string;
  brokerCommission?: number;
  otherSaleExpenses?: number;
  buyerName?: string;
}

export interface SupplierLedgerEntry {
  id: string;
  date: string;
  description: string;
  purchaseAmount: number;
  paymentAmount: number;
  type: 'شراء' | 'دفعة';
}

export interface Supplier {
  id: string;
  name: string;
  phone: string;
  openingPurchases: number;
  openingPayments: number;
  entries: SupplierLedgerEntry[];
}

export interface Transaction {
  id: string;
  type: 'شراء' | 'بيع' | 'إسترداد' | 'دفع';
  detail: string;
  date: string;
  amount: number;
  status: 'مسددة' | 'آجل';
}

export interface GeneralExpense {
  id: string;
  title: string;
  category: 'إيجار' | 'رواتب' | 'كهرباء ومرافق' | 'ضيافة وتسويق' | 'صيانة عامة';
  date: string;
  amount: number;
  note?: string;
}

export interface AppSettings {
  simpleMode: boolean;
  partnersModule: boolean;
  foreignCurrency: boolean;
  tradeInModule: boolean;
  installmentsModule: boolean;
  brokersModule: boolean;
  multiBranch: boolean;
  telegramConnected: boolean;
  telegramChatId: string;
  dailySummaryEnabled: boolean;
  securityAlertsEnabled: boolean;
  lastBackupTime: string;
}

export interface TelegramMessage {
  id: string;
  sender: 'bot' | 'user';
  title?: string;
  body: string;
  bullets?: string[];
  time: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  body: string;
  time: string;
  read: boolean;
}

export interface ToastItem {
  id: string;
  message: string;
  type: 'success' | 'info' | 'warning' | 'error';
}
