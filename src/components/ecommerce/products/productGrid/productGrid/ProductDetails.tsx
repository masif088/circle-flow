import { useAppSelector } from "@/redux/hooks";
import { ProductDetailsProp } from "@/types/products";
import Link from "next/link";
import { Rating } from "react-simple-star-rating";

export const ProductDetails: React.FC<ProductDetailsProp> = ({ item }) => {
  const { symbol } = useAppSelector((state) => state.product);

  return (
    <div className="product-details">
      <Rating fillColor="#ffa800" initialValue={Math.random() * 5} size={17} />
      <Link href={`/ecommerce/products/product_details`}>
        <h4>{item.name}</h4>
      </Link>
      <p>{item.note}</p>
      <div className="product-price">
        {symbol}
        {item.price}
        <del className="f-w-700">
          {symbol}
          {item.discountPrice}
        </del>
      </div>
    </div>
  );
};
