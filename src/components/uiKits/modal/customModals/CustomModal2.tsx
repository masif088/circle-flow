import CommonModal from "@/components/shared/CommonModal";
import { useState } from "react";
import { Button, Col } from "reactstrap";
import StaticModalForm from "../common/StaticModalForm";
import CommonThemeModalTitle from "./common/CommonThemeModalTitle";

const CustomModal2 = () => {
  const [modal, setModal] = useState(false);
  const toggle = () => setModal(!modal);
  const data = { isOpen: modal, center: true, toggler: toggle, bodyClass: "social-profile text-start dark-sign-up" };
  return (
    <Col xl="4" md="6" className="custom-alert text-center">
      <div className="card-wrapper border rounded-3 h-100">
        <div className="cuba-demo-img">
          <CommonThemeModalTitle heading="Modal 2 -" subHeading="Result Modal" text="Example of aria login form." />
          <div className="overflow-hidden">
            <Button color="primary" className="mx-auto mt-3" onClick={toggle}>
              Click Out
            </Button>
          </div>
          <CommonModal modalData={data}>
            <div className="modal-toggle-wrapper">
              <h5>Cuba Login</h5>
              <p className="f-light">Fill in your information below to continue.</p>
              <StaticModalForm toggle={toggle} />
            </div>
          </CommonModal>
        </div>
      </div>
    </Col>
  );
};
export default CustomModal2;
