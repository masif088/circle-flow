import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData } from "@/data/uiKits/Modal";
import { Col } from "reactstrap";
import CommonBelowModal from "./CommonBelowModal";
import FullScreenOutline from "./FullScreenOutline";

const FullscreenModal = () => {
  return (
    <Col xl="12">
      <CommonCardWrapper heading={CardHeaderData.FullscreenModal} bodyClass="common-flex">
        <FullScreenOutline />
        <CommonBelowModal title="Full Screen Below sm" modalClass="modal-fullscreen-sm-down" color="info-2x" />
        <CommonBelowModal title="Full screen below md" modalClass="modal-fullscreen-md-down" color="success-2x" />
        <CommonBelowModal title="Full screen below lg" modalClass="modal-fullscreen-lg-down" color="warning-2x" />
        <CommonBelowModal title="Full screen below xl" modalClass="modal-fullscreen-xl-down" color="primary-2x" />
        <CommonBelowModal title="Full screen below xxl" modalClass="modal-fullscreen-xxl-down" color="danger-2x" />
      </CommonCardWrapper>
    </Col>
  );
};
export default FullscreenModal;
