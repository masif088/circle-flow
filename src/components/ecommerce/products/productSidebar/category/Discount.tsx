import { DiscountRanges } from "@/data/ecommerce/Products";
import { Input, Label } from "reactstrap";

const Discount = () => {
  return (
    <div className="product-filter">
      <h6 className="f-w-600">Discount</h6>
      <div className="checkbox-animated mt-0">
        {DiscountRanges.map((option) => (
          <div className="form-check" key={option.id}>
            <Input className="checkbox_animated ms-auto" id={option.id} type="checkbox" />
            <Label check htmlFor={option.id}>
              <span className="name">{option.name}</span>
              <span className="number">({option.number})</span>
            </Label>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Discount;
