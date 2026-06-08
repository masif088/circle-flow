import { OrderHistoryItem, OrderProcessItem, ProductItem } from "@/types/ecommerceType";
import { ApiStatusType } from "@/types/manageApi";
import SvgIcon from "@/utils/SvgIcon";
import { TableColumn } from "react-data-table-component";
import { Badge, UncontrolledTooltip } from "reactstrap";

export const PaymentStatus: string[] = ["Completed", "Pending", "Failed"];

export const PaymentMethods: string[] = ["Paypal", "COD", "Bank transfer", "Credit card"];

export const OrderHistoryData: OrderHistoryItem[] = [
  {
    orderNumber: "#1245",
    orderDate: "02 Feb 2024 03:21:PM",
    customerName: "Zakai Ramos",
    totalAmount: "$120.45",
    paymentStatus: "Failed",
    paymentMethod: "COD",
  },
  {
    orderNumber: "#1244",
    orderDate: "12 Mar 2024 04:05:AM",
    customerName: "Daxton Norris",
    totalAmount: "$478.14",
    paymentStatus: "Pending",
    paymentMethod: "Paypal",
  },
  {
    orderNumber: "#1246",
    orderDate: "10 Jun 2024 02:10:AM",
    customerName: "Sophia Kirby",
    totalAmount: "$897.00",
    paymentStatus: "Completed",
    paymentMethod: "Bank Transfer",
  },
  {
    orderNumber: "#1248",
    orderDate: "28 Feb 2024 11:50:PM",
    customerName: "Rylan Norton",
    totalAmount: "$200.40",
    paymentStatus: "Completed",
    paymentMethod: "Credit Card",
  },
  {
    orderNumber: "#1247",
    orderDate: "01 Jan 2024 07:30:PM",
    customerName: "Curtis Robertson",
    totalAmount: "$304.12",
    paymentStatus: "Failed",
    paymentMethod: "Bank Transfer",
  },
  {
    orderNumber: "#1249",
    orderDate: "03 Dec 2024 05:15:PM",
    customerName: "Emir David",
    totalAmount: "$140.50",
    paymentStatus: "Completed",
    paymentMethod: "COD",
  },
  {
    orderNumber: "#1250",
    orderDate: "09 Mar 2024 03:05:AM",
    customerName: "Kai Jacobs",
    totalAmount: "$450.70",
    paymentStatus: "Completed",
    paymentMethod: "Credit Card",
  },
  {
    orderNumber: "#1251",
    orderDate: "13 Apr 2024 04:28:AM",
    customerName: "Aron Hester",
    totalAmount: "$400.05",
    paymentStatus: "Pending",
    paymentMethod: "Paypal",
  },
  {
    orderNumber: "#1252",
    orderDate: "18 May 2024 06:00:PM",
    customerName: "Jaime Ellis",
    totalAmount: "$250.00",
    paymentStatus: "Pending",
    paymentMethod: "Credit Card",
  },
  {
    orderNumber: "#1253",
    orderDate: "20 Aug 2024 07:10:PM",
    customerName: "Hector Torres",
    totalAmount: "$145.30",
    paymentStatus: "Completed",
    paymentMethod: "COD",
  },
  {
    orderNumber: "#1254",
    orderDate: "16 Sep 2024 12:10:PM",
    customerName: "Saige Lucero",
    totalAmount: "$170.00",
    paymentStatus: "Completed",
    paymentMethod: "Credit Card",
  },
  {
    orderNumber: "#1255",
    orderDate: "17 Oct 2024 10:40:PM",
    customerName: "Remi Nelson",
    totalAmount: "$300.50",
    paymentStatus: "Failed",
    paymentMethod: "Bank Transfer",
  },
  {
    orderNumber: "#1256",
    orderDate: "22 Nov 2024 09:05:PM",
    customerName: "Ayla Tucker",
    totalAmount: "$900.14",
    paymentStatus: "Pending",
    paymentMethod: "Paypal",
  },
  {
    orderNumber: "#1257",
    orderDate: "26 Jan 2024 08:15:AM",
    customerName: "Aniya Davila",
    totalAmount: "$870.00",
    paymentStatus: "Completed",
    paymentMethod: "Credit Card",
  },
  {
    orderNumber: "#1302",
    orderDate: "01 Jan 2024 10:25:AM",
    customerName: "Camden Klein",
    totalAmount: "$50.14",
    paymentStatus: "Pending",
    paymentMethod: "COD",
  },
  {
    orderNumber: "#1306",
    orderDate: "12 Mar 2024 01:35:AM",
    customerName: "Ezra Gentry",
    totalAmount: "$74.00",
    paymentStatus: "Failed",
    paymentMethod: "Credit Card",
  },
  {
    orderNumber: "#1310",
    orderDate: "20 Apr 2024 07:00:AM",
    customerName: "Jax Pierce",
    totalAmount: "$74.70",
    paymentStatus: "Completed",
    paymentMethod: "COD",
  },
  {
    orderNumber: "#1314",
    orderDate: "22 Dec 2024 09:45:AM",
    customerName: "Yara Walsh",
    totalAmount: "$45.34",
    paymentStatus: "Pending",
    paymentMethod: "Paypal",
  },
  {
    orderNumber: "#1380",
    orderDate: "31 May 2024 10:40:PM",
    customerName: "Fox Roth",
    totalAmount: "$48.40",
    paymentStatus: "Completed",
    paymentMethod: "Bank Transfer",
  },
  {
    orderNumber: "#1399",
    orderDate: "17 Apr 2024 08:50:PM",
    customerName: "Selah Bush",
    totalAmount: "$78.48",
    paymentStatus: "Failed",
    paymentMethod: "Credit Card",
  },
];

