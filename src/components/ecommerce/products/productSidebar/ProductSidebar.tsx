import { useAppSelector } from "@/redux/hooks";
import { Card, CardBody, Col } from "reactstrap";
import { FilterHeader } from "./FilterHeader";
import { Category } from "./category/Category";

const ProductSidebar = () => {
  const { isFilter } = useAppSelector((state) => state.filterData);

  return (
    <Col md="3" sm="6">
      <div className={`product-sidebar ${isFilter ? "open" : ""}`}>
        <div className="filter-section">
          <Card>
            <FilterHeader />
            <div className="left-filter z-3">
              <CardBody className="filter-cards-view animate-chk">
                <Category />
              </CardBody>
            </div>
          </Card>
        </div>
      </div>
    </Col>
  );
};
export default ProductSidebar;
