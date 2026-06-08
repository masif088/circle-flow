import { useCallback, useState } from "react";
import { Card, CardBody, Col, Row } from "reactstrap";
import BusinessNavComponent from "./BusinessNavComponent";
import BusinessTabContent from "./businessTabContent";
import { WizardProps } from "@/types/forms";
import CommonCardHeader from "@/components/shared/CommonCardHeader";

const BusinessWizard: React.FC<WizardProps> = ({ title, divClass, navColClass, tabColClass }) => {
  const [steps, setSteps] = useState(1);
  const activeCallBack = useCallback((tab: number) => setSteps(tab), []);
  return (
    <Col sm="12">
      <Card>
        <CommonCardHeader title={title} />
        <CardBody>
          <div className={`horizontal-wizard-wrapper vertical-variations ${divClass ? divClass : ""}`}>
            <Row className="g-3">
              <div className={`main-horizontal-header ${navColClass}`}>
                <BusinessNavComponent activeCallBack={activeCallBack} steps={steps} />
              </div>
              <div className={tabColClass}>
                <BusinessTabContent steps={steps} activeCallBack={activeCallBack} />
              </div>
            </Row>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};
export default BusinessWizard;
