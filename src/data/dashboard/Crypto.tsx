import { ImagePath } from "@/constants";
import { AverageSalePricesType, CardType, MyCurrenciesType, TransactionType, WidgetItemsType } from "@/types/dashboard";
import SvgIcon from "@/utils/SvgIcon";
import { ApexOptions } from "apexcharts";
import { TableColumn } from "react-data-table-component";
import { TrendingDown, TrendingUp } from "react-feather";
import { Button } from "reactstrap";

export const RadialChartsList = [
  {
    id: 1,
    title: "Average Sales Per Day",
    value: "45908",
    valueClass: "font-primary",
    percentage: "+5.7%",
    description: "Customers benefits offerings",
    chart: {
      color: ["var(--theme-default)"],
      dropshadowColor: "var(--theme-default)",
      radialYseries: [70],
    },
  },
  {
    id: 2,
    title: "Average Profit Per Day",
    value: "89.6%",
    valueClass: "font-secondary",
    percentage: "+2.7%",
    description: "An investment or business",
    chart: {
      color: ["var(--theme-secondary)"],
      dropshadowColor: "var(--theme-secondary)",
      radialYseries: [80],
    },
  },
  {
    id: 3,
    title: "Average Visits Per Day",
    value: "80k",
    valueClass: "font-success",
    percentage: "+1.5%",
    description: "Measure in a variety of situations",
    chart: {
      color: ["#54BA4A"],
      dropshadowColor: "#54BA4A",
      radialYseries: [48],
    },
  },
];

export const AllTransactions: TransactionType[] = [
  {
    id: 1,
    type: "Buy",
    coin: "BTC",
    date: "14 Mar",
    amount: "0.018",
    price: "$236.89",
    icon: "trending-up",
  },
  {
    id: 2,
    type: "Sell",
    coin: "ETH",
    date: "25 Mar",
    amount: "0.089",
    price: "$116.89",
    icon: "trending-down",
  },
  {
    id: 3,
    type: "Buy",
    coin: "LTC",
    date: "28 Mar",
    amount: "0.018",
    price: "$236.89",
    icon: "trending-up",
  },
  {
    id: 4,
    type: "Buy",
    coin: "LTC",
    date: "05 Apr",
    amount: "0.089",
    price: "$29.89",
    icon: "trending-up",
  },
  {
    id: 5,
    type: "Sell",
    coin: "BTC",
    date: "16 Apr",
    amount: "0.012",
    price: "$236.89",
    icon: "trending-down",
  },
  {
    id: 6,
    type: "Sell",
    coin: "ETH",
    date: "25 Mar",
    amount: "0.089",
    price: "$116.89",
    icon: "trending-down",
  },
  {
    id: 7,
    type: "Buy",
    coin: "LTC",
    date: "28 Mar",
    amount: "0.018",
    price: "$236.89",
    icon: "trending-up",
  },
];

export const BuyTransactions: TransactionType[] = [
  {
    id: 1,
    type: "Buy",
    coin: "LTC",
    date: "30 Mar",
    amount: "0.010",
    price: "$105.00",
    icon: "trending-up",
  },
  {
    id: 2,
    type: "Sell",
    coin: "ETH",
    date: "05 Apr",
    amount: "0.075",
    price: "$120.74",
    icon: "trending-down",
  },
  {
    id: 3,
    type: "Buy",
    coin: "BTC",
    date: "14 Mar",
    amount: "0.018",
    price: "$236.89",
    icon: "trending-up",
  },
  {
    id: 4,
    type: "Buy",
    coin: "LTC",
    date: "05 Apr",
    amount: "0.089",
    price: "$29.89",
    icon: "trending-up",
  },
  {
    id: 5,
    type: "Buy",
    coin: "LTC",
    date: "30 Mar",
    amount: "0.010",
    price: "$105.00",
    icon: "trending-up",
  },
  {
    id: 6,
    type: "Sell",
    coin: "ETH",
    date: "05 Apr",
    amount: "0.075",
    price: "$120.74",
    icon: "trending-down",
  },
  {
    id: 7,
    type: "Buy",
    coin: "BTC",
    date: "14 Mar",
    amount: "0.018",
    price: "$236.89",
    icon: "trending-up",
  },
];

