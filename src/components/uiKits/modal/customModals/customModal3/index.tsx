import { useState } from "react";
import { Button, Col } from "reactstrap";
import CommonThemeModalTitle from "../common/CommonThemeModalTitle";
import CustomModal3Body from "./CustomModal3Body";

const CustomModal3 = () => {
  const [modal, setModal] = useState(false);
  const toggle = () => setModal(!modal);
  return (
    <Col xl="4" md="6" className="custom-alert text-center">
      <div className="card-wrapper border rounded-3 h-100">
        <div className="cuba-demo-img">
          <CommonThemeModalTitle
            heading="Modal 3 -"
            subHeading="Balance Modal"
            text="Example of aria dashboard balance card."
          />
          <div className="overflow-hidden balance-modal">
            <Button color="primary" className="mx-auto mt-3" onClick={toggle}>
              Click Out
            </Button>
          </div>
          <CustomModal3Body modal={modal} toggle={toggle} />
        </div>
      </div>
    </Col>
  );
};
export default CustomModal3;
