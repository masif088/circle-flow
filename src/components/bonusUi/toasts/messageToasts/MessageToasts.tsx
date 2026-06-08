import { Col } from "reactstrap";
import ErrorToast from "./ErrorToast";
import SuccessToast from "./SuccessToast";
import WarningToast from "./WarningToast";
import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData } from "@/data/bonusUi/Toasts";

const MessageToasts = () => {
  return (
    <Col xs="12">
      <CommonCardWrapper heading={CardHeaderData.MessageToasts} bodyClass="common-flex common-toasts">
        <SuccessToast />
        <WarningToast />
        <ErrorToast />
      </CommonCardWrapper>
    </Col>
  );
};

export default MessageToasts;
