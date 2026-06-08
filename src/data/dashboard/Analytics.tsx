import { AnalyticsCardData, AnalyticsTreadType, PageAnalyticsType } from "@/types/dashboard";
import { ApexOptions } from "apexcharts";
import { TableColumn } from "react-data-table-component";
import { TrendingDown, TrendingUp } from "react-feather";

export const AllVisitsOption: ApexOptions = {
  series: [
    {
      name: "Visits",
      data: [11, 23, 7, 18, 10, 11, 9, 20, 13, 25, 6, 30],
    },
  ],
  chart: {
    height: 222,
    type: "line",
    stacked: true,
    toolbar: { show: false },
    dropShadow: {
      enabled: true,
      top: 10,
      left: 0,
      blur: 12,
      color: "#7366FF",
      opacity: 0.5,
    },
  },
  colors: ["#7366FF"],
  stroke: {
    width: 2.5,
    curve: "smooth",
  },
  xaxis: {
    type: "category",
    categories: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    labels: {
      style: {
        fontSize: "12px",
        fontFamily: "Rubik, sans-serif",
        colors: "#52526C",
        fontWeight: 400,
      },
    },
    axisTicks: { show: false },
    axisBorder: { show: false },
  },
  yaxis: {
    min: 0,
    max: 25,
    tickAmount: 5,
    labels: {
      formatter: (val) => `${val}k`,
      style: {
        fontSize: "12px",
        fontFamily: "Rubik, sans-serif",
        colors: "#52526C",
        fontWeight: 400,
      },
    },
  },
  grid: {
    show: true,
    borderColor: "var(--chart-border)",
    strokeDashArray: 0,
    position: "back",
    xaxis: { lines: { show: false } },
    yaxis: { lines: { show: true } },
  },
  tooltip: { enabled: false },
  fill: {
    type: ["gradient", "solid"],
    gradient: {
      shade: "dark",
      gradientToColors: ["#7366FF"],
      shadeIntensity: 1,
      type: "horizontal",
      opacityFrom: 0.9,
      opacityTo: 1,
      colorStops: [
        { offset: 0, color: "#48A3D7", opacity: 1 },
        { offset: 100, color: "#7366FF", opacity: 1 },
      ],
    },
  },
  annotations: {
    xaxis: [
      {
        x: 340,
        strokeDashArray: 2,
        borderWidth: 1,
        borderColor: "#7366FF",
      },
    ],
    points: [
      {
        x: 340,
        y: 20.5,
        marker: {
          size: 8,
          fillColor: "#7366FF",
          strokeColor: "#ffffff",
          strokeWidth: 4,
        },
        label: {
          borderWidth: 1,
          offsetY: 0,
          text: "4.6%",
          style: {
            fontSize: "12px",
            fontWeight: 600,
            fontFamily: "Rubik, sans-serif",
          },
        },
      },
    ],
  },
  responsive: [
    {
      breakpoint: 1846,
      options: {
        chart: { height: 245, offsetY: 0 },
      },
    },
    {
      breakpoint: 1530,
      options: {
        annotations: {
          xaxis: [
            {
              x: 100,
              strokeDashArray: 2,
              borderWidth: 1,
              borderColor: "#7366FF",
            },
          ],
          points: [
            {
              x: 100,
              y: 20.5,
              marker: {
                size: 8,
                fillColor: "#7366FF",
                strokeColor: "#ffffff",
                strokeWidth: 4,
                radius: 5,
              },
              label: {
                borderWidth: 1,
                offsetY: 0,
                text: "2.6%",
                style: {
                  fontSize: "12px",
                  fontWeight: 600,
                  fontFamily: "Rubik, sans-serif",
                },
              },
            },
          ],
        },
      },
    },
    { breakpoint: 1456, options: { chart: { height: 220 } } },
    {
      breakpoint: 1325,
      options: {
        xaxis: {
          tickAmount: 6,
          tickPlacement: "between",
        },
      },
    },
    { breakpoint: 1200, options: { chart: { height: 224 } } },
    { breakpoint: 812, options: { chart: { height: 228 } } },
    { breakpoint: 792, options: { chart: { offsetY: 0 } } },
  ],
};

