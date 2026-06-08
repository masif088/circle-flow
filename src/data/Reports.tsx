import { ImagePath } from "@/constants";
import {
  CustomerOrderGroupType,
  CustomerOrderNameProps,
  CustomerOrderType,
  ProductsListType,
  SalesListType,
  SalesReturnType,
} from "@/types/Reports";
import Image from "next/image";
import { TableColumn } from "react-data-table-component";
import { Rating } from "react-simple-star-rating";
import { UncontrolledTooltip } from "reactstrap";
import { ProductListTableName } from "./ecommerce/ManageReview";

export const ProductsList: ProductsListType[] = [
  {
    id: 1,
    productImage: "dashboard-8/product-categories/laptop.png",
    productName: "Apple Desktop 2024",
    sku: "02145YK796",
    sold: 34,
    price: "56000.00",
    rating: 4,
  },
  {
    id: 2,
    productImage: "dashboard-2/order/sub-product/15.png",
    productName: "Comfortable Sofa",
    sku: "456DF78DFQ",
    sold: 25,
    price: "99000.00",
    rating: 3,
  },
  {
    id: 3,
    productImage: "dashboard-8/product-categories/mouse.png",
    productName: "M185 Mouse",
    sku: "02145YK796",
    sold: 13,
    price: "56000.00",
    rating: 4,
  },
  {
    id: 4,
    productImage: "dashboard-2/order/sub-product/16.png",
    productName: "Leather Handbag",
    sku: "456DF78DER",
    sold: 100,
    price: "1100.00",
    rating: 5,
  },
  {
    id: 5,
    productImage: "dashboard-8/product-categories/headphone.png",
    productName: "Headphones",
    sku: "33KR5689B1",
    sold: 78,
    price: "10000.00",
    rating: 3,
  },
  {
    id: 6,
    productImage: "dashboard-8/shop-categories/mouse.png",
    productName: "Green Wireless Mouse",
    sku: "AD6789HEY0",
    sold: 95,
    price: "15000.00",
    rating: 4,
  },
  {
    id: 7,
    productImage: "product/accessories/02.png",
    productName: "Golden Headphone",
    sku: "33KR5689B1",
    sold: 45,
    price: "18000.00",
    rating: 5,
  },
  {
    id: 8,
    productImage: "dashboard-8/product-categories/dvd.png",
    productName: "DVD",
    sku: "HG5667DFQ1",
    sold: 155,
    price: "5600.00",
    rating: 5,
  },
  {
    id: 9,
    productImage: "dashboard-2/order/sub-product/25.png",
    productName: "Comfortable Chair",
    sku: "568GH3LLQ2",
    sold: 120,
    price: "78000.00",
    rating: 5,
  },
  {
    id: 10,
    productImage: "product/accessories/01.png",
    productName: "Bajaj Grinder Jar",
    sku: "56379FG3AW",
    sold: 14,
    price: "19000.00",
    rating: 3,
  },
  {
    id: 11,
    productImage: "email-template/3.png",
    productName: "Arm Chair",
    sku: "5633GD3K54",
    sold: 14,
    price: "1000.00",
    rating: 5,
  },
  {
    id: 12,
    productImage: "dashboard-8/shop-categories/phone.png",
    productName: "Apple Iphone 14 pro",
    sku: "56379FG3AW",
    sold: 10,
    price: "120000.00",
    rating: 5,
  },
  {
    id: 13,
    productImage: "product/accessories/07.png",
    productName: "Wool Washing Machine",
    sku: "33KR5689B1",
    sold: 150,
    price: "55000.00",
    rating: 5,
  },
  {
    id: 14,
    productImage: "dashboard-8/product-categories/ipad.png",
    productName: "MacBook Air 13.3-inch",
    sku: "589KO8PPQ8",
    sold: 140,
    price: "450000.00",
    rating: 4,
  },
  {
    id: 15,
    productImage: "email-template/3.png",
    productName: "Wood Chair",
    sku: "33KR5689B1",
    sold: 100,
    price: "55000.00",
    rating: 5,
  },
  {
    id: 16,
    productImage: "email-template/3.png",
    productName: "Wireless Ear Buds",
    sku: "AD6789HEY0",
    sold: 14,
    price: "15000.00",
    rating: 4,
  },
  {
    id: 17,
    productImage: "product/accessories/05.png",
    productName: "Wallet",
    sku: "56379FG3AW",
    sold: 28,
    price: "19000.00",
    rating: 5,
  },
  {
    id: 18,
    productImage: "dashboard-8/shop-categories/watch.png",
    productName: "Sport Watch",
    sku: "58FR7K34F6",
    sold: 38,
    price: "25000.00",
    rating: 5,
  },
  {
    id: 19,
    productImage: "dashboard-8/shop-categories/camera.png",
    productName: "Smart Camera",
    sku: "02145YK796",
    sold: 14,
    price: "56000.00",
    rating: 4,
  },
  {
    id: 20,
    productImage: "product/accessories/08.png",
    productName: "Projector",
    sku: "AD6789HEY0",
    sold: 16,
    price: "15000.00",
    rating: 4,
  },
];

