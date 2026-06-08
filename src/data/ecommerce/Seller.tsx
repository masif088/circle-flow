import { ImagePath } from "@/constants";
import {
  AllProductsDataType,
  CustomerReviewType,
  RecentOrdersDataType,
  SellerDataType,
  StatItem,
  StepperItem,
  TopSellingProductsDataType,
} from "@/types/ecommerceType";
import { ProductListTableProduct } from "@/types/products";
import SvgIcon from "@/utils/SvgIcon";
import { ApexOptions } from "apexcharts";
import Image from "next/image";
import { TableColumn } from "react-data-table-component";
import { Rating } from "react-simple-star-rating";
import { Badge } from "reactstrap";
interface FilterData {
  id: number;
  title: string;
  dataFilter: string;
}

export const FilterData: FilterData[] = [
  {
    id: 1,
    title: "All",
    dataFilter: "all",
  },
  {
    id: 2,
    title: "Furniture",
    dataFilter: "furniture",
  },
  {
    id: 3,
    title: "Professional Services",
    dataFilter: "professional_service",
  },
  {
    id: 4,
    title: "Security",
    dataFilter: "security",
  },
  {
    id: 5,
    title: "Travel",
    dataFilter: "travel",
  },
  {
    id: 6,
    title: "Healthcare",
    dataFilter: "healthcare",
  },
];

export const SellerData: SellerDataType[] = [
  {
    id: 1,
    dataFilter: "professional_service",
    logo: "logo-1",
    title: "Gadget Grove",
    subTitle: "Sabrina Whitney",
    totalOrders: "567",
    totalProducts: "45+",
    totalEarnings: "$67,980",
  },
  {
    id: 2,
    dataFilter: "furniture",
    logo: "logo-2",
    title: "Wonder Finds",
    subTitle: "Dean Summers",
    totalOrders: "689",
    totalProducts: "100+",
    totalEarnings: "$78,986",
  },
  {
    id: 3,
    dataFilter: "furniture",
    logo: "logo-3",
    title: "Kilback",
    subTitle: "Frankie Blair",
    totalOrders: "210",
    totalProducts: "15+",
    totalEarnings: "$99,104",
  },
  {
    id: 4,
    dataFilter: "security",
    logo: "logo-4",
    title: "Liourt",
    subTitle: "Jordan Snow",
    totalOrders: "586",
    totalProducts: "486+",
    totalEarnings: "$100,104",
  },
  {
    id: 5,
    dataFilter: "healthcare",
    logo: "logo-5",
    title: "Cliinch",
    subTitle: "Jadiel Roy",
    totalOrders: "140",
    totalProducts: "30+",
    totalEarnings: "$29,450",
  },
  {
    id: 6,
    dataFilter: "furniture",
    logo: "logo-6",
    title: "Liehook",
    subTitle: "Marie King",
    totalOrders: "150",
    totalProducts: "50+",
    totalEarnings: "$18,102",
  },
  {
    id: 7,
    dataFilter: "travel",
    logo: "logo-7",
    title: "Liify",
    subTitle: "Angela Dalton",
    totalOrders: "240",
    totalProducts: "10+",
    totalEarnings: "$28,109",
  },
  {
    id: 8,
    dataFilter: "professional_service",
    logo: "logo-8",
    title: "Appzea",
    subTitle: "Albert Ballard",
    totalOrders: "104",
    totalProducts: "14+",
    totalEarnings: "$15,240",
  },
  {
    id: 9,
    dataFilter: "professional_service",
    logo: "logo-9",
    title: "Appish",
    subTitle: "Johan Compton",
    totalOrders: "45",
    totalProducts: "10+",
    totalEarnings: "$12,109",
  },
  {
    id: 10,
    dataFilter: "security",
    logo: "logo-10",
    title: "Jews",
    subTitle: "Jakob Clark",
    totalOrders: "78",
    totalProducts: "26+",
    totalEarnings: "$78,578",
  },
  {
    id: 11,
    dataFilter: "professional_service",
    logo: "logo-11",
    title: "Offspring",
    subTitle: "Jake Snyder",
    totalOrders: "25",
    totalProducts: "30+",
    totalEarnings: "$28,454",
  },
  {
    id: 12,
    dataFilter: "travel",
    logo: "logo-12",
    title: "Holoxo",
    subTitle: "Daniel Schneider",
    totalOrders: "58",
    totalProducts: "79+",
    totalEarnings: "$472,587",
  },
  {
    id: 13,
    dataFilter: "furniture",
    logo: "logo-13",
    title: "Nomadshol",
    subTitle: "Silas Barnet",
    totalOrders: "47",
    totalProducts: "80+",
    totalEarnings: "$102,450",
  },
  {
    id: 14,
    dataFilter: "professional_service",
    logo: "logo-14",
    title: "Olzo",
    subTitle: "Silas Barnet",
    totalOrders: "15",
    totalProducts: "14+",
    totalEarnings: "$1,0000",
  },
  {
    id: 15,
    dataFilter: "travel",
    logo: "logo-15",
    title: "Doloh",
    subTitle: "Henry Nguyen",
    totalOrders: "47",
    totalProducts: "59+",
    totalEarnings: "$34,789",
  },
];

