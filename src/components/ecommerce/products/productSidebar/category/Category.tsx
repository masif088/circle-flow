import GenderFilter from "./GenderFilter";
import BrandFilter from "./BrandFilter";
import ColorsFilter from "./ColorsFilter";
import RangeSlider from "./RangeSlider";
import Discount from "./Discount";
import RatingOptions from "./Rating";

export const Category = () => {
  return (
    <>
      <div className="product-filter">
        <h6 className="f-w-600 mb-2">{"Categorys"}</h6>
        <GenderFilter />
      </div>
      <BrandFilter />
      <ColorsFilter />
      <div className="product-filter pb-4 product-range">
        <h6 className="f-w-600 mb-2">{"Price"}</h6>
        <RangeSlider />
      </div>
      <Discount />
      <RatingOptions />
    </>
  );
};
