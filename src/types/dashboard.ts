import { ApexOptions } from "apexcharts";

export interface DashboardStat {
  id: number;
  value: number;
  unit?: string;
  label: string;
  change: string;
  changeType: "up" | "down";
  color: string;
  innerIcon?:string;
  icon: string;
}

export interface TopCustomer {
  id: number;
  customers: string;
  image: string;
  customerId: string;
  totalPurchase: string;
  totalPrice: string;
}

export interface TopCustomersNameProps{
  image:string;
  name:string;
  customerId:string
}

export type ProductName = {
  img: string;
  name: string;
  proId: string;
}

export interface RecentOrdersType {
  id: number;
  productName: ProductName;
  customers: string;
  qty: string;
  totalPrice: string;
  orderDate: string;
  status: string; 
}

export interface TimelineItem {
  time: string;
  colorClass: string;
  title: string;
}

export type WidgetType = {
  id: number;
  title: string;
  count: number;
  suffix?: string;
  percent: string;
  percentType: "up" | "down";
  color: "primary" | "warning" | "secondary" | "success";
  icon: string; 
  prefix?: string; 
};

export interface RecentTransactionsType {
  id: number;
  transactionID: string;
  date: string;
  customers: string;
  product: string;
  qTY: string;
  payments: string;
  totalAmount: string;
}

export interface RecentOrderType {
  id: string;
  title: string;
  image: string;
  alt: string;
}

export interface EComRecentOrderType {
  item: string;
  image: string;
  proId: string;
  qty: string;
  price: string;
  totalPrice: string;
}

export interface CategoryType {
  id: number;
  title: string;
  image: string;
  alt: string;
  count: string;
  link: string;
}

export interface ActivityType {
  id: number;
  dotClass: string;
  date: string;
  title: string;
  description: string;
}

export interface BalanceCardType {
  id: number;
  label: string;
  icon: string;   
  value: number;
  prefix?: string;
}

export interface StockReportType {
  id: number;
  item: string;
  image: string;
  productID: string;
  qty: string;
  price: string;
  status: string;
}

export interface BestSellersType {
  id: number;
  name: string;
  image: string;
  company: string;
  category: string;
  earnings: string;
}

export interface PaymentGatewayType {
  id: number;
  name: string;
  icon: string;       
  borderClass: string;
  bgClass: string;    
  fillClass: string;  
  amount: string;
  status: string;
}

export interface TrendingProductsType {
  id: number;
  name: string;
  image: string;
  category: string;
  sold: string; 
}

export interface CourseBoxType {
  id: number;
  icon: string;        
  iconColor?: string;   
  count: number;
  title: string;
  link: string;
}

export interface TopMentorsType {
  id: number;
  name: string;
  image: string;
  expertise: string;
  courses: string;
  experience: string;
}

export interface CompletedCourseType {
  id: number;
  name: string;
  image: string;
  courseName: string;
  completionDate: string;
  mentorName: string;
}

export interface TransactionType {
  id: number;
  type: string;
  coin: string;
  date: string;
  amount: string;
  price: string;
  icon: string;
}

export interface WidgetItemsType {
  id: number;
  title: string;
  subtitle: string;
  icon: string;
  colorClass: string;
  value: string;
  percent: string;
  percentClass: string;
  chartData: {
    color: string[];
    dropshadowColor: string;
    label: string[];
    widgetYseries: number[];
  };
}

export interface MyCurrenciesType {
  id: number;
  name: string;
  icon: string;
  color: string;
  price: string;
  change: string;
  trending: string;
  totalBalance: string;
  totalCoin: string;
  action: string;
}

type FormField = {
  id: string;
  label: string;
  placeholder: string;
  selectClass: string;
  options: string[];
};

export type CardType = {
  id: number;
  title: string;
  fields: FormField[];
  buttonText: string;
};

export type AverageSalePricesType = {
  id: number;
  name: string;
  icon: string;    
  totalMarketCap?:string;   
  color: string;
  usd: string;
  eth: string;
  btc: string;
  priceChange: string;
};

export interface RadialData {
  color: string[];
  dropshadowColor: string;
  radialYseries?: number[];
}

export type AllCampaignsType = {
  id: number;
  platform: string; 
  iconName?:string;    
  campaign: string;     
  geo: string;          
  trending: string;
  profitability: string;
  impressions: string;   
  status:string;
};

export type AnalyticsCardType = {
  id: string;
  percentage: number;
  title: string;
  change: string;
  isPositive: boolean;
};

export interface WidgetChartConfig {
  color: string[];
  dropshadowColor: string;
  label: string[];
  widgetYseries: number[];
}

