import { Dispatch, SetStateAction } from "react";
import { CartType } from "./products";

export interface CategoryTableDataColumnType {
  id: number;
  image: string;
  name: string;
  category: string;
  status: string;
}

export interface CategoryTableProduct {
  images?: string;
  name?: string;
}

export interface SellerDataType {
  id: number;
  dataFilter: string;
  logo: string;
  title: string;
  subTitle: string;
  totalOrders: string;
  totalProducts: string;
  totalEarnings: string;
}

export interface StepperItem {
  id: number;
  stepNumber: number;
  title: string;
  className: string;
}

export interface StatItem {
  id: number;
  title: string;
  value: number;
  prefix?: string;
  bg: string;
  iconClass: string;
  icon: string;
}

export interface TopSellingProductsDataType {
  productImg: string;
  productTitle: string;
  category: string;
  price: string;
  orders: number;
  stock: number;
  totalAmount: string;
}

export interface RecentOrdersDataType {
  orderNumber: string;
  date: string;
  customersImg: string;
  customersName: string;
  amount: string;
  payment: string;
}

export interface AllProductsDataType {
  id: number;
  productImg: string;
  productTitle: string;
  category: string;
  price: string;
  status: string;
  rating: number;
}

export interface CustomerReviewType {
  id: number;
  userImg: string;
  userName: string;
  productName: string;
  rating: number;
  comment: string;
}

export interface OrderHistoryItem {
  orderNumber: string;
  orderDate: string;
  customerName: string;
  totalAmount: string;
  paymentStatus: "Failed" | "Pending" | "Completed";
  paymentMethod: "COD" | "Paypal" | "Bank Transfer" | "Credit Card";
}

export interface OrderProcessItem {
  id: number;
  title: string;
  isActive: boolean;
}

export interface ProductItem {
  id: number;
  image: string;
  alt: string;
  name: string;
  productLink: string;
  brand: string;
  color: string;
  price: number;
  quantity: number;
  total: number;
}

export interface OrderItem {
  id: number;
  name: string;
  dotColor: "purple" | "pink" | "orange" | "green";
  rate: string;
  quantity: number;
  total: string;
}

export interface ShoppingCartItem {
  id:number;
  productImg: string;
  productTitle: string;
  subProductTitle: string;
  color: string;
  discountPrice: number;
  price: number;
  quantity: number;
}

export interface PriceDetailsType{
  price:number;
  discountPrice:string;
}

export interface ShoppingCartItemNameType{
  images: string;
  name: string;
  colors: string[];
  subProductTitle:string;
}

export interface WishListProps{
  wishlist:CartType[],
}

export interface ManageReviewType {
  id: number;
  productName: string;
  productImage: string;
  userName: string;
  userEmail: string;
  userImage: string;
  rating: number;
  review: string;
  date: string;
  status: "Approve" | "Reject";
}

export interface ReviewerTableProductNameType {
  images?: string;
  name?: string;
  email?: string;
}

export interface RatingType{
  rating:number;
  review:string;
}

export interface CustomExpandableComponentProp {
  data: {
    id: number;
    productName: string;
    productImage: string;
    userName: string;
    userEmail: string;
    userImage: string;
    rating: number;
    review: string;
    date: string;
    status: "Approve" | "Reject";
  };
}

export interface FilterType{
  ratingFilter:string;
  statusFilter:string;
  setRatingFilter:Dispatch<SetStateAction<string>>;
  setStatusFilter:Dispatch<SetStateAction<string>>;
}