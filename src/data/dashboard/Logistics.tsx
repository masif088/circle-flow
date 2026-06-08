import { ImagePath } from "@/constants";
import { LogisticsCardType, ShipmentTrackingType, VehiclesOverviewType } from "@/types/dashboard";
import { ApexOptions } from "apexcharts";
import Image from "next/image";
import { useEffect, useState } from "react";
import { TableColumn } from "react-data-table-component";
import { Badge } from "reactstrap";

export const PackageChart: ApexOptions = {
  series: [
    {
      name: "New Packages",
      data: [1.5, 3, 1.9, 1, 3.6, 1, 2.8],
    },
  ],
  chart: {
    height: 100,
    type: "bar",
    toolbar: {
      show: false,
    },
    dropShadow: {
      enabled: true,
      enabledOnSeries: undefined,
      top: 24,
      left: 0,
      blur: 6,
      color: "#7064F5",
      opacity: 0.5,
    },
  },
  plotOptions: {
    bar: {
      borderRadius: 6,
      columnWidth: "30%",
      borderRadiusApplication: "end",
    },
  },
  dataLabels: {
    enabled: false,
  },
  xaxis: {
    categories: [],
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
    show: false,
    axisBorder: {
      show: false,
    },
    axisTicks: {
      show: false,
    },
  },
  grid: {
    show: false,
  },
  colors: ["#7366FF", "#8D83FF"],
  fill: {
    type: "gradient",
    gradient: {
      shade: "light",
      type: "vertical",
      gradientToColors: ["#7366FF", "#8D83FF"],
      opacityFrom: 0.98,
      opacityTo: 0.85,
      stops: [0, 100],
    },
  },
};

// Delivered Chart
export const PackageDelivered: ApexOptions = {
  series: [
    {
      name: "Delivered",
      data: [20, 45, 18, 35, 65, 45],
    },
  ],
  chart: {
    type: "line",
    height: 120,
    sparkline: {
      enabled: true,
    },
    dropShadow: {
      enabled: true,
      top: 3,
      left: 3,
      blur: 2,
      color: "#ffb829",
      opacity: 0.4,
    },
  },
  stroke: {
    curve: "stepline",
    width: 2,
  },
  colors: ["#ffb829"],
  fill: {
    opacity: 0.5,
  },
  dataLabels: {
    enabled: false,
  },
  markers: {
    hover: {
      sizeOffset: 4,
    },
    discrete: [
      {
        seriesIndex: 0,
        dataPointIndex: 1,
        fillColor: "#fff",
        strokeColor: "#ffb829",
        size: 3,
        shape: "circle",
      },
      {
        seriesIndex: 0,
        dataPointIndex: 4,
        fillColor: "#fff",
        strokeColor: "#ffb829",
        size: 3,
        shape: "circle",
      },
    ],
  },
  responsive: [
    {
      breakpoint: 1400,
      options: {
        chart: {
          height: 75,
        },
      },
    },
    {
      breakpoint: 1236,
      options: {
        chart: {
          height: 80,
        },
      },
    },
    {
      breakpoint: 1200,
      options: {
        chart: {
          height: 85,
        },
      },
    },
  ],
};

// New Clients Chart
export const NewClients: ApexOptions = {
  series: [
    {
      name: "New Clients",
      data: [10, 16, 40, 20, 30, 70, 40, 80, 80, 120, 80, 30, 80, 120, 60, 160, 60, 65, 10],
    },
  ],
  chart: {
    type: "area",
    height: 120,
    toolbar: {
      show: false,
    },
  },
  stroke: {
    show: true,
    curve: "smooth",
    lineCap: "butt",
    width: 2,
  },
  xaxis: {
    type: "category",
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
  },
  yaxis: {
    show: false,
  },
  dataLabels: {
    enabled: false,
  },
  colors: ["#65c15c"],
  fill: {
    type: "gradient",
    gradient: {
      shade: "light",
      type: "vertical",
      shadeIntensity: 1,
      inverseColors: true,
      opacityFrom: 0.8,
      opacityTo: 0,
      stops: [0, 100],
    },
  },
};

