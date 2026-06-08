import { ImagePath } from "@/constants";
import { ArtworksType, CreatorsType, TopCardItem, TopNftType, WidgetChartConfig } from "@/types/dashboard";
import { ApexOptions } from "apexcharts";
import Image from "next/image";
import { TableColumn } from "react-data-table-component";
import { TrendingDown, TrendingUp } from "react-feather";

export const TrendingCreatorList = [
  {
    id: 1,
    img: "/dashboard-6/1.png",
    alt: "building",
    title: "Project",
    items: "12.090 Items",
    price: "$200",
    currency: "Total USD",
  },
  {
    id: 2,
    img: "/dashboard-6/2.png",
    alt: "leaf",
    title: "The Aston",
    items: "12.098 Items",
    price: "$340",
    currency: "Total USD",
  },
  {
    id: 3,
    img: "/dashboard-6/3.png",
    alt: "leaf",
    title: "Narkey X",
    items: "19.998 Items",
    price: "$879",
    currency: "Total USD",
  },
];

export const SalesList = [
  {
    id: 1,
    img: "dashboard-6/sales/1.png",
    alt: "artwork",
    title: "3d Artwork",
    seller: "Designing.co",
    quantity: 12,
    price: "$120.9",
  },
  {
    id: 2,
    img: "dashboard-6/sales/2.png",
    alt: "3d writing",
    title: "3d Writing",
    seller: "Designing.co",
    quantity: 20,
    price: "$180.5",
  },
  {
    id: 3,
    img: "dashboard-6/sales/3.png",
    alt: "3d poster",
    title: "3d Poster",
    seller: "Designing.co",
    quantity: 27,
    price: "$190.2",
  },
];

export const IncomeOptions: ApexCharts.ApexOptions = {
  series: [
    {
      name: "Income",
      data: [
        15, 14.5, 15, 14.5, 14.2, 14.5, 14.2, 15, 14.8, 14.5, 14.6, 14.4, 14.5, 14.4, 14.6, 14.3, 14.4, 14.3, 14.35,
        14.2, 14.4, 14.3, 14.2, 14.3, 14, 15, 14.8, 14.9, 14.5, 14.6, 14.5, 14.7, 15, 14.5, 12.2,
      ],
    },
  ],
  chart: {
    height: 250,
    type: "area",
    toolbar: {
      show: false,
    },
  },
  dataLabels: {
    enabled: false,
  },
  stroke: {
    curve: "smooth",
    width: 3,
  },
  xaxis: {
    type: "category",
    categories: ["10", "11", "12", "13", "14", "15"],
    tickAmount: 15,
    tickPlacement: "on",
    labels: {
      show: false,
    },
    axisTicks: {
      show: false,
    },
    axisBorder: {
      show: false,
    },
    tooltip: {
      enabled: false,
    },
  },
  yaxis: {
    labels: {
      formatter: function (val: number) {
        return val + "k";
      },
    },
    tooltip: {
      enabled: true,
    },
  },
  grid: {
    borderColor: "var(--chart-dashed-border)",
    strokeDashArray: 5,
    padding: {
      right: -15,
    },
  },
  colors: ["#7366ff"],
  fill: {
    gradient: {
      type: "vertical",
      opacityFrom: 0.7,
      opacityTo: 0,
      stops: [0, 100],
      colorStops: [],
    },
  },
};

export const NftItems = [
  {
    title: "Byte Beauty",
    owner: "Beauty",
    productImage: "dashboard-6/action/1.png",
    authorImage: "dashboard-6/author/1.png",
  },
  {
    title: "Neon Nexus",
    owner: "Nexus",
    productImage: "dashboard-6/action/2.png",
    authorImage: "dashboard-6/author/2.png",
  },
  {
    title: "Pixel Prism",
    owner: "Prism",
    productImage: "dashboard-6/action/3.png",
    authorImage: "dashboard-6/author/3.png",
  },
  {
    title: "NFT Nirvana",
    owner: "Nirvana",
    productImage: "dashboard-6/action/1.png",
    authorImage: "dashboard-6/author/1.png",
  },
  {
    title: "Ether Echo",
    owner: "Echo",
    productImage: "dashboard-6/action/1.png",
    authorImage: "dashboard-6/author/1.png",
  },
];

