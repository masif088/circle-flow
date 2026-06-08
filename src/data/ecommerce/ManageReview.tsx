import { ImagePath } from "@/constants";
import { ManageReviewType, RatingType, ReviewerTableProductNameType } from "@/types/ecommerceType";
import { ProductListTableProduct } from "@/types/products";
import SvgIcon from "@/utils/SvgIcon";
import Image from "next/image";
import Link from "next/link";
import { TableColumn } from "react-data-table-component";
import { Rating } from "react-simple-star-rating";
import { Badge } from "reactstrap";

export const ManageReviewData: ManageReviewType[] = [
  {
    id: 1,
    productImage: "dashboard-8/product-categories/laptop.png",
    productName: "Apple Desktop 2025",
    userImage: "user/3.png",
    userName: "Cameron Willia",
    userEmail: "cameron@gmail.com",
    rating: 4,
    review:
      "Thanks to the new M-series processor, which can handle even the most demanding programs without lag, the performance is lightning quick. The gorgeous Retina 6K display is ideal for creative work like graphic design and video editing because it produces fine details and bright colours. I also like how the design is simple and elegant, and it looks great on my desk.",
    date: "02 Feb, 2016",
    status: "Approve",
  },
  {
    id: 2,
    productImage: "dashboard-8/product-categories/dvd.png",
    productName: "DVD",
    userImage: "dashboard/user/12.jpg",
    userName: "Alexis Taylor",
    userEmail: "alexis@gmail.com",
    rating: 5,
    review:
      "This is DVD delivered on its promise of high-quality audio and visuals, which is why I bought it! Watching films or television shows at home is enjoyable because of the crisp, clear images and the engrossing sound. It's also very portable, light, and works with my old DVD player, which is fantastic.",
    date: "11 Mar, 2015",
    status: "Approve",
  },
  {
    id: 3,
    productImage: "product/accessories/03.png",
    productName: "Beauty Blender",
    userImage: "dashboard/user/11.jpg",
    userName: "Andrew Price",
    userEmail: "andrew@gmail.com",
    rating: 3,
    review:
      "Smoothies made with this blender are easy and quick to prepare. It is a fantastic vacation or work partner because it is small, light, and incredibly cleanable. However, it tends to become caught when it comes to frozen fruits or ice cubes. It is very effective and time-efficient for soft ingredients, such as protein drinks or fresh fruits.",
    date: "20 Nov, 2021",
    status: "Reject",
  },
  {
    id: 4,
    productImage: "dashboard-2/order/sub-product/25.png",
    productName: "Comfortable Chair",
    userImage: "user/6.jpg",
    userName: "Luke Mitchell",
    userEmail: "luke@gmail.com",
    rating: 3,
    review:
      "My back is supported and the tension is lessened because to the ergonomic design, which has proven invaluable for me working from home. Comfort and durability are well-balanced by the robust yet soft padding. It took a little while to assemble, but the finished product is well worth the effort. I heartily recommend this chair to anyone searching for a high-quality, reasonably priced one.",
    date: "25 Nov, 2022",
    status: "Reject",
  },
  {
    id: 5,
    productImage: "dashboard-8/shop-categories/mouse.png",
    productName: "Green Wireless Mouse",
    userImage: "dashboard/user/10.jpg",
    userName: "Emily Park",
    userEmail: "emily@gmail.com",
    rating: 3,
    review:
      "The Green Wireless Mouse is incredibly responsive, elegant, and small. Its flawless operation on nearly any surface, including glass, and its elegant appearance are two things I adore. It has an amazing battery life; I haven't needed to recharge it for weeks.",
    date: "15 Jan, 2016",
    status: "Approve",
  },
  {
    id: 6,
    productImage: "dashboard-8/shop-categories/camera.png",
    productName: "Camera",
    userImage: "dashboard/user/13.jpg",
    userName: "Olivia Gor",
    userEmail: "olivia@gmail.com",
    rating: 4,
    review:
      "Its sophisticated lens and sensor provide amazing image clarity, especially in low light. Because the autofocus is so quick, I can get every moment without any fuzz. I also adore how portable and lightweight it is, which makes travelling with it a breeze. For both novice and expert photographers, the touch screen interface is easy to use and provides a range of customisable options.",
    date: "02 Apr, 2024",
    status: "Approve",
  },
  {
    id: 7,
    productImage: "dashboard-2/order/sub-product/14.png",
    productName: "Pixel Shoes",
    userImage: "dashboard-11/user/5.jpg",
    userName: "Kathryn Roe",
    userEmail: "kathryn@gmail.com",
    rating: 4,
    review:
      "Pixel Shoes fulfilled my desire for a pair of shoes that are both fashionable and comfortable. The colour schemes are striking yet adaptable enough to go with a variety of ensembles, and the design is sleek and contemporary. They are ideal for all-day wear since they provide outstanding support. During lengthy treks, my feet will remain comfy because to the cushioning's smooth yet sturdy texture.",
    date: "26 Mar, 2022",
    status: "Reject",
  },
  {
    id: 8,
    productImage: "dashboard-2/order/sub-product/16.png",
    productName: "Leather Handbag",
    userImage: "user/10.jpg",
    userName: "Caleb Riv",
    userEmail: "caleb@gmail.com",
    rating: 4,
    review:
      "This leather purse has swiftly emerged as my preferred piece of gear for both business and leisure activities. The leather is of superb quality, feeling opulent to the touch and being both soft and resilient. Its roomy interior makes it easy to fit my phone, wallet, keys, and even a small tablet without feeling heavy.",
    date: "12 Feb, 2024",
    status: "Approve",
  },
  {
    id: 9,
    productImage: "email-template/3.png",
    productName: "Arm Chair",
    userImage: "dashboard-11/user/12.jpg",
    userName: "Andrew Baker",
    userEmail: "andrew@gmail.com",
    rating: 4,
    review:
      "The plush cushion feels wonderful for reading or relaxing, and it offers strong back support. It is quite comfy. The design is contemporary and goes well with the décor in my house. The cloth is comfortable and long-lasting, and I like the strong construction. But for more comfort, I do wish the armrests were a little broader. All things considered, it's a good chair for anyone searching for a chic and comfortable seating solution.",
    date: "08 Dec, 2018",
    status: "Approve",
  },
  {
    id: 10,
    productImage: "dashboard-8/product-categories/wireless-headphone.png",
    productName: "Wireless Ear Buds",
    userImage: "dashboard-11/user/3.jpg",
    userName: "Miranda Bailey",
    userEmail: "miranda@gmail.com",
    rating: 4,
    review:
      "I'm really pleased with the earbuds I purchased for my daily commute and flights. The noise cancellation is excellent; it virtually eliminates background noise and conversation. The audio quality is excellent, with crystal-clear vocals and a deep bass. Although the battery lasts me all day, I find that using them for extended periods of time causes some discomfort.",
    date: "21 Feb, 2024",
    status: "Approve",
  },
  {
    id: 11,
    productImage: "product/accessories/01.png",
    productName: "Pixel Grinder Jar",
    userImage: "dashboard-11/user/1.jpg",
    userName: "Thomas Tim",
    userEmail: "thomas@gmail.com",
    rating: 4,
    review:
      "The Pixel Grinder Jar has surpassed all of my expectations since I recently bought it! It fits my kitchen countertop nicely and has a clean, contemporary appearance. The smooth and effective grinding mechanism consistently produces a uniform texture. I mostly use it to grind spices, and it does a fantastic job of adding freshly ground flavours to any meal.",
    date: "19 May, 2015",
    status: "Approve",
  },
  {
    id: 12,
    productImage: "dashboard-8/product-categories/mouse.png",
    productName: "M185 Mouse",
    userImage: "dashboard-11/user/10.jpg",
    userName: "Marvin Bob",
    userEmail: "marvin@gmail.com",
    rating: 4,
    review:
      "Anyone looking for a dependable and reasonably priced wireless mouse should choose the M185 Mouse. Its ergonomic design makes it comfortable to handle, even for prolonged periods of time. Setup is quite easy—just put in the USB receiver and you're ready to go—and the wireless connection is reliable.",
    date: "03 Jan, 2019",
    status: "Reject",
  },
  {
    id: 13,
    productImage: "dashboard-8/product-categories/phone.png",
    productName: "Apple Iphone 13 pro",
    userImage: "dashboard-11/user/11.jpg",
    userName: "Russell Rose",
    userEmail: "russell@gmail.com",
    rating: 4,
    review:
      "The best smartphone I've ever had is without a doubt the Apple iPhone 13 Pro. With its Super Retina XDR OLED screen, the display is gorgeous, and the ProMotion function gives everything an exceptionally smooth appearance. I adore the 120Hz refresh rate since it makes the smartphone more snappy, especially while scrolling and playing games. The camera system is great.",
    date: "29 Dec, 2024",
    status: "Approve",
  },
  {
    id: 14,
    productImage: "dashboard-8/shop-categories/speaker.png",
    productName: "Wireless Speaker",
    userImage: "dashboard-11/user/4.jpg",
    userName: "Savannah Bell",
    userEmail: "savannah@gmail.com",
    rating: 3,
    review:
      "This wireless speaker has me completely smitten! Even at high volumes, the sound quality is superb, with deep bass and clean highs without distortion. Because it is waterproof and surprisingly loud for its small size, it is ideal for both inside and outdoor use.",
    date: "18 Mar, 2019",
    status: "Approve",
  },
  {
    id: 15,
    productImage: "dashboard-2/order/sub-product/15.png",
    productName: "Comfortable Sofa",
    userImage: "dashboard-11/user/2.jpg",
    userName: "Leslie Ape",
    userEmail: "leslie@gmail.com",
    rating: 3,
    review:
      "I'm really happy with the comfortable sofa I recently bought for my living room. It is ideal for relaxing after a long day because of the extraordinarily soft cushions. In addition to being opulent, the cloth is strong and resilient, withstanding regular use without deteriorating. The size of the sofa is ideal; it provides lots of room without taking up too much space.",
    date: "18 Mar, 2019",
    status: "Approve",
  },
  {
    id: 16,
    productImage: "dashboard-8/product-categories/headphone.png",
    productName: "Headphones",
    userImage: "dashboard-9/user/4.png",
    userName: "Darrell Alexa",
    userEmail: "darrell@gmail.com",
    rating: 3,
    review:
      "The sound quality is excellent, particularly the crisp highs and powerful bass. They fit tightly without coming off, even while I'm sprinting or jumping, and I use them frequently for my workouts. Impressively, the battery lasts for about ten hours between charges. Noise cancellation should be improved, though, as it has trouble totally blocking out loud outside sounds like traffic.",
    date: "20 Mar, 2024",
    status: "Approve",
  },
  {
    id: 17,
    productImage: "product/accessories/07.png",
    productName: "Wool Washing Machine",
    userImage: "dashboard-9/user/2.png",
    userName: "Gideon Quinn",
    userEmail: "gideon@gmail.com",
    rating: 5,
    review:
      "The way I take care of my delicate wool clothing has drastically changed since I started using the Wool Washing Machine a few months ago. It thoroughly cleans even the most delicate wool clothing and is gentler on materials than regular washers, preventing shrinkage or damage. To ensure the best care, the machine has several settings designed especially for various types of wool.",
    date: "28 May, 2020",
    status: "Approve",
  },
  {
    id: 18,
    productImage: "product/accessories/02.png",
    productName: "Golden Headphone",
    userImage: "dashboard/user/3.jpg",
    userName: "Bexley Nixon",
    userEmail: "bexley@gmail.com",
    rating: 5,
    review:
      "The first thing that caught my eye was the gorgeous gold finish, which distinguishes them from other headphones in my collection and adds an elegant touch. With its powerful bass and clear treble, the sound quality is superb and provides a well-rounded listening experience for all musical genres.",
    date: "17 Nov, 2023",
    status: "Approve",
  },
  {
    id: 19,
    productImage: "dashboard-8/shop-categories/phone.png",
    productName: "Apple Iphone 14 pro",
    userImage: "dashboard-9/user/1.png",
    userName: "Kyler Nunez",
    userEmail: "kyler@gmail.com",
    rating: 5,
    review:
      "The camera system is amazing; the ProRAW feature offers a great deal of editing versatility, and the new 48 MP primary sensor takes clear, colourful pictures in any setting. Considering this device's capabilities, the battery has held up well, lasting a whole day with heavy use. The price, which is on the upper end, is the main drawback, but considering all the features and performance you get, I think it's worth it.",
    date: "10 Aug, 2020",
    status: "Reject",
  },
  {
    id: 20,
    productImage: "product/accessories/06.png",
    productName: "Study Lamp",
    userImage: "dashboard/user/1.jpg",
    userName: "Kase Archer",
    userEmail: "kase@gmail.com",
    rating: 5,
    review:
      "My study sessions have changed as a result of the Study Lamp. Whether I require a powerful beam during long study sessions or a gentle glow in the evening, the brightness options are ideal for any time of day. The sleek, contemporary design is perfect for my desk and doesn't take up much room.",
    date: "12 Jun, 2022",
    status: "Approve",
  },
];

