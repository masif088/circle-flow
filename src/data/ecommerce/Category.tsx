import { ImagePath } from "@/constants";
import { CategoryTableDataColumnType, CategoryTableProduct } from "@/types/ecommerceType";
import SvgIcon from "@/utils/SvgIcon";
import Image from "next/image";
import { TableColumn } from "react-data-table-component";
import { Badge } from "reactstrap";

export const ParentCategory = ["T-shirts", "Purse", "Cameras", "Shoes", "Handbags", "Sleepers", "Watches"];

export const CategoryType = ["Electronic", "Accessories", "Footwear", "Clothing", "Furniture"];

export const CategoryStatus = ["Active", "Inactive"];

export const CategoryPageTableData: CategoryTableDataColumnType[] = [
  {
    id: 1,
    image: "product/1.png",
    name: "Polo T-shirt",
    category: "Special Price get at flat ₹229",
    status: "Clothing",
  },
  {
    id: 2,
    image: "product/category/1.png",
    name: "Shoes",
    category: "Up to ₹300, on orders of ₹1750 and above T & C",
    status: "Footwear",
  },
  {
    id: 3,
    image: "product/category/2.png",
    name: "Handbags",
    category: "Passed 30+ quality checks performed by experts for comfort & design",
    status: "Accessories",
  },
  {
    id: 4,
    image: "dashboard-2/product/1.png",
    name: "Arm chair",
    category: "Popular seating options for a variety of events are armchairs",
    status: "Furniture",
  },
  {
    id: 5,
    image: "product/category/3.png",
    name: "Toys",
    category: "Assembling Shape Educational Toys (Multicolor)",
    status: "Electronic",
  },
  {
    id: 6,
    image: "product/category/4.png",
    name: "Slipper",
    category: "Easy to wear and comfortable slip on slippers",
    status: "Footwear",
  },
  {
    id: 7,
    image: "dashboard-8/shop-categories/camera.png",
    name: "Smart camera",
    category: "Control your camera with your voice.",
    status: "Electronic",
  },
  {
    id: 8,
    image: "product/2.png",
    name: "Half sleeves T-shirt",
    category: "Special Price get at flat ₹100",
    status: "Clothing",
  },
  {
    id: 9,
    image: "dashboard-8/product-categories/watch.png",
    name: "Watches",
    category: "Experience luxury and precision with our meticulously crafted timepieces",
    status: "Electronic",
  },
  {
    id: 10,
    image: "product/14.png",
    name: "T-Shirts",
    category: "Special Price Get at flat ₹300",
    status: "Clothing",
  },
  {
    id: 11,
    image: "dashboard-8/shop-categories/mouse.png",
    name: "Green wireless mouse",
    category: "Go cordless and eco-friendly with this sleek mouse",
    status: "Electric",
  },
  {
    id: 12,
    image: "dashboard-8/product-categories/dvd.png",
    name: "DVD",
    category: "High-quality DVD for a great viewing experience",
    status: "Electronic",
  },
  {
    id: 13,
    image: "dashboard-8/product-categories/ipad.png",
    name: "MacBook Air 13.3-inch",
    category: "Students, take your learning anywhere with the macBook air",
    status: "Electric",
  },
  {
    id: 14,
    image: "product/accessories/07.png",
    name: "Wool washing machine",
    category: "Our powerful washers make it simple to have clean clothes",
    status: "Electronic",
  },
  {
    id: 15,
    image: "email-template/3.png",
    name: "Accent Chair",
    category: "A luxurious touch is added with a comfy accent chair",
    status: "Furniture",
  },
  {
    id: 16,
    image: "product/12.png",
    name: "T-Shirts",
    category: "Special Price get at flat ₹229",
    status: "Clothing",
  },
  {
    id: 17,
    image: "dashboard-8/shop-categories/speaker.png",
    name: "Wireless Speaker",
    category: "Elevate your music listening experience",
    status: "Electric",
  },
  {
    id: 18,
    image: "dashboard-8/product-categories/wireless-headphone.png",
    name: "Wireless ear buds",
    category: "Premium sound, effortless listening",
    status: "Electric",
  },
  {
    id: 19,
    image: "dashboard-8/product-categories/phone.png",
    name: "Apple iphone 13 pro",
    category: "Highlights the powerful processor",
    status: "Electric",
  },
  {
    id: 20,
    image: "product/11.png",
    name: "Solid T-shirt",
    category: "Special Price get at flat ₹999",
    status: "Clothing",
  },
];

const CategoryTableAction: React.FC<{ onDelete: () => void }> = ({ onDelete }) => {
  return (
    <div className="common-align gap-2 justify-content-start">
      <SvgIcon iconId="edit-content" />
      <SvgIcon iconId="trash1" onClick={onDelete} style={{ cursor: "pointer" }} />
    </div>
  );
};

const CategoryTableProductName: React.FC<CategoryTableProduct> = ({ images, name }) => {
  return (
    <div className="product-names">
      <div className="light-product-box bg-img-cover">
        <Image className="img-fluid" src={`${ImagePath}/${images}`} alt="laptop" width={25} height={30} unoptimized />
      </div>
      <p>{name}</p>
    </div>
  );
};

const CategoryTableStatus: React.FC<CategoryTableProduct> = ({ name }) => {
  return (
    <Badge
      color=""
      className={`badge-light-${
        name === "Accessories"
          ? "secondary"
          : `${name === "Electronic" ? "success" : `${name === "Furniture" ? "warning" : "primary"}`}`
      } px-3 py-2`}
    >
      {name}
    </Badge>
  );
};

export const CategoryPageTableDataColumn = (
  handleDelete: (id: number) => void
): TableColumn<CategoryTableDataColumnType>[] => [
  {
    name: "Category",
    selector: (row) => row.name,
    cell: (row) => <CategoryTableProductName images={row.image} name={row.name} />,
    sortable: true,
    grow: 2,
  },
  {
    name: "Description",
    selector: (row) => `${row.category}`,
    sortable: true,
    grow: 5,
  },
  {
    name: "Category Type",
    selector: (row) => row.status,
    cell: (row) => <CategoryTableStatus name={row.status} />,
    sortable: true,
  },
  {
    name: "Action",
    cell: (row) => <CategoryTableAction onDelete={() => handleDelete(row.id)} />,
  },
];
