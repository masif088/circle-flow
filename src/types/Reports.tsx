export type ProductsListType = {
  id: number;
  productImage: string;
  productName: string;
  sku: string;
  sold: number;
  price: string;
  rating: number;
};

export type SalesListType = {
  id: number;
  orderMonth: string;
  totalSales: number;
  averageOrderValue: number;
  totalOrders: number;
  growthPercentage: string;
};

export type SalesReturnType = {
  id: number;
  month: string;
  totalItems: number;
  ordered: number;
  returned: number;
  reasonReturn: string;
  totalReplace: number;
  totalReturn: string;
};

export type CustomerGroupType = {
  path?: string;
  label?: string;
  tooltip: string;
  color?: "primary" | "secondary" | "warning" | "danger" | "dark" | "info";
};

export type CustomerOrderType = {
  id: number;
  customerImage: string;
  customerName: string;
  customerEmail: string;
  customerGroup: CustomerGroupType[];
  noOrders: number;
  noProducts: number;
  total: string;
};

export type CustomerOrderNameProps = {
  image: string;
  name: string;
  email: string;
};

export type CustomerOrderGroupType = {
  group: CustomerGroupType[];
};