const OrderHistoryAction: React.FC<{ onDelete: () => void }> = ({ onDelete }) => {
  return (
    <div className="common-align gap-2 justify-content-start">
      <a id="fill-view" className="square-white">
        <SvgIcon iconId="fill-view" />
      </a>
      <UncontrolledTooltip target={"fill-view"}>View</UncontrolledTooltip>
      <a id="trash" className="square-white">
        <SvgIcon iconId="trash1" id="trash" onClick={onDelete} style={{ cursor: "pointer" }} />
      </a>
      <UncontrolledTooltip target={"trash"}>Delete</UncontrolledTooltip>
    </div>
  );
};

const OrderHistoryStatus: React.FC<ApiStatusType> = ({ name }) => {
  return (
    <h6>
      <Badge
        color=""
        className={`badge-${
          name === "Completed" ? "light-success" : name === "Pending" ? "light-warning" : "light-danger"
        } py-2 px-3`}
      >
        {name}
      </Badge>
    </h6>
  );
};

export const OrderHistoryColumns = (handleDelete: (id: string) => void): TableColumn<OrderHistoryItem>[] => [
  {
    name: "Order Number",
    selector: (row: OrderHistoryItem) => `${row.orderNumber}`,
    cell: (row: OrderHistoryItem) => <a href="order-details.html">{row.orderNumber}</a>,
    sortable: true,
  },
  {
    name: "Order Date",
    selector: (row: OrderHistoryItem) => `${row.orderDate}`,
    sortable: true,
  },
  {
    name: "Customer Name",
    selector: (row: OrderHistoryItem) => `${row.customerName}`,
    sortable: true,
  },
  {
    name: "Total Amount",
    selector: (row: OrderHistoryItem) => `${row.totalAmount}`,
    sortable: true,
  },
  {
    name: "Payment Status",
    selector: (row: OrderHistoryItem) => `${row.paymentStatus}`,
    cell: (row: OrderHistoryItem) => <OrderHistoryStatus name={row.paymentStatus} />,
    sortable: true,
  },
  {
    name: "Payment Method",
    selector: (row: OrderHistoryItem) => `${row.paymentMethod}`,
    sortable: true,
  },
  {
    name: "Action",
    cell: (row: OrderHistoryItem) => <OrderHistoryAction onDelete={() => handleDelete(row.orderNumber)} />,
  },
];

export const ProcessSteps: OrderProcessItem[] = [
  { id: 1, title: "Order Received", isActive: true },
  { id: 2, title: "Processing", isActive: true },
  { id: 3, title: "Order Packed", isActive: true },
  { id: 4, title: "Shipped", isActive: false },
  { id: 5, title: "Delivered", isActive: false },
];

export const Products: ProductItem[] = [
  {
    id: 1,
    image: "dashboard-8/shop-categories/headphone.png",
    alt: "headphone",
    name: "Lightweight Headphones",
    productLink: "product-details.html",
    brand: "Boat Rockerz",
    color: "Gray",
    price: 85.0,
    quantity: 1,
    total: 85.0,
  },
  {
    id: 2,
    image: "dashboard-2/order/sub-product/24.png",
    alt: "watch",
    name: "Smart Watch",
    productLink: "product-details.html",
    brand: "Fastrack",
    color: "Brown",
    price: 140.0,
    quantity: 1,
    total: 140.0,
  },
  {
    id: 3,
    image: "dashboard-2/order/sub-product/16.png",
    alt: "purse",
    name: "Leather Handbag",
    productLink: "product-details.html",
    brand: "Fendi",
    color: "Pink",
    price: 250.0,
    quantity: 1,
    total: 250.0,
  },
  {
    id: 4,
    image: "dashboard-2/order/sub-product/14.png",
    alt: "shoes",
    name: "Men's Shoes",
    productLink: "product-details.html",
    brand: "Sneaker",
    color: "Yellow",
    price: 150.0,
    quantity: 2,
    total: 300.0,
  },
];
