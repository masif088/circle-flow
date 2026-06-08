import { ImagePath } from "@/constants";
import { DealsType, LeadsType } from "@/types/dashboard";
import { ApexOptions } from "apexcharts";
import Image from "next/image";
import { useEffect, useState } from "react";
import { TableColumn } from "react-data-table-component";
import { Button } from "reactstrap";

export const CrmCardsList = [
  {
    id: 1,
    label: "New Users",
    amount: 7000000,
    shadow: "shadow-primary",
    fill: "fill-primary",
    progress: "bg-primary",
    dropdownId: "dealDropdown1",
    growthIcon: "icon-arrow-down",
    growthText: "-4.3%",
    growthClass: "txt-danger",
  },
  {
    id: 2,
    label: "New Leads",
    amount: 1398700,
    shadow: "shadow-success",
    fill: "fill-success",
    progress: "bg-success",
    dropdownId: "compareDropdown",
    growthIcon: "icon-arrow-up",
    growthText: "+7.9%",
    growthClass: "txt-success",
  },
  {
    id: 3,
    label: "Annual Deals",
    amount: 760000,
    shadow: "shadow-warning",
    fill: "fill-warning",
    progress: "bg-warning",
    dropdownId: "compareDropdown1",
    growthIcon: "icon-arrow-up",
    growthText: "+6.7%",
    growthClass: "txt-success",
  },
];

export const TotalSalesOption: ApexOptions = {
  series: [
    {
      name: "Sales",
      data: [5, 8, 12, 18, 10, 2, 5, 18, 20, 16, 22, 15],
    },
  ],
  chart: {
    height: 90,
    type: "line",
    zoom: { enabled: false },
    offsetY: -20,
    offsetX: -20,
    toolbar: { show: false },
    dropShadow: {
      enabled: true,
      top: 8,
      left: 0,
      blur: 3,
      color: "#54BA4A",
      opacity: 0.2,
    },
  },
  dataLabels: { enabled: false },
  stroke: { curve: "smooth", width: 2 },
  grid: { show: false },
  tooltip: { x: { show: false } },
  colors: ["#54BA4A"],
  fill: {
    opacity: 1,
    type: "solid",
    gradient: {
      shade: "light",
      type: "vertical",
      shadeIntensity: 1,
      opacityFrom: 0.95,
      opacityTo: 1,
      colorStops: [
        { offset: 0, color: "#54BA4A", opacity: 0.1 },
        { offset: 30, color: "#54BA4A", opacity: 0.8 },
        { offset: 80, color: "#54BA4A", opacity: 1 },
        { offset: 100, color: "#54BA4A", opacity: 0.1 },
      ],
    },
  },
  markers: {
    discrete: [
      {
        seriesIndex: 0,
        dataPointIndex: 11,
        fillColor: "#65c15c",
        strokeColor: "var(--white)",
        size: 5,
      },
    ],
    hover: { size: 5, sizeOffset: 0 },
  },
  xaxis: {
    categories: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    labels: { show: false },
    axisBorder: { show: false },
    axisTicks: { show: false },
    tooltip: { enabled: false },
  },
  yaxis: {
    labels: { show: false },
    axisBorder: { show: false },
    axisTicks: { show: false },
  },
  responsive: [
    { breakpoint: 1684, options: { chart: { width: 280 } } },
    { breakpoint: 1582, options: { chart: { width: 240 } } },
    { breakpoint: 1421, options: { chart: { width: 225 } } },
    { breakpoint: 1400, options: { chart: { width: "100%" } } },
    { breakpoint: 716, options: { chart: { height: 75 } } },
  ],
};

