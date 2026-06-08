import CommonCardHeader from "@/components/shared/CommonCardHeader";
import { ShippingFormTitle } from "@/constants";
import { ShippingFormSubtitle } from "@/data/forms/FormLayout";
import { useCallback, useState } from "react";
import { Card, CardBody, Col, Row, TabContent, TabPane } from "reactstrap";
import FinishForm from "../../common/FinishForm";
import BillingForm from "./BillingForm";
import CurrentCart from "./CurrentCart";
import PaymentForm from "./paymentForm";
import ShippingFormContent from "./shippingFormContent";
import ShippingFormNav from "./ShippingFormNav";

const ShippingForm = () => {
  const [steps, setSteps] = useState(1);
  const activeCallBack = useCallback((tab: number) => setSteps(tab), []);
  return (
    <Col md="12">
      <Card>
        <CommonCardHeader title={ShippingFormTitle} span={ShippingFormSubtitle} />
        <CardBody>
          <Row>
            <Col xs="12">
              <Row className="shipping-form g-5">
                <Col xl="8" className="shipping-border checkout-cart">
                  <ShippingFormNav activeCallBack={activeCallBack} steps={steps} />
                  <TabContent className="dark-field shipping-content shipping-wizard basic-wizard" activeTab={steps}>
                    <TabPane tabId={1}>
                      <BillingForm activeCallBack={activeCallBack} />
                    </TabPane>
                    <TabPane tabId={2} className="shipping-wizard">
                      <ShippingFormContent activeCallBack={activeCallBack} />
                    </TabPane>
                    <TabPane tabId={3} className="shipping-wizard">
                      <PaymentForm activeCallBack={activeCallBack} />
                    </TabPane>
                    <TabPane tabId={4} className="shipping-wizard finish-wizard1">
                      <FinishForm path="forms/delivery.png" svg={true} />
                    </TabPane>
                  </TabContent>
                </Col>
                <CurrentCart />
              </Row>
            </Col>
          </Row>
        </CardBody>
      </Card>
    </Col>
  );
};
export default ShippingForm;
