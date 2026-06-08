import { useAppDispatch } from "@/redux/hooks";
import { filterSearchBy } from "@/redux/reducers/FilterSlice";
import { Col, Form, FormGroup, Input } from "reactstrap";

export const SearchBox = () => {
  const dispatch = useAppDispatch();

  return (
    <Col md="9" sm="12">
      <Form>
        <FormGroup className="form-group m-0">
          <Input
            type="search"
            placeholder={"Search"}
            onChange={(e) => dispatch(filterSearchBy(e.target.value))}
          />
          <i className="fa fa-search"></i>
        </FormGroup>
      </Form>
    </Col>
  );
};