export const LogisticsCardList: LogisticsCardType[] = [
  {
    id: 1,
    title: "New Packages",
    icon: "stroke-package",
    color: "primary",
    count: 845,
    change: "+12.02%",
    changeType: "up",
    changeColor: "font-success",
    chartType: "bar",
    chartData: PackageChart,
  },
  {
    id: 2,
    title: "In-Progress Delivery",
    icon: "stroke-progress-delivery",
    color: "secondary",
    count: 242,
    postFix: "K",
    change: "-0.03%",
    changeType: "down",
    changeColor: "font-danger",
    chartType: "bar",
  },
  {
    id: 3,
    title: "Delivered",
    icon: "stroke-delivered",
    color: "warning",
    count: 1620,
    change: "+13.04%",
    changeType: "up",
    changeColor: "font-success",
    chartType: "line",
    chartData: PackageDelivered,
  },
  {
    id: 4,
    title: "New Clients",
    icon: "stroke-client",
    color: "success",
    count: 195,
    change: "-0.08%",
    changeType: "down",
    changeColor: "font-danger",
    chartType: "area",
    chartData: NewClients,
  },
];

export const ShipmentTrackingList: ShipmentTrackingType[] = [
  {
    id: 1,
    shipment: "#FH83P3",
    carrier: "FedEx",
    origin: "New York",
    destination: "Boston",
    currentLocation: "Denver",
    eta: "10 May 2024",
    status: "In Transit",
  },
  {
    id: 2,
    shipment: "#SD56Q3",
    carrier: "UPS",
    origin: "Miami",
    destination: "Seattle",
    currentLocation: "Chicago",
    eta: "12 Jul 2024",
    status: "Delayed",
  },
  {
    id: 3,
    shipment: "#DR45E4",
    carrier: "DHL",
    origin: "Houston",
    destination: "Boston",
    currentLocation: "Houston",
    eta: "18 Aug 2024",
    status: "In Transit",
  },
  {
    id: 4,
    shipment: "#DE56H4",
    carrier: "USPS",
    origin: "Houston",
    destination: "New York",
    currentLocation: "Francisco",
    eta: "23 Sep 2024",
    status: "Dispatched",
  },
  {
    id: 5,
    shipment: "#RT89A1",
    carrier: "FedEx",
    origin: "Germany",
    destination: "Houston",
    currentLocation: "Seattle",
    eta: "16 Aug 2024",
    status: "Dispatched",
  },
  {
    id: 6,
    shipment: "#ED58B5",
    carrier: "DHL",
    origin: "Miami",
    destination: "Boston",
    currentLocation: "Denver",
    eta: "02 Feb 2024",
    status: "Delayed",
  },
  {
    id: 7,
    shipment: "#TY71S1",
    carrier: "USPS",
    origin: "Atlanta",
    destination: "Denver",
    currentLocation: "Dallas",
    eta: "12 Mar 2024",
    status: "Dispatched",
  },
  {
    id: 8,
    shipment: "#RT66W4",
    carrier: "FedEx",
    origin: "Dallas",
    destination: "Chicago",
    currentLocation: "Orlando",
    eta: "19 Oct 2024",
    status: "In Transit",
  },
  {
    id: 9,
    shipment: "#ER89Q3",
    carrier: "DHL",
    origin: "Orlando",
    destination: "Portland",
    currentLocation: "Seattle",
    eta: "23 Apr 2024",
    status: "Dispatched",
  },
  {
    id: 10,
    shipment: "#QQ66D2",
    carrier: "UPS",
    origin: "Boston",
    destination: "Las Vegas",
    currentLocation: "San Diego",
    eta: "29 Sep 2024",
    status: "In Transit",
  },
];