export const StepperData: StepperItem[] = [
  {
    id: 1,
    stepNumber: 1,
    title: "Personal Info",
    className: "stepper-one stepper step editing active",
  },
  {
    id: 2,
    stepNumber: 2,
    title: "Company Contact",
    className: "stepper-two step",
  },
  {
    id: 3,
    stepNumber: 3,
    title: "Company Overview",
    className: "stepper-three step",
  },
  {
    id: 4,
    stepNumber: 4,
    title: "Financial Info",
    className: "stepper-four step",
  },
  {
    id: 5,
    stepNumber: 5,
    title: "Finish",
    className: "stepper-five step",
  },
];

export const StatsData: StatItem[] = [
  {
    id: 1,
    title: "Total Revenue",
    value: 5678000,
    prefix: "$",
    bg: "bg-light-secondary",
    iconClass: "fill-primary",
    icon: "c-revenue",
  },
  {
    id: 2,
    title: "Total Orders",
    value: 890,
    bg: "bg-light-primary",
    iconClass: "fill-primary",
    icon: "new-order",
  },
  {
    id: 3,
    title: "Total Stores",
    value: 285,
    bg: "bg-light-warning",
    iconClass: "stroke-warning",
    icon: "stroke-board",
  },
  {
    id: 4,
    title: "Total Users",
    value: 2000,
    bg: "bg-light-success",
    iconClass: "fill-success",
    icon: "analytics-user",
  },
];

export const SalesOverviewData = [
  {
    id: 1,
    icon: "fill-earning",
    bg: "warning",
    title: "Earnings",
  },
  {
    id: 2,
    icon: "fill-orders",
    bg: "success",
    title: "Orders",
  },
  {
    id: 3,
    icon: "fill-product",
    bg: "primary",
    title: "Products",
  },
];

export const VendorEarning: ApexOptions = {
  series: [
    {
      name: "Earnings",
      data: [600, 679, 850, 760, 870, 740, 910, 1025, 970, 800, 1040, 1199],
    },
  ],
  fill: {
    type: "gradient",
    gradient: {
      type: "vertical",
      shadeIntensity: 0.4,
      gradientToColors: ["#ffb829"],
      opacityFrom: 0.4,
      opacityTo: 0,
      stops: [0, 90, 100],
    },
  },
  chart: {
    height: 230,
    type: "area",
    dropShadow: {
      enabled: true,
      color: "#ffb829",
      top: 8,
      left: 0,
      blur: 2,
      opacity: 0.2,
    },
    toolbar: { show: false },
  },
  colors: ["#ffb829"],
  dataLabels: {
    enabled: true,
    formatter: (val: number) => `$${val}`,
  },
  stroke: {
    curve: "smooth",
    width: 3,
  },
  tooltip: {
    x: { show: false },
    y: { formatter: (val: number) => `$${val}` },
  },
  markers: {
    size: 1,
  },
  xaxis: {
    categories: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "July", "Aug", "Sep", "Oct", "Nov", "Dec"],
    axisTicks: { show: false },
    axisBorder: { show: false },
  },
  yaxis: {
    min: 500,
    max: 1200,
    tickAmount: 4,
  },
  legend: { show: false },
  responsive: [
    {
      breakpoint: 575,
      options: {
        xaxis: {
          type: "category",
          tickAmount: 6,
          tickPlacement: "on",
        },
      },
    },
  ],
};

