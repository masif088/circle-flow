import { ImagePath } from "@/constants";
import {
  ActivityType,
  BalanceCardType,
  BestSellersType,
  CategoryType,
  EComRecentOrderType,
  PaymentGatewayType,
  RecentOrderType,
  RecentTransactionsType,
  StockReportType,
  TrendingProductsType,
  WidgetType,
} from "@/types/dashboard";
import { ApexOptions } from "apexcharts";
import Image from "next/image";
import { TableColumn } from "react-data-table-component";
import { Button } from "reactstrap";

export const WidgetData: WidgetType[] = [
  {
    id: 1,
    title: "New Orders",
    count: 2435,
    percent: "+50%",
    percentType: "up",
    color: "primary",
    icon: "new-order",
  },
  {
    id: 2,
    title: "New Customers",
    count: 2908,
    percent: "+20%",
    percentType: "up",
    color: "warning",
    icon: "customers",
  },
  {
    id: 3,
    title: "Average Sale",
    count: 389,
    suffix: "k",
    percent: "-10%",
    percentType: "down",
    color: "secondary",
    icon: "sale",
    prefix: "$",
  },
  {
    id: 4,
    title: "Gross Profit",
    count: 3908,
    percent: "+80%",
    percentType: "up",
    color: "success",
    icon: "profit",
    prefix: "$",
  },
];

export const UsersList = [
  {
    id: 1,
    image: "dashboard/user/1.jpg",
    name: "Jane Cooper",
    email: "jane@gmail.com",
  },
  {
    id: 2,
    image: "dashboard/user/2.jpg",
    name: "Cameron Willia",
    email: "cameron@gmail.com",
  },
  {
    id: 3,
    image: "dashboard/user/9.jpg",
    name: "Floyd Miles",
    email: "floyd@gmail.com",
  },
  {
    id: 4,
    image: "dashboard/user/5.jpg",
    name: "Dianne Russell",
    email: "dianne@gmail.com",
  },
  {
    id: 5,
    image: "dashboard/user/3.jpg",
    name: "Guy Hawkins",
    email: "guy@gmail.com",
  },
];

export const ChartSalesReport: ApexOptions = {
  series: [
    {
      name: "Sales",
      data: [23, 23, 20, 20, 32, 32, 40, 32, 32, 25, 30, 30],
    },
    {
      name: "sales",
      data: [22, 22, 19, 19, 31, 31, 39, 31, 31, 24, 29, 29],
    },
    {
      name: "sales",
      data: [21, 21, 18, 18, 30, 30, 38, 30, 30, 23, 28, 28],
    },
    {
      name: "sales",
      data: [20, 20, 17, 17, 29, 29, 37, 29, 29, 22, 27, 27],
    },
    {
      name: "sales",
      data: [19, 19, 16, 16, 28, 28, 36, 28, 28, 21, 26, 26],
    },
    {
      name: "sales",
      data: [18, 18, 15, 15, 27, 27, 35, 27, 27, 20, 25, 25],
    },
    {
      name: "sales",
      data: [17, 17, 14, 14, 26, 26, 34, 26, 26, 19, 24, 24],
    },
    {
      name: "sales",
      data: [16, 16, 13, 13, 25, 25, 33, 25, 25, 18, 23, 23],
    },
    {
      name: "sales",
      data: [16, 16, 13, 13, 25, 25, 33, 25, 25, 18, 23, 23],
    },
    {
      name: "sales",
      data: [15, 15, 12, 12, 24, 24, 32, 24, 24, 17, 22, 22],
    },
    {
      name: "sales",
      data: [14, 14, 11, 11, 23, 23, 31, 23, 23, 16, 21, 21],
    },
    {
      name: "sales",
      data: [13, 13, 10, 10, 22, 22, 30, 22, 22, 15, 20, 20],
    },
  ],
  chart: {
    height: 235,
    type: "line",
    toolbar: { show: false },
  },
  colors: new Array(12).fill("#7064F5"),
  fill: {
    type: "gradient",
    gradient: {
      shade: "dark",
      type: "horizontal",
      shadeIntensity: 1,
      gradientToColors: new Array(12).fill("#FF8BA7"),
      inverseColors: true,
      opacityFrom: 1,
      opacityTo: 1,
      colorStops: [
        { offset: 0, color: "#e183b7", opacity: 1 },
        { offset: 20, color: "#ff8ba7", opacity: 1 },
        { offset: 30, color: "#b377d0", opacity: 1 },
        { offset: 65, color: "#7064f5", opacity: 1 },
        { offset: 70, color: "#b778cf", opacity: 1 },
        { offset: 80, color: "#eb86b2", opacity: 1 },
        { offset: 100, color: "#a873d7", opacity: 1 },
      ],
    },
  },
  dataLabels: { enabled: false },
  stroke: { curve: "smooth", width: 2 },
  grid: {
    borderColor: "#e7e7e7",
    position: "back",
    yaxis: { lines: { show: false } },
    column: {
      colors: ["transparent", "var(--light-background)"],
      opacity: 0.5,
    },
  },
  xaxis: {
    categories: ["01", "03", "05", "07", "09", "10", "11", "12", "15", "16", "18"],
    tickAmount: 6,
    tickPlacement: "on",
    axisTicks: { show: false },
    axisBorder: { show: false },
    tooltip: { enabled: false },
  },
  yaxis: {
    min: 5,
    max: 40,
    axisBorder: {
      show: true,
      color: "var(--chart-border)",
      offsetX: 12,
      offsetY: 5,
    },
  },
  legend: { show: false },
  tooltip: { shared: false },
  responsive: [
    { breakpoint: 1400, options: { chart: { height: 210 } } },
    { breakpoint: 768, options: { chart: { height: 240 } } },
    { breakpoint: 628, options: { chart: { height: 210 } } },
  ],
};

