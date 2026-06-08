export interface AddProductDetailsType {
  productSku?: string;
  productTitle?: string;
}

export interface CreateNewCategoryType{
  modal:boolean;
  toggle:()=>void;
}

export interface CategoryFormInputs {
  categoryName: string;
  slug: string;
  parentCategory: string;
  categoryType: string;
  categoryStatus: string;
  description: string;
  metaTitle: string;
  metaKeywords: string;
  metaDescription: string;
}

export interface FooterProps{
  previousId:number;
  nextId:number;
  activeCallBack:((tab:number)=>void) | undefined;
}

export interface AdditionalOptionsProps {
  activeCallBack?: (tab: number) => void;
  differentId?: boolean;
  additionalActiveCallBack?:(tab: number) => void;
}

interface VariantsInterface {
  color: string;
  images: string;
}

export interface ProductItemInterface {
  id: number;
  image: string;
  name: string;
  note: string;
  description: string;
  discountPrice: string;
  status: string;
  price: number;
  stock: string;
  review: string;
  category: string;
  colors: string[];
  size: string[];
  tags: string[];
  variants: VariantsInterface[];
  ribbonClassName?: string;
  rating: number;
}

export interface ProductSliceProp {
  filterToggle: boolean;
  productItem: ProductItemInterface[];
  symbol: string;
}

interface VariantsType {
  color: string;
  images: string;
}

export interface CartType {
  variants: VariantsType[];
  total?: number;
  sum?: number;
  id: number;
  image: string;
  name: string;
  note: string;
  description: string;
  discountPrice: string;
  price: number;
  status: string;
  ribbonClassName?: string;
  stock: string;
  review: string;
  rating: number;
  category: string;
  colors: string[];
  size: string[];
  tags: string[];
}

interface ValueInterface {
  min: number;
  max: number;
}
export interface FilterInterface {
  color: string;
  searchBy: string;
  value: ValueInterface;
  sortBy: string;
  category: string[];
  brand: string[];
}

export interface HoverButtonsProp {
  item: ProductItemInterface;
  setDataId: (id: number) => void;
  setOpenModal: (key: boolean) => void;
  quantity: number;
  setQuantity: (key: number) => void;
}

export interface ProductDetailsProp {
  item: ProductItemInterface;
}

export interface ProductModalInterfaceType {
  value: boolean;
  setOpenModal: (value: boolean) => void;
  dataId: undefined | number;
  quantity: number;
  setQuantity: (key: number) => void;
}

export interface ModalProductDetailsProp {
  singleProduct: ProductItemInterface;
}

export interface ModalQuantityProp {
  quantity: number;
  setQuantity: (key: number) => void;
}

export interface ModalButtonsProp {
  singleProduct: ProductItemInterface;
  quantity: number;
}

interface CommonProductSlideData {
  rowClass?: string;
  image: string;
  title: string;
  text: string;
}

export interface CommonProductSlideProp {
  data: CommonProductSlideData;
}

export interface ProductListTableProduct {
  images?: string;
  name?: string;
  rate?: number;
}

export interface ProductListTableDataColumnType {
  id: number;
  image: string;
  name: string;
  sku: string;
  category: string;
  price: number;
  quantity: number;
  status: "Sold Out" | "In Stock";
  rating: number;
}

export interface ReviewProductModalType{
  name:string;
  review:string;
}

export interface CartSliceProp {
  cart: CartType[];
  tax: number;
}