export function WidgetCommonOption(data: WidgetChartConfig): ApexOptions {
  return {
    series: [
      {
        data: data.widgetYseries,
      },
    ],
    chart: {
      width: 180,
      height: 90,
      type: "line",
      toolbar: { show: false },
      offsetY: 10,
      dropShadow: {
        enabled: true,
        top: 3,
        left: 0,
        blur: 3,
        color: data.dropshadowColor,
        opacity: 0.4,
      },
    },
    grid: { show: false },
    colors: data.color,
    stroke: { width: 2, curve: "smooth" },
    labels: data.label,
    markers: { size: 0 },
    xaxis: {
      axisBorder: { show: false },
      axisTicks: { show: false },
      labels: { show: false },
      tooltip: { enabled: false },
    },
    yaxis: {
      axisBorder: { show: false },
      axisTicks: { show: false },
      labels: { show: false },
    },
    legend: { show: false },
    tooltip: {
      marker: { show: false },
      x: { show: false },
    },
    responsive: [
      { breakpoint: 1660, options: { chart: { width: 120 } } },
      { breakpoint: 768, options: { chart: { width: 300 } } },
      { breakpoint: 480, options: { chart: { width: 150 } } },
    ],
  };
}

export const ChartCardList = [
  {
    title: "Growth",
    value: "2.78 ETH",
    percentage: "+5.7%",
    usd: "$ 4,987 USD",
    valueClass: "font-primary",
    chartConfig: {
      color: ["var(--theme-default)"],
      dropshadowColor: "var(--theme-default)",
      label: ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct"],
      widgetYseries: [30, 25, 64, 30, 45, 35, 64, 15, 30, 20],
    },
  },
  {
    title: "Sales",
    value: "3.90 ETH",
    percentage: "+2.7%",
    usd: "$ 3,897 USD",
    valueClass: "font-warning",
    chartConfig: {
      color: ["#FFAA05"],
      dropshadowColor: "#FFAA05",
      label: ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov"],
      widgetYseries: [64, 10, 50, 20, 45, 35, 50, 5, 30, 20, 30],
    },
  },
  {
    title: "Revenue",
    value: "2.78 ETH",
    percentage: "+2.7%",
    usd: "$ 4,987 USD",
    valueClass: "font-success",
    chartConfig: {
      color: ["#54BA4A"],
      dropshadowColor: "#54BA4A",
      label: ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"],
      widgetYseries: [15, 10, 40, 20, 64, 10, 30, 0, 40, 10, 50, 20],
    },
  },
];

export const Categories = [
  {
    img: "dashboard-6/category/1.png",
    alt: "nft art",
    title: "Art",
  },
  {
    img: "dashboard-6/category/2.png",
    alt: "nft music",
    title: "Music",
  },
  {
    img: "dashboard-6/category/3.png",
    alt: "nft game",
    title: "Games",
  },
  {
    img: "dashboard-6/category/4.png",
    alt: "nft music",
    title: "Music",
  },
  {
    img: "dashboard-6/category/5.png",
    alt: "nft",
    title: "Metavereses",
  },
  {
    img: "dashboard-6/category/3.png",
    alt: "nft game",
    title: "Games",
  },
];

export const TopNftList: TopNftType[] = [
  {
    id: 1,
    image: "dashboard-6/author/4.png",
    name: "The X Takashih",
    volume: "$13,098.09",
    trending: "trending-up",
    preNumber: "5.90",
    items: "17.09K",
  },
  {
    id: 2,
    image: "dashboard-6/author/5.png",
    name: "Williamson",
    volume: "$10,050.00",
    trending: "trending-up",
    preNumber: "4.5",
    items: "16.15K",
  },
  {
    id: 3,
    image: "dashboard-6/author/6.png",
    name: "Jenny Wilson",
    volume: "$8,547.05",
    trending: "trending-down",
    preNumber: "2.65",
    items: "14.12K",
  },
  {
    id: 4,
    image: "dashboard-6/author/8.png",
    name: "Jacob Jones",
    volume: "$15,658.02",
    trending: "trending-down",
    preNumber: "5.69",
    items: "28.45K",
  },
  {
    id: 5,
    image: "dashboard-6/author/9.png",
    name: "Lily Ramirez",
    volume: "$26,458.05",
    trending: "trending-up",
    preNumber: "9.89",
    items: "99.41K",
  },
  {
    id: 6,
    image: "dashboard-6/author/10.png",
    name: "Cody Fisher",
    volume: "$20,254.45",
    trending: "trending-down",
    preNumber: "0.56",
    items: "99.41K",
  },
];