export const SellTransactions: TransactionType[] = [
  {
    id: 1,
    type: "Sell",
    coin: "BTC",
    date: "14 Mar",
    amount: "0.018",
    price: "$236.89",
    icon: "trending-down",
  },
  {
    id: 2,
    type: "Sell",
    coin: "ETH",
    date: "25 Mar",
    amount: "0.089",
    price: "$116.89",
    icon: "trending-down",
  },
  {
    id: 3,
    type: "Sell",
    coin: "LTC",
    date: "28 Mar",
    amount: "0.018",
    price: "$236.89",
    icon: "trending-up",
  },
  {
    id: 4,
    type: "Sell",
    coin: "LTC",
    date: "05 Apr",
    amount: "0.089",
    price: "$29.89",
    icon: "trending-up",
  },
  {
    id: 5,
    type: "Sell",
    coin: "BTC",
    date: "16 Apr",
    amount: "0.012",
    price: "$236.89",
    icon: "trending-down",
  },
  {
    id: 6,
    type: "Sell",
    coin: "ETH",
    date: "25 Mar",
    amount: "0.089",
    price: "$116.89",
    icon: "trending-down",
  },
  {
    id: 7,
    type: "Sell",
    coin: "LTC",
    date: "28 Mar",
    amount: "0.018",
    price: "$236.89",
    icon: "trending-up",
  },
];

export const Widgets: WidgetItemsType[] = [
  {
    id: 1,
    title: "Bitcoin",
    subtitle: "BTC",
    icon: "beta",
    colorClass: "warning",
    value: "$2143",
    percent: "+50%",
    percentClass: "font-warning",
    chartData: {
      color: ["#FFA941"],
      dropshadowColor: "#FFA941",
      label: ["jan", "feb", "mar", "apr", "may", "jun", "jul"],
      widgetYseries: [30, 25, 36, 30, 45, 35, 64],
    },
  },
  {
    id: 2,
    title: "Ethereum",
    subtitle: "ETC",
    icon: "eth",
    colorClass: "primary",
    value: "$7450",
    percent: "+35%",
    percentClass: "font-primary",
    chartData: {
      color: ["var(--theme-default)"],
      dropshadowColor: "var(--theme-default)",
      label: ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug"],
      widgetYseries: [30, 25, 30, 25, 64, 40, 59, 52],
    },
  },
  {
    id: 3,
    title: "Litecoin",
    subtitle: "LTC",
    icon: "ltc",
    colorClass: "success",
    value: "$2198",
    percent: "+73%",
    percentClass: "font-success",
    chartData: {
      color: ["#54BA4A"],
      dropshadowColor: "#54BA4A",
      label: ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep"],
      widgetYseries: [30, 25, 36, 30, 64, 50, 45, 62, 60],
    },
  },
];

export const Balances = [
  {
    id: 1,
    title: "Coinmarketcap",
    change: "+11.67%",
    badgeClass: "badge-light-success",
  },
  {
    id: 2,
    title: "Binance",
    change: "+10.67%",
    badgeClass: "badge-light-success",
  },
  {
    id: 3,
    title: "Coinbase",
    change: "-11.67%",
    badgeClass: "badge-light-secondary",
  },
  {
    id: 4,
    title: "Yobit",
    change: "+13.67%",
    badgeClass: "badge-light-success",
  },
];