const ShipmentTrackingStatus = ({ name }: { name: string }) => {
  const [color, setColor] = useState("");
  useEffect(() => {
    if (name == "Dispatched") {
      setColor("success");
    } else if (name == "In Transit") {
      setColor("warning");
    } else if (name == "Delayed") {
      setColor("danger");
    }
  }, [name]);

  return (
    <Badge color={`transparent`} className={`f-14 f-w-400 txt-${color}`}>
      {name}
    </Badge>
  );
};

export const ShipmentTrackingColumns: TableColumn<ShipmentTrackingType>[] = [
  {
    name: "Shipment",
    selector: (row) => `${row.shipment}`,
    sortable: true,
  },
  {
    name: "Carrier",
    selector: (row) => `${row.carrier}`,
    sortable: true,
  },
  {
    name: "Origin",
    selector: (row) => `${row.origin}`,
    sortable: true,
  },
  {
    name: "Destination",
    selector: (row) => `${row.destination}`,
    sortable: true,
  },
  {
    name: "Current Location",
    selector: (row) => `${row.currentLocation}`,
    sortable: true,
  },
  {
    name: "ETA",
    selector: (row) => `${row.eta}`,
    sortable: true,
  },
  {
    name: "Status",
    selector: (row) => `${row.status}`,
    cell: (row) => <ShipmentTrackingStatus name={row.status} />,
    sortable: true,
  },
];

export const AvgDeliveryOption: ApexOptions = {
  series: [
    {
      name: "Late Delivery",
      type: "column",
      data: [30, 22, 15, 37, 30, 22, 30, 15, 30, 22, 26],
    },
    {
      name: "On Time Delivery",
      type: "line",
      data: [72, 35, 58, 50, 90, 38, 75, 50, 55, 28, 65],
    },
  ],
  chart: {
    height: 300,
    type: "line",
    stacked: false,
    offsetX: 20,
    offsetY: 20,
    toolbar: {
      show: false,
    },
    dropShadow: {
      enabled: true,
      enabledOnSeries: [1],
      top: 13,
      left: 0,
      blur: 6,
      color: "#7366FF",
      opacity: 0.4,
    },
  },
  stroke: {
    width: [0, 2],
    curve: "smooth",
    dashArray: [0, 0],
  },
  plotOptions: {
    bar: {
      columnWidth: "30%",
      borderRadius: 6,
      borderRadiusApplication: "end",
    },
  },
  colors: ["rgba(131, 131, 131, 0.3)", "#7366FF"],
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
    discrete: [
      {
        seriesIndex: 0,
        dataPointIndex: 4,
        fillColor: "rgba(131, 131, 131, 1)",
        strokeColor: "var(--white)",
        size: 6,
      },
      {
        seriesIndex: 1,
        dataPointIndex: 4,
        fillColor: "#7366FF",
        strokeColor: "var(--white)",
        size: 6,
      },
    ],
  },
  annotations: {
    points: [
      {
        x: 217,
        y: 29.5,
        marker: {
          size: 6,
          fillColor: "rgba(131, 131, 131, 0.3)",
          strokeColor: "var(--white)",
          strokeWidth: 2,
        },
      },
    ],
    xaxis: [
      {
        x: 217,
        strokeDashArray: 2,
        borderWidth: 1,
        borderColor: "var(--body-font-color)",
      },
    ],
  },
  xaxis: {
    categories: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov"],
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
    max: 100,
    tickAmount: 5,
    title: {
      text: undefined,
    },
  },
  responsive: [
    {
      breakpoint: 576,
      options: {
        chart: {
          height: 250,
          offsetX: 0,
          offsetY: 0,
        },
        xaxis: {
          tickAmount: 3,
          tickPlacement: "on",
        },
      },
    },
  ],
};