export const ProductListTableName: React.FC<ProductListTableProduct> = ({ images, name }) => {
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

export const ReviewerTableName: React.FC<ReviewerTableProductNameType> = ({ images, name, email }) => {
  return (
    <div className="common-f-start">
      <Image
        className="img-fluid"
        src={`${ImagePath}/${images}`}
        alt={images || "user"}
        width={40}
        height={40}
        unoptimized
      />
      <div className="user-details d-flex flex-column">
        <a href="#!">{name}</a>
        <p className="mb-0">{email}</p>
      </div>
    </div>
  );
};

export const RatingPart: React.FC<RatingType> = ({ rating, review }) => {
  return (
    <div className="d-flex flex-column">
      <div className="rating">
        <Rating initialValue={rating} size={15} readonly />
      </div>
      <div className="customer-review">
        <span>{review}</span>
      </div>
    </div>
  );
};

export const ReviewTableStatus: React.FC<ProductListTableProduct> = ({ name }) => {
  return (
    <Badge
      color={`badge-light-${name === "Approve" ? "success" : "danger"}`}
      className={`badge-light-${name === "Approve" ? "success" : "danger"} px-4 fw-bold py-2 fs-7`}
    >
      {name}
    </Badge>
  );
};

export const ReviewTableAction: React.FC<{ onDelete: () => void }> = ({ onDelete }) => {
  return (
    <Link className="square-danger trash-5" href="#!" onClick={onDelete} style={{ cursor: "pointer" }}>
      <SvgIcon iconId="trash1" />
    </Link>
  );
};

export const ManageReviewColumns = (handleDelete: (id: number) => void): TableColumn<ManageReviewType>[] => [
  {
    name: "Add Products",
    selector: (row: ManageReviewType) => `${row.productName}`,
    cell: (row) => <ProductListTableName images={row.productImage} name={row.productName} />,
    sortable: true,
    grow: 2,
  },
  {
    name: "Reviewer",
    selector: (row: ManageReviewType) => `${row.userName}`,
    cell: (row) => <ReviewerTableName images={row.userImage} name={row.userName} email={row.userEmail} />,
    sortable: true,
    grow: 2,
  },
  {
    name: "Review",
    selector: (row: ManageReviewType) => `${row.status}`,
    cell: (row: ManageReviewType) => <RatingPart rating={row.rating} review={row.review} />,
    sortable: true,
    grow: 5,
  },
  {
    name: "Date",
    selector: (row: ManageReviewType) => `${row.date}`,
    sortable: true,
  },
  {
    name: "Status",
    selector: (row: ManageReviewType) => `${row.status}`,
    cell: (row: ManageReviewType) => <ReviewTableStatus name={row.status} />,
    sortable: true,
  },
  {
    name: "Action",
    cell: (row: ManageReviewType) => <ReviewTableAction onDelete={() => handleDelete(row.id)} />,
  },
];
