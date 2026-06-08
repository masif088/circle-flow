import { AllCampaignsType } from "@/types/dashboard";
import { ApexOptions } from "apexcharts";
import { TableColumn } from "react-data-table-component";
import { TrendingDown, TrendingUp } from "react-feather";
import { Button } from "reactstrap";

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
      radialYseries: [58],
    },
  },
  {
    id: "youtube",
    name: "Youtube",
    icon: "dashboard-5/social/4.png",
    percentage: "+62.08%",
    percentageType: "success",
    value: 85967,
    label: "Followers",
    radial: {
      color: ["#ffb829"],
      dropshadowColor: "#ffb829",
      radialYseries: [60],
    },
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    icon: "dashboard-5/social/5.png",
    percentage: "-14.09%",
    percentageType: "danger",
    value: 15005,
    label: "Followers",
    radial: {
      color: ["var(--theme-default)"],
      dropshadowColor: "var(--theme-default)",
      radialYseries: [80],
    },
  },
  {
    id: "pinterest",
    name: "Pinterest",
    icon: "dashboard-5/social/6.png",
    percentage: "+95.10%",
    percentageType: "success",
    value: 20015,
    label: "Followers",
    radial: {
      color: ["var(--theme-secondary)"],
      dropshadowColor: "var(--theme-secondary)",
      radialYseries: [40],
    },
  },
];

export const OptionsSubscriber: ApexOptions = {
  series: [
    {
      name: "growth",
      type: "line",
      data: [12, 10, 25, 12, 30, 10, 55, 45, 60],
    },
    {
      name: "growth",
      type: "line",
      data: [10, 15, 20, 18, 38, 25, 55, 35, 60],
    },
  ],
  chart: {
    height: 220,
    type: "line",
    toolbar: { show: false },
    dropShadow: {
      enabled: true,
      top: 8,
      left: 0,
      blur: 2,
      color: "#7064F5",
      opacity: 0.1,
    },
  },
  grid: {
    show: true,
    borderColor: "var(--chart-border)",
    xaxis: { lines: { show: true } },
  },
  colors: ["#FFA941", "#7064F5"],
  stroke: { width: 2, curve: "smooth" },
  markers: {
    size: 1,
    discrete: [
      {
        seriesIndex: 1,
        dataPointIndex: 4,
        fillColor: "#7064F5",
        strokeColor: "var(--white)",
        size: 6,
      },
    ],
  },
  tooltip: {
    shared: false,
    intersect: false,
  },
  xaxis: {
    type: "category",
    categories: ["Sep 5", "Sep 8", "Sep 12", "Sep 16", "Sep 18", "Sep 17", "Sep 23", "Sep 26", "Sep 30"],
    tickAmount: 12,
    crosshairs: { show: false },
    labels: {
      style: {
        colors: "var(--chart-text-color)",
        fontSize: "12px",
        fontFamily: "Rubik, sans-serif",
        fontWeight: 400,
      },
    },
    axisTicks: { show: false },
    axisBorder: { show: false },
    tooltip: { enabled: false },
  },
  fill: {
    opacity: 1,
    type: "gradient",
    gradient: {
      shade: "light",
      type: "horizontal",
      shadeIntensity: 1,
      opacityFrom: 0.95,
      opacityTo: 1,
      stops: [0, 90, 100],
    },
  },
  yaxis: {
    min: 10,
    max: 60,
    tickAmount: 5,
    labels: {
      formatter: (val: number) => val + "k",
      style: {
        colors: "var(--chart-text-color)",
        fontSize: "12px",
        fontFamily: "Rubik, sans-serif",
        fontWeight: 400,
      },
    },
  },
  legend: { show: false },
  responsive: [
    { breakpoint: 1694, options: { chart: { height: 245 } } },
    {
      breakpoint: 1400,
      options: {
        chart: { height: 222, width: "100%" },
        xaxis: { tickAmount: 6 },
      },
    },
    { breakpoint: 1235, options: { xaxis: { tickAmount: 4 } } },
    { breakpoint: 1353, options: { chart: { height: 245 } } },
    { breakpoint: 1200, options: { chart: { height: 260 } } },
    { breakpoint: 1040, options: { chart: { height: 240 } } },
    { breakpoint: 992, options: { chart: { height: 255 } } },
  ],
};

