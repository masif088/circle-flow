import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData } from "@/data/uiKits/Alert";
import { useState } from "react";
import { Alert, Button, Col } from "reactstrap";

const AlertWithIcons = () => {
  const [check, setCheck] = useState(true);
  const [alert, setAlert] = useState(true);
  return (
    <Col sm="12" xl="6">
      <CommonCardWrapper heading={CardHeaderData.AlertWithIcons} bodyClass="dark-txt">
        <Alert color="transparent" isOpen={check} className="border-warning alert-dismissible p-0">
          <div className="alert-arrow bg-warning">
            <i className="icon-timer"></i>
          </div>
          <p>
            Your time Over after <strong className="txt-dark"> 5</strong> minute
          </p>
          <Button className="p-0 border-0 me-2 ms-auto" onClick={() => setCheck((pre) => !pre)}>
            <span className="bg-warning px-3 py-1">Check</span>
          </Button>
        </Alert>
        <Alert color="transparent" isOpen={alert} className="border-danger alert-dismissible p-0 mb-0">
          <div className="alert-arrow bg-danger">
            <i className="icon-heart"></i>
          </div>
          <p>
            Oh snap! Change a few things up <strong className="txt-dark"> Notification check</strong>
          </p>
          <Button className="p-0 border-0 me-2 ms-auto" onClick={() => setAlert((pre) => !pre)}>
            <span className="bg-danger text-white px-3 py-1">Alert</span>
          </Button>
        </Alert>
      </CommonCardWrapper>
    </Col>
  );
};
export default AlertWithIcons;