export interface TopNftType {
  id: number;
  image: string;
  name: string;
  volume: string;
  trending: string;
  preNumber: string;
  items: string;
}

export interface TopCardItem {
  id: number;
  title: string;
  linkText: string;
  users: {
    img: string;
    name: string;
    subText: string;
    action?: string; 
    badgeImg?: string;
    status?: string;
    timeAgo?: string;
  }[];
}

export interface CreatorsType {
  id: number;
  image: string;
  name: string;
  subTitle: string;
  creations: string;
  followers: string;
}

export interface ArtworksType {
  id: number;
  image: string;
  name: string;
  subTitle: string;
  totalSales: string;
  totalUSD: string;
}

export interface ActivityItem {
  dotClass: string;
  date: string;
  title: string;
  description: string;
  author: string;
  timeAgo: string;
  badge?: {
    text: string;
    className: string;
  };
}

export interface StudentLeader {
  rank: number;
  rankImg?: string;
  userImg: string;
  name: string;
  grade: string;
  percentage: string;
}

export interface UnpaidFeesType {
  id: number;
  name: string;
  image: string;
  stuId: string;
  standard: string;
  section: string;
  fees: string;
  dueDate: string;
}

export interface TopStudentsType {
  id: number;
  name: string;
  image: string;
  stuId: string;
  marks: string;
  percentage: string;
  year: string;
  standard: string;
}

export interface NewStudentsType {
  id: number;
  name: string;
  image: string;
  stuId: string;
  standard: string;
  section: string;
  admissionDate: string;
}

export interface Product {
  id: number;
  title: string;
  price: number;
  image: string;
  quantity: number;
  category: string;
}

export interface ProductDashboardState {
  products: Product[]; 
  cart: Product[];    
}

export interface DealsType {
  id: number;
  dealId: string;
  dealName: string;
  amount: string;
  closeDate: string;
}

export interface LeadsType {
  id: number;
  img: string;
  name: string;
  date: string;
  email: string;
  assignedImg: string;
  assignedName: string;
  status: string;
}

export interface AnalyticsCardData {
  title: string;
  value: string;
  change: string;
  changeType: "up" | "down";
  changeColor: string;
  iconBg: string;
  iconId: string;
  chartConfig: ApexOptions
}

export interface PageAnalyticsType {
  id: number;
  pageName: string;
  pageViews: string;
  bounceRate: string;
  clickRate: string;
  devices: string;
}

export type AnalyticsTreadType = {
  id: number;
  title: string;
  value: string;
  trend: string;
  percent: string;
  color: string;
  icon: string; 
  progressClass?:string;
  progress?: number; 
  chartConfig?: ApexOptions; 
};

export type EmployeeListType = {
  id: number;
  image: string;
  name: string;
  empID: string;
  emailID: string;
  joiningDate: string;
  role: string;
};

export type AttOverviewType = {
  id: number;
  name: string;
  designation: string;
  checkInTime: string;
  status: string;
};

export type ActivityUpdate = {
  id: number;
  title: string;
  location: string;
  time: string;
  images: string[];
  color:string;
};

export interface TodayScheduleComType{
  data:ActivityUpdate[];
}

export type LeaveRequestType = {
  id: number;
  image: string;
  name: string;
  date: string;
  reason: string;
};

export type AllProjectsType = {
  id: number;
  img: string;
  name: string;
  proId: string;
  projectName: string;
  startDate: string;
  endDate: string;
  priority: string;
  status: string;
};

export type TeamPerformanceType = {
  id: number;
  name: string;
  assigned: string;
  completed: string;
  rate: string;
};

export type ExpenseType = {
  id: number;
  title: string;
  amount: number;
  trend: "up" | "down";
  percentage: number;
  chartId:string;
  chartOptions: ApexOptions;
};

export type UpcomingDeadlinesType = {
  id: number;
  employee: string;
  task: string;
  deadline: string;
};

export type RecentActivityType = {
  id: number;
  activityDescription: string;
  project: string;
  performedBy: string;
  date: string;
};

export type LogisticsCardType = {
  id: number;
  title: string;
  icon: string; 
  color:string
  count: number;
  postFix?:string;
  change: string;
  changeType: string;
  changeColor: string;
  chartType: string;
  chartData?: ApexOptions; 
};

export type ShipmentTrackingType = {
  id: number;
  shipment: string;
  carrier: string;
  origin: string;
  destination: string;
  currentLocation: string;
  eta: string;
  status: string;
};

export type VehiclesOverviewType = {
  id: number;
  vehicleID: string;
  status: string;
  img: string;
  name: string;
  nextDue: string;
  totalDistance: string;
  location: string;
};