export const VendorOrders: ApexOptions = {
  series: [
    {
      name: "Orders",
      data: [30, 50, 105, 80, 120, 40, 90, 150, 60, 160, 170, 140],
    },
  ],
  fill: {
    type: "gradient",
    gradient: {
      type: "vertical",
      shadeIntensity: 0.4,
      gradientToColors: ["#65c15c"],
      opacityFrom: 0.4,
      opacityTo: 0,
      stops: [0, 90, 100],
    },
  },
  chart: {
    height: 230,
    type: "area",
    dropShadow: {
      enabled: true,
      color: "#65c15c",
      top: 8,
      left: 0,
      blur: 2,
      opacity: 0.2,
    },
    toolbar: { show: false },
  },
  colors: ["#65c15c"],
  dataLabels: {
    enabled: true,
  },
  stroke: {
    curve: "smooth",
    width: 3,
  },
  tooltip: {
    x: { show: false },
    z: { formatter: (val: number) => `$${val}` },
  },
  markers: {
    size: 1,
  },
  xaxis: {
    categories: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "July", "Aug", "Sep", "Oct", "Nov", "Dec"],
    axisTicks: { show: false },
    axisBorder: { show: false },
  },
  yaxis: {
    min: 0,
    max: 200,
    tickAmount: 4,
  },
  legend: { show: false },
  responsive: [
    {
      breakpoint: 575,
      options: {
        xaxis: {
          type: "category",
          tickAmount: 6,
          tickPlacement: "on",
        },
      },
    },
  ],
};

export const VendorProducts: ApexOptions = {
  series: [
    {
      name: "Products",
      data: [130, 160, 140, 100, 140, 130, 189, 120, 156, 106, 112, 175],
    },
  ],
  fill: {
    type: "gradient",
    gradient: {
      type: "vertical",
      shadeIntensity: 0.4,
      gradientToColors: ["#7366FF"],
      opacityFrom: 0.4,
      opacityTo: 0,
      stops: [0, 90, 100],
    },
  },
  chart: {
    height: 230,
    type: "area",
    dropShadow: {
      enabled: true,
      color: "#7366FF",
      top: 8,
      left: 0,
      blur: 2,
      opacity: 0.2,
    },
    toolbar: {
      show: false,
    },
  },
  colors: ["#7366FF"],
  dataLabels: {
    enabled: true,
    style: {
      fontSize: "12px",
      fontFamily: "Helvetica, Arial, sans-serif",
      fontWeight: "bold",
    },
  },
  stroke: {
    curve: "smooth",
    width: 3,
  },
  tooltip: {
    x: {
      show: false,
    },
    y: {
      formatter: (val: number) => `${val}`,
    },
  },
  markers: {
    size: 1,
  },
  xaxis: {
    categories: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "July", "Aug", "Sep", "Oct", "Nov", "Dec"],
    axisTicks: {
      show: false,
    },
    axisBorder: {
      show: false,
    },
  },
  yaxis: {
    min: 0,
    max: 200,
    tickAmount: 4,
  },
  legend: {
    show: false,
  },
  responsive: [
    {
      breakpoint: 575,
      options: {
        xaxis: {
          type: "category",
          tickAmount: 6,
          tickPlacement: "on",
        },
      },
    },
  ],
};

