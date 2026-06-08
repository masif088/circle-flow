import { ImagePath } from "@/constants";
import {
  DashboardStat,
  ProductName,
  RecentOrdersType,
  TimelineItem,
  TopCustomer,
  TopCustomersNameProps,
} from "@/types/dashboard";
import { ApexOptions } from "apexcharts";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { TableColumn } from "react-data-table-component";
import { Button } from "reactstrap";

export const DashboardStatsData1: DashboardStat[] = [
  {
    id: 1,
    value: 45195,
    label: "Revenue",
    unit: "$",
    change: "+50%",
    changeType: "up",
    color: "secondary",
    icon: "c-revenue",
  },
  {
    id: 2,
    value: 845,
    label: "Customers",
    unit: "+",
    change: "-40%",
    changeType: "down",
    color: "success",
    icon: "c-customer",
  },
];

export const DashboardStatsData2: DashboardStat[] = [
  {
    id: 1,
    value: 80,
    label: "Profit",
    unit: "%",
    change: "-20%",
    changeType: "down",
    color: "warning",
    icon: "c-profit",
  },
  {
    id: 2,
    value: 10905,
    label: "Invoices",
    change: "+50%",
    changeType: "up",
    color: "primary",
    innerIcon:"fill-primary",
    icon: "c-invoice",
  },
];

export const VisitorsOptions: ApexOptions = {
  series: [
    {
      name: "Growth",
      data: [9, 25, 18, 30, 9, 14, 26, 22, 28, 16, 9, 8, 16],
    },
  ],
  chart: {
    height: 160,
    type: "line",
    stacked: true,
    offsetY: -10,
    toolbar: { show: false },
  },
  colors: ["#7366FF"],
  stroke: {
    width: 3,
    curve: "smooth",
  },
  xaxis: {
    type: "category",
    categories: ["0", "", "10k", "", "20k", "", "30k", "", "40k", "", "50k", "", "60k"],
    labels: {
      style: {
        fontFamily: "Rubik, sans-serif",
        fontWeight: 500,
        colors: "#8D8D8D",
      },
    },
    axisTicks: { show: false },
    axisBorder: { show: false },
  },
  grid: {
    show: true,
    borderColor: "var(--chart-dashed-border)",
    strokeDashArray: 3,
    position: "back",
    xaxis: { lines: { show: true } },
    yaxis: { lines: { show: false } },
  },
  fill: {
    type: "gradient",
    gradient: {
      shade: "dark",
      gradientToColors: ["#7366FF"],
      shadeIntensity: 1,
      type: "horizontal",
      opacityFrom: 1,
      opacityTo: 1,
      colorStops: [
        { offset: 0, color: "#48A3D7", opacity: 1 },
        { offset: 100, color: "#7366FF", opacity: 1 },
      ],
    },
  },
  yaxis: {
    labels: { show: false },
  },
  responsive: [
    {
      breakpoint: 1400,
      options: { chart: { height: 310, offsetY: 0 } },
    },
    {
      breakpoint: 1345,
      options: { chart: { height: 300, offsetY: 0 } },
    },
    {
      breakpoint: 1248,
      options: { chart: { height: 300, offsetY: 0 } },
    },
    {
      breakpoint: 1200,
      options: { chart: { height: 130, offsetY: -20 } },
    },
    {
      breakpoint: 792,
      options: { chart: { offsetY: 0 } },
    },
    {
      breakpoint: 576,
      options: { chart: { height: 150, offsetY: -20 } },
    },
    {
      breakpoint: 389,
      options: { chart: { offsetY: 0 } },
    },
  ],
};

export const TopCustomersList: TopCustomer[] = [
  {
    id: 1,
    customers: "Jane Cooper",
    image: "dashboard/user/2.jpg",
    customerId: "#452140",
    totalPurchase: "65 Purchases",
    totalPrice: "$970.00",
  },
  {
    id: 2,
    customers: "Wade Warren",
    image: "dashboard/user/3.jpg",
    customerId: "#844967",
    totalPurchase: "42 Purchases",
    totalPrice: "$300.00",
  },
  {
    id: 3,
    customers: "Guy Hawkins",
    image: "dashboard/user/4.jpg",
    customerId: "#321489",
    totalPurchase: "38 Purchases",
    totalPrice: "$900.00",
  },
  {
    id: 4,
    customers: "Jake Spy",
    image: "dashboard/user/5.jpg",
    customerId: "#954687",
    totalPurchase: "23 Purchases",
    totalPrice: "$300.00",
  },
  {
    id: 5,
    customers: "Devin Jake",
    image: "dashboard-9/user/1.png",
    customerId: "#562778",
    totalPurchase: "12 Purchases",
    totalPrice: "$500.00",
  },
  {
    id: 6,
    customers: "Jacob Jones",
    image: "dashboard-9/user/2.png",
    customerId: "#589356",
    totalPurchase: "10 Purchases",
    totalPrice: "$420.00",
  },
  {
    id: 7,
    customers: "Jams Bone",
    image: "dashboard-9/user/5.png",
    customerId: "#589657",
    totalPurchase: "10 Purchases",
    totalPrice: "$440.00",
  },
  {
    id: 8,
    customers: "Mili Pais",
    image: "dashboard-9/user/3.png",
    customerId: "#589654",
    totalPurchase: "12 Purchases",
    totalPrice: "$240.00",
  },
];

