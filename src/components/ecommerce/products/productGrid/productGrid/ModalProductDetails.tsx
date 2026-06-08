import { useAppSelector } from "@/redux/hooks";
import { ModalProductDetailsProp } from "@/types/products";
import { Button } from "reactstrap";

export const ModalProductDetails: React.FC<ModalProductDetailsProp> = ({ singleProduct }) => {
  const ProductSizeArray: string[] = ["M", "L", "Xl"];

  const { symbol } = useAppSelector((state) => state.product);
  return (
    <>
      <a>{singleProduct.category}</a>
      <div className="product-price">
        {symbol}
        {singleProduct.price}
        <del>
          {symbol}
          {singleProduct.discountPrice}
        </del>
      </div>
      <div className="product-view">
        <h6 className="f-w-500">{"Product Details"}</h6>
        <p className="mb-0">{singleProduct.description}</p>
      </div>
      <div className="product-size mt-2 mb-3">
        <ul className="common-flex">
          {ProductSizeArray.map((items, i) => (
            <li key={i}>
              <Button color="primary" className="p-3 pt-2 pb-2">
                {items}
              </Button>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};
