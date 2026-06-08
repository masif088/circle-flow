import { Href } from "@/constants";
import { PricingData } from "@/data/Pricing";
import { Button, Card, CardBody, Col, Row } from "reactstrap";
import CommonCardHeader from "../shared/CommonCardHeader";

const SimplePricingCard = () => {
  return (
    <Card>
      <CommonCardHeader title="Simple Pricing Card" />
      <CardBody className="pricing-content">
        <Row className="g-sm-4 g-3">
          {PricingData.map((plan, index) => (
            <Col xxl="3" sm="6" className="box-col-6" key={index}>
              <Card className="text-center pricing-simple h-100">
                <CardBody>
                  <h4>{plan.title}</h4>
                  <h5>${plan.price}</h5>
                  <ul className="pricing-content">
                    {plan.features.map((feature, i) => (
                      <li key={i}>
                        <i className="fa fa-circle-check"></i> {feature}
                      </li>
                    ))}
                  </ul>
                </CardBody>
                <Button color="primary" size="lg" block href={Href}>
                  Purchase
                </Button>
              </Card>
            </Col>
          ))}
        </Row>
      </CardBody>
    </Card>
  );
};
export default SimplePricingCard;
