import CommonCardWrapper from "@/components/shared/CardWrapper";
import { AlertData, CardHeaderData } from "@/data/uiKits/Alert";
import { useState } from "react";
import { Alert, Col } from "reactstrap";

const LeftBorderAlert = () => {
  const [data, setData] = useState(AlertData);

  const removeAlert = (id: number) => {
    setData((pre) => pre.filter((item) => item.id !== id));
  };

  return (
    <Col xl="6">
      <CommonCardWrapper heading={CardHeaderData.LeftBorderAlert} bodyClass="live-dark dark-alert-msg">
        {data.map((alert, index) => (
          <Alert
            color={alert.color}
            fade
            className={`light txt-${alert.color} ${alert.borderClass}`}
            toggle={() => removeAlert(alert.id)}
            key={index}
          >
            {alert.icon}
            <p>{alert.message}</p>
          </Alert>
        ))}
      </CommonCardWrapper>
    </Col>
  );
};

export default LeftBorderAlert;
