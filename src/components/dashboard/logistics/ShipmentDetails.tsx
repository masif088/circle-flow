import { ShipmentDetailsList } from "@/data/dashboard/Logistics";
import { Card, CardBody, CardHeader, Col } from "reactstrap";
import CommonDropdown from "../ecommerce/CommonDropdown";

const ShipmentDetails = () => {
  return (
    <Col xl="4" md="6">
      <Card>
        <CardHeader className="card-no-border">
          <div className="header-top">
            <h5>Shipment Details</h5>
            <div className="card-header-right-icon">
              <CommonDropdown />
            </div>
          </div>
        </CardHeader>
        <CardBody className="shipping-details pt-0">
          <div className="common-space">
            <p>
              Status : <span>Ongoing</span>
            </p>
            <p>
              Insurance : <span>10,000</span>
            </p>
          </div>
          <div className="simple-timeline">
            <ul>
              {ShipmentDetailsList.map((step, index) => (
                <li key={index}>
                  <div className="shipment-details">
                    <div className={`dots ${step.color}`}></div>
                    <div>
                      <div className={`line ${step.color}`}></div>
                      <p className="f-14 f-w-500">{step.title}</p>
                      {step.description && <p className="f-14 f-w-400 c-o-light">{step.description}</p>}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};

export default ShipmentDetails;
