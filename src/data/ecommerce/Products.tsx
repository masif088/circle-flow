import { ImagePath } from "@/constants";
import { ProductListTableDataColumnType, ProductListTableProduct } from "@/types/products";
import SvgIcon from "@/utils/SvgIcon";
import Image from "next/image";
import { TableColumn } from "react-data-table-component";
import { Clock, CreditCard, Gift, Truck } from "react-feather";
import { Rating } from "react-simple-star-rating";
import { Badge } from "reactstrap";

export const ProductTabs = [
  {
    id: 1,
    icon: "product-detail",
    title: "Add Product Details",
    description: "Add product name & details",
  },
  {
    id: 2,
    icon: "product-gallery",
    title: "Product Gallery",
    description: "Thumbnail & add product gallery",
  },
  {
    id: 3,
    icon: "product-category",
    title: "Product Categories",
    description: "Add product category, status and tags",
  },
  {
    id: 4,
    icon: "pricing",
    title: "Product Price & Discount",
    description: "Add product basic price & discount",
  },
  {
    id: 5,
    icon: "advance",
    title: "Additional Options",
    description: "Add meta details & inventory details",
  },
];

export const ProductPriceDiscountNavData = [
  {
    id: 1,
    title: "Fixed Price Discount",
  },
  {
    id: 2,
    title: "BOGO (Buy One, Get One)",
  },
  {
    id: 3,
    title: "Percentage Based Discount(%)",
  },
  {
    id: 4,
    title: "Volume or Bulk Discount",
  },
];

export const AdditionalOptionsNavData = [
  {
    id: 1,
    title: "Inventory",
  },
  {
    id: 2,
    title: "SEO Tags",
  },
  {
    id: 3,
    title: "Shipping",
  },
  {
    id: 4,
    title: "Variations",
  },
  {
    id: 5,
    title: "Publish",
  },
];

export const FilterProductData = [
  {
    id: 2,
    colClass: "col-xl-6 col-sm-6",
    filterData: ["1", "2"],
  },
  {
    id: 3,
    colClass: "col-xl-4 col-sm-4",
    filterData: ["3", "4", "5"],
  },
  {
    id: 4,
    colClass: "col-xl-3 col-sm-3",
    filterData: ["6", "7", "8", "9"],
  },
  {
    id: 6,
    colClass: "col-xl-2 col-md-4 col-sm-5",
    filterData: ["10", "11", "12", "13", "14", "15"],
  },
];

export const ProductSliderOne = [
  {
    image: "01.jpg",
    title: "Woman T-shirt",
    text: "$100.00",
    rowClass: "mb-4",
  },
  {
    image: "02.jpg",
    title: "Dream Beauty Fashion",
    text: "$150.00",
  },
  {
    image: "03.jpg",
    title: "VOXATI",
    text: "$200.00",
  },
];

export const ProductSliderTwo = [
  {
    image: "01.jpg",
    title: "Fancy Shirt",
    text: "$100.00",
    rowClass: "mb-4",
  },
  {
    image: "02.jpg",
    title: "Fancy Shirt",
    text: "$100.00",
    rowClass: "mb-4",
  },
  {
    image: "03.jpg",
    title: "Fancy Shirt",
    text: "$100.00",
  },
];

export const DiscountRanges = [
  { id: "chk-ani6", name: "upto 5%", number: 6 },
  { id: "chk-ani7", name: "5% - 10%", number: 12 },
  { id: "chk-ani8", name: "10% - 15%", number: 20 },
  { id: "chk-ani9", name: "15% - 25%", number: 22 },
  { id: "chk-ani10", name: "More than 25%", number: 24 },
];

export const RatingOptionsData = [
  { id: "chk-ani11", stars: 5 },
  { id: "chk-ani12", stars: 4 },
  { id: "chk-ani13", stars: 3 },
  { id: "chk-ani14", stars: 2 },
  { id: "chk-ani15", stars: 1 },
];