export const TopCustomersName: React.FC<TopCustomersNameProps> = ({ image, name, customerId }) => {
  return (
    <div className="d-flex">
      <Image
        className="img-fluid img-40 rounded-circle me-2"
        src={`${ImagePath}/${image}`}
        alt={image}
        width={40}
        height={40}
        unoptimized
      />
      <div className="img-content-box">
        <a className="f-w-500 txt-dark" href="products_list">
          {name}
        </a>
        <p className="mb-0 f-light">{customerId}</p>
      </div>
    </div>
  );
};

export const TopCustomersColumns: TableColumn<TopCustomer>[] = [
  {
    name: "Customers",
    selector: (row: TopCustomer) => `${row.customers}`,
    cell: (row) => <TopCustomersName image={row.image} name={row.customers} customerId={row.customerId} />,
    sortable: true,
  },
  {
    name: "Total Purchase",
    selector: (row: TopCustomer) => `${row.totalPurchase}`,
    sortable: true,
  },
  {
    name: "Total Price",
    selector: (row: TopCustomer) => `${row.totalPrice}`,
    sortable: true,
  },
];

export const SalesOverviewData: ApexOptions = {
  series: [
    {
      name: "Earning",
      data: [300, 150, 250, 270, 400, 420, 600, 420, 400, 700, 600, 200],
    },
    {
      name: "Expense",
      data: [300, 750, 700, 840, 850, 999, 900, 999, 850, 470, 400, 500],
    },
  ],
  chart: {
    type: "bar",
    height: 312,
    stacked: true,
    toolbar: {
      show: false,
    },
    dropShadow: {
      enabled: true,
      top: 8,
      left: 0,
      blur: 8,
      color: "#7064F5",
      opacity: 0.1,
    },
  },
  plotOptions: {
    bar: {
      horizontal: false,
      columnWidth: "20%",
      borderRadius: 0,
    },
  },
  grid: {
    borderColor: "var(--chart-border)",
    yaxis: {
      lines: {
        show: true,
      },
    },
  },
  dataLabels: {
    enabled: false,
  },
  stroke: {
    width: 2,
    dashArray: 0,
    lineCap: "butt",
    colors: ["#fff"],
  },
  fill: {
    opacity: 1,
  },
  legend: {
    show: false,
  },
  states: {
    hover: {
      filter: {
        type: "darken" as const,
      },
    },
  },
  colors: ["#796EF0", "#AAAFCB"],
  xaxis: {
    categories: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    labels: {
      style: {
        fontFamily: "Rubik, sans-serif",
      },
    },
    axisBorder: {
      show: false,
    },
    axisTicks: {
      show: false,
    },
  },
  yaxis: {
    tickAmount: 8,
    labels: {
      show: true,
      style: {
        fontFamily: "Rubik, sans-serif",
        fontWeight: 400,
        colors: "#52526C",
        fontSize: "12px",
      },
      formatter: function (value: number) {
        return value + "k";
      },
    },
    axisBorder: {
      show: false,
    },
    axisTicks: {
      show: false,
    },
  },
  responsive: [
    {
      breakpoint: 1400,
      options: {
        chart: {
          height: 310,
        },
      },
    },
    {
      breakpoint: 1200,
      options: {
        chart: {
          height: 280,
        },
      },
    },
    {
      breakpoint: 767,
      options: {
        plotOptions: {
          bar: {
            columnWidth: "15px",
          },
        },
        yaxis: {
          labels: {
            show: false,
          },
        },
      },
    },
    {
      breakpoint: 576,
      options: {
        plotOptions: {
          bar: {
            columnWidth: "8px",
          },
        },
      },
    },
    {
      breakpoint: 400,
      options: {
        plotOptions: {
          bar: {
            columnWidth: "6px",
          },
        },
      },
    },
  ],
};