export const UsersList = ["1.jpg", "6.jpg", "7.jpg", "3.jpg", "8.jpg"];

export const AllCampaignsItems: AllCampaignsType[] = [
  {
    id: 1,
    platform: "facebook",
    campaign: "Jane Cooper",
    geo: "UK",
    trending: "trending-up",
    profitability: "45.6%",
    impressions: "$9,786",
    status: "Active",
  },
  {
    id: 2,
    platform: "instagram",
    campaign: "Floyd Miles",
    geo: "DE",
    trending: "trending-down",
    profitability: "12.3%",
    impressions: "$19,7098",
    status: "Active",
  },
  {
    id: 3,
    platform: "pinterest",
    campaign: "Guy Hawkins",
    geo: "ES",
    trending: "trending-up",
    profitability: "65.6%",
    impressions: "$90,986",
    status: "Active",
  },
  {
    id: 4,
    platform: "twitter",
    campaign: "Travis Wright",
    geo: "ES",
    trending: "trending-down",
    profitability: "35.6%",
    impressions: "$23,654",
    status: "Inactive",
  },
  {
    id: 5,
    platform: "youtube",
    iconName: "you-tube",
    campaign: "Mark Green",
    geo: "UK",
    trending: "trending-up",
    profitability: "45.6%",
    impressions: "$12,796",
    status: "Inactive",
  },
  {
    id: 6,
    platform: "linkedin",
    iconName: "linked-in",
    campaign: "Eleanor Pena",
    geo: "UK",
    trending: "trending-up",
    profitability: "48.6%",
    impressions: "$12,796",
    status: "Inactive",
  },
  {
    id: 7,
    platform: "facebook",
    campaign: "Caryl Kauth",
    geo: "DE",
    trending: "trending-up",
    profitability: "25.4%",
    impressions: "$22,458",
    status: "Active",
  },
  {
    id: 8,
    platform: "instagram",
    campaign: "Chloe Wilson",
    geo: "ES",
    trending: "trending-down",
    profitability: "26.8%",
    impressions: "$29,4567",
    status: "Active",
  },
  {
    id: 9,
    platform: "pinterest",
    campaign: "Olivia Gor",
    geo: "UK",
    trending: "trending-down",
    profitability: "09.8%",
    impressions: "$18,1814",
    status: "Active",
  },
  {
    id: 10,
    platform: "twitter",
    campaign: "Robert Fox",
    geo: "ES",
    trending: "trending-up",
    profitability: "22.6%",
    impressions: "$24,333",
    status: "Active",
  },
];

const AllCampaignsName = ({ item }: { item: AllCampaignsType }) => {
  return (
    <div className={`border-icon ${item.iconName ? item.iconName : item.platform}`}>
      <div>
        <div className="social-circle">
          <i className={`fa fa-${item.platform}`}></i>
        </div>
      </div>
    </div>
  );
};

const ProfitabilityCol = ({ item }: { item: AllCampaignsType }) => {
  return (
    <div className="change-currency">
      {item.trending == "trending-up" ? (
        <TrendingUp className="me-1 font-success" />
      ) : (
        <TrendingDown className="me-1 font-danger" />
      )}
      {item.profitability}
    </div>
  );
};

const Status = ({ item }: { item: string }) => {
  return (
    <Button color="light-primary" className={`badge-light-${item === "Active" ? "primary" : "light disabled"}`}>
      {item}
    </Button>
  );
};

