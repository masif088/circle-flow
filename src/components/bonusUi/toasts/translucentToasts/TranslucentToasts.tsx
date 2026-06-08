import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData } from "@/data/bonusUi/Toasts";
import { useState } from "react";
import { Disc } from "react-feather";
import { Col, Toast, ToastBody, ToastHeader } from "reactstrap";
import TranslucentToastsList from "./TranslucentToastsList";

const TranslucentToasts = () => {
  const [open, setOpen] = useState(true);
  return (
    <Col md="6">
      <CommonCardWrapper heading={CardHeaderData.TranslucentToasts} bodyClass="toast-rtl bg-dark">
        <div className="toast-container">
          <Toast isOpen={open}>
            <ToastHeader toggle={() => setOpen(false)}>
              <Disc className="toast-icons toast-info" />
              <strong className="me-auto">{"Cuba theme"}</strong>
              <small className="text-muted d-sm-block d-none">{"11 mins ago"}</small>
            </ToastHeader>
            <ToastBody className="toast-dark">{"Hello, I'm a web-designer."}</ToastBody>
          </Toast>
          <TranslucentToastsList />
        </div>
      </CommonCardWrapper>
    </Col>
  );
};
export default TranslucentToasts;
