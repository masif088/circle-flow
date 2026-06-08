import { Card, CardBody, Col } from "reactstrap";
import { ShippingDetails } from "./ShippingDetails";

const Categories = () => {
  return (
    <Col xxl="3" md="6" className="box-col-6">
      <Card>
        <CardBody>
          <div className="filter-block">
            <h5>Categories</h5>
            <ul>
              <li>Bags</li>
              <li>Footwear</li>
              <li>Watches</li>
              <li>Jewelry </li>
              <li>Perfume</li>
              <li>Swimwear</li>
              <li>Pets</li>
              <li>Books </li>
              <li>Electronic</li>
            </ul>
          </div>
        </CardBody>
      </Card>
      <ShippingDetails />
    </Col>
  );
};

export default Categories;