export const ProductListTableData: ProductListTableDataColumnType[] = [
  {
    id: 1,
    image: "dashboard-8/product-categories/laptop.png",
    name: "Apple Desktop 2024",
    sku: "02145YK796",
    category: "Electric",
    price: 56000.0,
    quantity: 13,
    status: "Sold Out",
    rating: 4,
  },
  {
    id: 2,
    image: "dashboard-8/product-categories/phone.png",
    name: "Apple Iphone 13 pro",
    sku: "56379FG3AW",
    category: "Smart Phones",
    price: 25000.0,
    quantity: 15,
    status: "In Stock",
    rating: 3,
  },
  {
    id: 3,
    image: "product/accessories/07.png",
    name: "Wool Washing Machine",
    sku: "33KR5689B1",
    category: "Electric",
    price: 55000.0,
    quantity: 5,
    status: "In Stock",
    rating: 5,
  },
  {
    id: 4,
    image: "dashboard-8/product-categories/wireless-headphone.png",
    name: "Wireless Ear Buds",
    sku: "AD6789HEY0",
    category: "Electric",
    price: 15000.0,
    quantity: 4,
    status: "Sold Out",
    rating: 4,
  },
  {
    id: 5,
    image: "dashboard-2/order/sub-product/16.png",
    name: "Leather Handbag",
    sku: "456DF78DFQ",
    category: "Accessories",
    price: 1100.0,
    quantity: 2,
    status: "Sold Out",
    rating: 5,
  },
  {
    id: 6,
    image: "email-template/3.png",
    name: "Arm Chair",
    sku: "5633GD3K54",
    category: "Furniture",
    price: 1000.0,
    quantity: 8,
    status: "Sold Out",
    rating: 5,
  },
  {
    id: 7,
    image: "dashboard-8/product-categories/ipad.png",
    name: "MacBook Air 13.3-inch",
    sku: "589KO8PPQ8",
    category: "Electric",
    price: 45000.0,
    quantity: 10,
    status: "Sold Out",
    rating: 4,
  },
  {
    id: 8,
    image: "dashboard-8/product-categories/mouse.png",
    name: "M185 Compact Wireless Mouse",
    sku: "02145YK796",
    category: "Electric",
    price: 56000.0,
    quantity: 13,
    status: "Sold Out",
    rating: 2,
  },
  {
    id: 9,
    image: "dashboard-2/order/sub-product/25.png",
    name: "Comfortable Chair",
    sku: "568GH3LLQ2",
    category: "Furniture",
    price: 78000.0,
    quantity: 50,
    status: "In Stock",
    rating: 5,
  },
  {
    id: 10,
    image: "dashboard-8/shop-categories/watch.png",
    name: "Sport Watch",
    sku: "58FR7K34F6",
    category: "Electric",
    price: 25000.0,
    quantity: 48,
    status: "Sold Out",
    rating: 5,
  },
  {
    id: 11,
    image: "dashboard-8/product-categories/dvd.png",
    name: "DVD",
    sku: "HG5667DFQ1",
    category: "Electric",
    price: 5600.0,
    quantity: 10,
    status: "In Stock",
    rating: 5,
  },
  {
    id: 12,
    image: "dashboard-8/product-categories/speaker.png",
    name: "Speakers",
    sku: "02145YK796",
    category: "Electric",
    price: 12200.0,
    quantity: 50,
    status: "Sold Out",
    rating: 4,
  },
  {
    id: 13,
    image: "product/accessories/01.png",
    name: "Bajaj Grinder Jar",
    sku: "56379FG3AW",
    category: "Electric",
    price: 19000.0,
    quantity: 48,
    status: "In Stock",
    rating: 3,
  },
  {
    id: 14,
    image: "product/accessories/02.png",
    name: "Golden Headphone",
    sku: "33KR5689B1",
    category: "Smart Headphones",
    price: 18000.0,
    quantity: 5,
    status: "In Stock",
    rating: 5,
  },
  {
    id: 15,
    image: "dashboard-2/order/sub-product/14.png",
    name: "Pixel Shoes",
    sku: "568GH3LLQ2",
    category: "Accessories",
    price: 7800.0,
    quantity: 20,
    status: "In Stock",
    rating: 5,
  },
  {
    id: 16,
    image: "dashboard-8/product-categories/watch.png",
    name: "Smart Watch",
    sku: "58FR7K34F6",
    category: "Electric",
    price: 25000.0,
    quantity: 48,
    status: "Sold Out",
    rating: 4,
  },
  {
    id: 17,
    image: "dashboard-8/shop-categories/phone.png",
    name: "Apple Iphone 14 pro",
    sku: "56379FG3AW",
    category: "Smart Phones",
    price: 19000.0,
    quantity: 48,
    status: "In Stock",
    rating: 5,
  },
  {
    id: 18,
    image: "dashboard-8/product-categories/headphone.png",
    name: "Headphones",
    sku: "33KR5689B1",
    category: "Smart Headphones",
    price: 10000.0,
    quantity: 5,
    status: "In Stock",
    rating: 3,
  },
  {
    id: 19,
    image: "dashboard-8/shop-categories/speaker.png",
    name: "Wireless Speaker",
    sku: "AD6789HEY0",
    category: "Electric",
    price: 15000.0,
    quantity: 4,
    status: "Sold Out",
    rating: 5,
  },
  {
    id: 20,
    image: "dashboard-2/product/1.png",
    name: "Wood Chair",
    sku: "456DF78DFQ",
    category: "Furniture",
    price: 99000.0,
    quantity: 2,
    status: "Sold Out",
    rating: 4,
  },
  {
    id: 21,
    image: "email-template/3.png",
    name: "Wood Chair",
    sku: "5633GD3K54",
    category: "Furniture",
    price: 1000.0,
    quantity: 8,
    status: "Sold Out",
    rating: 3,
  },
  {
    id: 22,
    image: "dashboard-8/shop-categories/camera.png",
    name: "Smart Camera",
    sku: "02145YK796",
    category: "Electric",
    price: 56000.0,
    quantity: 13,
    status: "Sold Out",
    rating: 4,
  },
  {
    id: 23,
    image: "product/accessories/05.png",
    name: "Wallet",
    sku: "56379FG3AW",
    category: "Accessories",
    price: 19000.0,
    quantity: 48,
    status: "In Stock",
    rating: 5,
  },
  {
    id: 24,
    image: "product/accessories/03.png",
    name: "Beauty Blender",
    sku: "33KR5689B1",
    category: "Make-up",
    price: 10000.0,
    quantity: 5,
    status: "In Stock",
    rating: 5,
  },
  {
    id: 25,
    image: "product/accessories/08.png",
    name: "Projector",
    sku: "AD6789HEY0",
    category: "Electric",
    price: 15000.0,
    quantity: 4,
    status: "Sold Out",
    rating: 4,
  },
  {
    id: 26,
    image: "dashboard-2/order/sub-product/15.png",
    name: "Comfortable Sofa",
    sku: "456DF78DFQ",
    category: "Furniture",
    price: 99000.0,
    quantity: 2,
    status: "Sold Out",
    rating: 2,
  },
  {
    id: 27,
    image: "dashboard-8/shop-categories/mouse.png",
    name: "Green Wireless Mouse",
    sku: "AD6789HEY0",
    category: "Electric",
    price: 15000.0,
    quantity: 4,
    status: "Sold Out",
    rating: 4,
  },
  {
    id: 28,
    image: "product/accessories/06.png",
    name: "Study Lamp",
    sku: "456DF78DFQ",
    category: "Electric",
    price: 99000.0,
    quantity: 2,
    status: "Sold Out",
    rating: 5,
  },
];

