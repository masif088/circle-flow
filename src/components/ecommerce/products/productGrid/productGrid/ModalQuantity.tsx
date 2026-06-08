import { ModalQuantityProp } from "@/types/products";
import { ChangeEvent } from "react";
import { Button, Input } from "reactstrap";

export const ModalQuantity: React.FC<ModalQuantityProp> = ({ quantity, setQuantity }) => {
  const minusQty = () => quantity > 1 && setQuantity(quantity - 1);
  const plusQty = () => quantity >= 1 && setQuantity(quantity + 1);
  const changeQty = (e: ChangeEvent<HTMLInputElement>) => setQuantity(parseInt(e.target.value));

  return (
    <>
      <h6 className="f-w-500">{"Quantity"}</h6>
      <div className="touchspin-wrapper justify-content-start pb-3">
        <Button color="primary" className="decrement-touchspin btn-touchspin touchspin-primary p-2" onClick={minusQty}>
          <i className="fa fa-minus"> </i>
        </Button>
        <Input
          className="input-touchspin spin-outline-primary"
          type="number"
          value={quantity}
          onChange={(e) => changeQty(e)}
          readOnly
        />
        <Button color="primary" className="increment-touchspin btn-touchspin touchspin-primary p-2" onClick={plusQty}>
          <i className="fa fa-plus"></i>
        </Button>
      </div>
    </>
  );
};
