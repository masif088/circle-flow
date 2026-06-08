import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData } from "@/data/bonusUi/Toasts";
import { useState } from "react";
import { CloseButton, Col, Toast, ToastBody } from "reactstrap";

const ColorsScheme = () => {
  const [open, setOpen] = useState(true);
  const toggle = () => setOpen(!open);
  return (
    <Col md="6">
      <CommonCardWrapper heading={CardHeaderData.ColorsScheme} bodyClass="toast-rtl">
        <Toast fade className="default-show-toast align-items-center text-light border-0 bg-warning" isOpen={open}>
          <div className="d-flex justify-content-between">
            <ToastBody>{"Your time over after 5 minute."}</ToastBody>
            <CloseButton variant="white" className="me-2 m-auto" onClick={toggle} />
          </div>
        </Toast>
      </CommonCardWrapper>
    </Col>
  );
};
export default ColorsScheme;