const TopNftName = ({ item }: { item: TopNftType }) => {
  return (
    <div className="product-content">
      <div className="order-image">
        <Image
          className="img-fluid rounded-circle"
          src={`${ImagePath}/${item.image}`}
          alt="user"
          width={38}
          height={38}
          unoptimized
        />
        <Image
          className="mark-img"
          src={`${ImagePath}/dashboard-6/author/mark.png`}
          alt="mark icon"
          width={15}
          height={15}
          unoptimized
        />
      </div>
      <div>
        <h6 className="f-14 mb-0">
          <a href="category" className="txt-dark">
            {item.name}
          </a>
        </h6>
        <span className="f-light f-12">Manfers nfts</span>
      </div>
    </div>
  );
};

const VolumeCol = ({ item }: { item: TopNftType }) => {
  return (
    <div className="d-flex align-items-center">
      <Image className="me-2" src={`${ImagePath}/dashboard-6/nft.png`} alt="icon" width={15} height={20} unoptimized />
      <span>{item.volume}</span>
    </div>
  );
};

const TrendingCol = ({ item }: { item: TopNftType }) => {
  return (
    <div className={`f-w-500 ${item.trending == "trending-up" ? "font-success" : "font-danger"}`}>
      <div className="d-flex align-items-center">
        {item.trending == "trending-up" ? <TrendingUp className="me-2" /> : <TrendingDown className="me-2" />}
        {item.preNumber}
      </div>
    </div>
  );
};

export const TopNftColumn: TableColumn<TopNftType>[] = [
  {
    name: "Collections",
    selector: (row) => row.name,
    cell: (row) => <TopNftName item={row} />,
    sortable: true,
    grow: 2,
  },
  {
    name: "Volume",
    selector: (row) => row.volume,
    cell: (row) => <VolumeCol item={row} />,
    sortable: true,
  },
  {
    name: "24h %",
    selector: (row) => row.preNumber,
    cell: (row) => <TrendingCol item={row} />,
    sortable: true,
  },
  {
    name: "Items",
    selector: (row) => row.items,
    sortable: true,
  },
];

export const StatisticsOptions: ApexOptions = {
  series: [
    {
      name: "Earning",
      data: [80, 40, 100, 40, 70, 45, 120, 60, 0],
    },
  ],
  chart: {
    height: 242,
    type: "area",
    toolbar: {
      show: false,
    },
  },
  dataLabels: {
    enabled: false,
  },
  stroke: {
    width: 3,
    curve: "smooth",
  },
  xaxis: {
    type: "category",
    categories: ["Feb", "Mar", "Apr", "May", "Jun", "July", "Aug", "Sep"],
    tickAmount: 15,
    tickPlacement: "on",
    labels: {
      show: true,
    },
    axisTicks: {
      show: false,
    },
    axisBorder: {
      show: false,
    },
    tooltip: {
      enabled: false,
    },
  },
  yaxis: {
    labels: {
      show: false,
    },
    tooltip: {
      enabled: false,
    },
  },
  grid: {
    show: false,
    padding: {
      right: -40,
    },
  },
  colors: ["#7366ff"],
  fill: {
    gradient: {
      type: "vertical",
      opacityFrom: 0.7,
      opacityTo: 0,
      stops: [0, 100],
    },
  },
  responsive: [
    {
      breakpoint: 1571,
      options: {
        xaxis: {
          tickAmount: 4,
        },
      },
    },
    {
      breakpoint: 1404,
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
          height: 170,
        },
      },
    },
    {
      breakpoint: 992,
      options: {
        chart: {
          height: 300,
        },
        xaxis: {
          tickAmount: 5,
        },
      },
    },
    {
      breakpoint: 576,
      options: {
        chart: {
          height: 200,
        },
        xaxis: {
          tickAmount: 4,
        },
      },
    },
  ],
};