export const OptionsProfit: ApexOptions = {
  labels: ["Shoes", "Grocery", "Other"],
  series: [30, 55, 35],
  chart: {
    type: "donut",
    height: 275,
  },
  dataLabels: {
    enabled: false,
  },
  legend: {
    position: "bottom",
    fontSize: "14px",
    fontFamily: "Rubik, sans-serif",
    fontWeight: 500,
    labels: {
      colors: "var(--chart-text-color)",
    },
    markers: {
      size: 6,
    },
    itemMargin: {
      horizontal: 7,
      vertical: 0,
    },
  },
  stroke: {
    width: 10,
    colors: ["var(--light2)"],
  },
  plotOptions: {
    pie: {
      expandOnClick: false,
      donut: {
        size: "83%",
        labels: {
          show: true,
          name: {
            offsetY: 4,
          },
          total: {
            show: true,
            fontSize: "20px",
            fontFamily: "Rubik, sans-serif",
            fontWeight: 500,
            label: "$ 34,098",
            formatter: () => "Total Profit",
          },
        },
      },
    },
  },
  states: {
    hover: {
      filter: {
        type: "none",
      },
    },
    active: {
      allowMultipleDataPointsSelection: false,
      filter: {
        type: "none",
      },
    },
  },
  colors: ["#54BA4A", "var(--theme-default)", "#FFA941"],
  responsive: [
    {
      breakpoint: 1425,
      options: {
        chart: {
          height: 270,
        },
      },
    },
    {
      breakpoint: 1400,
      options: {
        chart: {
          height: 320,
        },
      },
    },
    {
      breakpoint: 480,
      options: {
        chart: {
          height: 250,
        },
      },
    },
  ],
};

export const RecentTransactionsList: RecentTransactionsType[] = [
  {
    id: 1,
    transactionID: "#541285",
    date: "20 Feb 2025",
    customers: "Wade Warren",
    product: "Samsung TV",
    qTY: "512",
    payments: "PayPal",
    totalAmount: "$52.00",
  },
  {
    id: 2,
    transactionID: "#558964",
    date: "02 Jun 2025",
    customers: "Albert Flores",
    product: "Spring Bed",
    qTY: "620",
    payments: "Gpay",
    totalAmount: "$82.00",
  },
  {
    id: 3,
    transactionID: "#562100",
    date: "20 Sep 2025",
    customers: "Cody Fisher",
    product: "Comfort Sofa",
    qTY: "208",
    payments: "Credit Card",
    totalAmount: "$45.87",
  },
  {
    id: 4,
    transactionID: "#968357",
    date: "16 Feb 2025",
    customers: "Esther Howard",
    product: "Samsung TV",
    qTY: "754",
    payments: "PayPal",
    totalAmount: "$44.00",
  },
  {
    id: 5,
    transactionID: "#545710",
    date: "10 Sep 2025",
    customers: "Cody Fisher",
    product: "Comfort Sofa",
    qTY: "500",
    payments: "Credit Card",
    totalAmount: "$14.35",
  },
  {
    id: 6,
    transactionID: "#369451",
    date: "13 Aug 2025",
    customers: "Jenny Wilson",
    product: "Long Dress",
    qTY: "212",
    payments: "Bank Transfer",
    totalAmount: "$12.32",
  },
];