export const ReferralsList = [
  {
    name: "Facebook",
    percent: "3.2%",
    value: "10,000",
    svgId: "s-facebook",
    wrapperClass: "bg-dark-primary",
    btnClass: "button-light-success",
    txtClass: "txt-success",
  },
  {
    name: "Instagram",
    percent: "2.8%",
    value: "5,000",
    svgId: "s-instagram",
    wrapperClass: "bg-light-warning border-warning",
    btnClass: "button-light-warning",
    txtClass: "txt-warning",
  },
  {
    name: "Pinterest",
    percent: "4.0%",
    value: "7,500",
    svgId: "s-pinterest",
    wrapperClass: "bg-light-secondary border-secondary",
    btnClass: "button-light-info",
    txtClass: "txt-info",
  },
  {
    name: "Twitter",
    percent: "3.8%",
    value: "3,000",
    svgId: "s-twitter",
    wrapperClass: "bg-light-info border-info",
    btnClass: "button-light-danger",
    txtClass: "txt-danger",
  },
];

export const SessionsList: ApexOptions = {
  series: [
    {
      name: "Session",
      data: [40, 20, 30, 15, 40, 26],
    },
  ],
  chart: {
    type: "bar",
    height: 275,
    stacked: true,
    toolbar: { show: false },
  },
  plotOptions: {
    bar: {
      horizontal: false,
      columnWidth: "52%",
      borderRadius: 0,
    },
  },
  grid: {
    show: true,
    borderColor: "var(--chart-border)",
    yaxis: { lines: { show: true } },
  },
  dataLabels: {
    enabled: true,
    formatter: (val: number) => `${val}%`,
    style: {
      fontSize: "11px",
      fontFamily: "Rubik, sans-serif",
      fontWeight: 500,
    },
  },
  stroke: {
    width: 2,
    colors: ["#fff"],
  },
  colors: ["#40b8f5"],
  fill: {
    type: "gradient",
    gradient: {
      shade: "light",
      gradientToColors: ["#7366FF"],
      shadeIntensity: 1,
      type: "vertical",
      opacityFrom: 0.9,
      opacityTo: 1,
      stops: [0, 100, 100, 100],
    },
  },
  legend: { show: false },
  yaxis: {
    min: 0,
    max: 50,
    tickAmount: 5,
    labels: {
      formatter: (val: number) => `${val}%`,
      style: {
        fontSize: "12px",
        fontFamily: "Rubik, sans-serif",
        fontWeight: 400,
        colors: ["#52526C"],
      },
    },
  },
  xaxis: {
    categories: ["India", "Canada", "Russia", "Germany", "France", "China"],
    labels: {
      style: {
        fontSize: "12px",
        fontFamily: "Rubik, sans-serif",
        fontWeight: 400,
        colors: ["#52526C"],
      },
    },
    axisTicks: { show: false },
    axisBorder: { show: false },
  },
  responsive: [
    {
      breakpoint: 1846,
      options: { chart: { height: 298 } },
    },
    {
      breakpoint: 1456,
      options: { chart: { height: 275 } },
    },
    {
      breakpoint: 1735,
      options: {
        dataLabels: { style: { fontSize: "9px" } },
      },
    },
    {
      breakpoint: 1560,
      options: {
        dataLabels: { style: { fontSize: "8px" } },
      },
    },
    {
      breakpoint: 1325,
      options: {
        dataLabels: { enabled: false },
      },
    },
    {
      breakpoint: 1200,
      options: { chart: { height: 282 } },
    },
    {
      breakpoint: 767,
      options: {
        plotOptions: { bar: { columnWidth: "15px" } },
      },
    },
    {
      breakpoint: 624,
      options: { chart: { height: 264 } },
    },
    {
      breakpoint: 576,
      options: {
        chart: { height: 284 },
        plotOptions: { bar: { columnWidth: "30px" } },
        dataLabels: { enabled: true, style: { fontSize: "12px" } },
      },
    },
    {
      breakpoint: 400,
      options: {
        plotOptions: { bar: { columnWidth: "20px" } },
        dataLabels: { enabled: true, style: { fontSize: "8px" } },
      },
    },
  ],
};