export const MonthlyTargetData: ApexOptions = {
  series: [92.77],
  chart: {
    type: "radialBar",
    height: 320,
    offsetY: -20,
    sparkline: {
      enabled: true,
    },
  },
  plotOptions: {
    radialBar: {
      hollow: {
        size: "65%",
      },
      startAngle: -90,
      endAngle: 90,
      track: {
        background: "#d7e2e9",
        strokeWidth: "97%",
        margin: 5,
        dropShadow: {
          enabled: true,
          top: 2,
          left: 0,
          color: "#999",
          opacity: 1,
          blur: 2,
        },
      },
      dataLabels: {
        name: {
          show: true,
          offsetY: -10,
        },
        value: {
          show: true,
          offsetY: -50,
          fontSize: "18px",
          fontWeight: "600",
          color: "#2F2F3B",
        },
        total: {
          show: true,
          label: "+60%",
          color: "#7366FF",
          fontSize: "14px",
          fontFamily: "Rubik, sans-serif",
          fontWeight: 400,
          formatter: function () {
            return "89%";
          },
        },
      },
    },
  },
  grid: {
    padding: {
      top: -10,
    },
  },
  fill: {
    type: "gradient",
    gradient: {
      shade: "dark",
      shadeIntensity: 0.4,
      inverseColors: false,
      opacityFrom: 1,
      opacityTo: 1,
      stops: [100],
      colorStops: [
        {
          offset: 0,
          color: "#7366FF",
          opacity: 1,
        },
      ],
    },
  },
  labels: ["Average Results"],
  responsive: [
    {
      breakpoint: 1591,
      options: {
        chart: {
          height: 270,
        },
      },
    },
    {
      breakpoint: 1426,
      options: {
        chart: {
          height: 240,
        },
      },
    },
    {
      breakpoint: 1331,
      options: {
        chart: {
          height: 210,
        },
        plotOptions: {
          radialBar: {
            dataLabels: {
              value: {
                fontSize: "16px",
              },
              total: {
                fontSize: "13px",
              },
            },
          },
        },
      },
    },
    {
      breakpoint: 1233,
      options: {
        chart: {
          height: 200,
        },
      },
    },
    {
      breakpoint: 768,
      options: {
        chart: {
          height: 250,
        },
      },
    },
  ],
};

export const RecentOrdersItems: RecentOrdersType[] = [
  {
    id: 1,
    productName: {
      img: "dashboard-2/order/sub-product/16.png",
      name: "Bag",
      proId: "#452140",
    },
    customers: "Jenny Wilson",
    qty: "2 PCS",
    totalPrice: "$2,854",
    orderDate: "16 Jan,2024",
    status: "Delivered",
  },
  {
    id: 2,
    productName: {
      img: "dashboard-2/order/sub-product/25.png",
      name: "Sofa",
      proId: "#844967",
    },
    customers: "Esther Howard",
    qty: "1 PCS",
    totalPrice: "$9,943",
    orderDate: "21 Feb,2024",
    status: "In Progress",
  },
  {
    id: 3,
    productName: {
      img: "dashboard-2/order/sub-product/26.png",
      name: "Lamp",
      proId: "#321489",
    },
    customers: "Darrell Steward",
    qty: "1 PCS",
    totalPrice: "$8,195",
    orderDate: "09 Mar,2024",
    status: "Pending",
  },
  {
    id: 4,
    productName: {
      img: "dashboard-2/order/sub-product/24.png",
      name: "Watch",
      proId: "#954687",
    },
    customers: "Dianne Russell",
    qty: "3 PCS",
    totalPrice: "$1,706",
    orderDate: "14 Apr,2024",
    status: "Canceled",
  },
  {
    id: 5,
    productName: {
      img: "dashboard-2/order/sub-product/6.png",
      name: "Football",
      proId: "#896748",
    },
    customers: "Darrell Steward",
    qty: "2 PCS",
    totalPrice: "$7,580",
    orderDate: "14 Apr,2024",
    status: "Canceled",
  },
  {
    id: 6,
    productName: {
      img: "dashboard-2/order/sub-product/10.png",
      name: "T-shirt",
      proId: "#321489",
    },
    customers: "Darrell Steward",
    qty: "1 PCS",
    totalPrice: "$8,195",
    orderDate: "09 Mar,2024",
    status: "Pending",
  },
  {
    id: 7,
    productName: {
      img: "dashboard-2/order/sub-product/11.png",
      name: "Sleeper",
      proId: "#452140",
    },
    customers: "Courtney Henry",
    qty: "2 PCS",
    totalPrice: "$2,854",
    orderDate: "16 Jan,2024",
    status: "Delivered",
  },
  {
    id: 8,
    productName: {
      img: "dashboard-2/order/sub-product/14.png",
      name: "Shoes",
      proId: "#844967",
    },
    customers: "Esther Howard",
    qty: "1 PCS",
    totalPrice: "$9,943",
    orderDate: "21 Feb,2024",
    status: "In Progress",
  },
];