export const RecentTransactionsColumns: TableColumn<RecentTransactionsType>[] = [
  {
    name: "Transaction ID",
    selector: (row: RecentTransactionsType) => `${row.transactionID}`,
    sortable: true,
  },
  {
    name: "Date",
    selector: (row: RecentTransactionsType) => `${row.date}`,
    sortable: true,
  },
  {
    name: "Customers",
    selector: (row: RecentTransactionsType) => `${row.customers}`,
    sortable: true,
  },
  {
    name: "Product",
    selector: (row: RecentTransactionsType) => `${row.product}`,
    sortable: true,
  },
  {
    name: "QTY",
    selector: (row: RecentTransactionsType) => `${row.qTY}`,
    sortable: true,
  },
  {
    name: "Payments",
    selector: (row: RecentTransactionsType) => `${row.payments}`,
    sortable: true,
  },
  {
    name: "Total Amount",
    selector: (row: RecentTransactionsType) => `${row.totalAmount}`,
    sortable: true,
  },
];

export const WebsiteTrafficOption: ApexOptions = {
  series: [
    {
      name: "Active",
      data: [18, 10, 65, 18, 28, 10],
    },
    {
      name: "Bounce",
      data: [25, 50, 30, 30, 25, 45],
    },
  ],
  chart: {
    type: "bar",
    height: 270,
    toolbar: { show: false },
  },
  plotOptions: {
    bar: {
      horizontal: false,
      columnWidth: "50%",
    },
  },
  dataLabels: { enabled: false },
  stroke: {
    show: true,
    width: 6,
    colors: ["transparent"],
  },
  grid: {
    show: true,
    borderColor: "var(--chart-border)",
    xaxis: { lines: { show: true } },
  },
  colors: ["#FFA941", "var(--theme-default)"],
  xaxis: {
    categories: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    tickAmount: 4,
    tickPlacement: "between",
    labels: { style: { fontFamily: "Rubik, sans-serif" } },
    axisBorder: { show: false },
    axisTicks: { show: false },
  },
  yaxis: {
    min: 0,
    max: 100,
    tickAmount: 5,
    labels: { style: { fontFamily: "Rubik, sans-serif" } },
  },
  fill: { opacity: 1 },
  legend: {
    position: "top",
    horizontalAlign: "left",
    fontFamily: "Rubik, sans-serif",
    fontSize: "14px",
    fontWeight: 500,
    labels: { colors: "var(--chart-text-color)" },
    markers: { size: 6 },
    itemMargin: { horizontal: 10 },
  },
  responsive: [
    { breakpoint: 1639, options: { chart: { height: 255 } } },
    { breakpoint: 1400, options: { chart: { height: 272 } } },
    { breakpoint: 1366, options: { plotOptions: { bar: { columnWidth: "80%" } } } },
    { breakpoint: 992, options: { plotOptions: { bar: { columnWidth: "70%" } } } },
    { breakpoint: 768, options: { plotOptions: { bar: { columnWidth: "30%" } } } },
    {
      breakpoint: 576,
      options: {
        plotOptions: { bar: { columnWidth: "60%" } },
        grid: { padding: { right: 5 } },
      },
    },
  ],
};

export const RecentOrdersItems: RecentOrderType[] = [
  {
    id: "1",
    title: "Furniture",
    image: "dashboard-2/order/1.png",
    alt: "vector T-shirt",
  },
  {
    id: "2",
    title: "Sports",
    image: "dashboard-2/order/2.png",
    alt: "vector television",
  },
  {
    id: "3",
    title: "Electronics",
    image: "dashboard-2/order/3.png",
    alt: "vector headphone",
  },
  {
    id: "4",
    title: "Jewelry",
    image: "dashboard-2/order/4.png",
    alt: "vector chair",
  },
  {
    id: "5",
    title: "Clothing",
    image: "dashboard-2/order/5.png",
    alt: "vector lamp",
  },
  {
    id: "6",
    title: "Shoes",
    image: "dashboard-2/order/7.png",
    alt: "shoes",
  },
];