export const ProductsColumns: TableColumn<ProductsListType>[] = [
  {
    name: "Add Products",
    selector: (row: ProductsListType) => `${row.productName}`,
    cell: (row) => <ProductListTableName images={row.productImage} name={row.productName} />,
    sortable: true,
    grow: 2,
  },
  {
    name: "SKU",
    selector: (row: ProductsListType) => `${row.sku}`,
    sortable: true,
  },
  {
    name: "Total Product Sold   ",
    selector: (row: ProductsListType) => `${row.sold}`,
    sortable: true,
  },
  {
    name: "Price",
    selector: (row: ProductsListType) => `${row.price}`,
    sortable: true,
  },
  {
    name: "Rating",
    selector: (row: ProductsListType) => `${row.rating}`,
    cell: (row: ProductsListType) => <Rating initialValue={row.rating} readonly size={15} />,
    sortable: true,
  },
];

export const SalesList: SalesListType[] = [
  {
    id: 1,
    orderMonth: "January",
    totalSales: 20,
    averageOrderValue: 10,
    totalOrders: 200,
    growthPercentage: "60%",
  },
  {
    id: 2,
    orderMonth: "February",
    totalSales: 100,
    averageOrderValue: 20,
    totalOrders: 300,
    growthPercentage: "60%",
  },
  {
    id: 3,
    orderMonth: "March",
    totalSales: 40,
    averageOrderValue: 200,
    totalOrders: 400,
    growthPercentage: "50%",
  },
  {
    id: 4,
    orderMonth: "April",
    totalSales: 30,
    averageOrderValue: 400,
    totalOrders: 800,
    growthPercentage: "40%",
  },
  {
    id: 5,
    orderMonth: "May",
    totalSales: 100,
    averageOrderValue: 50,
    totalOrders: 500,
    growthPercentage: "80%",
  },
  {
    id: 6,
    orderMonth: "June",
    totalSales: 400,
    averageOrderValue: 40,
    totalOrders: 800,
    growthPercentage: "70%",
  },
  {
    id: 7,
    orderMonth: "July",
    totalSales: 250,
    averageOrderValue: 45,
    totalOrders: 260,
    growthPercentage: "50%",
  },
  {
    id: 8,
    orderMonth: "August",
    totalSales: 120,
    averageOrderValue: 20,
    totalOrders: 460,
    growthPercentage: "80%",
  },
  {
    id: 9,
    orderMonth: "September",
    totalSales: 190,
    averageOrderValue: 60,
    totalOrders: 560,
    growthPercentage: "95%",
  },
  {
    id: 10,
    orderMonth: "October",
    totalSales: 474,
    averageOrderValue: 75,
    totalOrders: 800,
    growthPercentage: "80%",
  },
  {
    id: 11,
    orderMonth: "November",
    totalSales: 120,
    averageOrderValue: 45,
    totalOrders: 100,
    growthPercentage: "75%",
  },
  {
    id: 12,
    orderMonth: "December",
    totalSales: 150,
    averageOrderValue: 28,
    totalOrders: 200,
    growthPercentage: "90%",
  },
];

export const SalesColumns: TableColumn<SalesListType>[] = [
  {
    name: "Order Month",
    selector: (row: SalesListType) => `${row.orderMonth}`,
    sortable: true,
  },
  {
    name: "Total Sales",
    selector: (row: SalesListType) => `${row.totalSales}`,
    sortable: true,
  },
  {
    name: "Average Order Value",
    selector: (row: SalesListType) => `${row.averageOrderValue}`,
    sortable: true,
  },
  {
    name: "Total Orders",
    selector: (row: SalesListType) => `${row.totalOrders}`,
    sortable: true,
  },
  {
    name: "Growth Percentage",
    selector: (row: SalesListType) => `${row.growthPercentage}`,
    sortable: true,
  },
];

