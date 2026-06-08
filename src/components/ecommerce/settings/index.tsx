import { useCallback, useState } from "react";
import { Button, Card, CardBody, CardHeader, Col, Row, TabContent, TabPane } from "reactstrap";
import Activation from "./Activation";
import General from "./General";
import Refund from "./Refund";
import SellerCommissions from "./SellerCommissions";
import Sidebar from "./Sidebar";
import WalletPoints from "./WalletPoints";
import Analytics from "./analytics";
import Delivery from "./delivery";
import PaymentMethod from "./paymentMethod";

const Settings = () => {
  const [steps, setSteps] = useState(1);
  const activeCallBack = useCallback((tab: number) => setSteps(tab), []);

  return (
    <Col xs="12">
      <Card>
        <CardHeader>
          <h5>E-commerce Settings</h5>
        </CardHeader>
        <CardBody>
          <Row className="g-lg-3 g-4">
            <Col lg="3" xs="12">
              <Sidebar activeCallBack={activeCallBack} steps={steps} />
            </Col>
            <Col lg="9" xs="12">
              <TabContent activeTab={steps}>
                <TabPane tabId={1}>
                  <General />
                </TabPane>
                <TabPane tabId={2}>
                  <Activation />
                </TabPane>
                <TabPane tabId={3}>
                  <WalletPoints />
                </TabPane>
                <TabPane tabId={4}>
                  <SellerCommissions />
                </TabPane>
                <TabPane tabId={5}>
                  <Refund />
                </TabPane>
                <TabPane tabId={6}>
                  <Delivery />
                </TabPane>
                <TabPane tabId={7}>
                  <PaymentMethod />
                </TabPane>
                <TabPane tabId={8}>
                  <Analytics />
                </TabPane>
              </TabContent>
            </Col>
          </Row>
          <Button color="primary" className="ms-auto d-block">
            Save
          </Button>
        </CardBody>
      </Card>
    </Col>
  );
};

export default Settings;