export const SalesOption: ApexOptions = {
  series: [
    {
      name: "Call",
      data: [15, 52, 94, 5, 32, 85],
    },
    {
      name: "Lead Research",
      data: [65, 32, 55, 82, 5, 82],
    },
    {
      name: "Email",
      data: [20, 88, 22, 62, 85, 5],
    },
  ],
  chart: {
    height: 282,
    type: "radar",
    toolbar: { show: false },
  },
  markers: {
    size: 0,
  },
  fill: {
    type: "solid",
    opacity: 0.1,
    colors: ["var(--primary-70)", "var(--warning-70)", "var(--success-70)"],
  },
  stroke: {
    width: 2,
    colors: ["var(--theme-default)", "#ffb829", "#65c15c"],
    curve: "smooth",
  },
  xaxis: {
    categories: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    labels: {
      style: {
        colors: ["#666", "#666", "#666", "#666", "#666", "#666"],
        fontSize: "12px",
      },
    },
  },
  yaxis: {
    show: false,
    tickAmount: 5,
  },
  legend: {
    show: true,
    position: "bottom",
    horizontalAlign: "center",
    labels: {
      colors: "#52526C",
    },
    markers: {
      fillColors: ["var(--theme-default)", "#ffb829", "#65c15c"],
    },
  },
  plotOptions: {
    radar: {
      polygons: {
        strokeColors: ["#e8e8e8"],
      },
    },
  },
  responsive: [
    {
      breakpoint: 1538,
      options: { chart: { height: 300 } },
    },
    {
      breakpoint: 1400,
      options: { chart: { height: 295 } },
    },
    {
      breakpoint: 768,
      options: { chart: { offsetY: -20 } },
    },
  ],
};

export const RevenueOption: ApexOptions = {
  series: [
    {
      name: "Sales",
      data: [5, 20, 3, 18, 15],
    },
    {
      name: "Revenue",
      data: [5, 13, 3, 14, 15],
    },
  ],
  chart: {
    height: 120,
    type: "line",
    toolbar: {
      show: false,
    },
  },
  stroke: {
    width: 2,
    curve: "smooth",
  },
  xaxis: {
    labels: { show: false },
    axisBorder: { show: false },
    axisTicks: { show: false },
    tooltip: { enabled: false },
  },
  grid: {
    show: true,
    borderColor: "var(--chart-border)",
    strokeDashArray: 6,
    position: "back",
  },
  colors: ["#80be70", "#c8e7e5"],
  fill: {
    type: "gradient",
    gradient: {
      shade: "dark",
      gradientToColors: ["#7366FF"],
      shadeIntensity: 1,
      type: "horizontal",
      opacityFrom: 1,
      opacityTo: 1,
      stops: [0, 100, 100, 100],
    },
  },
  legend: { show: false },
  yaxis: {
    min: 0,
    max: 20,
    tickAmount: 2,
    labels: {
      formatter: (value: number) => `${value}k`,
      style: {
        fontFamily: "Rubik, sans-serif",
        fontWeight: 400,
        colors: "#52526C",
        fontSize: "12px",
      },
    },
  },
  responsive: [
    {
      breakpoint: 577,
      options: {
        chart: { height: 140 },
      },
    },
    {
      breakpoint: 576,
      options: {
        chart: { height: 120 },
      },
    },
  ],
};

export const PipelineOption: ApexOptions = {
  series: [90, 50, 25],
  labels: ["Lead", "Proposal", "Negotiation"],
  chart: {
    width: 140,
    height: 158,
    type: "donut",
  },
  plotOptions: {
    pie: {
      expandOnClick: false,
      donut: {
        labels: {
          show: true,
          name: {
            show: false,
          },
          total: {
            show: true,
            fontSize: "14px",
            fontWeight: 500,
            fontFamily: "Rubik, sans-serif",
            formatter: () => "92%",
          },
        },
      },
    },
  },
  dataLabels: {
    enabled: false,
  },
  colors: ["#7366FF", "#ffb829", "#65c15c"],
  fill: {
    type: "solid",
  },
  legend: {
    show: false,
  },
  stroke: {
    width: 0,
  },
  responsive: [
    {
      breakpoint: 1700,
      options: {
        chart: { height: 155, offsetX: 10 },
      },
    },
    {
      breakpoint: 1618,
      options: {
        chart: { height: 150, offsetX: 10 },
      },
    },
    {
      breakpoint: 1537,
      options: {
        chart: { height: 170, offsetX: 0 },
      },
    },
    {
      breakpoint: 992,
      options: {
        chart: { height: 158, offsetX: 0 },
      },
    },
    {
      breakpoint: 768,
      options: {
        chart: { height: 140, offsetX: 0 },
      },
    },
    {
      breakpoint: 591,
      options: {
        chart: { height: 130, offsetX: -10 },
      },
    },
    {
      breakpoint: 480,
      options: {
        chart: { width: 200 },
        legend: { position: "bottom" },
      },
    },
  ],
};