export const MarketOptions: ApexOptions = {
  series: [
    {
      name: "TEAM A",
      type: "column",
      data: [4, 8, 4.5, 8, 13, 8.5, 12, 5, 7, 12],
    },
    {
      name: "TEAM C",
      type: "line",
      data: [2, 3, 2, 6, 8, 12, 9, 7, 9, 7],
    },
  ],
  chart: {
    height: 300,
    type: "line",
    stacked: false,
    toolbar: {
      show: false,
    },
    dropShadow: {
      enabled: true,
      enabledOnSeries: [1],
      top: 0,
      left: 0,
      blur: 15,
      color: "var(--theme-default)",
      opacity: 0.3,
    },
  },
  stroke: {
    width: [0, 3],
    curve: "smooth",
  },
  dataLabels: {
    enabled: true,
    enabledOnSeries: [1],
  },
  colors: ["rgba(170, 175, 203, 0.2)", "var(--theme-default)"],
  grid: {
    borderColor: "var(--chart-border)",
  },
  plotOptions: {
    bar: {
      columnWidth: "20%",
    },
  },
  fill: {
    type: ["solid", "gradient"],
    gradient: {
      shade: "light",
      type: "vertical",
      shadeIntensity: 0.5,
      gradientToColors: ["var(--theme-default)", "#d867ac"],
      opacityFrom: 0.8,
      opacityTo: 0.8,
      colorStops: [
        { offset: 0, color: "#d867ac", opacity: 1 },
        { offset: 30, color: "#d867ac", opacity: 1 },
        { offset: 50, color: "var(--theme-default)", opacity: 1 },
        { offset: 80, color: "var(--theme-default)", opacity: 1 },
        { offset: 100, color: "var(--theme-default)", opacity: 1 },
      ],
    },
  },
  labels: ["Sep 10", "Sep 15", "Sep 20", "Sep 25", "Sep 30", "Oct 05", "Oct 10", "Oct 15", "Oct 20", "Oct 25"],
  markers: {
    size: 0,
  },
  yaxis: {
    min: 0,
    max: 20,
    tickAmount: 5,
    labels: {
      formatter: (val) => val + "k",
      style: {
        fontSize: "12px",
        fontFamily: "Rubik, sans-serif",
        colors: "var(--chart-text-color)",
      },
    },
  },
  xaxis: {
    tooltip: { enabled: false },
    labels: {
      style: {
        fontSize: "10px",
        fontFamily: "Rubik, sans-serif",
        colors: "var(--chart-text-color)",
      },
    },
  },
  tooltip: {
    shared: true,
    intersect: false,
  },
  legend: { show: false },
};

export const MyCurrenciesList: MyCurrenciesType[] = [
  {
    id: 1,
    name: "Bitcoin",
    icon: "beta",
    color: "warning",
    price: "$13,098.09",
    change: "5.90",
    trending: "trending-up",
    totalBalance: "$74,871.470",
    totalCoin: "1.09634721",
    action: "Trade",
  },
  {
    id: 2,
    name: "Litecoin",
    icon: "ltc",
    color: "success",
    price: "$11,098.04",
    change: "2.90",
    trending: "trending-down",
    totalBalance: "$87,897.098",
    totalCoin: "1.09675432",
    action: "Trade",
  },
  {
    id: 3,
    name: "Eathereum",
    icon: "eth",
    color: "primary",
    price: "$45,198.09",
    change: "0.12",
    trending: "trending-up",
    totalBalance: "$45,178.010",
    totalCoin: "1.41557127",
    action: "Trade",
  },
  {
    id: 4,
    name: "Binance",
    icon: "bin",
    color: "secondary",
    price: "$35,098.34",
    change: "3.56",
    trending: "trending-up",
    totalBalance: "$64,100.066",
    totalCoin: "1.78142254",
    action: "Trade",
  },
  {
    id: 5,
    name: "Tether",
    icon: "te",
    color: "dark-green",
    price: "$56,898.91",
    change: "1.23",
    trending: "trending-down",
    totalBalance: "$61,574.218",
    totalCoin: "1.574215",
    action: "Trade",
  },
  {
    id: 6,
    name: "Chainlink",
    icon: "chainlink",
    color: "dark-green",
    price: "$62,098.09",
    change: "1.85",
    trending: "trending-up",
    totalBalance: "$87,897.098",
    totalCoin: "1.09675432",
    action: "Trade",
  },
  {
    id: 7,
    name: "Solana",
    icon: "solana",
    color: "primary",
    price: "$17,045.03",
    change: "6.54",
    trending: "trending-up",
    totalBalance: "$25,457.354",
    totalCoin: "1.09634721",
    action: "Trade",
  },
  {
    id: 8,
    name: "Cardano",
    icon: "cardano",
    color: "primary",
    price: "$25,045.04",
    change: "2.90",
    trending: "trending-down",
    totalBalance: "$92,897.098",
    totalCoin: "1.06895425",
    action: "Trade",
  },
];