export const FurnitureList: EComRecentOrderType[] = [
  {
    item: "Office chair",
    image: "dashboard-2/order/sub-product/4.png",
    proId: "#CFDE-2163",
    qty: "X1",
    price: "$56.00",
    totalPrice: "$100.00",
  },
  {
    item: "Wooden table",
    image: "dashboard-2/order/sub-product/3.png",
    proId: "#CFDE-2780",
    qty: "X2",
    price: "$156.00",
    totalPrice: "$870.00",
  },
];

export const SportsList: EComRecentOrderType[] = [
  {
    item: "Rugby ball",
    image: "dashboard-2/order/sub-product/5.png",
    proId: "#CFDE-2163",
    qty: "X1",
    price: "$56.00",
    totalPrice: "$390.00",
  },
  {
    item: "Soccer ball",
    image: "dashboard-2/order/sub-product/6.png",
    proId: "#CFDE-2780",
    qty: "X2",
    price: "$100.00",
    totalPrice: "$870.00",
  },
];

export const ElectronicsList: EComRecentOrderType[] = [
  {
    item: "Office clock",
    image: "dashboard-2/order/sub-product/1.png",
    proId: "#CFDE-2163",
    qty: "X1",
    price: "$56.00",
    totalPrice: "$100.00",
  },
  {
    item: "Coffee maker",
    image: "dashboard-2/order/sub-product/2.png",
    proId: "#CFDE-2780",
    qty: "X2",
    price: "$156.00",
    totalPrice: "$100.00",
  },
];

export const JewelryList: EComRecentOrderType[] = [
  {
    item: "Thyst earring",
    image: "dashboard-2/order/sub-product/7.png",
    proId: "#CFDE-2163",
    qty: "X1",
    price: "$48.00",
    totalPrice: "$50.00",
  },
  {
    item: "Necklace",
    image: "dashboard-2/order/sub-product/8.png",
    proId: "#CFDE-2780",
    qty: "X2",
    price: "$73.00",
    totalPrice: "$75.00",
  },
];

export const ClothingList: EComRecentOrderType[] = [
  {
    item: "Woman short",
    image: "dashboard-2/order/sub-product/9.png",
    proId: "#CFDE-2163",
    qty: "X1",
    price: "$20.00",
    totalPrice: "$25.00",
  },
  {
    item: "Summer t-shirt",
    image: "dashboard-2/order/sub-product/10.png",
    proId: "#CFDE-2780",
    qty: "X2",
    price: "$70.00",
    totalPrice: "$88.00",
  },
];

export const ShoesList: EComRecentOrderType[] = [
  {
    item: "Leather sandals",
    image: "dashboard-2/order/sub-product/11.png",
    proId: "#CFDE-2163",
    qty: "X1",
    price: "$20.00",
    totalPrice: "$25.00",
  },
  {
    item: "Blue sneakers",
    image: "dashboard-2/order/sub-product/12.png",
    proId: "#CFDE-2780",
    qty: "X2",
    price: "$70.00",
    totalPrice: "$88.00",
  },
];

const RecentOrdersName = ({ item }: { item: EComRecentOrderType }) => {
  return (
    <div className="product-content">
      <div className="order-image">
        <Image className="img-fluid" src={`${ImagePath}/${item.image}`} alt="user" width={35} height={35} unoptimized />
      </div>
      <div>
        <h6 className="f-14 mb-0">
          <a href="order_history" className="txt-dark">
            {item.item}
          </a>
        </h6>
        <span className="f-light f-12">Id : {item.proId}</span>
      </div>
    </div>
  );
};

