import { Card, CardBody, CardHeader, Col } from "reactstrap";

const CustomerDetails = () => {
  return (
    <Col xs="12">
      <Card>
        <CardHeader className="card-no-border">
          <div className="header-top">
            <h5>Customer Details</h5>
          </div>
        </CardHeader>
        <CardBody className="pt-0">
          <ul className="customer-details">
            <li>
              <h6>Name </h6>
              <span>Lucy Fisher</span>
            </li>
            <li>
              <h6>Email Address:</h6>
              <span>lucy.fisher@example.com</span>
            </li>
            <li>
              <h6>Billing Address:</h6>
              <span>12B, Pine Valley Road, Seattle, Washington, United States 98101</span>
            </li>
            <li>
              <h6>Shipping Address:</h6>
              <span>12B, Pine Valley Road, Seattle, Washington, United States 98101</span>
            </li>
            <li>
              <h6>Delivery Slot:</h6>
              <span>Standard Delivery&verbar;Approx 5 to 7 Days</span>
            </li>
            <li>
              <h6>Payment Mode:</h6>
              <span>COD</span>
            </li>
          </ul>
        </CardBody>
      </Card>
    </Col>
  );
};

export default CustomerDetails;