export const AllCampaignsColumns: TableColumn<AllCampaignsType>[] = [
  {
    name: "AD Platform",
    selector: (row: AllCampaignsType) => row.platform,
    cell: (row: AllCampaignsType) => <AllCampaignsName item={row} />,
    sortable: true,
  },
  {
    name: "Campaign",
    selector: (row: AllCampaignsType) => row.campaign,
    sortable: true,
  },
  {
    name: "GEO",
    selector: (row: AllCampaignsType) => `${row.geo}`,
    sortable: true,
  },
  {
    name: "Profitability",
    selector: (row: AllCampaignsType) => row.profitability,
    cell: (row: AllCampaignsType) => <ProfitabilityCol item={row} />,
    sortable: true,
  },
  {
    name: "Impressions",
    selector: (row: AllCampaignsType) => row.impressions,
    sortable: true,
  },
  {
    name: "Status",
    cell: (row: AllCampaignsType) => <Status item={row.status} />,
    sortable: true,
  },
  {
    name: "Create",
    cell: () => (
      <Button color="transparent" className="p-0 plus-btn">
        +
      </Button>
    ),
  },
];

const BaseChartOptions = (color: string): ApexOptions => ({
  chart: {
    type: "area",
    height: 120,
    toolbar: { show: false },
  },
  stroke: {
    curve: "smooth",
    width: 3,
  },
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
    ],
    labels: { show: false },
    axisBorder: { show: false },
    axisTicks: { show: false },
    tooltip: { enabled: false },
  },
  grid: {
    show: false,
    padding: { left: -60 },
  },
  yaxis: { show: false },
  dataLabels: { enabled: false },
  markers: {
    hover: { sizeOffset: 4 },
  },
  colors: [color],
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
  responsive: [
    {
      breakpoint: 1400,
      options: { chart: { height: 140 } },
    },
  ],
});

export const AnalyticsList = [
  {
    id: "photoClick1",
    title: "Photo Clicks",
    percentage: 76,
    change: "-2.7%",
    isPositive: false,
    options: BaseChartOptions("#7366FF"),
    series: [
      {
        name: "Clicks",
        data: [20, 22, 20, 23, 23, 18, 18, 15, 15, 20, 20, 22, 22, 20, 20, 22, 22],
      },
    ],
  },
  {
    id: "linkClick1",
    title: "Link Clicks",
    percentage: 86,
    change: "+9.4%",
    isPositive: true,
    options: BaseChartOptions("var(--theme-secondary)"),
    series: [
      {
        name: "Clicks",
        data: [20, 22, 20, 23, 21, 22, 18, 18, 21, 21, 25, 25, 20, 20, 25, 25, 18, 18],
      },
    ],
  },
  {
    id: "followerClick",
    title: "Followers",
    percentage: 95,
    change: "+6.8%",
    isPositive: true,
    options: BaseChartOptions("#65c15c"),
    series: [
      {
        name: "Followers",
        data: [20, 22, 20, 23, 23, 19, 19, 16, 16, 21, 21, 20, 20, 25, 25, 22, 22],
      },
    ],
  },
  {
    id: "engagementLink",
    title: "Link Engagements",
    percentage: 82,
    change: "-3.2%",
    isPositive: false,
    options: BaseChartOptions("#ffb829"),
    series: [
      {
        name: "Engagement",
        data: [20, 22, 20, 23, 23, 18, 18, 15, 15, 20, 20, 22, 22, 20, 20, 22, 22],
      },
    ],
  },
];

export const SocialTabs = [
  {
    id: "1",
    bg: "danger",
    icon: "fa fa-youtube youtube-color m-0 f-14",
    label: "Youtube",
  },
  {
    id: "2",
    bg: "primary",
    icon: "fa fa-facebook-f bg-primary text-light m-0",
    label: "Facebook",
  },
  {
    id: "3",
    bg: "warning",
    icon: "fa fa-instagram m-0 text-light instagram-color",
    label: "Instagram",
  },
  {
    id: "4",
    bg: "info",
    icon: "fa fa-linkedin bg-info text-light m-0",
    label: "Linkedin",
  },
  {
    id: "5",
    bg: "secondary",
    icon: "fa fa-twitter bg-dark text-light m-0",
    label: "X (Twitter)",
  },
];

