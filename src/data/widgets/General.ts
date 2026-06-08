import {
  AverageCardType,
  ChartData,
  GeneralCardType,
  MetricsCardType,
  RadialChartType,
  SocialCardType,
} from "@/types/widgets";
import { ApexOptions } from "apexcharts";

export function WidgetCommonOption(data: ChartData): ApexOptions {
  return {
    series: [
      {
        data: data.widgetYseries,
      },
    ],
    chart: {
      width: 110,
      height: 110,
      type: "line",
      toolbar: {
        show: false,
      },
      offsetY: 10,
      dropShadow: {
        enabled: true,
        enabledOnSeries: undefined,
        top: 6,
        left: 0,
        blur: 6,
        color: data.dropshadowColor,
        opacity: 0.3,
      },
    },
    grid: {
      show: false,
    },
    colors: data.color,
    stroke: {
      width: 2,
      curve: "smooth",
    },
    labels: data.label,
    markers: {
      size: 0,
    },
    xaxis: {
      axisBorder: {
        show: false,
      },
      axisTicks: {
        show: false,
      },
      labels: {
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
    legend: {
      show: false,
    },
    tooltip: {
      marker: {
        show: false,
      },
      x: {
        show: false,
      },
    },
    responsive: [
      {
        breakpoint: 1790,
        options: {
          chart: {
            width: 100,
            height: 100,
          },
        },
      },
      {
        breakpoint: 1661,
        options: {
          chart: {
            width: "100%",
            height: 100,
          },
        },
      },
    ],
  };
}

export const GeneralCardList: GeneralCardType[] = [
  {
    id: 1,
    name: "Bitcoin",
    code: "BTC",
    icon: "beta",
    price: "$21,43",
    change: "+50%",
    changeIcon: "trending-up",
    widgetClass: "warning",
    bgClass: "bg-light-warning",
    textClass: "font-warning",
    chartId: "currency-chart",
    chartData: {
      color: ["#FFA941"],
      dropshadowColor: "#FFA941",
      label: ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov"],
      widgetYseries: [30, 25, 36, 30, 45, 35, 64, 52, 59, 36, 39],
    },
  },
  {
    id: 2,
    name: "Ethereum",
    code: "ETC",
    icon: "eth",
    price: "$7,450",
    change: "+35%",
    changeIcon: "trending-up",
    widgetClass: "primary",
    bgClass: "bg-light-primary",
    textClass: "font-primary",
    chartId: "currency-chart2",
    chartData: {
      color: ["var(--theme-default)"],
      dropshadowColor: "var(--theme-default)",
      label: ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep"],
      widgetYseries: [30, 25, 30, 25, 64, 40, 59, 52, 64],
    },
  },
  {
    id: 3,
    name: "Leave Travel",
    code: "LTC",
    icon: "ltc",
    price: "$2,198",
    change: "+73%",
    changeIcon: "trending-up",
    widgetClass: "success",
    bgClass: "bg-light-success",
    textClass: "font-success",
    chartId: "currency-chart3",
    chartData: {
      color: ["#54BA4A"],
      dropshadowColor: "#54BA4A",
      label: ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct"],
      widgetYseries: [30, 25, 36, 30, 64, 50, 45, 62, 60, 64],
    },
  },
];

export function RadialCommonOption(data: RadialChartType): ApexOptions {
  return {
    series: data.radialYseries,
    chart: {
      height: 150,
      type: "radialBar",
      dropShadow: {
        enabled: true,
        top: 3,
        left: 0,
        blur: 10,
        color: data.dropshadowColor,
        opacity: 0.35,
      },
    },
    plotOptions: {
      radialBar: {
        hollow: {
          size: "55%",
        },
        track: {
          strokeWidth: "45%",
          opacity: 1,
          margin: 5,
        },
        dataLabels: {
          show: true,
          value: {
            color: "var(--chart-text-color)",
            fontSize: "18px",
            show: true,
            offsetY: -8,
          },
        },
      },
    },
    colors: data.color,
    stroke: {
      lineCap: "round",
    },
    responsive: [
      {
        breakpoint: 1500,
        options: {
          chart: {
            height: 130,
          },
        },
      },
    ],
  };
}

export const AverageCardList: AverageCardType[] = [
  {
    id: 1,
    title: "Average Sales Per Day",
    value: "45,908",
    change: "+5.7%",
    changeIcon: "arrow-up",
    description: "Customers benefits offerings",
    chartId: "radial-chart",
    chartData: {
      color: ["var(--theme-default)"],
      dropshadowColor: "var(--theme-default)",
      radialYseries: [70],
    },
  },
  {
    id: 2,
    title: "Average Profit Per Day",
    value: "89.6%",
    change: "+2.7%",
    changeIcon: "arrow-up",
    description: "An investment or business",
    chartId: "radial-chart1",
    chartData: {
      color: ["var(--theme-secondary)"],
      dropshadowColor: "var(--theme-secondary)",
      radialYseries: [80],
    },
  },
];

export const MetricsCardList: MetricsCardType[] = [
  {
    id: 1,
    icon: "c-revenue",
    roundClass: "secondary",
    title: "Revenue",
    value: 45195,
    trendIcon: "trending-up",
    trendClass: "font-success",
    trendText: "+50%",
  },
  {
    id: 2,
    icon: "c-customer",
    roundClass: "success",
    title: "Customers",
    value: 845,
    suffix: "+",
    trendIcon: "trending-down",
    trendClass: "font-danger",
    trendText: "-40%",
  },
  {
    id: 3,
    icon: "c-profit",
    roundClass: "warning",
    title: "Profit",
    value: 80,
    suffix: "%",
    trendIcon: "trending-down",
    trendClass: "font-danger",
    trendText: "-20%",
  },
  {
    id: 4,
    icon: "c-invoice",
    roundClass: "primary",
    title: "Invoices",
    value: 10905,
    trendIcon: "trending-up",
    trendClass: "font-success",
    trendText: "+50%",
  },
];

export const CommonSquares = [
  "square-1 warning",
  "square-1 primary",
  "square-2 warning1",
  "square-3 danger",
  "square-4 light",
  "square-5 warning",
  "square-6 success",
  "square-7 success",
];

export const CoursesCardList = [
  {
    id: 1,
    icon: "course-1",
    title: "Completed Courses",
    value: 100,
  },
  {
    id: 2,
    icon: "course-2",
    iconClass: "warning",
    title: "In Progress Courses",
    value: 70,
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
    toolbar: {
      show: false,
    },
  },
  plotOptions: {
    bar: {
      horizontal: false,
      columnWidth: "50%",
    },
  },
  dataLabels: {
    enabled: false,
  },
  stroke: {
    show: true,
    width: 6,
    colors: ["transparent"],
  },
  grid: {
    show: true,
    borderColor: "var(--chart-border)",
    xaxis: {
      lines: {
        show: true,
      },
    },
  },
  colors: ["#FFA941", "var(--theme-default)"],
  xaxis: {
    categories: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    tickAmount: 4,
    tickPlacement: "between",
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
    min: 0,
    max: 100,
    tickAmount: 5,
    labels: {
      style: {
        fontFamily: "Rubik, sans-serif",
      },
    },
  },
  fill: {
    opacity: 1,
  },
  legend: {
    position: "top",
    horizontalAlign: "left",
    fontFamily: "Rubik, sans-serif",
    fontSize: "14px",
    fontWeight: 500,
    labels: {
      colors: "var(--chart-text-color)",
    },
    markers: {
      size: 4,
      shape: "circle",
    },
    itemMargin: {
      horizontal: 10,
    },
  },
  responsive: [
    {
      breakpoint: 1639,
      options: {
        chart: {
          height: 255,
        },
      },
    },
    {
      breakpoint: 1400,
      options: {
        chart: {
          height: 272,
        },
      },
    },
    {
      breakpoint: 1366,
      options: {
        plotOptions: {
          bar: {
            columnWidth: "80%",
          },
        },
      },
    },
    {
      breakpoint: 992,
      options: {
        plotOptions: {
          bar: {
            columnWidth: "70%",
          },
        },
      },
    },
    {
      breakpoint: 768,
      options: {
        plotOptions: {
          bar: {
            columnWidth: "30%",
          },
        },
      },
    },
    {
      breakpoint: 576,
      options: {
        plotOptions: {
          bar: {
            columnWidth: "60%",
          },
        },
        grid: {
          padding: {
            right: 5,
          },
        },
      },
    },
  ],
};

export const ProgressList = [
  {
    id: 1,
    label: "Desktop",
    value: "5,250 / 80%",
    percentage: 80,
    colorClass: "primary",
  },
  {
    id: 2,
    label: "Mobile",
    value: "260 / 35%",
    percentage: 35,
    colorClass: "success",
  },
  {
    id: 3,
    label: "Tablet",
    value: "2,158 / 50%",
    percentage: 50,
    colorClass: "warning",
  },
];

export const SessionOption: ApexOptions = {
  series: [100, 30, 40],
  labels: ["Desktop", "Mobile", "Tablet"],
  chart: {
    height: 265,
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

export const SocialCardOption = (data: SocialCardType): ApexOptions => {
  return {
    chart: {
      height: 120,
      type: "radialBar",
      dropShadow: {
        enabled: true,
        top: 3,
        left: 0,
        blur: 10,
        color: data.dropshadowColor,
        opacity: 0.35,
      },
    },
    plotOptions: {
      radialBar: {
        hollow: { size: "55%" },
        track: {
          strokeWidth: "55%",
          opacity: 1,
          margin: 5,
        },
        dataLabels: {
          show: true,
          value: {
            color: "var(--body-font-color)",
            fontSize: "14px",
            show: true,
            offsetY: -10,
          },
        },
      },
    },
    colors: data.color,
    stroke: { lineCap: "round" },
    responsive: [
      {
        breakpoint: 1500,
        options: { chart: { height: 100 } },
      },
    ],
  };
};

export const SocialCardList = [
  {
    id: "facebook",
    name: "Facebook",
    icon: "dashboard-5/social/1.png",
    percentage: "+22.9%",
    percentageType: "success",
    value: 12098,
    label: "Likes",
    radial: {
      color: ["var(--theme-default)"],
      dropshadowColor: "var(--theme-default)",
      radialYseries: [78],
    },
  },
  {
    id: "instagram",
    name: "Instagram",
    icon: "dashboard-5/social/2.png",
    percentage: "-27.4%",
    percentageType: "danger",
    value: 15080,
    label: "Followers",
    radial: {
      color: ["var(--theme-secondary)"],
      dropshadowColor: "var(--theme-secondary)",
      radialYseries: [70],
    },
  },
  {
    id: "twitter",
    name: "X (Twitter)",
    icon: "dashboard-5/social/3.png",
    percentage: "+76.10%",
    percentageType: "success",
    value: 12564,
    label: "Followers",
    radial: {
      color: ["#57B9F6"],
      dropshadowColor: "#57B9F6",
      radialYseries: [50],
    },
  },
  {
    id: "youtube",
    name: "Youtube",
    icon: "dashboard-5/social/4.png",
    percentage: "+62.08%",
    percentageType: "success",
    value: 14890,
    label: "Followers",
    radial: {
      color: ["#ffb829"],
      dropshadowColor: "#ffb829",
      radialYseries: [80],
    },
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    icon: "dashboard-5/social/5.png",
    percentage: "-14.09%",
    percentageType: "danger",
    value: 12564,
    label: "Followers",
    radial: {
      color: ["var(--theme-default)"],
      dropshadowColor: "var(--theme-default)",
      radialYseries: [70],
    },
  },
  {
    id: "pinterest",
    name: "Pinterest",
    icon: "dashboard-5/social/6.png",
    percentage: "+95.10%",
    percentageType: "success",
    value: 89740,
    label: "Followers",
    radial: {
      color: ["var(--theme-secondary)"],
      dropshadowColor: "var(--theme-secondary)",
      radialYseries: [60],
    },
  },
];

export const CompareCardList = [
  {
    id: 1,
    title: "New Users",
    value: 7000000,
    progress: 58,
    growth: "+4.3%",
    growthType: "down",
    colorClass: "primary",
    shadowClass: "shadow-primary",
    iconId: "crm-user",
  },
  {
    id: 2,
    title: "New Leads",
    value: 1398700,
    progress: 58,
    growth: "+7.9%",
    growthType: "up",
    colorClass: "success",
    shadowClass: "shadow-success",
    iconId: "crm-lead",
  },
  {
    id: 3,
    title: "Annual Deals",
    value: 760000,
    progress: 58,
    growth: "+6.7%",
    growthType: "up",
    colorClass: "warning",
    shadowClass: "shadow-warning",
    iconId: "crm-deal",
  },
];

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
    toolbar: {
      show: false,
    },
    dropShadow: {
      enabled: true,
      top: 10,
      left: 0,
      blur: 12,
      color: "#7366FF",
      opacity: 0.9,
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
    axisTicks: {
      show: false,
    },
    axisBorder: {
      show: false,
    },
  },
  yaxis: {
    min: 0,
    max: 25,
    tickAmount: 5,
    labels: {
      formatter: function (val) {
        return val + "k";
      },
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
    xaxis: {
      lines: {
        show: false,
      },
    },
    yaxis: {
      lines: {
        show: true,
      },
    },
  },
  tooltip: {
    enabled: false,
  },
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
        {
          offset: 0,
          color: "#48A3D7",
          opacity: 1,
        },
        {
          offset: 100,
          color: "#7366FF",
          opacity: 1,
        },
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
            fontWeight: "600",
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
        chart: {
          height: 245,
          offsetY: 0,
        },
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
                  fontWeight: "600",
                  fontFamily: "Rubik, sans-serif",
                },
              },
            },
          ],
        },
      },
    },
    {
      breakpoint: 1456,
      options: {
        chart: {
          height: 220,
        },
      },
    },
    {
      breakpoint: 1400,
      options: {
        chart: {
          height: 232,
        },
      },
    },
    {
      breakpoint: 1325,
      options: {
        xaxis: {
          tickAmount: 6,
          tickPlacement: "between",
        },
      },
    },
    {
      breakpoint: 1200,
      options: {
        chart: {
          height: 290,
        },
        xaxis: {
          tickAmount: 8,
          tickPlacement: "between",
        },
      },
    },
    {
      breakpoint: 792,
      options: {
        chart: {
          offsetY: 0,
        },
      },
    },
    {
      breakpoint: 768,
      options: {
        chart: {
          height: 222,
        },
      },
    },
  ],
};