export const ShipmentDetailsList = [
  {
    title: "Tracking Number Created",
    description: "2118 Thornridge Cir. Syracuse, Connecticut 35624",
    color: "bg-primary",
  },
  {
    title: "Out for Delivery",
    description: "Uploading Company: Disney, The Walt Company",
    color: "bg-primary",
  },
  {
    title: "In Transit",
    description: "4517 Washington Ave. Manchester, Kentucky 39495",
    color: "bg-primary",
  },
  {
    title: "Delivered",
    description: null,
    color: "bg-secondary",
  },
];

export const FleetStatusOption: ApexOptions = {
  labels: ["In Maintenance(20)", "On the Move(58)", "Total Fleet(63)"],
  series: [70, 60, 45],
  chart: {
    height: 413,
    type: "radialBar",
  },
  plotOptions: {
    radialBar: {
      track: {
        strokeWidth: "60%",
        background: "rgba(216, 216, 216, 0.37)",
      },
      hollow: {
        size: "60%",
      },
      dataLabels: {
        name: {
          fontSize: "16px",
          fontWeight: 500,
          offsetY: 30,
          color: "#52526C",
        },
        value: {
          show: true,
          fontSize: "30px",
          fontWeight: 600,
          offsetY: -10,
        },
        total: {
          show: true,
          fontSize: "16px",
          label: "Total Task",
          formatter: function () {
            return "95%";
          },
        },
      },
    },
  },
  stroke: {
    lineCap: "round",
  },
  legend: {
    show: true,
    position: "bottom",
    fontSize: "14px",
    fontFamily: "Rubik, sans-serif",
    inverseOrder: true,
    horizontalAlign: "center",
    fontWeight: 500,
    labels: {
      colors: "rgba(82, 82, 108, 1)",
    },
    markers: {
      size: 8,
      offsetX: -3,
    },
    itemMargin: {
      horizontal: 9,
      vertical: 0,
    },
  },
  colors: ["#65c15c", "#ffb829", "#7366FF"],
  responsive: [
    {
      breakpoint: 1400,
      options: {
        chart: {
          width: "100%",
          height: 360,
          offsetX: 0,
          offsetY: 0,
        },
        plotOptions: {
          radialBar: {
            track: {
              strokeWidth: "60%",
              background: "rgba(216, 216, 216, 0.37)",
            },
            hollow: {
              size: "60%",
            },
            dataLabels: {
              name: {
                fontSize: "12px",
                fontWeight: 500,
                offsetY: 20,
                color: ["#52526C"],
              },
              value: {
                show: true,
                fontSize: "16px",
                fontWeight: 600,
                offsetY: -20,
              },
              total: {
                show: true,
                fontSize: "12px",
                label: "Total Task",
                formatter: function () {
                  return "95%";
                },
              },
            },
          },
        },
      },
    },
  ],
};