export const SalesReturnList: SalesReturnType[] = [
  {
    id: 1,
    month: "January",
    totalItems: 5,
    ordered: 200,
    returned: 10,
    reasonReturn: "Damaged Package",
    totalReplace: 10,
    totalReturn: "$520",
  },
  {
    id: 2,
    month: "February",
    totalItems: 10,
    ordered: 100,
    returned: 50,
    reasonReturn: "Defective Item",
    totalReplace: 7,
    totalReturn: "$480",
  },
  {
    id: 3,
    month: "March",
    totalItems: 9,
    ordered: 200,
    returned: 9,
    reasonReturn: "Received the wrong item",
    totalReplace: 25,
    totalReturn: "$800",
  },
  {
    id: 4,
    month: "April",
    totalItems: 17,
    ordered: 300,
    returned: 8,
    reasonReturn: "Item Arrived Late",
    totalReplace: 1,
    totalReturn: "$250",
  },
  {
    id: 5,
    month: "May",
    totalItems: 28,
    ordered: 260,
    returned: 9,
    reasonReturn: "Damaged Package",
    totalReplace: 1,
    totalReturn: "$890",
  },
  {
    id: 6,
    month: "June",
    totalItems: 35,
    ordered: 100,
    returned: 5,
    reasonReturn: "Received the wrong item",
    totalReplace: 3,
    totalReturn: "$900",
  },
  {
    id: 7,
    month: "July",
    totalItems: 28,
    ordered: 45,
    returned: 2,
    reasonReturn: "Repeat Order",
    totalReplace: 3,
    totalReturn: "$400",
  },
  {
    id: 8,
    month: "August",
    totalItems: 400,
    ordered: 100,
    returned: 20,
    reasonReturn: "Item Arrived Late",
    totalReplace: 3,
    totalReturn: "$400",
  },
  {
    id: 9,
    month: "September",
    totalItems: 45,
    ordered: 26,
    returned: 14,
    reasonReturn: "Damaged Package",
    totalReplace: 6,
    totalReturn: "$900",
  },
  {
    id: 10,
    month: "October",
    totalItems: 8,
    ordered: 14,
    returned: 1,
    reasonReturn: "Received the wrong item",
    totalReplace: 2,
    totalReturn: "$450",
  },
  {
    id: 11,
    month: "November",
    totalItems: 28,
    ordered: 25,
    returned: 9,
    reasonReturn: "Damaged Package",
    totalReplace: 1,
    totalReturn: "$705",
  },
  {
    id: 12,
    month: "December",
    totalItems: 15,
    ordered: 18,
    returned: 5,
    reasonReturn: "Damaged Package",
    totalReplace: 8,
    totalReturn: "$250",
  },
];

export const SalesReturnColumns: TableColumn<SalesReturnType>[] = [
  {
    name: "Month",
    selector: (row: SalesReturnType) => `${row.month}`,
    sortable: true,
  },
  {
    name: "Total Items",
    selector: (row: SalesReturnType) => `${row.totalItems}`,
    sortable: true,
  },
  {
    name: "Ordered",
    selector: (row: SalesReturnType) => `${row.ordered}`,
    sortable: true,
  },
  {
    name: "Returned",
    selector: (row: SalesReturnType) => `${row.returned}`,
    sortable: true,
  },
  {
    name: "Reason of Return",
    selector: (row: SalesReturnType) => `${row.reasonReturn}`,
    sortable: true,
  },
  {
    name: "Total Replace",
    selector: (row: SalesReturnType) => `${row.totalReplace}`,
    sortable: true,
  },
  {
    name: "Total Return",
    selector: (row: SalesReturnType) => `${row.totalReturn}`,
    sortable: true,
  },
];

