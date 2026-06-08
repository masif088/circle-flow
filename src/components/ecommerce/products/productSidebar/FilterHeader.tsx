import { Filters } from "@/constants";
import { useAppDispatch } from "@/redux/hooks";
import { setSideBarOn } from "@/redux/reducers/FilterSlice";
import { CardHeader } from "reactstrap";

export const FilterHeader = () => {
  const dispatch = useAppDispatch();

  return (
    <CardHeader>
      <h6 className="mb-0 f-w-500">
        {Filters}
        <span className="pull-right" onClick={() => dispatch(setSideBarOn())}>
          <i className="fa fa-chevron-down toggle-data fs-6"></i>
        </span>
      </h6>
    </CardHeader>
  );
};