export const OpenSalesOrdersOption: ApexOptions = {
  series: [
    {
      name: "Sales Order",
      type: "area",
      data: [0, 45, 16, 30, 15, 60],
    },
  ],
  chart: {
    height: 265,
    type: "line",
    offsetY: 20,
    offsetX: 0,
    stacked: false,
    toolbar: {
      show: false,
    },
    dropShadow: {
      enabled: true,
      enabledOnSeries: [0, 0],
      top: 10,
      left: 0,
      blur: 6,
      color: "#65c15c",
      opacity: 0.3,
    },
  },
  dataLabels: {
    enabled: false,
  },
  stroke: {
    width: [2],
    curve: "straight",
    lineCap: "butt",
    dashArray: [0],
  },
  grid: {
    show: true,
    strokeDashArray: 0,
    position: "back",
    borderColor: "rgba(82, 82, 108, 0.1)",
  },
  title: {
    text: "Boxes Pending Since",
    align: "left",
    offsetY: 10,
    style: {
      fontSize: "16px",
      fontWeight: 400,
      fontFamily: "Rubik, sans-serif",
      color: "rgba(47, 47, 59, 1)",
    },
  },
  colors: ["#65c15c"],
  fill: {
    type: "gradient",
    gradient: {
      shade: "light",
      type: "vertical",
      opacityFrom: 0.4,
      opacityTo: 0,
      stops: [0, 0],
    },
  },
  annotations: {
    points: [
      {
        x: 275,
        y: 26.5,
        marker: {
          size: 5,
          fillColor: "#65c15c",
          strokeWidth: 2,
          strokeColor: "#ffffff",
        },
      },
    ],
  },
  xaxis: {
    categories: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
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
  legend: {
    show: false,
  },
  yaxis: {
    min: 0,
    max: 60,
    tickAmount: 3,
  },
  responsive: [
    {
      breakpoint: 1717,
      options: {
        chart: {
          height: 288,
        },
      },
    },
    {
      breakpoint: 1694,
      options: {
        chart: {
          height: 310,
        },
      },
    },
    {
      breakpoint: 1634,
      options: {
        chart: {
          height: 295,
        },
        annotations: {
          points: [
            {
              x: 106,
              y: 26.5,
              marker: {
                size: 5,
                fillColor: "#65c15c",
                strokeWidth: 2,
                strokeColor: "#ffffff",
              },
            },
          ],
        },
      },
    },
    {
      breakpoint: 1400,
      options: {
        chart: {
          height: 270,
        },
      },
    },
    {
      breakpoint: 1200,
      options: {
        chart: {
          height: 225,
        },
      },
    },
  ],
};

export const Countries = [
  { name: "USA", color: "bg-primary" },
  { name: "France", color: "bg-secondary" },
  { name: "India", color: "bg-warning" },
  { name: "Germany", color: "bg-success" },
  { name: "Australia", color: "bg-danger" },
];

export const ProfitCountryOption: ApexOptions = {
  series: [
    {
      name: "Country",
      data: [142, 195, 99, 150, 75],
    },
  ],
  chart: {
    type: "bar",
    toolbar: {
      show: false,
    },
    height: 372,
  },
  grid: {
    show: true,
    borderColor: "rgba(82, 82, 108, 0.1)",
    strokeDashArray: 0,
  },
  plotOptions: {
    bar: {
      columnWidth: "20%",
      borderRadius: 8,
      borderRadiusApplication: "end",
      distributed: true,
      barHeight: "100%",
    },
  },
  annotations: {
    points: [
      {
        x: 230,
        y: 155.5,
        marker: {
          size: 8,
          fillColor: "#65c15c",
          strokeColor: "var(--white)",
          strokeWidth: 4,
        },
        label: {
          borderWidth: 0,
          offsetY: -8,
          text: "Germany($150k)",
          borderRadius: 10,
          style: {
            fontSize: "13px",
            fontWeight: "600",
            fontFamily: "Rubik, sans-serif",
            background: "#f4f4f4",
            padding: {
              left: 30,
              right: 16,
              top: 10,
              bottom: 10,
            },
          },
        },
      },
    ],
  },
  xaxis: {
    categories: [],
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
  dataLabels: {
    enabled: false,
  },
  legend: {
    show: false,
  },
  yaxis: {
    show: true,
    min: 0,
    max: 250,
    tickAmount: 5,
    axisBorder: {
      show: false,
    },
    axisTicks: {
      show: false,
    },
    labels: {
      formatter: function (val: number) {
        return val + "K";
      },
      style: {
        fontSize: "12px",
        fontFamily: "Rubik, sans-serif",
        colors: "rgba(82, 82, 108, 1)",
      },
    },
  },
  colors: ["#7366FF", "#838383", "#ffb829", "#65c15c", "#fc564a"],
  fill: {
    type: "gradient",
    opacity: 1,
    gradient: {
      shade: "light",
      type: "vertical",
      shadeIntensity: 0.1,
      opacityFrom: 1,
      opacityTo: 0.2,
      stops: [0, 100],
    },
  },
  responsive: [
    {
      breakpoint: 1200,
      options: {
        chart: {
          height: 300,
        },
      },
    },
    {
      breakpoint: 992,
      options: {
        chart: {
          height: 270,
        },
      },
    },
  ],
};

export const VehiclesOverviewItems: VehiclesOverviewType[] = [
  {
    id: 1,
    vehicleID: "#V001",
    status: "Active",
    img: "dashboard-12/user/13.png",
    name: "Jane Cooper",
    nextDue: "20 Jun 2024",
    totalDistance: "100,000",
    location: "New York",
  },
  {
    id: 2,
    vehicleID: "#V002",
    status: "Maintenance",
    img: "dashboard-12/user/8.png",
    name: "Robert Fox",
    nextDue: "12 Jul 2024",
    totalDistance: "80,000",
    location: "Chicago",
  },
  {
    id: 3,
    vehicleID: "#V003",
    status: "Active",
    img: "dashboard-12/user/1.png",
    name: "Devon Lane",
    nextDue: "18 Aug 2024",
    totalDistance: "120,000",
    location: "Houston",
  },
  {
    id: 4,
    vehicleID: "#V004",
    status: "Active",
    img: "dashboard-12/user/5.png",
    name: "Floyd Miles",
    nextDue: "23 Sep 2024",
    totalDistance: "90,000",
    location: "Atlanta",
  },
  {
    id: 5,
    vehicleID: "#V005",
    status: "Maintenance",
    img: "dashboard-12/user/7.png",
    name: "Jerome Bell",
    nextDue: "16 Aug 2024",
    totalDistance: "110,000",
    location: "Dallas",
  },
  {
    id: 6,
    vehicleID: "#V006",
    status: "Maintenance",
    img: "dashboard-11/user/2.jpg",
    name: "Jessica Clay",
    nextDue: "02 Feb 2024",
    totalDistance: "150,000",
    location: "Dallas",
  },
  {
    id: 7,
    vehicleID: "#V007",
    status: "Active",
    img: "dashboard-11/user/3.jpg",
    name: "Koa Reese",
    nextDue: "28 Feb 2024",
    totalDistance: "35,000",
    location: "Texas",
  },
  {
    id: 8,
    vehicleID: "#V008",
    status: "Active",
    img: "dashboard-11/user/7.jpg",
    name: "Aila Yang",
    nextDue: "16 Jan 2024",
    totalDistance: "750,000",
    location: "Atlanta",
  },
  {
    id: 9,
    vehicleID: "#V009",
    status: "Active",
    img: "dashboard-11/user/9.jpg",
    name: "Zain Clay",
    nextDue: "18 Aug 2024",
    totalDistance: "120,000",
    location: "Canada",
  },
  {
    id: 10,
    vehicleID: "#V0010",
    status: "Active",
    img: "dashboard-11/user/11.jpg",
    name: "Julia Mitch",
    nextDue: "25 Nov 2024",
    totalDistance: "290,000",
    location: "Greece",
  },
];

const VehiclesOverviewName = ({ item }: { item: VehiclesOverviewType }) => {
  return (
    <div className="common-flex align-items-center">
      <Image className="img-fluid rounded-circle" src={`${ImagePath}/${item.img}`} alt="user" width={40} height={40} unoptimized />
      <a href="#!" className="txt-dark f-w-500">
        {item.name}
      </a>
    </div>
  );
};

export const VehiclesOverviewColumns: TableColumn<VehiclesOverviewType>[] = [
  {
    name: "Vehicle ID",
    selector: (row) => row.vehicleID,
    sortable: true,
  },
  {
    name: "Status",
    selector: (row) => row.name,
    sortable: true,
  },
  {
    name: "Driver Name",
    selector: (row) => `${row.name}`,
    cell: (row) => <VehiclesOverviewName item={row} />,
    sortable: true,
    grow: 2,
  },
  {
    name: "Next Due",
    selector: (row) => row.nextDue,
    sortable: true,
  },
  {
    name: "Total Distance",
    selector: (row) => row.totalDistance,
  },
  {
    name: "Location",
    selector: (row) => row.location,
  },
];