export const RecentOrdersColumns: TableColumn<EComRecentOrderType>[] = [
  {
    name: "Item",
    selector: (row: EComRecentOrderType) => row.item,
    cell: (row: EComRecentOrderType) => <RecentOrdersName item={row} />,
    sortable: true,
    grow: 2,
  },
  {
    name: "Qty",
    selector: (row: EComRecentOrderType) => row.qty,
    sortable: true,
  },
  {
    name: "Price",
    selector: (row: EComRecentOrderType) => row.price,
    sortable: true,
  },
  {
    name: "Total Price",
    selector: (row: EComRecentOrderType) => row.totalPrice,
    sortable: true,
  },
];

export const CategoriesList: CategoryType[] = [
  {
    id: 1,
    title: "Food & Drinks",
    image: "dashboard-2/category/1.png",
    alt: "vector burger",
    count: "(12,200)",
    link: "category.html",
  },
  {
    id: 2,
    title: "Furniture",
    image: "dashboard-2/category/2.png",
    alt: "vector furniture",
    count: "(7,510)",
    link: "category.html",
  },
  {
    id: 3,
    title: "Grocery",
    image: "dashboard-2/category/3.png",
    alt: "vector grocery box",
    count: "(15,475)",
    link: "category.html",
  },
  {
    id: 4,
    title: "Electronics",
    image: "dashboard-2/category/4.png",
    alt: "vector game remote",
    count: "(27,840)",
    link: "category.html",
  },
  {
    id: 5,
    title: "Toys & Games",
    image: "dashboard-2/category/5.png",
    alt: "vector toys",
    count: "(8,788)",
    link: "category.html",
  },
  {
    id: 6,
    title: "Desktop",
    image: "dashboard-2/category/6.png",
    alt: "vector monitor",
    count: "(10,673)",
    link: "category.html",
  },
  {
    id: 7,
    title: "Mobile & Accessories",
    image: "dashboard-2/category/7.png",
    alt: "vector mobile",
    count: "(5,129)",
    link: "category.html",
  },
];

export const ActivityList: ActivityType[] = [
  {
    id: 1,
    dotClass: "activity-dot-warning",
    date: "2nd Sep, Today",
    title: "Ankita Comments this Products",
    description: "It looks amazing in my room, arrived swiftly, and was simple to build",
  },
  {
    id: 2,
    dotClass: "activity-dot-secondary",
    date: "3nd Sep, 2024",
    title: "Jack Purchase",
    description: "It's the centre of attention in my room, and people always comment on it.",
  },
  {
    id: 3,
    dotClass: "activity-dot-success",
    date: "2nd Sep, Today",
    title: "Jerry Comments this Products",
    description: "This couch was a recent buy, and I adore it!",
  },
];

export const BalanceCards: BalanceCardType[] = [
  {
    id: 1,
    label: "Orders",
    icon: "orders",
    value: 10098,
  },
  {
    id: 2,
    label: "Earning",
    icon: "expense",
    value: 12678,
    prefix: "$",
  },
  {
    id: 3,
    label: "Refunds",
    icon: "doller-return",
    value: 3001,
  },
];