export const TopSellingProductsData: TopSellingProductsDataType[] = [
  {
    productImg: "dashboard-8/product-categories/laptop.png",
    productTitle: "Apple desktop 2024",
    category: "Laptops",
    price: "$587.25",
    orders: 35,
    stock: 50,
    totalAmount: "$29362.5",
  },
  {
    productImg: "email-template/3.png",
    productTitle: "Arm Chair",
    category: "Furniture",
    price: "$1000.00",
    orders: 25,
    stock: 125,
    totalAmount: "$25000.00",
  },
  {
    productImg: "product/accessories/01.png",
    productTitle: "Bajaj Grinder Jar",
    category: "Electric",
    price: "$194.48",
    orders: 99,
    stock: 400,
    totalAmount: "$19253.52",
  },
  {
    productImg: "product/accessories/02.png",
    productTitle: "Golden Headphone",
    category: "Electric",
    price: "$777.69",
    orders: 20,
    stock: 140,
    totalAmount: "$15553.80",
  },
  {
    productImg: "product/accessories/03.png",
    productTitle: "Beauty Blender",
    category: "Make-up",
    price: "$999.00",
    orders: 10,
    stock: 25,
    totalAmount: "$4995.00",
  },
  {
    productImg: "product/accessories/06.png",
    productTitle: "Study lamp",
    category: "Electric",
    price: "$100.10",
    orders: 1,
    stock: 10,
    totalAmount: "$100.10",
  },
  {
    productImg: "product/accessories/07.png",
    productTitle: "Wool washing machine",
    category: "Electric",
    price: "$554.99",
    orders: 2,
    stock: 28,
    totalAmount: "$1109.98",
  },
  {
    productImg: "product/accessories/08.png",
    productTitle: "Projector",
    category: "Electric",
    price: "$597.05",
    orders: 1,
    stock: 50,
    totalAmount: "$597.05",
  },
  {
    productImg: "dashboard-8/product-categories/mouse.png",
    productTitle: "M185 compact wireless mouse",
    category: "Electric",
    price: "$22.00",
    orders: 2,
    stock: 100,
    totalAmount: "$44.00",
  },
  {
    productImg: "dashboard-8/product-categories/dvd.png",
    productTitle: "DVD",
    category: "Electric",
    price: "$485.45",
    orders: 1,
    stock: 100,
    totalAmount: "$485.45",
  },
  {
    productImg: "dashboard-8/product-categories/speaker.png",
    productTitle: "Speakers",
    category: "Electric",
    price: "$245.45",
    orders: 1,
    stock: 50,
    totalAmount: "$245.45",
  },
  {
    productImg: "dashboard-8/product-categories/watch.png",
    productTitle: "Smart watch",
    category: "Electric",
    price: "$478.48",
    orders: 1,
    stock: 120,
    totalAmount: "$478.48",
  },
];

const ProductListTableProductName: React.FC<ProductListTableProduct> = ({ images, name }) => {
  return (
    <div className="product-names">
      <div className="light-product-box">
        <Image
          className="img-fluid"
          src={`${ImagePath}/${images}`}
          alt={images || "laptop"}
          width={25}
          height={30}
          unoptimized
        />
      </div>
      <p>{name}</p>
    </div>
  );
};

export const TopSellingProductsColumn: TableColumn<TopSellingProductsDataType>[] = [
  {
    name: "Product",
    selector: (row) => `${row.productTitle}`,
    cell: (row) => <ProductListTableProductName images={row.productImg} name={row.productTitle} />,
    sortable: true,
    grow: 3,
  },
  {
    name: "Category",
    selector: (row) => `${row.category}`,
    sortable: true,
  },
  {
    name: "Price",
    selector: (row) => `${row.category}`,
    sortable: true,
  },
  {
    name: "Orders",
    selector: (row) => `${row.price}`,
    sortable: true,
  },
  {
    name: "Stock",
    selector: (row) => `${row.stock}`,
    sortable: true,
  },
  {
    name: "Total Amount",
    selector: (row) => `${row.totalAmount}`,
    sortable: true,
  },
];

export const RecentOrdersData: RecentOrdersDataType[] = [
  {
    orderNumber: "#100589",
    date: "24 Jan, 2024",
    customersImg: "dashboard/user/12.jpg",
    customersName: "Lorenzo Wright",
    amount: "$258.25",
    payment: "Completed",
  },
  {
    orderNumber: "#100478",
    date: "02 Feb, 2024",
    customersImg: "dashboard/user/11.jpg",
    customersName: "Cecilia Hart",
    amount: "$478.21",
    payment: "Pending",
  },
  {
    orderNumber: "#100347",
    date: "09 Mar, 2024",
    customersImg: "dashboard/user/13.jpg",
    customersName: "Eliezer Zuniga",
    amount: "$147.59",
    payment: "Shipped",
  },
  {
    orderNumber: "#100148",
    date: "10 Apr, 2024",
    customersImg: "dashboard/user/1.jpg",
    customersName: "Elliana Beltran",
    amount: "$100.24",
    payment: "Completed",
  },
  {
    orderNumber: "#148007",
    date: "26 Feb, 2024",
    customersImg: "dashboard/user/4.jpg",
    customersName: "Malik Dorsey",
    amount: "$140.25",
    payment: "Pending",
  },
  {
    orderNumber: "#100589",
    date: "24 Jan, 2024",
    customersImg: "dashboard/user/7.jpg",
    customersName: "Blake Hogan",
    amount: "$140.45",
    payment: "Shipped",
  },
  {
    orderNumber: "#100687",
    date: "03 Nov, 2024",
    customersImg: "dashboard/user/3.jpg",
    customersName: "Finn Tapia",
    amount: "$78.41",
    payment: "Completed",
  },
  {
    orderNumber: "#100980",
    date: "10 Dec, 2024",
    customersImg: "dashboard-9/user/1.png",
    customersName: "Grady Ochoa",
    amount: "$147.45",
    payment: "Pending",
  },
  {
    orderNumber: "#107748",
    date: "20 Oct, 2024",
    customersImg: "dashboard-9/user/2.png",
    customersName: "Jesus Andrews",
    amount: "$478.58",
    payment: "Shipped",
  },
  {
    orderNumber: "#100147",
    date: "25 Sep, 2024",
    customersImg: "dashboard-9/user/4.png",
    customersName: "Neil Wells",
    amount: "$78.56",
    payment: "Completed",
  },
];