export const UserAnalytics: ApexOptions = {
  series: [
    {
      name: "Month",
      data: [4, 3, 3, 3, 4, 3, 3, 4, 5, 3.5, 2.5, 2.5],
    },
  ],
  chart: {
    height: 125,
    type: "bar",
    toolbar: {
      show: false,
    },
    dropShadow: {
      enabled: true,
      top: 8,
      left: 0,
      blur: 8,
      color: "#7366FF",
      opacity: 0.1,
    },
  },
  plotOptions: {
    bar: {
      borderRadius: 4,
      borderRadiusApplication: "around",
      borderRadiusWhenStacked: "last",
      columnWidth: "30%",
    },
  },
  dataLabels: {
    enabled: false,
  },
  xaxis: {
    labels: {
      show: false,
    },
    axisBorder: {
      show: false,
    },
    axisTicks: {
      show: false,
    },
    tooltip: {
      enabled: false,
    },
  },
  yaxis: {
    axisBorder: {
      show: false,
    },
    axisTicks: {
      show: false,
    },
    labels: {
      show: false,
    },
  },
  grid: {
    show: false,
  },
  colors: [
    "#7366FF",
    "rgba(115, 102, 255, 0.13)",
    "rgba(115, 102, 255, 0.33)",
    "rgba(115, 102, 255, 0.62)",
    "rgba(115, 102, 255, 0.09)",
  ],
  responsive: [
    {
      breakpoint: 1698,
      options: {
        chart: {
          height: 100,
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
      breakpoint: 497,
      options: {
        chart: {
          height: 90,
          width: 200,
        },
      },
    },
    {
      breakpoint: 397,
      options: {
        chart: {
          width: 150,
        },
      },
    },
    {
      breakpoint: 347,
      options: {
        chart: {
          width: 120,
        },
        plotOptions: {
          bar: {
            columnWidth: "4px",
          },
        },
      },
    },
  ],
};

export const PageViewChart: ApexOptions = {
  series: [
    {
      name: "Month",
      data: [0, 20, 20, 15, 15, 10, 10, 5, 5, 10, 10, 20, 20, 15, 15, 20, 20],
    },
  ],
  chart: {
    type: "area",
    height: 138,
    toolbar: { show: false },
    sparkline: { enabled: true },
  },
  stroke: { curve: "smooth", width: 2 },
  xaxis: {
    type: "category",
    categories: [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "July",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "July",
    ],
    labels: { show: false },
    axisBorder: { show: false },
    axisTicks: { show: false },
    tooltip: { enabled: false },
  },
  yaxis: { show: false },
  grid: { show: false, padding: { left: -60 } },
  dataLabels: { enabled: false },
  markers: { hover: { sizeOffset: 4 } },
  colors: ["var(--theme-secondary)"],
  fill: {
    type: "gradient",
    gradient: {
      shade: "light",
      type: "vertical",
      shadeIntensity: 0.1,
      inverseColors: true,
      opacityFrom: 0.5,
      opacityTo: 0,
      stops: [0, 100],
    },
  },
};

export const AnalyticsList: AnalyticsCardData[] = [
  {
    title: "Total Users",
    value: "8630k",
    change: "+50%",
    changeType: "up",
    changeColor: "success",
    iconBg: "bg-light-primary",
    iconId: "analytics-user",
    chartConfig: UserAnalytics,
  },
  {
    title: "Page Views",
    value: "54390k",
    change: "-20%",
    changeType: "down",
    changeColor: "danger",
    iconBg: "bg-light-secondary",
    iconId: "analytics-view",
    chartConfig: PageViewChart,
  },
];

export const PageAnalyticsList: PageAnalyticsType[] = [
  {
    id: 1,
    pageName: "/home",
    pageViews: "96,860",
    bounceRate: "30%",
    clickRate: "1.7%",
    devices: "Mobile",
  },
  {
    id: 2,
    pageName: "/product",
    pageViews: "20,759",
    bounceRate: "90%",
    clickRate: "6.9%",
    devices: "Desktop",
  },
  {
    id: 3,
    pageName: "/blog",
    pageViews: "46,159",
    bounceRate: "16%",
    clickRate: "2.4%",
    devices: "Desktop",
  },
  {
    id: 4,
    pageName: "/aboutus",
    pageViews: "84,252",
    bounceRate: "70%",
    clickRate: "6.7%",
    devices: "Mobile",
  },
  {
    id: 5,
    pageName: "/contactus",
    pageViews: "26,780",
    bounceRate: "60%",
    clickRate: "8.3%",
    devices: "Desktop",
  },
  {
    id: 6,
    pageName: "/users",
    pageViews: "52,452",
    bounceRate: "54%",
    clickRate: "8.6%",
    devices: "Tablet",
  },
  {
    id: 7,
    pageName: "/faq",
    pageViews: "75,568",
    bounceRate: "20%",
    clickRate: "3.3%",
    devices: "Desktop",
  },
  {
    id: 8,
    pageName: "/chat",
    pageViews: "45,586",
    bounceRate: "75%",
    clickRate: "9.3%",
    devices: "Tablet",
  },
  {
    id: 9,
    pageName: "/charts",
    pageViews: "65,258",
    bounceRate: "69%",
    clickRate: "4.2%",
    devices: "Mobile",
  },
  {
    id: 10,
    pageName: "/tasks",
    pageViews: "69,777",
    bounceRate: "86%",
    clickRate: "9.1%",
    devices: "Desktop",
  },
];

const PageAnalyticsName = ({ item }: { item: string }) => {
  const randomNo = Math.floor(Math.random() * 2);
  return (
    <div className="change-currency">
      <i className="me-1 font-success" data-feather="trending-up"></i>
      {randomNo == 1 ? <TrendingUp className="me-1 font-success" /> : <TrendingDown className="me-1 font-danger" />}
      {item}
    </div>
  );
};

export const PageAnalyticsColumn: TableColumn<PageAnalyticsType>[] = [
  {
    name: "Page Name",
    selector: (row) => row.pageName,
    sortable: true,
  },
  {
    name: "Page Views",
    selector: (row) => row.pageViews,
    cell: (row) => <PageAnalyticsName item={row.pageViews} />,
    sortable: true,
  },
  {
    name: "Bounce Rate",
    selector: (row) => row.bounceRate,
    cell: (row) => <PageAnalyticsName item={row.bounceRate} />,
    sortable: true,
  },
  {
    name: "Click Rate",
    selector: (row) => row.clickRate,
    cell: (row) => <PageAnalyticsName item={row.clickRate} />,
    sortable: true,
  },
  {
    name: "Devices",
    selector: (row) => row.devices,
    sortable: true,
  },
];

export const BounceRateChart: ApexOptions = {
  series: [
    {
      name: "Bounce Rate",
      data: [
        10, 5, 4, 8, 3, 4, 6, 4, 3, 9, 10, 5, 12, 14, 10, 12, 14, 14, 10, 12, 14, 20, 24, 14, 10, 12, 10, 12, 14, 18,
        18, 10, 12, 10, 8, 12, 10, 12, 14, 10, 8, 10, 12, 12, 14, 10, 14, 12, 12, 10, 22, 12, 11, 8, 12, 8, 12, 14, 13,
        16, 14, 14, 8, 8, 5, 6, 6, 8, 8, 7, 7, 6, 10, 18, 8,
      ],
    },
  ],
  chart: {
    height: 160,
    type: "area",
    toolbar: { show: false },
  },
  stroke: { width: 2, curve: "straight", lineCap: "butt" },
  colors: ["#fc564a"],
  fill: {
    type: "gradient",
    gradient: {
      shade: "light",
      type: "vertical",
      shadeIntensity: 0.1,
      inverseColors: true,
      opacityFrom: 0.5,
      opacityTo: 0.1,
      stops: [0, 100],
    },
  },
  dataLabels: { enabled: false },
  grid: { show: false, padding: { left: -60 } },
  xaxis: {
    labels: { show: false },
    axisBorder: { show: false },
    axisTicks: { show: false },
    tooltip: { enabled: false },
  },
  yaxis: { show: false },
  markers: { hover: { sizeOffset: 4 } },
  responsive: [
    { breakpoint: 1501, options: { chart: { height: 188 } } },
    { breakpoint: 1200, options: { chart: { height: 130 } } },
  ],
};

export const VisitDuration: ApexOptions = {
  series: [
    {
      name: "Month",
      data: [0, 15, 15, 10, 10, 20, 20, 25, 25],
    },
  ],
  chart: {
    type: "area",
    height: 160,
    toolbar: {
      show: false,
    },
  },
  stroke: {
    curve: "straight",
    width: 3,
  },
  xaxis: {
    type: "category",
    categories: ["jan", "feb", "mar", "apr", "may", "jun", "july", "aug", "sep", "oct"],
    labels: {
      show: false,
    },
    axisBorder: {
      show: false,
    },
    axisTicks: {
      show: false,
    },
    tooltip: {
      enabled: false,
    },
  },
  grid: {
    show: false,
    padding: {
      left: -60,
    },
  },
  yaxis: {
    show: false,
  },
  dataLabels: {
    enabled: false,
  },
  markers: {
    discrete: [
      {
        seriesIndex: 0,
        dataPointIndex: 7,
        fillColor: "#ffb829",
        strokeColor: "var(--white)",
        size: 6,
      },
    ],
    hover: {
      size: 5,
      sizeOffset: 0,
    },
  },
  colors: ["#ffb829"],
  fill: {
    type: "gradient",
    gradient: {
      shade: "light",
      type: "vertical",
      shadeIntensity: 0.1,
      inverseColors: true,
      opacityFrom: 0.4,
      opacityTo: 0,
      stops: [0, 100],
    },
  },
  responsive: [
    {
      breakpoint: 1501,
      options: {
        chart: {
          height: 188,
        },
      },
    },
    {
      breakpoint: 1200,
      options: {
        chart: {
          height: 130,
        },
      },
    },
  ],
};

export const AnalyticsTradeList: AnalyticsTreadType[] = [
  {
    id: 1,
    title: "Sessions",
    value: "921,35k",
    trend: "down",
    percent: "-15%",
    color: "success",
    icon: "analytics-session",
    progressClass: "small-progressbar bg-success rounded-pill",
    progress: 75,
  },
  {
    id: 2,
    title: "Bounce Rate",
    value: "95.45%",
    trend: "up",
    percent: "+85%",
    color: "danger",
    icon: "analytics-rate",
    chartConfig: BounceRateChart,
  },
  {
    id: 3,
    title: "Average Visit Duration",
    value: "789,10k",
    trend: "up",
    percent: "+80%",
    color: "warning",
    icon: "analytics-duration",
    chartConfig: VisitDuration,
  },
  {
    id: 4,
    title: "User Retention",
    value: "845,48k",
    trend: "down",
    percent: "-22%",
    color: "info",
    icon: "analytics-retention",
    progressClass: "bg-info progress-bar-striped",
    progress: 70,
  },
];

export const SessionChart: ApexOptions = {
  series: [100, 30, 40],
  labels: ["Desktop", "Mobile", "Tablet"],
  chart: {
    height: 250,
    type: "donut",
  },
  plotOptions: {
    pie: {
      expandOnClick: false,
      donut: {
        size: "75%",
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
            label: "9,540",
            formatter: () => "Total",
          },
        },
      },
    },
  },
  dataLabels: {
    enabled: false,
  },
  colors: ["#7366FF", "#65c15c", "#ffb829"],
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
      breakpoint: 1753,
      options: {
        chart: {
          width: "100%",
          height: 250,
        },
      },
    },
    {
      breakpoint: 1571,
      options: {
        chart: {
          width: "100%",
          height: 220,
        },
      },
    },
    {
      breakpoint: 1440,
      options: {
        chart: {
          width: "100%",
          height: 190,
        },
      },
    },
    {
      breakpoint: 1290,
      options: {
        chart: {
          height: 160,
        },
      },
    },
    {
      breakpoint: 768,
      options: {
        chart: {
          height: 200,
        },
      },
    },
  ],
};

export const BrowserList = [
  { name: "Chrome", count: 848604, img: "dashboard-10/browsers/chrome.svg" },
  { name: "Safari", count: 514850, img: "dashboard-10/browsers/safari.svg" },
  { name: "Firefox", count: 15750, img: "dashboard-10/browsers/firefox.svg" },
  { name: "Edge", count: 8952, img: "dashboard-10/browsers/edge.svg" },
  { name: "Opera", count: 5950, img: "dashboard-10/browsers/opera.svg" },
];