const MyCurrenciesName = ({ item }: { item: MyCurrenciesType }) => {
  return (
    <div className="d-flex align-items-center gap-2">
      <div className={`currency-icon ${item.color}`}>
        <SvgIcon iconId={item.icon} />
      </div>
      <div>
        <h6 className="f-14 mb-0 f-w-400">{item.name}</h6>
      </div>
    </div>
  );
};

const MyCurrenciesChange = ({ item }: { item: MyCurrenciesType }) => {
  return (
    <div className={`change-currency ${item.trending == "trending-up" ? "font-success" : "font-secondary"}`}>
      {item.trending == "trending-up" ? <TrendingUp className="me-1" /> : <TrendingDown className="me-1" />}
      {item.change}
    </div>
  );
};

const MyCurrenciesStatus = ({ name }: { name: string }) => {
  return (
    <Button color="" className="button-primary">
      {name}
    </Button>
  );
};

export const MyCurrenciesColumn: TableColumn<MyCurrenciesType>[] = [
  {
    name: "Coin Name",
    selector: (row) => row.name,
    cell: (row) => <MyCurrenciesName item={row} />,
    sortable: true,
  },
  {
    name: "Price",
    selector: (row) => `${row.price}`,
    sortable: true,
  },
  {
    name: "24h Change",
    selector: (row) => row.change,
    cell: (row) => <MyCurrenciesChange item={row} />,
    sortable: true,
  },
  {
    name: "Total Balance",
    selector: (row) => row.totalBalance,
    sortable: true,
  },
  {
    name: "Total Coin",
    selector: (row) => row.totalCoin,
    sortable: true,
  },
  {
    name: "Action",
    cell: (row) => <MyCurrenciesStatus name={row.action} />,
    sortable: true,
  },
];

export const CryptoCards: CardType[] = [
  {
    id: 1,
    title: "Buy Coins",
    fields: [
      {
        id: "money",
        label: "Enter your Money",
        placeholder: "100",
        selectClass: "warning",
        options: ["USD", "BTC", "LTC", "ETH"],
      },
      {
        id: "coin",
        label: "Enter Coins Converted to",
        placeholder: "0.0043",
        selectClass: "primary",
        options: ["BTC", "USD", "LTC", "ETH"],
      },
    ],
    buttonText: "Buy Coins",
  },
  {
    id: 2,
    title: "Sell Coins",
    fields: [
      {
        id: "crypto-coin",
        label: "Enter Crypto Coins",
        placeholder: "100",
        selectClass: "warning",
        options: ["USD", "BTC", "LTC", "ETH"],
      },
      {
        id: "bitcoin",
        label: "Enter Money Converted to",
        placeholder: "0.0043",
        selectClass: "primary",
        options: ["LTC", "USD", "BTC", "ETH"],
      },
    ],
    buttonText: "Sell Coins",
  },
];

export const CryptoItems = [
  {
    id: 1,
    name: "Bitcoin",
    shortName: "BTC",
    balance: "BTC 0.543",
    price: "$14,987.13",
    icon: "beta",
    iconClass: "warning",
    statusClass: "bg-success",
    priceClass: "font-success",
  },
  {
    id: 2,
    name: "Ethereum",
    shortName: "ETH",
    balance: "ETC 1.673",
    price: "$49,987.13",
    icon: "ltc",
    iconClass: "success",
    statusClass: "bg-danger",
    priceClass: "font-danger",
  },
  {
    id: 3,
    name: "Litecoin",
    shortName: "LTC",
    balance: "LTC 1.643",
    price: "$35,571.25",
    icon: "eth",
    iconClass: "primary",
    statusClass: "bg-success",
    priceClass: "font-success",
  },
  {
    id: 4,
    name: "Dash",
    shortName: "DSH",
    balance: "DSH 1.810",
    price: "$17,047.30",
    icon: "dash",
    iconClass: "light-blue",
    statusClass: "bg-success",
    priceClass: "font-success",
  },
];