const RecentOrdersCustomers: React.FC<ProductListTableProduct> = ({ images, name }) => {
  return (
    <div className="common-flex align-items-center">
      <Image
        className="img-fluid rounded-circle"
        src={`${ImagePath}/${images}`}
        alt={images || "laptop"}
        width={30}
        height={30}
        unoptimized
      />
      <p>{name}</p>
    </div>
  );
};

export const RecentOrdersColumn: TableColumn<RecentOrdersDataType>[] = [
  {
    name: "Order Number ",
    selector: (row) => `${row.orderNumber}`,
    sortable: true,
  },
  {
    name: "Date",
    selector: (row) => `${row.date}`,
    sortable: true,
  },
  {
    name: "Customers",
    selector: (row) => `${row.customersName}`,
    cell: (row) => <RecentOrdersCustomers images={row.customersImg} name={row.customersName} />,
    sortable: true,
    grow: 2,  
  },
  {
    name: "Amount",
    selector: (row) => `${row.amount}`,
    sortable: true,
  },
  {
    name: "Payment",
    selector: (row) => `${row.payment}`,
    cell: (row) => (
      <Badge color="" className={`badge-light-${row.payment === "Completed" ? "success" : row.payment === "Pending" ? "warning" : "secondary"} px-3 py-2`}>
        {row.payment}
      </Badge>
    ),
    sortable: true,
  },
  {
    name: "Action",
    cell: () => (
      <a className="square-white" href="/ecommerce/orders/order_details">
        <i className="fa fa-eye"></i>
      </a>
    ),
    sortable: true,
  },
];

export const AllProductsData: AllProductsDataType[] = [
  {
    id: 1,
    productImg: "dashboard-8/product-categories/laptop.png",
    productTitle: "Apple desktop 2024",
    category: "Laptops",
    price: "$478.45",
    status: "Sold Out",
    rating: 4,
  },
  {
    id: 2,
    productImg: "dashboard-8/product-categories/phone.png",
    productTitle: "Apple iphone 14 pro",
    category: "Electric",
    price: "$1000.00",
    status: "In Stock",
    rating: 3,
  },
  {
    id: 3,
    productImg: "dashboard-8/product-categories/headphone.png",
    productTitle: "Wireless Headphones",
    category: "Electric",
    price: "$1000.00",
    status: "In Stock",
    rating: 5,
  },
  {
    id: 4,
    productImg: "dashboard-8/product-categories/wireless-headphone.png",
    productTitle: "Wireless ear buds",
    category: "Electric",
    price: "$150.00",
    status: "Sold Out",
    rating: 4,
  },
  {
    id: 5,
    productImg: "dashboard-2/product/1.png",
    productTitle: "Wood chair",
    category: "Furniture",
    price: "$9999.00",
    status: "Sold Out",
    rating: 5,
  },
  {
    id: 6,
    productImg: "email-template/3.png",
    productTitle: "Arm Chair",
    category: "Furniture",
    price: "$1000.00",
    status: "Sold Out",
    rating: 5,
  },
  {
    id: 7,
    productImg: "dashboard-8/product-categories/ipad.png",
    productTitle: "MacBook Air 13.3-inch",
    category: "Laptops",
    price: "$4500.00",
    status: "Sold Out",
    rating: 4,
  },
  {
    id: 8,
    productImg: "dashboard-8/product-categories/mouse.png",
    productTitle: "M185 compact wireless mouse",
    category: "Electric",
    price: "$587.45",
    status: "Sold Out",
    rating: 2,
  },
  {
    id: 9,
    productImg: "other-images/cart-img.jpg",
    productTitle: "Accent chair",
    category: "Furniture",
    price: "$7889.47",
    status: "In Stock",
    rating: 5,
  },
  {
    id: 10,
    productImg: "dashboard-8/product-categories/watch.png",
    productTitle: "Smart watch",
    category: "Electric",
    price: "$250.02",
    status: "Sold Out",
    rating: 5,
  },
  {
    id: 11,
    productImg: "product/accessories/03.png",
    productTitle: "Beauty Blender",
    category: "Make-up",
    price: "$780.50",
    status: "In Stock",
    rating: 5,
  },
  {
    id: 12,
    productImg: "product/accessories/06.png",
    productTitle: "Study lamp",
    category: "Electric",
    price: "$485.00",
    status: "In Stock",
    rating: 5,
  },
];