export const TopCardList: TopCardItem[] = [
  {
    id: 1,
    title: "Top Artist",
    linkText: "View",
    users: [
      {
        img: "dashboard-6/author/8.png",
        name: "Williamson",
        subText: "curtis@co.in",
        action: "follow",
      },
    ],
  },
  {
    id: 2,
    title: "Top Seller",
    linkText: "View",
    users: [
      {
        img: "dashboard-6/author/9.png",
        name: "Sophia Nit",
        subText: "wilson@co.in",
        badgeImg: "dashboard-6/author/medal.svg",
      },
    ],
  },
  {
    id: 3,
    title: "Recent Activity",
    linkText: "View",
    users: [
      {
        img: "dashboard-6/author/10.png",
        name: "Jenny Wilson",
        subText: "Buy 0.98 ETH",
        status: "success",
        timeAgo: "12m ago",
      },
    ],
  },
];

export const AuctionList = [
  {
    id: 1,
    productImg: "dashboard-6/action/1.png",
    authorImg: "dashboard-6/author/11.png",
    title: "Digital Landscape",
    highBid: "8.01",
    eth: "12 ETH",
    date: "Sep 11, 2024 02:12:02",
  },
  {
    id: 2,
    productImg: "dashboard-6/action/4.png",
    authorImg: "dashboard-6/author/12.png",
    title: "Cityscape",
    highBid: "6.12",
    eth: "34 ETH",
    date: "Nov 02, 2025 02:10:04",
  },
  {
    id: 3,
    productImg: "dashboard-6/action/5.png",
    authorImg: "dashboard-6/author/13.png",
    title: "Digital Sunset",
    highBid: "1.04",
    eth: "10 ETH",
    date: "Jun 23, 2025 04:17:01",
  },
  {
    id: 4,
    productImg: "dashboard-6/action/6.png",
    authorImg: "dashboard-6/author/14.png",
    title: "Abstract Waves",
    highBid: "7.12",
    eth: "12 ETH",
    date: "Dec 16, 2024 06:25:01",
  },
  {
    id: 5,
    productImg: "dashboard-6/action/7.png",
    authorImg: "dashboard-6/author/15.png",
    title: "Nature's Reflection",
    highBid: "9.45",
    eth: "16 ETH",
    date: "Dec 22, 2026 08:12:02",
  },
  {
    id: 6,
    productImg: "dashboard-6/action/1.png",
    authorImg: "dashboard-6/author/11.png",
    title: "Digital Landscape",
    highBid: "4.8",
    eth: "14 ETH",
    date: "Dec 21, 2024 04:15:01",
  },
];

export const CreatorsList: CreatorsType[] = [
  {
    id: 1,
    image: "dashboard-6/creator/1.png",
    name: "Nexus Pulse",
    subTitle: "Digital Art",
    creations: "60",
    followers: "10K",
  },
  {
    id: 2,
    image: "dashboard-6/creator/2.png",
    name: "Harry Picker",
    subTitle: "Crypto Collectibles",
    creations: "45",
    followers: "25K",
  },
  {
    id: 3,
    image: "dashboard-6/creator/4.png",
    name: "Jacob Jones",
    subTitle: "Nature-inspired",
    creations: "80",
    followers: "10K",
  },
  {
    id: 4,
    image: "dashboard-6/creator/5.png",
    name: "Jenny Wilson",
    subTitle: "Digital Art",
    creations: "82",
    followers: "21M",
  },
  {
    id: 5,
    image: "dashboard-6/author/10.png",
    name: "Alexis Taylor",
    subTitle: "Surrealism",
    creations: "96",
    followers: "10M",
  },
  {
    id: 6,
    image: "dashboard-6/author/16.png",
    name: "Caleb Riv",
    subTitle: "Nature-inspired",
    creations: "33",
    followers: "22M",
  },
  {
    id: 7,
    image: "dashboard-6/author/17.png",
    name: "Olivia Gor",
    subTitle: "Crypto Collectibles",
    creations: "25",
    followers: "28K",
  },
  {
    id: 8,
    image: "dashboard-6/author/18.png",
    name: "Eriko Fonsa",
    subTitle: "Digital Art",
    creations: "33",
    followers: "46K",
  },
];

const CreatorsName = ({ item }: { item: CreatorsType }) => {
  return (
    <div className="d-flex">
      <Image
        className="img-fluid rounded-circle me-2"
        src={`${ImagePath}/${item.image}`}
        alt="user"
        width={38}
        height={38}
        unoptimized
      />
      <div className="img-content-box">
        <a className="f-w-500 txt-dark" href="social_app">
          {item.name}
        </a>
        <p className="mb-0 f-light">{item.subTitle}</p>
      </div>
    </div>
  );
};