export const MyPortfolioOption: ApexOptions = {
  series: [44, 55, 67],
  chart: {
    height: 280,
    type: "radialBar",
  },
  plotOptions: {
    radialBar: {
      dataLabels: {
        show: false,
      },
      track: {
        background: "var(--chart-progress-light)",
        opacity: 0.3,
      },
      hollow: {
        margin: 10,
        size: "40%",
        image: `${ImagePath}/dashboard-4/portfolio-bg.png`,
        imageWidth: 230,
        imageHeight: 230,
        imageClipped: false,
      },
    },
  },
  colors: ["#54BA4A", "#FFA539", "#7366FF"],
  labels: ["USD", "BTC", "ETH"],
  fill: {
    type: "gradient",
    gradient: {
      shade: "light",
      type: "horizontal",
      shadeIntensity: 0.25,
      inverseColors: true,
      opacityFrom: 1,
      opacityTo: 1,
      stops: [50, 0, 80, 100],
    },
  },
  responsive: [
    {
      breakpoint: 1500,
      options: {
        chart: {
          height: 260,
        },
        plotOptions: {
          radialBar: {
            hollow: {
              imageWidth: 190,
              imageHeight: 190,
            },
          },
        },
      },
    },
    {
      breakpoint: 1400,
      options: {
        chart: {
          height: 320,
        },
        plotOptions: {
          radialBar: {
            hollow: {
              imageWidth: 260,
              imageHeight: 260,
            },
          },
        },
      },
    },
    {
      breakpoint: 650,
      options: {
        chart: {
          height: 280,
        },
        plotOptions: {
          radialBar: {
            hollow: {
              imageWidth: 220,
              imageHeight: 220,
            },
          },
        },
      },
    },
  ],
};

export const ActivitiesList = [
  {
    img: "dashboard/user/3.jpg",
    name: "Anna K.",
    to: "07...12bb",
    amount: "+0.3BNB",
    date: "02.01.24",
    type: "success",
  },
  {
    img: "dashboard/user/12.jpg",
    name: "Guy H.",
    to: "09...12ac",
    amount: "+0.3BNB",
    date: "12.02.24",
    type: "success",
  },
  {
    img: "dashboard/user/10.jpg",
    name: "Jenny W.",
    to: "01...12ab",
    amount: "-0.1BNB",
    date: "22.02.24",
    type: "danger",
  },
  {
    img: "dashboard/user/11.jpg",
    name: "Jacob B.",
    to: "01...12nf",
    amount: "+0.3BNB",
    date: "29.02.24",
    type: "success",
  },
  {
    img: "dashboard/user/13.jpg",
    name: "Esther H.",
    to: "07...12bd",
    amount: "-0.2BNB",
    date: "02.03.24",
    type: "danger",
  },
  {
    img: "dashboard/user/5.jpg",
    name: "Leslie A.",
    to: "03...12se",
    amount: "+0.3BNB",
    date: "23.04.24",
    type: "success",
  },
];

export const AverageSalePricesList: AverageSalePricesType[] = [
  {
    id: 1,
    name: "Bitcoin",
    icon: "beta",
    color: "warning",
    usd: "$50,000",
    eth: "2.0",
    btc: "50.0",
    priceChange: "+2%",
  },
  {
    id: 2,
    name: "Litecoin",
    icon: "ltc",
    color: "success",
    usd: "$64,540",
    eth: "1.053415",
    btc: "0.526",
    priceChange: "-1%",
  },
  {
    id: 3,
    name: "Ethereum",
    icon: "eth",
    color: "primary",
    usd: "$92,310",
    eth: "0.00154",
    btc: "0.00563",
    priceChange: "+0.5%",
  },
  {
    id: 4,
    name: "Binance",
    icon: "bin",
    color: "secondary",
    usd: "$20,952",
    eth: "0.0006",
    btc: "0.951200",
    priceChange: "+0.5%",
  },
  {
    id: 5,
    name: "Tether",
    icon: "te1",
    color: "warning",
    usd: "$45,000",
    eth: "0.546",
    btc: "50.0",
    priceChange: "+5%",
  },
  {
    id: 6,
    name: "Dash",
    icon: "dash",
    color: "success",
    usd: "$85,547",
    eth: "1.254634",
    btc: "0.14578",
    priceChange: "+8%",
  },
  {
    id: 7,
    name: "Cardano",
    icon: "cardano",
    color: "primary",
    usd: "$45,310",
    eth: "0.00578",
    btc: "0.00654",
    priceChange: "+0.2%",
  },
  {
    id: 8,
    name: "Solana",
    icon: "solana",
    color: "secondary",
    usd: "$68,548",
    eth: "0.0005",
    btc: "0.658910",
    priceChange: "+0.9%",
  },
];