const ProductListTableAction: React.FC<{ onDelete: () => void }> = ({ onDelete }) => {
  return (
    <div className="common-align gap-2 justify-content-start">
      <SvgIcon iconId="edit-content" />
      <SvgIcon iconId="trash1" onClick={onDelete} style={{ cursor: "pointer" }} />
    </div>
  );
};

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

const ProductListTableStatus: React.FC<ProductListTableProduct> = ({ name }) => {
  return (
    <Badge
      color={`badge-light-${name === "Sold Out" ? "secondary" : "primary"}`}
      className={`badge-light-${name === "Sold Out" ? "secondary" : "primary"} px-4 fw-bold py-2 fs-7`}
    >
      {name}
    </Badge>
  );
};

const ProductListTableRating: React.FC<ProductListTableProduct> = ({ rate }) => {
  return <Rating initialValue={rate} size={17} />;
};

export const ProductListTableDataColumn = (
  handleDelete: (id: number) => void
): TableColumn<ProductListTableDataColumnType>[] => [
  {
    name: "Product Name",
    selector: (row) => `${row.name}`,
    cell: (row) => <ProductListTableProductName images={row.image} name={row.name} />,
    sortable: true,
    grow: 3,
  },
  {
    name: "SKU",
    selector: (row) => `${row.sku}`,
    sortable: true,
  },
  {
    name: "Category",
    selector: (row) => `${row.category}`,
    sortable: true,
  },
  {
    name: "Price",
    selector: (row) => `${row.price}`,
    sortable: true,
  },
  {
    name: "Qty",
    selector: (row) => `${row.quantity}`,
    sortable: true,
  },
  {
    name: "Status",
    selector: (row) => `${row.name}`,
    cell: (row) => <ProductListTableStatus name={row.status} />,
    sortable: true,
  },
  {
    name: "Rating",
    cell: (row) => <ProductListTableRating rate={row.rating} />,
  },
  {
    name: "Action",
    cell: (row) => <ProductListTableAction onDelete={() => handleDelete(row.id)} />,
  },
];