const AllProductsAction: React.FC<{ onDelete: () => void }> = ({ onDelete }) => {
  return (
    <div className="common-align gap-2 justify-content-start">
      <SvgIcon iconId="edit-content" />
      <SvgIcon iconId="trash1" onClick={onDelete} style={{ cursor: "pointer" }} />
    </div>
  );
};

export const AllProductColumns = (handleDelete: (id: number) => void): TableColumn<AllProductsDataType>[] => [
  {
    name: "Product Name",
    cell: (row) => <ProductListTableProductName images={row.productImg} name={row.productTitle} />,
    sortable: true,
    grow: 2,
  },
  {
    name: "Category",
    selector: (row: AllProductsDataType) => `${row.category}`,
    sortable: true,
  },
  {
    name: "Price",
    selector: (row: AllProductsDataType) => `${row.price}`,
    sortable: true,
  },
  {
    name: "Status",
    selector: (row: AllProductsDataType) => `${row.status}`,
    cell: (row) => (
      <Badge color="" className={`badge-light-${row.status === "In Stock" ? "primary" : "secondary"} px-3 py-2`}>
        {row.status}
      </Badge>
    ),
    sortable: true,
  },
  {
    name: "Rating",
    selector: (row: AllProductsDataType) => `${row.rating}`,
    cell: (row: AllProductsDataType) => <Rating initialValue={row.rating} size={18} />,
    sortable: true,
  },
  {
    name: "Action",
    cell: (row: AllProductsDataType) => <AllProductsAction onDelete={() => handleDelete(row.id)} />,
  },
];

export const CustomerReviewsData: CustomerReviewType[] = [
  {
    id: 1,
    userImg: "dashboard-11/user/1.jpg",
    userName: "Scarlet",
    productName: "Arm Chair",
    rating: 5,
    comment:
      "The Arm Chair is ideal for extended TV viewing or reading sessions since it is both wonderfully comfy and elegant. Its contemporary style and robust construction go really well with my living room. Even if it's a little hefty to manoeuver, the overall comfort and craftsmanship make it an excellent buy.",
  },
  {
    id: 2,
    userImg: "dashboard-11/user/2.jpg",
    userName: "Arya",
    productName: "Beauty Blender",
    rating: 4,
    comment:
      "When it comes to applying makeup flawlessly, the Beauty Blender is revolutionary. Its naturally airbrushed appearance is achieved by its soft, bouncy texture, which integrates foundation effortlessly. It is a staple in many consumers' beauty routines due to its longevity and simplicity of usage.",
  },
  {
    id: 3,
    userImg: "dashboard-11/user/3.jpg",
    userName: "Kyro",
    productName: "Study lamp",
    rating: 3,
    comment:
      "The Study Lamp is excellent! It has adjustable, bright lighting that is ideal for studying and reading late into the night. Its elegant and utilitarian form blends in perfectly with any workstation.",
  },
  {
    id: 4,
    userImg: "dashboard-11/user/8.jpg",
    userName: "Izabella",
    productName: "Smart watch",
    rating: 4,
    comment:
      "For keeping track of fitness and remaining connected while on the go, the Smart Watch is a great partner. It is a pleasure to use thanks to its simple interface and elegant appearance.",
  },
];
