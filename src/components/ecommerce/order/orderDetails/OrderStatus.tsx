import { ProcessSteps } from "@/data/ecommerce/Order";
import { Card, CardBody, CardHeader, Col } from "reactstrap";

const OrderStatus = () => {
  return (
    <Col xs="12">
      <Card>
        <CardHeader>
          <h5>Order Status</h5>
        </CardHeader>
        <CardBody className="track-order-details">
          <h6 id="order-status-timeline">
            <div className="status-bar progress step-three"></div>
            <div className="main-status-line">
              <ul>
                {ProcessSteps.map((step) => (
                  <li key={step.id}>
                    <div className={`order-process ${step.isActive ? "active" : ""}`}>
                      <span>{step.id}</span>
                    </div>
                    <h6>{step.title}</h6>
                  </li>
                ))}
              </ul>
            </div>
          </h6>
        </CardBody>
      </Card>
    </Col>
  );
};

export default OrderStatus;