export const OptionsOrder: ApexOptions = {
  series: [
    {
      name: "Earning",
      type: "area",
      data: [44, 55, 35, 50, 67, 50, 55, 45, 32, 38, 45],
    },
    {
      name: "Order",
      type: "area",
      data: [35, 30, 23, 40, 50, 35, 40, 52, 67, 50, 55],
    },
    {
      name: "Refunds",
      type: "area",
      data: [25, 20, 15, 25, 32, 20, 30, 35, 23, 30, 20],
    },
  ],
  chart: {
    height: 340,
    type: "line",
    stacked: false,
    toolbar: { show: false },
    dropShadow: { enabled: true, top: 2, left: 0, blur: 4, color: "#000", opacity: 0.08 },
  },
  stroke: { width: [2, 2, 2], curve: "smooth" },
  grid: {
    show: true,
    borderColor: "var(--chart-border)",
    strokeDashArray: 0,
    xaxis: { lines: { show: true } },
    padding: { top: 0, right: 0, bottom: 0, left: 0 },
  },
  colors: ["#7064F5", "#54BA4A", "#FF3364"],
  fill: {
    type: "gradient",
    gradient: { shade: "light", type: "vertical", opacityFrom: 0.4, opacityTo: 0, stops: [0, 100] },
  },
  labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov"],
  markers: {
    discrete: [
      { seriesIndex: 0, dataPointIndex: 2, fillColor: "#7064F5", strokeColor: "var(--white)", size: 5 },
      { seriesIndex: 1, dataPointIndex: 2, fillColor: "#54BA4A", strokeColor: "var(--white)", size: 5 },
      { seriesIndex: 2, dataPointIndex: 2, fillColor: "#FF3364", strokeColor: "var(--white)", size: 5 },
      { seriesIndex: 0, dataPointIndex: 5, fillColor: "#7064F5", strokeColor: "var(--white)", size: 5 },
      { seriesIndex: 1, dataPointIndex: 5, fillColor: "#54BA4A", strokeColor: "var(--white)", size: 5 },
      { seriesIndex: 2, dataPointIndex: 5, fillColor: "#FF3364", strokeColor: "var(--white)", size: 5 },
      { seriesIndex: 0, dataPointIndex: 9, fillColor: "#7064F5", strokeColor: "var(--white)", size: 5 },
      { seriesIndex: 1, dataPointIndex: 9, fillColor: "#54BA4A", strokeColor: "var(--white)", size: 5 },
      { seriesIndex: 2, dataPointIndex: 9, fillColor: "#FF3364", strokeColor: "var(--white)", size: 5 },
    ],
    hover: { size: 5, sizeOffset: 0 },
  },
  xaxis: {
    type: "category",
    tickAmount: 11,
    tickPlacement: "on",
    tooltip: { enabled: false },
    axisBorder: { color: "var(--chart-border)" },
    axisTicks: { show: false },
  },
  legend: { show: false },
  yaxis: { min: 0, max: 67, tickAmount: 6 },
  tooltip: { shared: false, intersect: false },
  responsive: [
    { breakpoint: 1400, options: { chart: { height: 325 } } },
    { breakpoint: 1317, options: { chart: { height: 295 } } },
    { breakpoint: 1200, options: { chart: { height: 280 } } },
    { breakpoint: 1142, options: { chart: { height: 260 } } },
    {
      breakpoint: 992,
      options: {
        chart: { height: 292 },
        xaxis: { type: "category", tickAmount: 5, tickPlacement: "on" },
      },
    },
    { breakpoint: 851, options: { chart: { height: 260 } } },
    { breakpoint: 343, options: { xaxis: { type: "category", tickAmount: 3, tickPlacement: "on" } } },
  ],
};

export const OptionsOrder2: ApexOptions = {
  series: [
    {
      name: "Revenue",
      data: [
        30, 40, 18, 25, 18, 10, 20, 35, 22, 40, 30, 38, 20, 35, 11, 28, 40, 11, 28, 40, 11, 28, 40, 11, 28, 40, 11,
      ],
    },
  ],
  chart: {
    type: "bar",
    height: 180,
    toolbar: {
      show: false,
    },
  },
  plotOptions: {
    bar: {
      horizontal: false,
      columnWidth: "55%",
    },
  },
  colors: ["var(--light-bg)"],
  grid: {
    show: false,
  },
  dataLabels: {
    enabled: false,
  },
  stroke: {
    show: true,
    width: 2,
    colors: ["transparent"],
  },
  xaxis: {
    categories: ["Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct"],
    labels: {
      show: false,
    },
    axisBorder: {
      show: false,
    },
    axisTicks: {
      show: false,
    },
  },
  yaxis: {
    labels: {
      show: false,
    },
    axisBorder: {
      show: false,
    },
    axisTicks: {
      show: false,
    },
  },
  fill: {
    opacity: 0.7,
  },
  tooltip: {
    enabled: false,
  },
  states: {
    hover: {
      filter: {
        type: "none",
      },
    },
    active: {
      allowMultipleDataPointsSelection: false,
      filter: {
        type: "none",
      },
    },
  },
};

