import { Href } from "@/constants";
import { PricingPlans } from "@/data/Pricing";
import { Button, Card, CardBody, Col, Row } from "reactstrap";
import CommonCardHeader from "../shared/CommonCardHeader";

const BecomeMember = () => {
  return (
    <Card>
      <CommonCardHeader title="Become a member" />
      <CardBody>
        <Row className="g-3 pricing-block">
          {PricingPlans.map((plan, index) => (
            <Col lg="3" sm="6" key={index}>
              <div className="pricingtable">
                <div className="pricingtable-header">
                  <h3 className="title">{plan.title}</h3>
                </div>
                <div className="price-value">
                  <span className="currency">$</span>
                  <span className="amount">{plan.price}</span>
                  <span className="duration">/mo</span>
                </div>
                <ul className="pricing-content">
                  {plan.features.map((feature, i) => (
                    <li key={i}>{feature}</li>
                  ))}
                </ul>
                <div className="pricingtable-signup">
                  <Button color="primary" size="lg" href={Href}>
                    Sign Up
                  </Button>
                </div>
              </div>
            </Col>
          ))}
        </Row>
      </CardBody>
    </Card>
  );
};
export default BecomeMember;
