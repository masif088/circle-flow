import { useAppDispatch } from "@/redux/hooks";
import { addToCartData } from "@/redux/reducers/CartSlice";
import { ModalButtonsProp, ProductItemInterface } from "@/types/products";
import Link from "next/link";
import { useRouter } from "next/navigation";

export const ModalButtons: React.FC<ModalButtonsProp> = ({ singleProduct, quantity }) => {
  const router = useRouter();
  const dispatch = useAppDispatch();

  const AddToCarts = (item: ProductItemInterface) => {
    dispatch(addToCartData({ item, quantity }));
    router.push(`/ecommerce/cart`);
  };

  return (
    <div className="addcart-btn">
      <Link
        href={`/ecommerce/cart`}
        className="btn btn-primary text-white me-2"
        onClick={() => AddToCarts(singleProduct)}
      >
        {"Add to Cart"}
      </Link>
      <Link href={`/ecommerce/product-page`} className="btn btn-primary text-white">
        {"View Details"}
      </Link>
    </div>
  );
};
