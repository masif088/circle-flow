import CommonCardWrapper from "@/components/shared/CardWrapper";
import { ImagePath } from "@/constants";
import { CardHeaderData } from "@/data/bonusUi/Toasts";
import Image from "next/image";
import { useState } from "react";
import { Col, Toast, ToastHeader } from "reactstrap";
import UniqueToastContent from "./common/UniqueToastContent";

const UniqueToast = () => {
  const [visible, setVisible] = useState(true);
  const toggle = () => setVisible(!visible);
  return (
    <Col md="6">
      <CommonCardWrapper heading={CardHeaderData.UniqueToast} bodyClass="toast-rtl">
        <Toast isOpen={visible} fade>
          <ToastHeader className="toast-img" toggle={toggle}>
            <Image
              className="rounded me-2"
              src={`${ImagePath}/dashboard-5/profile.png`}
              alt="profile"
              width={100}
              height={100}
              unoptimized
            />
            <strong className="me-auto">{"Cuba Theme"}</strong>
          </ToastHeader>
          <UniqueToastContent visible={visible} setVisible={setVisible} />
        </Toast>
      </CommonCardWrapper>
    </Col>
  );
};
export default UniqueToast;
