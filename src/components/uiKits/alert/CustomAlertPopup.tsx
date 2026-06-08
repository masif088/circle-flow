import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData } from "@/data/uiKits/Alert";
import SvgIcon from "@/utils/SvgIcon";
import { useState } from "react";
import { Alert, Button, Col } from "reactstrap";

const CustomAlertPopup = () => {
  const [active, setActive] = useState(true);
  return (
    <Col xl="6">
      <CommonCardWrapper heading={CardHeaderData.CustomAlertPopup}>
        <div className="alert-box">
          <Alert
            color="transparent"
            className="justify-content-center p-0"
            isOpen={active}
            toggle={() => setActive(false)}
          >
            <div className="alert-body">
              <SvgIcon iconId="alert-popup" />
              <h6 className="mb-1">A Crucial Update is Now Available</h6>
              <p>For improved security and functionality, install the most recent version right away.</p>
              <div className="button-box">
                <Button color="light">Later</Button>
                <Button color="warning">Right Now</Button>
              </div>
            </div>
          </Alert>
        </div>
      </CommonCardWrapper>
    </Col>
  );
};
export default CustomAlertPopup;