export const CreatorsColumn: TableColumn<CreatorsType>[] = [
  {
    name: "Creator Name",
    selector: (row) => row.name,
    cell: (row) => <CreatorsName item={row} />,
    sortable: true,
    grow: 2,
  },
  {
    name: "Creations",
    selector: (row) => row.creations,
    sortable: true,
  },
  {
    name: "Followers",
    selector: (row) => row.followers,
    sortable: true,
  },
];

export const NFTCollectionsList = [
  {
    id: 1,
    image: "dashboard-6/collection/2.png",
    title: "Light Dark Fish",
    likes: "2.1k",
    items: "5 Items",
    creator: "@LibertyLoot...",
    creatorImage: "dashboard-6/collection/user.png",
  },
  {
    id: 2,
    image: "dashboard-6/collection/3.png",
    title: "Light Steel Ball",
    likes: "4.1k",
    items: "3 Items",
    creator: "@YankeeYield...",
    creatorImage: "dashboard-6/collection/user1.png",
  },
  {
    id: 3,
    image: "dashboard-6/collection/4.png",
    title: "Light Fingers",
    likes: "4.1k",
    items: "6 Items",
    creator: "@YankeeYen...",
    creatorImage: "dashboard-6/collection/user2.png",
  },
  {
    id: 4,
    image: "dashboard-6/collection/1.png",
    title: "Light Background",
    likes: "7.1k",
    items: "3 Items",
    creator: "@SamSell...",
    creatorImage: "dashboard-6/collection/user3.png",
  },
];

export const ArtworksList: ArtworksType[] = [
  {
    id: 1,
    image: "dashboard-6/artwork/1.png",
    name: "Digital Sunset",
    subTitle: "Jane Cooper",
    totalSales: "15,520",
    totalUSD: "512,006+",
  },
  {
    id: 2,
    image: "dashboard-6/artwork/2.png",
    name: "CryptoPortrait",
    subTitle: "Guy Hawkins",
    totalSales: "95,248",
    totalUSD: "842,015+",
  },
  {
    id: 3,
    image: "dashboard-6/artwork/3.png",
    name: "Abstract",
    subTitle: "Kristin Watson",
    totalSales: "30,851",
    totalUSD: "950,350+",
  },
  {
    id: 4,
    image: "dashboard-6/artwork/4.png",
    name: "Surreal Dreams",
    subTitle: "Ralph Edwards",
    totalSales: "30,753",
    totalUSD: "945,025+",
  },
  {
    id: 5,
    image: "dashboard-6/artwork/5.png",
    name: "Nature's Reflection",
    subTitle: "Annette Black",
    totalSales: "25,302",
    totalUSD: "349,791+",
  },
  {
    id: 6,
    image: "dashboard-6/artwork/6.png",
    name: "NFT Masterpieces",
    subTitle: "Wade Warren",
    totalSales: "68,899",
    totalUSD: "587,106+",
  },
  {
    id: 7,
    image: "dashboard-6/artwork/7.png",
    name: "CryptoCanvas",
    subTitle: "Kristin Watson",
    totalSales: "21,333",
    totalUSD: "325,102+",
  },
  {
    id: 8,
    image: "dashboard-6/artwork/8.png",
    name: "ArtisticTokens",
    subTitle: "Ralph Edwards",
    totalSales: "25,321",
    totalUSD: "102,122+",
  },
];

const ArtworksName = ({ item }: { item: ArtworksType }) => {
  return (
    <div className="d-flex">
      <Image
        className="img-fluid rounded-circle me-2"
        src={`${ImagePath}/${item.image}`}
        alt="user"
        width={38}
        height={38}
        unoptimized
      />
      <div className="img-content-box">
        <a className="f-w-500 txt-dark" href="social_app">
          {item.name}
        </a>
        <p className="mb-0 f-light">{item.subTitle}</p>
      </div>
    </div>
  );
};

export const ArtworksColumn: TableColumn<ArtworksType>[] = [
  {
    name: "Artwork Name",
    selector: (row) => row.name,
    cell: (row) => <ArtworksName item={row} />,
    sortable: true,
    grow: 2,
  },
  {
    name: "Total Sales",
    selector: (row) => row.totalSales,
    sortable: true,
  },
  {
    name: "Total USD",
    selector: (row) => row.totalUSD,
    sortable: true,
  },
];
