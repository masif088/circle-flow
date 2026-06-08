import CommonCardWrapper from "@/components/shared/CardWrapper";
import { AlertDataDark, AlertDataLight, CardHeaderData } from "@/data/uiKits/Alert";
import { useState } from "react";
import { Alert, Col, Row } from "reactstrap";

const OutlineDarkLightAlerts = () => {
  const [alertLight, setalertLight] = useState(AlertDataLight);
  const [alertDark, setalertDark] = useState(AlertDataDark);

  const handleDismissLight = (index: number) => {
    setalertLight((prev) => {
      const updated = [...prev];
      updated[index].open = false;
      return updated;
    });
  };

  const handleDismissDark = (index: number) => {
    setalertDark((prev) => {
      const updated = [...prev];
      updated[index].open = false;
      return updated;
    });
  };
  return (
    <Col sm="12">
      <CommonCardWrapper heading={CardHeaderData.OutlineDarkLightAlerts} bodyClass="outline-alerts">
        <Row className="gy-3">
          <Col xl="6">
            {alertLight.map((alert, idx) => (
              <Alert
                color="transparent"
                toggle={() => handleDismissLight(idx)}
                isOpen={alert.open}
                className={`txt-${alert.color} border-${alert.color} ${alert.customClasses || ""}`}
                key={idx}
              >
                {alert.icon}
                <p>
                  This
                  <b className={`txt-${alert.color}`}> &quot;{alert.messageParts}&quot; </b>
                  class has the ability to generate on its own alerts.
                </p>
              </Alert>
            ))}
          </Col>
          <Col xl="6">
            {alertDark.map((alert, idx) => (
              <Alert
                isOpen={alert.open}
                toggle={() => handleDismissDark(idx)}
                className={`txt-${alert.color} border-${alert.color} ${alert.customClasses || ""}`}
                color="transparent"
                key={idx}
              >
                {alert.icon}
                <p>
                  This
                  <b className={`txt-${alert.color}`}> &quot;{alert.messageParts}&quot; </b>
                  class can be used to create an alert like this one.
                </p>
              </Alert>
            ))}
          </Col>
        </Row>
      </CommonCardWrapper>
    </Col>
  );
};

export default OutlineDarkLightAlerts;
