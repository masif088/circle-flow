import { RatingOptionsData } from "@/data/ecommerce/Products";
import { Rating } from "react-simple-star-rating";
import { Label } from "reactstrap";

const RatingOptions = () => {
  return (
    <div className="product-filter">
      <h6 className="f-w-600">Rating</h6>
      <div className="checkbox-animated mt-0 product-rate">
        {RatingOptionsData.map((option) => (
          <div className="form-check" key={option.id}>
            <input className="checkbox_animated" id={option.id} type="checkbox" />
            <Label check htmlFor={option.id}>
              <span className="common-flex">
                <Rating initialValue={option.stars} size={18} readonly />
              </span>
              <span className="number">({option.stars} Star)</span>
            </Label>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RatingOptions;