export const BalanceCards = [
  {
    title: "Time Spent",
    value: 30,
  },
  {
    title: "Course Subscribe",
    value: 45,
    className: "activity-details",
  },
  {
    title: "Exams Passed",
    value: 12,
  },
];

export const ActivityChartOptions: ApexOptions = {
  series: [
    {
      name: "Activity",
      data: [2, 4, 2.5, 1.5, 5.5, 1.5, 4],
    },
  ],
  chart: {
    height: 310,
    type: "bar",
    toolbar: {
      show: false,
    },
    dropShadow: {
      enabled: true,
      top: 10,
      left: 0,
      blur: 5,
      color: "#7064F5",
      opacity: 0.35,
    },
  },
  plotOptions: {
    bar: {
      borderRadius: 6,
      columnWidth: "30%",
    },
  },
  dataLabels: {
    enabled: false,
  },
  xaxis: {
    categories: ["S", "M", "T", "W", "T", "F", "S"],
    labels: {
      style: {
        fontSize: "12px",
        fontFamily: "Rubik, sans-serif",
        colors: "var(--chart-text-color)",
      },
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
      formatter: function (val: number) {
        return val + " Hr";
      },
      style: {
        fontSize: "12px",
        fontFamily: "Rubik, sans-serif",
        colors: "var(--chart-text-color)",
      },
    },
  },
  grid: {
    borderColor: "var(--chart-dashed-border)",
    strokeDashArray: 5,
  },
  colors: ["#7064F5", "#8D83FF"],
  fill: {
    type: "gradient",
    gradient: {
      shade: "light",
      type: "vertical",
      gradientToColors: ["#7064F5", "#8D83FF"],
      opacityFrom: 0.98,
      opacityTo: 0.85,
      stops: [0, 100],
    },
  },
  responsive: [
    {
      breakpoint: 1200,
      options: {
        chart: {
          height: 200,
        },
      },
    },
  ],
};
