import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData } from "@/data/bonusUi/Toasts";
import { useState } from "react";
import { Bell } from "react-feather";
import { Col, Toast, ToastBody, ToastHeader } from "reactstrap";
import StackingToastsLists from "./StackingToastsLists";

const StackingToasts = () => {
  const [open, setOpen] = useState(true);
  return (
    <Col md="6">
      <CommonCardWrapper heading={CardHeaderData.StackingToasts} bodyClass="toast-rtl">
        <div className="toast-container position-static">
          <Toast isOpen={open}>
            <ToastHeader toggle={() => setOpen(false)}>
              <Bell className="toast-icons toast-primary" />
              <strong className="me-auto">{"Cuba theme"}</strong>
              <small className="txt-danger">{"just now"}</small>
            </ToastHeader>
            <ToastBody className="toast-dark">{"Hello, I'm a web-designer."}</ToastBody>
          </Toast>
          <StackingToastsLists />
        </div>
      </CommonCardWrapper>
    </Col>
  );
};
export default StackingToasts;