export const TodoList = [
  {
    id: 1,
    title: "Monitor sales performance",
    author: "alice",
    lineClass: "l-line-primary",
    dropdownId: "saleMonitorDropdown",
  },
  {
    id: 2,
    title: "Manage tasks and appointments",
    author: "bob",
    lineClass: "l-line-secondary",
    dropdownId: "appointmentDropdown",
  },
  {
    id: 3,
    title: "Important updates and deadlines",
    author: "jake",
    lineClass: "l-line-success",
    dropdownId: "deadlineDropdown",
  },
  {
    id: 4,
    title: "Analyze customer interactions",
    author: "kevin",
    lineClass: "l-line-warning",
    dropdownId: "interactionDropdown",
  },
];

export const FinanceOption: ApexOptions = {
  series: [
    {
      name: "Expenses",
      data: [20, 45, 40, 50, 65, 18, 25, 60, 35, 25, 60, 30],
    },
    {
      name: "Revenue",
      data: [40, 82, 90, 40, 99, 55, 15, 35, 95, 20, 20, 30],
    },
  ],
  chart: {
    type: "bar",
    height: 230,
    stacked: true,
    toolbar: {
      show: false,
    },
  },
  plotOptions: {
    bar: {
      horizontal: false,
      columnWidth: "50%",
      borderRadius: 0,
    },
  },
  grid: {
    show: false,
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
  colors: ["#7366FF", "#AAAFCB"],

  yaxis: {
    min: 20,
    max: 100,
    tickAmount: 4,
    labels: {
      style: {
        fontFamily: "Rubik, sans-serif",
        fontWeight: 400,
        fontSize: "12px",
        colors: "#8A92A6",
      },
    },
    axisBorder: {
      show: false,
    },
    axisTicks: {
      show: false,
    },
  },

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

  responsive: [
    {
      breakpoint: 1200,
      options: {
        chart: {
          height: 235,
        },
      },
    },
    {
      breakpoint: 875,
      options: {
        xaxis: {
          tickAmount: 6,
          tickPlacement: "between",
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

export const DealsList: DealsType[] = [
  {
    id: 1,
    dealId: "5001",
    dealName: "Project",
    amount: "$30,000",
    closeDate: "13 Jan 2024",
  },
  {
    id: 2,
    dealId: "6120",
    dealName: "Product Launch",
    amount: "$64,000",
    closeDate: "25 Feb 2024",
  },
  {
    id: 3,
    dealId: "8450",
    dealName: "Service Contract",
    amount: "$92,000",
    closeDate: "10 Mar 2024",
  },
  {
    id: 4,
    dealId: "9514",
    dealName: "Star Software",
    amount: "$37,000",
    closeDate: "26 Apr 2024",
  },
  {
    id: 5,
    dealId: "3512",
    dealName: "New Partnership",
    amount: "$88,000",
    closeDate: "30 May 2024",
  },
  {
    id: 6,
    dealId: "5896",
    dealName: "Silver Star",
    amount: "$25,000",
    closeDate: "02 Feb 2024",
  },
  {
    id: 7,
    dealId: "2548",
    dealName: "Evergreen",
    amount: "$48,254",
    closeDate: "15 Jun 2024",
  },
  {
    id: 8,
    dealId: "2485",
    dealName: "Sun Farms",
    amount: "$48,222",
    closeDate: "19 Mar 2024",
  },
];

export const DealsColumn: TableColumn<DealsType>[] = [
  {
    name: "Deal id",
    selector: (row) => row.dealId,
    sortable: true,
  },
  {
    name: "Deal Name",
    selector: (row) => row.dealName,
    sortable: true,
  },
  {
    name: "Amount",
    selector: (row) => row.amount,
    sortable: true,
  },
  {
    name: "Close Date",
    selector: (row) => row.closeDate,
    sortable: true,
  },
];

export const LeadsItems: LeadsType[] = [
  {
    id: 1,
    img: "dashboard-9/user/1.png",
    name: "Eleanor",
    date: "01/04/2024",
    email: "pena@evyh.com",
    assignedImg: "user/common-user/1.png",
    assignedName: "Lina",
    status: "Accepted",
  },
  {
    id: 2,
    img: "dashboard-9/user/2.png",
    name: "Arlene",
    date: "21/03/2023",
    email: "mccoy@evyh.com",
    assignedImg: "user/common-user/2.png",
    assignedName: "Jake",
    status: "Pending",
  },
  {
    id: 3,
    img: "dashboard-9/user/3.png",
    name: "Cryon",
    date: "18/02/2024",
    email: "murphy@evyh.com",
    assignedImg: "user/common-user/3.png",
    assignedName: "Jenny",
    status: "Accepted",
  },
  {
    id: 4,
    img: "dashboard-9/user/4.png",
    name: "Darrell",
    date: "16/01/2023",
    email: "darrell@evyh.com",
    assignedImg: "user/common-user/4.png",
    assignedName: "Robert",
    status: "Rejected",
  },
  {
    id: 5,
    img: "dashboard/user/12.jpg",
    name: "Alexis",
    date: "19/08/2024",
    email: "alexis@taylor.com",
    assignedImg: "user/common-user/5.png",
    assignedName: "Eriko",
    status: "Accepted",
  },
  {
    id: 6,
    img: "dashboard/user/13.jpg",
    name: "Andrew",
    date: "24/02/2024",
    email: "andrew@price.com",
    assignedImg: "user/common-user/6.png",
    assignedName: "Caleb",
    status: "Pending",
  },
  {
    id: 7,
    img: "dashboard/user/11.jpg",
    name: "Olivia",
    date: "05/07/2024",
    email: "olivia@gor.com",
    assignedImg: "user/common-user/7.png",
    assignedName: "Cody",
    status: "Rejected",
  },
  {
    id: 8,
    img: "dashboard/user/3.jpg",
    name: "Emily",
    date: "07/06/2024",
    email: "emily@park.com",
    assignedImg: "user/common-user/8.png",
    assignedName: "Jake",
    status: "Pending",
  },
];

const LeadsName = ({ item }: { item: LeadsType }) => {
  return (
    <div className="common-flex align-items-center">
      <Image
        className="img-fluid lead-img rounded-2"
        src={`${ImagePath}/${item.img}`}
        alt="user"
        width={36}
        height={36}
        unoptimized
      />
      <a className="c-light" href="user_list">
        {item.name}
      </a>
    </div>
  );
};

const LeadsAssigned = ({ item }: { item: LeadsType }) => {
  return (
    <div className="common-flex align-items-center">
      <Image
        className="img-fluid"
        src={`${ImagePath}/${item.assignedImg}`}
        alt="user"
        width={23}
        height={23}
        unoptimized
      />
      <a className="c-light" href="user-list.html">
        {item.assignedName}
      </a>
    </div>
  );
};

const Status = ({ item }: { item: string }) => {
  const [color, setColor] = useState("");
  useEffect(() => {
    if (item == "Accepted") {
      setColor("success");
    } else if (item == "Pending") {
      setColor("warning");
    } else if (item == "Rejected") {
      setColor("danger");
    }
  }, [item]);

  return (
    <Button color={`light-${color}`} className={`button-light-${color} txt-${color} f-w-500`}>
      {item}
    </Button>
  );
};

export const LeadsColumns: TableColumn<LeadsType>[] = [
  {
    name: "Lead Name",
    selector: (row: LeadsType) => row.name,
    cell: (row: LeadsType) => <LeadsName item={row} />,
    sortable: true,
  },
  {
    name: "Date",
    selector: (row: LeadsType) => row.date,
    sortable: true,
  },
  {
    name: "Email",
    selector: (row: LeadsType) => `${row.email}`,
    sortable: true,
  },
  {
    name: "Assigned to",
    selector: (row: LeadsType) => row.assignedName,
    cell: (row: LeadsType) => <LeadsAssigned item={row} />,
    sortable: true,
  },
  {
    name: "Status",
    cell: (row: LeadsType) => <Status item={row.status} />,
  },
];

export const SalesWeekOption: ApexOptions = {
  series: [
    {
      name: "1pm",
      data: [4, 12, 7, 33, 20, 34, -5],
    },
    {
      name: "2pm",
      data: [55, 19, 24, 42, 38, -23, -8],
    },
    {
      name: "3pm",
      data: [-26, 19, 2, 6, 45, 3, 52],
    },
    {
      name: "4pm",
      data: [11, 9, 39, 1, -29, -9, 0],
    },
    {
      name: "5pm",
      data: [47, 24, 10, -26, -10, 30, -9],
    },
    {
      name: "6pm",
      data: [51, -2, 6, 39, -25, 14, 29],
    },
    {
      name: "7pm",
      data: [0, 32, 43, 39, 13, -4, 18],
    },
    {
      name: "8pm",
      data: [-17, 3, -8, -28, 7, -4, 24],
    },
    {
      name: "9pm",
      data: [36, -5, 23, 5, 32, 42, 6],
    },
  ],
  chart: {
    height: 325,
    type: "heatmap",
    toolbar: { show: false },
    offsetY: -20,
  },
  colors: ["#F1F0FF", "#D4D1FF", "#AAA2FE", "#7366FF"],
  plotOptions: {
    heatmap: {
      shadeIntensity: 0.9,
      radius: 0,
      useFillColorAsStroke: false,
      colorScale: {
        ranges: [
          { from: -30, to: 0, color: "#F1F0FF" },
          { from: 1, to: 20, color: "#D4D1FF" },
          { from: 21, to: 40, color: "#AAA2FE" },
          { from: 41, to: 55, color: "#7366FF" },
        ],
      },
    },
  },
  dataLabels: {
    enabled: false,
  },
  xaxis: {
    categories: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    tickPlacement: "on",
    labels: {
      style: {
        fontFamily: "Rubik, sans-serif",
        colors: "#52526c",
        fontSize: "12px",
      },
    },
    axisBorder: { show: false },
    axisTicks: { show: false },
    tooltip: { enabled: false },
  },
  yaxis: {
    labels: {
      style: {
        fontFamily: "Rubik, sans-serif",
        colors: "#52526c",
        fontSize: "12px",
      },
    },
    reversed: true,
  },
  grid: {
    padding: {
      right: 20,
    },
  },
  legend: {
    show: false,
  },
  tooltip: {
    enabled: true,
    theme: "light",
    style: {
      fontFamily: "Rubik, sans-serif",
    },
  },
  responsive: [
    {
      breakpoint: 1580,
      options: {
        chart: { height: 340 },
      },
    },
    {
      breakpoint: 1510,
      options: {
        xaxis: { tickAmount: 7, tickPlacement: "on" },
      },
    },
    {
      breakpoint: 1459,
      options: {
        chart: { height: 310 },
      },
    },
    {
      breakpoint: 1431,
      options: {
        chart: { height: 360 },
      },
    },
    {
      breakpoint: 1400,
      options: {
        chart: { height: 268 },
        xaxis: { tickAmount: 7, tickPlacement: "on" },
      },
    },
  ],
};