export const StockReportList: StockReportType[] = [
  {
    id: 1,
    item: "Shoes",
    image: "dashboard-2/order/sub-product/14.png",
    productID: "#854129",
    qty: "0 PCS",
    price: "$513",
    status: "Out of Stock",
  },
  {
    id: 2,
    item: "Couch",
    image: "dashboard-2/order/sub-product/15.png",
    productID: "#245987",
    qty: "95 PCS",
    price: "$3061",
    status: "In Stock",
  },
  {
    id: 3,
    item: "Bags",
    image: "dashboard-2/order/sub-product/16.png",
    productID: "#357896",
    qty: "45 PCS",
    price: "$1256",
    status: "In Stock",
  },
  {
    id: 4,
    item: "Watch",
    image: "dashboard-2/order/sub-product/24.png",
    productID: "#589456",
    qty: "0 PCS",
    price: "$120",
    status: "Out of Stock",
  },
  {
    id: 5,
    item: "Chair",
    image: "dashboard-2/order/sub-product/25.png",
    productID: "#698789",
    qty: "10 PCS",
    price: "$1200",
    status: "In Stock",
  },
  {
    id: 6,
    item: "Lamp",
    image: "dashboard-2/order/sub-product/26.png",
    productID: "#120447",
    qty: "0 PCS",
    price: "$1200",
    status: "Out of Stock",
  },
];

const StockReportName = ({ item }: { item: StockReportType }) => {
  return (
    <div className="common-flex align-items-center">
      <div className="img-border">
        <Image
          className="img-fluid rounded-circle"
          src={`${ImagePath}/${item.image}`}
          alt="laptop"
          width={35}
          height={35}
          unoptimized
        />
      </div>
      <a className="f-w-500 txt-dark" href="product_report">
        {item.item}
      </a>
    </div>
  );
};

const StockReportStatus = ({ name }: { name: string }) => {
  return (
    <Button
      color=""
      className={`button-light-${name === "Out of Stock" ? "danger" : "success"} txt-${
        name === "Out of Stock" ? "danger" : "success"
      } f-w-500`}
    >
      {name}
    </Button>
  );
};

export const StockReportColumn: TableColumn<StockReportType>[] = [
  {
    name: "Items",
    selector: (row) => row.item,
    cell: (row) => <StockReportName item={row} />,
    sortable: true,
    grow: 2,
  },
  {
    name: "Product ID",
    selector: (row) => `${row.productID}`,
    sortable: true,
  },
  {
    name: "QTY",
    selector: (row) => row.qty,
    sortable: true,
  },
  {
    name: "Price",
    selector: (row) => row.price,
    sortable: true,
  },
  {
    name: "Status",
    cell: (row) => <StockReportStatus name={row.status} />,
    sortable: true,
    grow: 2,
  },
];

export const BestSellersList: BestSellersType[] = [
  {
    id: 1,
    name: "Wade Warren",
    image: "dashboard/user/3.jpg",
    company: "Nexus",
    category: "Electronics",
    earnings: "$32547",
  },
  {
    id: 2,
    name: "Jenny Wilson",
    image: "user/10.jpg",
    company: "Blaze",
    category: "Clothing",
    earnings: "$84206",
  },
  {
    id: 3,
    name: "Guy Hawkins",
    image: "user/14.png",
    company: "SkyEdge",
    category: "Beauty",
    earnings: "$21059",
  },
  {
    id: 4,
    name: "Jacob Jones",
    image: "dashboard/user/6.jpg",
    company: "Corp",
    category: "Grocery",
    earnings: "$23180",
  },
  {
    id: 5,
    name: "Eleanor Pena",
    image: "user/3.jpg",
    company: "Zenith",
    category: "Sports",
    earnings: "$45278",
  },
  {
    id: 6,
    name: "Marvin Lisa",
    image: "user/6.jpg",
    company: "Sparksy",
    category: "Electronics",
    earnings: "$78541",
  },
  {
    id: 7,
    name: "Albert Flores",
    image: "user/12.png",
    company: "Nexus",
    category: "Sports",
    earnings: "$23416",
  },
  {
    id: 8,
    name: "Cody Fisher",
    image: "user/3.png",
    company: "Spark",
    category: "Clothing",
    earnings: "$84206",
  },
];

const BestSellersName = ({ item }: { item: BestSellersType }) => {
  return (
    <div className="common-flex align-items-center">
      <Image
        className="img-fluid rounded-circle"
        src={`${ImagePath}/${item.image}`}
        alt="laptop"
        width={35}
        height={35}
        unoptimized
      />
      <a className="f-w-500 txt-dark" href="seller_list">
        {item.name}
      </a>
    </div>
  );
};

