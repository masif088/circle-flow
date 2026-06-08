import { Href } from "@/constants";
import { useAppDispatch } from "@/redux/hooks";
import { addToCartData } from "@/redux/reducers/CartSlice";
import { HoverButtonsProp, ProductItemInterface } from "@/types/products";
import { useRouter } from "next/navigation";
import { Button } from "reactstrap";

export const HoverButtons: React.FC<HoverButtonsProp> = ({ item, setDataId, setOpenModal, quantity }) => {
  const router = useRouter();
  const dispatch = useAppDispatch();

  const AddToCarts = (item: ProductItemInterface, quantity: number) => {
    dispatch(addToCartData({ item, quantity }));
    router.push(`/ecommerce/cart`);
  };

  const onClickHandle = (i: ProductItemInterface) => {
    setOpenModal(true);
    setDataId(i.id);
  };

  return (
    <div className="product-hover">
      <ul>
        <li>
          <Button color="transparent" className="border-0" onClick={() => AddToCarts(item, quantity)}>
            <i className="icon-shopping-cart"></i>
          </Button>
        </li>
        <li>
          <Button color="transparent" className="border-0" onClick={() => onClickHandle(item)}>
            <i className="icon-eye"></i>
          </Button>
        </li>
        <li>
          <Button color="transparent" className="border-0" href={Href}>
            <i className="fa fa-code-compare fa-rotate-90"></i>
          </Button>
        </li>
      </ul>
    </div>
  );
};
