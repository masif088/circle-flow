import CommonCardWrapper from "@/components/shared/CardWrapper";
import { ImagePath } from "@/constants";
import { CardHeaderData } from "@/data/bonusUi/Toasts";
import Image from "next/image";
import { useState } from "react";
import { Col, Toast, ToastBody, ToastHeader } from "reactstrap";

const DefaultToast = () => {
  const [open, setOpen] = useState(true);
  return (
    <Col md="6">
      <CommonCardWrapper heading={CardHeaderData.DefaultToast} bodyClass="toast-rtl">
        <Toast className="default-show-toast" isOpen={open}>
          <ToastHeader className="toast-img" toggle={() => setOpen(false)}>
            <Image className="rounded me-2" src={`${ImagePath}/dashboard-5/profile.png`} alt="profile" width={100} height={100} unoptimized />
            <strong className="me-auto">{"Cuba Theme"}</strong>
            <small className="d-sm-block d-none">{"10 min ago"}</small>
          </ToastHeader>
          <ToastBody className="toast-dark">
            <strong className="txt-success">{"Well done!"}</strong> {"You successfully read this important message."}
          </ToastBody>
        </Toast>
      </CommonCardWrapper>
    </Col>
  );
};
export default DefaultToast;