export const CustomerOrderList: CustomerOrderType[] = [
  {
    id: 1,
    customerImage: "user/6.jpg",
    customerName: "Floyd Miles",
    customerEmail: "floyd@gmail.com",
    customerGroup: [
      { path: "dashboard-11/user/3.jpg", tooltip: "Marley Ford" },
      { path: "dashboard-11/user/7.jpg", tooltip: "Sarah Wilson" },
      { path: "dashboard-11/user/8.jpg", tooltip: "Jessica Anderson" },
      { path: "dashboard-11/user/9.jpg", tooltip: "Ford Stoll" },
      { path: "dashboard-11/user/1.jpg", tooltip: "Davis Jone" },
    ],
    noOrders: 100,
    noProducts: 180,
    total: "$9500",
  },
  {
    id: 2,
    customerImage: "user/3.png",
    customerName: "Celine Stokes",
    customerEmail: "celine@gmail.com",
    customerGroup: [
      { path: "dashboard/user/10.jpg", tooltip: "Alexis Taylor" },
      { path: "dashboard/user/11.jpg", tooltip: "Andrew Price" },
      { tooltip: "Emily Park", color: "warning", label: "E" },
      { path: "dashboard/user/1.jpg", tooltip: "Caryl Kauth" },
    ],
    noOrders: 400,
    noProducts: 100,
    total: "$2008",
  },
  {
    id: 3,
    customerImage: "dashboard-11/user/2.jpg",
    customerName: "Ila Malone",
    customerEmail: "ila@gmail.com",
    customerGroup: [
      { path: "dashboard/user/12.jpg", tooltip: "Caleb Rivera" },
      { path: "dashboard/user/2.jpg", tooltip: "Jenny Wilson" },
      { path: "dashboard/user/13.jpg", tooltip: "Olivia Gor" },
    ],
    noOrders: 125,
    noProducts: 600,
    total: "$5982",
  },
  {
    id: 4,
    customerImage: "dashboard-11/user/1.jpg",
    customerName: "Poppy Mosley",
    customerEmail: "poppy@gmail.com",
    customerGroup: [
      { path: "dashboard-11/user/2.jpg", tooltip: "Sarah Wilson" },
      { path: "dashboard-11/user/1.jpg", tooltip: "Richard Taylor" },
      { tooltip: "Linda Brown", color: "danger", label: "L" },
      { path: "dashboard-11/user/8.jpg", tooltip: "Jessica Anderson" },
    ],
    noOrders: 200,
    noProducts: 880,
    total: "$98572",
  },
  {
    id: 5,
    customerImage: "dashboard-11/user/4.jpg",
    customerName: "Eileen Portillo",
    customerEmail: "eileen@gmail.com",
    customerGroup: [
      { path: "dashboard-11/user/2.jpg", tooltip: "Levine Raven" },
      { path: "dashboard-11/user/12.jpg", tooltip: "Davis Jone" },
      { path: "dashboard-9/user/2.png", tooltip: "Jessica Anderson" },
      { path: "dashboard-9/user/5.png", tooltip: "Dashiell Wolfe" },
    ],
    noOrders: 850,
    noProducts: 450,
    total: "$1500",
  },
  {
    id: 6,
    customerImage: "dashboard-11/user/5.jpg",
    customerName: "Ruben Charles",
    customerEmail: "ruben@gmail.com",
    customerGroup: [
      { path: "dashboard-9/user/1.png", tooltip: "Thomas Jones" },
      { tooltip: "Karen Jones", color: "dark", label: "K" },
      { path: "dashboard-9/user/3.png", tooltip: "Elizabeth Williams" },
    ],
    noOrders: 470,
    noProducts: 420,
    total: "$8888",
  },
  {
    id: 7,
    customerImage: "dashboard-11/user/7.jpg",
    customerName: "Sullivan Thomas",
    customerEmail: "sullivan@gmail.com",
    customerGroup: [
      { tooltip: "Kairos Frost", color: "dark", label: "K" },
      { path: "user/2.jpg", tooltip: "Oceana Meridian" },
      { tooltip: "Ember Wren", color: "primary", label: "E" },
    ],
    noOrders: 550,
    noProducts: 200,
    total: "$9580",
  },
  {
    id: 8,
    customerImage: "dashboard-11/user/8.jpg",
    customerName: "Jeffrey Daniel",
    customerEmail: "jeffrey@gmail.com",
    customerGroup: [
      { path: "user/12.png", tooltip: "Atlas Stone" },
      { path: "user/10.jpg", tooltip: "Oceana Meridian" },
      { tooltip: "Jett Maverick", color: "primary", label: "J" },
    ],
    noOrders: 130,
    noProducts: 250,
    total: "$1050",
  },
  {
    id: 9,
    customerImage: "dashboard-11/user/9.jpg",
    customerName: "Romeo Murray",
    customerEmail: "romeo@gmail.com",
    customerGroup: [
      { path: "user/12.png", tooltip: "Atlas Stone" },
      { path: "user/10.jpg", tooltip: "Oceana Meridian" },
      { tooltip: "Jett Maverick", color: "warning", label: "J" },
    ],
    noOrders: 225,
    noProducts: 260,
    total: "$3500",
  },
  {
    id: 10,
    customerImage: "dashboard-11/user/10.jpg",
    customerName: "Zola Rodriguez",
    customerEmail: "zola@gmail.com",
    customerGroup: [
      { path: "dashboard/user/3.jpg", tooltip: "Calista Rivers" },
      { path: "dashboard/user/4.jpg", tooltip: "Jasper Nightingale" },
      { tooltip: "Seraphina Evergreen", color: "primary", label: "S" },
      { path: "dashboard/user/5.jpg", tooltip: "Caspian Wilde" },
    ],
    noOrders: 305,
    noProducts: 680,
    total: "$4590",
  },
  {
    id: 11,
    customerImage: "dashboard/user/3.jpg",
    customerName: "Mekhi Rubio",
    customerEmail: "mekhi@gmail.com",
    customerGroup: [
      { tooltip: "Daxton Creed", color: "primary", label: "D" },
      { tooltip: "Marigold Luna", color: "warning", label: "M" },
      { path: "user/14.png", tooltip: "Charles Rodriguez" },
      { path: "user/3.png", tooltip: "Sarah Hernandez" },
    ],
    noOrders: 460,
    noProducts: 850,
    total: "$5600",
  },
  {
    id: 12,
    customerImage: "dashboard-11/user/11.jpg",
    customerName: "Corbin Lynn",
    customerEmail: "corbin@gmail.com",
    customerGroup: [
      { path: "avtar/16.jpg", tooltip: "Joseph Garcia" },
      { path: "avtar/3.jpg", tooltip: "Elizabeth Davis" },
      { tooltip: "Karen Moore", color: "warning", label: "K" },
      { tooltip: "Robert Williams", color: "danger", label: "R" },
    ],
    noOrders: 500,
    noProducts: 120,
    total: "$9980",
  },
  {
    id: 13,
    customerImage: "dashboard/user/4.jpg",
    customerName: "Zev Livingston",
    customerEmail: "zev@gmail.com",
    customerGroup: [
      { path: "avtar/16.jpg", tooltip: "Joseph Garcia" },
      { path: "avtar/3.jpg", tooltip: "Elizabeth Davis" },
      { tooltip: "Karen Moore", color: "warning", label: "K" },
      { tooltip: "Robert Williams", color: "danger", label: "R" },
    ],
    noOrders: 586,
    noProducts: 140,
    total: "$5780",
  },
  {
    id: 14,
    customerImage: "dashboard/user/11.jpg",
    customerName: "Queen Hart",
    customerEmail: "queen@gmail.com",
    customerGroup: [
      { tooltip: "Daxton Creed", color: "primary", label: "D" },
      { tooltip: "Marigold Luna", color: "warning", label: "M" },
      { path: "user/14.png", tooltip: "Charles Rodriguez" },
      { path: "user/3.png", tooltip: "Sarah Hernandez" },
    ],
    noOrders: 587,
    noProducts: 140,
    total: "$8900",
  },
  {
    id: 15,
    customerImage: "dashboard/user/12.jpg",
    customerName: "Braelynn Fowler",
    customerEmail: "braelynn@gmail.com",
    customerGroup: [
      { path: "dashboard-11/user/2.jpg", tooltip: "Levine Raven" },
      { path: "dashboard-11/user/12.jpg", tooltip: "Davis Jone" },
      { path: "dashboard-9/user/2.png", tooltip: "Jessica Anderson" },
      { path: "dashboard-9/user/5.png", tooltip: "Dashiell Wolfe" },
    ],
    noOrders: 478,
    noProducts: 150,
    total: "$9800",
  },
  {
    id: 16,
    customerImage: "dashboard/user/6.jpg",
    customerName: "Opal Vazquez",
    customerEmail: "opal@gmail.com",
    customerGroup: [
      { tooltip: "Xander Wilde", color: "secondary", label: "X" },
      { path: "dashboard-11/user/5.jpg", tooltip: "Charles Rodriguez" },
      { tooltip: "Zenith Nova", color: "info", label: "Z" },
      { path: "dashboard-11/user/6.jpg", tooltip: "Sarah Hernandez" },
    ],
    noOrders: 985,
    noProducts: 120,
    total: "$6600",
  },
  {
    id: 17,
    customerImage: "dashboard/user/13.jpg",
    customerName: "Peyton Hendrix",
    customerEmail: "peyton@gmail.com",
    customerGroup: [
      { path: "avtar/16.jpg", tooltip: "Joseph Garcia" },
      { path: "avtar/3.jpg", tooltip: "Elizabeth Davis" },
      { tooltip: "Karen Moore", color: "warning", label: "K" },
      { tooltip: "Robert Williams", color: "danger", label: "R" },
    ],
    noOrders: 890,
    noProducts: 250,
    total: "$9990",
  },
  {
    id: 18,
    customerImage: "dashboard/user/7.jpg",
    customerName: "Cooper Hanna",
    customerEmail: "cooper@gmail.com",
    customerGroup: [
      { path: "dashboard/user/4.jpg", tooltip: "Jasper Nightingale" },
      { path: "dashboard/user/3.jpg", tooltip: "Calista Rivers" },
      { path: "dashboard/user/5.jpg", tooltip: "Caspian Wilde" },
      { tooltip: "Seraphina Evergreen", color: "primary", label: "S" },
    ],
    noOrders: 250,
    noProducts: 650,
    total: "$1790",
  },
  {
    id: 19,
    customerImage: "dashboard/user/10.jpg",
    customerName: "Tristen Harrison",
    customerEmail: "tristen@gmail.com",
    customerGroup: [
      { path: "dashboard-11/user/2.jpg", tooltip: "Sarah Wilson" },
      { tooltip: "Linda Brown", color: "danger", label: "L" },
      { path: "dashboard-11/user/8.jpg", tooltip: "Jessica Anderson" },
      { path: "dashboard-11/user/1.jpg", tooltip: "Richard Taylor" },
    ],
    noOrders: 105,
    noProducts: 225,
    total: "$9999",
  },
  {
    id: 20,
    customerImage: "dashboard/user/1.jpg",
    customerName: "Rosalyn Hammond",
    customerEmail: "rosalyn@gmail.com",
    customerGroup: [
      { path: "dashboard/user/12.jpg", tooltip: "Caleb Rivera" },
      { path: "dashboard/user/2.jpg", tooltip: "Jenny Wilson" },
      { path: "dashboard-9/user/5.png", tooltip: "Dashiell Wolfe" },
      { path: "dashboard-9/user/2.png", tooltip: "Jessica Anderson" },
    ],
    noOrders: 104,
    noProducts: 130,
    total: "$8005",
  },
];
export const CustomerOrderName: React.FC<CustomerOrderNameProps> = ({ image, name, email }) => {
  return (
    <div className="customer-details">
      <Image
        className="img-fluid"
        src={`${ImagePath}/${image}`}
        alt={image || "laptop"}
        width={43}
        height={40}
        unoptimized
      />
      <div>
        <a href="#!">{name}</a>
        <p className="c-o-light">{email}</p>
      </div>
    </div>
  );
};