const RecentOrdersName = ({ item }: { item: ProductName }) => {
  return (
    <div className="d-flex align-items-center gap-2">
      <div className="currency-icon warning">
        <Image className="img-fluid" src={`${ImagePath}/${item.img}`} alt="user" width={30} height={30} unoptimized />
      </div>
      <div>
        <Link className="f-14 mb-0 f-w-500 c-light" href="#!">
          {item.name}
        </Link>
        <p className="c-o-light">{item.proId}</p>
      </div>
    </div>
  );
};

const Status = ({ item }: { item: string }) => {
  const [color, setColor] = useState("");
  useEffect(() => {
    if (item == "Delivered") {
      setColor("success");
    } else if (item == "In Progress") {
      setColor("warning");
    } else if (item == "Pending") {
      setColor("info");
    } else if (item == "Canceled") {
      setColor("danger");
    }
  }, [item]);

  return (
    <Button color={`light-${color}`} className={`button-light-${color} txt-${color} f-w-500`}>
      {item}
    </Button>
  );
};

export const RecentOrdersColumns: TableColumn<RecentOrdersType>[] = [
  {
    name: "Product Name",
    selector: (row: RecentOrdersType) => row.productName.name,
    cell: (row: RecentOrdersType) => <RecentOrdersName item={row.productName} />,
    sortable: true,
  },
  {
    name: "Customers",
    selector: (row: RecentOrdersType) => row.customers,
    sortable: true,
  },
  {
    name: "Qty",
    selector: (row: RecentOrdersType) => `${row.qty}`,
    sortable: true,
  },
  {
    name: "Total Price",
    selector: (row: RecentOrdersType) => row.totalPrice,
    sortable: true,
  },
  {
    name: "Order Date",
    selector: (row: RecentOrdersType) => row.orderDate,
  },
  {
    name: "Status",
    cell: (row: RecentOrdersType) => <Status item={row.status} />,
  },
];

export const SaleReport: ApexOptions = {
  series: [
    {
      name: "Refunds",
      type: "column",
      data: [25, 18, 15, 32, 16, 22, 18, 24, 15, 22, 19, 24],
    },
    {
      name: "Earnings",
      type: "line",
      data: [50, 66, 22, 40, 50, 79, 53, 66, 42, 19, 42, 63],
    },
    {
      name: "Orders",
      type: "line",
      data: [48, 33, 38, 32, 42, 33, 50, 22, 33, 48, 24, 35],
    },
  ],
  chart: {
    height: 315,
    type: "line",
    stacked: false,
    toolbar: {
      show: false,
    },
    dropShadow: {
      enabled: true,
      enabledOnSeries: [2],
      top: 10,
      left: 0,
      blur: 4,
      color: "#7366FF",
      opacity: 0.2,
    },
  },
  stroke: {
    width: [0, 2, 3],
    curve: "smooth",
    dashArray: [0, 8, 0],
  },
  plotOptions: {
    bar: {
      columnWidth: "30%",
    },
  },
  colors: ["var(--chart-progress-light)", "#ffb829", "#7366FF"],
  fill: {
    type: "solid",
    gradient: {
      shade: "dark",
      type: "vertical",
      opacityFrom: 1,
      opacityTo: 1,
      stops: [0, 100],
    },
  },
  grid: {
    borderColor: "var(--chart-border)",
    yaxis: {
      lines: {
        show: true,
      },
    },
  },
  legend: {
    show: false,
  },
  markers: {
    size: 0,
  },
  xaxis: {
    categories: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    labels: {
      style: {
        fontFamily: "Rubik, sans-serif",
        colors: ["#52526c"],
      },
    },
    axisBorder: {
      show: false,
    },
    axisTicks: {
      show: false,
    },
  },
  yaxis: {
    min: 0,
    tickAmount: 8,
    title: {
      text: undefined,
    },
  },
  responsive: [
    {
      breakpoint: 1870,
      options: {
        chart: {
          height: 320,
        },
      },
    },
    {
      breakpoint: 486,
      options: {
        xaxis: {
          tickAmount: 4,
        },
      },
    },
  ],
};

export const TimelineData: TimelineItem[] = [
  {
    time: "11:30",
    colorClass: "bg-lighter-warning",
    title: "Customer Support issues",
  },
  {
    time: "10:25",
    colorClass: "bg-lighter-dark",
    title: "Read the report",
  },
  {
    time: "09:00",
    colorClass: "bg-lighter-success",
    title: "Development issue #26",
  },
];
