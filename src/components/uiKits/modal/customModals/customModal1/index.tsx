import { useState } from "react";
import { Button, Col } from "reactstrap";
import CommonThemeModalTitle from "../common/CommonThemeModalTitle";
import CustomModal1Body from "./CustomModal1Body";

const CustomModal1 = () => {
  const [modal, setModal] = useState(false);
  const toggle = () => setModal(!modal);

  return (
    <Col xl="4" md="6" className="custom-alert text-center">
      <div className="card-wrapper border rounded-3 h-100">
        <div className="cuba-demo-img">
          <CommonThemeModalTitle
            heading="Modal 1 -"
            subHeading="Profile Modal"
            text="Example of aria dashboard profile card."
          />
          <div className="overflow-hidden">
            <Button color="primary" className="mx-auto mt-3" onClick={toggle}>
              Click Out
            </Button>
          </div>
          <CustomModal1Body modal={modal} toggle={toggle} />
        </div>
      </div>
    </Col>
  );
};
export default CustomModal1;