export const CustomerOrderGroup: React.FC<CustomerOrderGroupType> = ({ group }) => {
  return (
    <ul className="common-f-start customer-group">
      {group.map((img, imgItemIndex) =>
        img.path ? (
          <li key={imgItemIndex}>
            <Image
              className="common-circle"
              src={`${ImagePath}/${img.path}`}
              alt="user"
              id={`img-${imgItemIndex}`}
              width={34}
              height={34}
              unoptimized
            />
            <UncontrolledTooltip target={`img-${imgItemIndex}`}>{img.tooltip}</UncontrolledTooltip>
          </li>
        ) : (
          <li key={imgItemIndex}>
            <div className={`common-circle bg-lighter-${img.color}`} id={`label-${imgItemIndex}`}>
              {img.label}
            </div>
            <UncontrolledTooltip target={`label-${imgItemIndex}`}>{img.tooltip}</UncontrolledTooltip>
          </li>
        )
      )}
    </ul>
  );
};

export const CustomerOrderColumns: TableColumn<CustomerOrderType>[] = [
  {
    name: "Customer Names",
    selector: (row: CustomerOrderType) => `${row.customerName}`,
    cell: (row) => <CustomerOrderName image={row.customerImage} name={row.customerName} email={row.customerEmail} />,
    sortable: true,
    grow: 2,
  },
  {
    name: "Customer Group",
    selector: (row: CustomerOrderType) => `${row.customerGroup}`,
    cell: (row) => <CustomerOrderGroup group={row.customerGroup} />,
    sortable: true,
  },
  {
    name: "No. Of Orders",
    selector: (row: CustomerOrderType) => `${row.noOrders}`,
    sortable: true,
  },
  {
    name: "No. Of Products",
    selector: (row: CustomerOrderType) => `${row.noProducts}`,
    sortable: true,
  },
  {
    name: "Total",
    selector: (row: CustomerOrderType) => `${row.total}`,
    sortable: true,
  },
];
