import { useAppDispatch } from "@/redux/hooks";
import { filterSortBy } from "@/redux/reducers/FilterSlice";
import { ChangeEvent } from "react";
import { Col, Input } from "reactstrap";

export const Sorting = () => {
  const ProductShown: string = "Showing Products 1 - 24 Of 200 Results";
  const dispatch = useAppDispatch();

  const filterSort = (event: ChangeEvent<HTMLInputElement>) => {
    dispatch(filterSortBy(event.target.value));
  };

  return (
    <Col md="6" className="text-sm-end">
      <span className="f-w-600 m-r-5">{ProductShown}</span>
      <div className="select2-drpdwn-product select-options d-inline-block" onChange={filterSort}>
        <Input type="select" className="form-control btn-square shadow-none" name="select">
          <option value="Featured">{"Featured"}</option>
          <option value="LowestPrices">{"Lowest Prices"}</option>
          <option value="HighestPrices">{"Highest Prices"}</option>
        </Input>
      </div>
    </Col>
  );
};
