import { OrderItem } from "@/types/ecommerceType";

export const InvoiceItemsTableStyles = [
  { color: "#4171cb", label: "Project", rate: "$4,000.00", qty: 1, total: "$4,000.00" },
  { color: "#FF3364", label: "Creative Design", rate: "$8,000.00", qty: 2, total: "$16,000.00" },
  { color: "#FFAE46", label: "Web Development", rate: "$2,000.00", qty: 2, total: "$4,000.00" },
  { color: "#54BA4A", label: "Graphics Design", rate: "$2,000.00", qty: 1, total: "$2,000.00" },
];

export const OrderItems: OrderItem[] = [
  {
    id: 1,
    name: "Project",
    dotColor: "purple",
    rate: "$4,000.00",
    quantity: 1,
    total: "$4,000.00",
  },
  {
    id: 2,
    name: "Creative Design",
    dotColor: "pink",
    rate: "$8,000.00",
    quantity: 2,
    total: "$16,000.00",
  },
  {
    id: 3,
    name: "Web Development",
    dotColor: "orange",
    rate: "$2,000.00",
    quantity: 2,
    total: "$4,000.00",
  },
  {
    id: 4,
    name: "Graphics Design",
    dotColor: "green",
    rate: "$2,000.00",
    quantity: 1,
    total: "$2,000.00",
  },
];

export const Products = [
  {
    id: 1,
    name: "Apple Desktop",
    code: "#XDG-6437",
    image: "laptop.png",
    quantity: 2,
    price: 100,
    unit: "Hour(s)",
    vat: 0,
  },
  {
    id: 2,
    name: "Smart Watch",
    code: "#XDG-6437",
    image: "watch.png",
    quantity: 1,
    price: 200,
    unit: "Hour(s)",
    vat: 0,
  },
  {
    id: 3,
    name: "Apple iphone 13 Pro",
    code: "#XDG-6437",
    image: "phone.png",
    quantity: 1,
    price: 10000,
    unit: "Hour(s)",
    vat: 0,
  },
  {
    id: 4,
    name: "Wireless Headphone",
    code: "#XDG-6437",
    image: "headphone.png",
    quantity: 2,
    price: 8000,
    unit: "Hour(s)",
    vat: 0,
  },
];

export const InvoiceItems = [
  {
    id: 1,
    name: "HTML Admin template",
    license: "Regular License",
    qty: 2,
    price: 35,
    indicator: "purple-indicator",
  },
  {
    id: 2,
    name: "React Admin template",
    license: "Regular License",
    qty: 1,
    price: 25,
    indicator: "orange-indicator",
  },
  {
    id: 3,
    name: "Laravel Admin template",
    license: "Regular License",
    qty: 2,
    price: 30,
    indicator: "green-indicator",
  },
  {
    id: 4,
    name: "Vuejs Admin template",
    license: "Regular License",
    qty: 3,
    price: 20,
    indicator: "pink-indicator",
  },
];

export const InvoiceServices = [
  {
    id: 1,
    title: "Proposal & Brochure Design",
    license: "Regular License",
    price: 300,
    qty: 1,
  },
  {
    id: 2,
    title: "Web design and development",
    license: "Regular License",
    price: 400,
    qty: 2,
  },
  {
    id: 3,
    title: "Logo & Brand design",
    license: "Regular License",
    price: 240,
    qty: 2,
  },
  {
    id: 4,
    title: "Stationary Design",
    license: "Regular License",
    price: 100,
    qty: 1,
  },
];

export const Invoice5Items = [
  { id: 1, title: "Proposal & Brochure Design", license: "Regular License", price: 300, qty: 1 },
  { id: 2, title: "Web design and development", license: "Regular License", price: 400, qty: 2 },
  { id: 3, title: "Logo & Brand design", license: "Regular License", price: 240, qty: 2 },
  { id: 4, title: "Stationary Design", license: "Regular License", price: 100, qty: 1 },
];

export const Invoice6Items = [
  {
    id: 1,
    name: "Red Shirt",
    description: "Wild West - Red Cotton Blend Regular Fit Men's Formal Shirt.",
    hours: 5,
    rate: 75,
  },
  {
    id: 2,
    name: "Flower Dress",
    description: "Skyblue Flower Printed Sleevless Strappy Dress.",
    hours: 3,
    rate: 75,
  },
  {
    id: 3,
    name: "Red Skirt",
    description: "R L F - Red Cotton Blend Women's A-Line Skirt.",
    hours: 10,
    rate: 75,
  },
  {
    id: 4,
    name: "Brown Dress",
    description: "Aask - Brown Polyester Blend Women's Fit & Flare Dress.",
    hours: 10,
    rate: 75,
  },
];