export const BestSellersColumn: TableColumn<BestSellersType>[] = [
  {
    name: "Sellers",
    selector: (row) => row.name,
    cell: (row) => <BestSellersName item={row} />,
    sortable: true,
    grow: 2,
  },
  {
    name: "Company",
    selector: (row) => `${row.company}`,
    sortable: true,
  },
  {
    name: "Category",
    selector: (row) => row.category,
    sortable: true,
  },
  {
    name: "Earnings",
    selector: (row) => row.earnings,
    sortable: true,
  },
];

export const PaymentGatewayList: PaymentGatewayType[] = [
  {
    id: 1,
    name: "PayPal",
    icon: "earning1",
    borderClass: "border-primary",
    bgClass: "bg-light-primary",
    fillClass: "fill-primary",
    amount: "+$420",
    status: "success",
  },
  {
    id: 2,
    name: "Credit Card",
    icon: "earning2",
    borderClass: "border-secondary",
    bgClass: "bg-light-secondary",
    fillClass: "fill-secondary",
    amount: "-$250",
    status: "danger",
  },
  {
    id: 3,
    name: "Amazon Pay",
    icon: "earning3",
    borderClass: "border-success",
    bgClass: "bg-light-success",
    fillClass: "fill-success",
    amount: "+$603",
    status: "success",
  },
  {
    id: 4,
    name: "Cashback",
    icon: "earning4",
    borderClass: "border-info",
    bgClass: "bg-light-info",
    fillClass: "fill-info",
    amount: "+$603",
    status: "success",
  },
  {
    id: 5,
    name: "PayPal",
    icon: "earning1",
    borderClass: "border-warning",
    bgClass: "bg-light-warning",
    fillClass: "fill-warning",
    amount: "-$250",
    status: "danger",
  },
  {
    id: 6,
    name: "Credit Card",
    icon: "earning2",
    borderClass: "border-danger",
    bgClass: "bg-light-danger",
    fillClass: "fill-danger",
    amount: "+$485",
    status: "success",
  },
];

export const TrendingProductsList: TrendingProductsType[] = [
  {
    id: 1,
    name: "iPhone 15P",
    image: "dashboard-2/order/sub-product/17.png",
    category: "Electronics",
    sold: "1,500",
  },
  {
    id: 2,
    name: "E2 Watch",
    image: "dashboard-2/order/sub-product/18.png",
    category: "Electronics",
    sold: "3,851",
  },
  {
    id: 3,
    name: "Air Max1",
    image: "dashboard-2/order/sub-product/19.png",
    category: "Footwear",
    sold: "4,540",
  },
  {
    id: 4,
    name: "Pink Coat",
    image: "dashboard-2/order/sub-product/20.png",
    category: "Clothing",
    sold: "6,780",
  },
  {
    id: 5,
    name: "Indoor Plants",
    image: "dashboard-2/order/sub-product/21.png",
    category: "Decors",
    sold: "4,254",
  },
  {
    id: 6,
    name: "Sunglass",
    image: "dashboard-2/order/sub-product/22.png",
    category: "Accessories",
    sold: "3,452",
  },
  {
    id: 7,
    name: "Camera Stand",
    image: "dashboard-2/order/sub-product/23.png",
    category: "Accessories",
    sold: "1,587",
  },
  {
    id: 8,
    name: "Airpods Pro",
    image: "dashboard-2/order/sub-product/27.png",
    category: "Electronics",
    sold: "1,256",
  },
];

const TrendingProductsName = ({ item }: { item: TrendingProductsType }) => {
  return (
    <div className="common-flex align-items-center">
      <Image
        className="img-fluid rounded-circle"
        src={`${ImagePath}/${item.image}`}
        alt="user"
        width={35}
        height={35}
        unoptimized
      />
      <a className="f-w-500 txt-dark" href="list_products">
        {item.name}
      </a>
    </div>
  );
};

export const TrendingProductsColumn: TableColumn<TrendingProductsType>[] = [
  {
    name: "Product Name",
    selector: (row) => row.name,
    cell: (row) => <TrendingProductsName item={row} />,
    sortable: true,
    grow: 2,
  },
  {
    name: "Category",
    selector: (row) => row.category,
    sortable: true,
  },
  {
    name: "Sold",
    selector: (row) => row.sold,
    sortable: true,
  },
];