export const BaseAnalysisOptions: ApexOptions = {
  chart: {
    type: "bar",
    height: 350,
    toolbar: { show: false },
  },
  plotOptions: {
    bar: { horizontal: false, columnWidth: "60%" },
  },
  dataLabels: { enabled: false },
  stroke: {
    show: true,
    width: 2,
    colors: ["transparent"],
  },
  colors: ["var(--theme-default)", "#AAAFCB", "#65c15c"],
  xaxis: {
    categories: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    tickPlacement: "between",
    labels: {
      style: { fontFamily: "Rubik, sans-serif" },
    },
    axisBorder: { show: false },
    axisTicks: { show: false },
  },
  yaxis: {
    min: 10,
    max: 80,
    labels: {
      formatter: (val: number) => `${val}k`,
      style: {
        colors: "#52526C",
        fontSize: "12px",
        fontFamily: "Rubik, sans-serif",
        fontWeight: 400,
      },
    },
  },
  fill: { opacity: 1 },
  legend: { show: false },
  grid: {
    show: true,
    position: "back",
    borderColor: "var(--chart-border)",
  },
  responsive: [
    {
      breakpoint: 446,
      options: {
        xaxis: { type: "category", tickAmount: 5, tickPlacement: "between" },
      },
    },
    {
      breakpoint: 808,
      options: { chart: { height: 360 } },
    },
  ],
};

export const AnalysisSeries = {
  youtube: [
    { name: "Followers", data: [58, 29, 39, 19, 75, 58, 32, 67, 50, 22, 44, 49] },
    { name: "Comments", data: [45, 69, 32, 70, 45, 32, 50, 40, 45, 60, 40, 45] },
    { name: "Likes", data: [18, 39, 60, 30, 18, 40, 35, 50, 18, 30, 25, 60] },
  ],
  facebook: [
    { name: "Followers", data: [10, 25, 25, 30, 12, 26, 10, 16, 40, 35, 20, 21] },
    { name: "Comments", data: [20, 15, 35, 17, 47, 36, 25, 13, 14, 45, 48, 36] },
    { name: "Likes", data: [25, 33, 15, 12, 16, 34, 45, 20, 24, 33, 44, 21] },
  ],
  instagram: [
    { name: "Followers", data: [58, 29, 39, 19, 75, 58, 32, 67, 50, 22, 44, 49] },
    { name: "Comments", data: [45, 69, 32, 70, 45, 32, 50, 40, 45, 60, 40, 45] },
    { name: "Likes", data: [18, 39, 60, 30, 18, 40, 35, 50, 18, 30, 25, 60] },
  ],
  linkedin: [
    { name: "Followers", data: [56, 40, 35, 12, 16, 34, 50, 12, 18, 21, 18, 28] },
    { name: "Comments", data: [20, 10, 14, 26, 35, 44, 35, 17, 15, 29, 35, 48] },
    { name: "Likes", data: [16, 35, 50, 35, 68, 49, 25, 14, 12, 30, 47, 18] },
  ],
  twitter: [
    { name: "Followers", data: [56, 46, 35, 12, 16, 34, 62, 34, 65, 35, 18, 28] },
    { name: "Comments", data: [20, 10, 14, 26, 35, 44, 35, 17, 65, 29, 35, 48] },
    { name: "Likes", data: [16, 35, 78, 35, 68, 49, 25, 14, 12, 30, 47, 18] },
  ],
};

export const TopCountries = [
  { id: 1, name: "Germany", count: 865, progress: 40, flag: "1.png" },
  { id: 2, name: "USA", count: 542, progress: 30, flag: "2.png" },
  { id: 3, name: "India", count: 951, progress: 60, flag: "3.png" },
  { id: 4, name: "Australia", count: 751, progress: 20, flag: "4.png" },
];