const AverageSalePricesName = ({ item }: { item: AverageSalePricesType }) => {
  return (
    <div className="d-flex align-items-center gap-2">
      <div className={`currency-icon bg-${item.color}`}>
        <SvgIcon iconId={item.icon} />
      </div>
      <div>
        <h6 className="f-14 mb-0 f-w-400">{item.name}</h6>
      </div>
    </div>
  );
};

export const AverageSalePricesColumn: TableColumn<AverageSalePricesType>[] = [
  {
    name: "Cryptocurrency",
    selector: (row) => row.name,
    cell: (row) => <AverageSalePricesName item={row} />,
    sortable: true,
    grow: 2,
  },
  {
    name: "USD",
    selector: (row) => `${row.usd}`,
    sortable: true,
  },
  {
    name: "ETH",
    selector: (row) => row.eth,
    sortable: true,
  },
  {
    name: "BTC",
    selector: (row) => row.btc,
    sortable: true,
  },
  {
    name: "Price Change(%)",
    selector: (row) => row.priceChange,
    sortable: true,
    grow: 2,
  },
];

export const TopPerformersList: AverageSalePricesType[] = [
  {
    id: 1,
    name: "Bitcoin",
    icon: "beta",
    color: "warning",
    totalMarketCap: "$1,204,510",
    usd: "$54,500",
    eth: "2.0",
    btc: "65",
    priceChange: "+60%",
  },
  {
    id: 2,
    name: "Ripple",
    icon: "ripple",
    color: "success",
    totalMarketCap: "$9,420,159",
    usd: "$3,5100",
    eth: "0.54",
    btc: "3.5",
    priceChange: "-20%",
  },
  {
    id: 3,
    name: "Ethereum",
    icon: "eth",
    color: "primary",
    totalMarketCap: "$8,943,349",
    usd: "$9,9510",
    eth: "0.54001",
    btc: "0.5480",
    priceChange: "+50%",
  },
  {
    id: 4,
    name: "Dash",
    icon: "dash",
    color: "success",
    totalMarketCap: "$7,218,940",
    usd: "$8,5420",
    eth: "0.008",
    btc: "0.841",
    priceChange: "-18%",
  },
  {
    id: 5,
    name: "Tether",
    icon: "te1",
    color: "warning",
    totalMarketCap: "$2,305,451",
    usd: "$55,400",
    eth: "3.0",
    btc: "66",
    priceChange: "+66%",
  },
  {
    id: 6,
    name: "Solana",
    icon: "solana",
    color: "success",
    totalMarketCap: "$5,450,478",
    usd: "$5,5542",
    eth: "0.55",
    btc: "4.6",
    priceChange: "-25%",
  },
  {
    id: 7,
    name: "Cardano",
    icon: "cardano",
    color: "primary",
    totalMarketCap: "$6,356,457",
    usd: "$5,9687",
    eth: "0.65557",
    btc: "0.4578",
    priceChange: "+65%",
  },
  {
    id: 8,
    name: "Binance",
    icon: "bin",
    color: "secondary",
    totalMarketCap: "$5,218,940",
    usd: "$3,5420",
    eth: "0.067",
    btc: "0.831",
    priceChange: "-3%",
  },
];

export const TopPerformersColumn: TableColumn<AverageSalePricesType>[] = [
  {
    name: "Cryptocurrency",
    selector: (row) => row.name,
    cell: (row) => <AverageSalePricesName item={row} />,
    sortable: true,
    grow: 2,
  },
  {
    name: "Total Market Cap",
    selector: (row) => `${row.totalMarketCap}`,
    sortable: true,
    grow: 2,
  },
  {
    name: "USD",
    selector: (row) => `${row.usd}`,
    sortable: true,
  },
  {
    name: "BTC",
    selector: (row) => row.btc,
    sortable: true,
  },
  {
    name: "ETH",
    selector: (row) => row.eth,
    sortable: true,
  },
  {
    name: "Change (24h)",
    selector: (row) => row.priceChange,
    sortable: true,
    grow: 2,
  },
];