export const ProductSocialLinks = [
  {
    link: "https://www.facebook.com/",
    text: "facebook",
  },
  {
    link: "https://accounts.google.com/",
    text: "google-plus",
  },
  {
    link: "https://twitter.com/",
    text: "twitter",
  },
  {
    link: "https://www.instagram.com/",
    text: "instagram",
  },
  {
    link: "https://rss.app/",
    text: "rss",
  },
];

export const ProductBrandData = [
  {
    icon: <Truck />,
    text: "Free Shipping",
    span: "Free Shipping World Wide",
  },
  {
    icon: <Clock />,
    text: "24 X 7 Service",
    span: "Online Service For New Customer",
  },
  {
    icon: <Gift />,
    text: "Festival Offer",
    span: "New Online Special Festival",
  },
  {
    icon: <CreditCard />,
    text: "Online Payment",
    span: "Contrary To Popular Belief. ",
  },
];

export const ClothsDetailsData: string[] = ["Description", "Additional Info", "Write Review"];

export const ProductTableData = [
  ["Polyester", "Yellow", "XS", "Slim fit", "V-neck", "French"],
  ["Blend", "Black", "XL", "Regular fit", "Scoop neck", "Flat"],
  ["Cotton", "Blue", "S", "Relaxed", "Mandarin collar", "Exposed"],
  ["Polyester", "White", "M", "Slim Fit", "Spread collar", "Topstitching"],
];

export const RatingData = [
  { stars: 5, percent: 85 },
  { stars: 4, percent: 50 },
  { stars: 3, percent: 43 },
  { stars: 2, percent: 32 },
  { stars: 1, percent: 18 },
];

export const Reviews = [
  {
    id: 1,
    name: "Scarlet",
    product: "Smart Watch",
    img: "dashboard-11/user/1.jpg",
    rating: 5,
    date: "03 Feb, 2024",
    comment:
      "I adore this outfit! The print is stunning, and the fabric is incredibly smooth and flowing. It's ideal for a night out or summer weddings. Just be mindful that the straps are little adjustable, so you may need fashion tape for piece of mind if you're busty.",
  },
  {
    id: 2,
    name: "Arya",
    product: "Arm Chair",
    img: "dashboard-11/user/2.jpg",
    rating: 4,
    date: "24 May, 2024",
    comment:
      "This tee is a fantastic basic. For warmer days, the lightweight, breathable linen is ideal. You might want to go down if you like a more tailored look because the fit is a little boxy. All in all, this is a versatile shirt that I will wear often.",
  },
  {
    id: 3,
    name: "Kyro",
    product: "Study lamp",
    img: "dashboard-11/user/3.jpg",
    rating: 3,
    date: "30 Jun, 2024",
    comment:
      "What a letdown this jacket is. In person, the wash is more rigid and dark than it appears in the photo, which is retro and stylish. I got a medium, but it seems more like a small. The size is also incorrect. Returning it in disappointment.",
  },
  {
    id: 4,
    name: "Izabella",
    product: "Beauty Blender",
    img: "dashboard-11/user/8.jpg",
    rating: 4,
    date: "18 Dec, 2024",
    comment:
      "There is nothing but luxury about this jumper. It feels of excellent quality, and the cashmere is wonderfully warm and cuddly. It's a classic piece with a long lifespan. incredibly elegant and comfy, ideal for chilly days.",
  },
];
