import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData } from "@/data/uiKits/Modal";
import { Col } from "reactstrap";
import ExtraLarge from "./ExtraLarge";
import FullScreen from "./FullScreen";
import LargeModal from "./LargeModal";
import SmallModal from "./SmallModal";

const SizeModal = () => {
  return (
    <Col lg="6">
      <CommonCardWrapper heading={CardHeaderData.SizeModal} bodyClass="common-flex">
        <FullScreen />
        <ExtraLarge />
        <LargeModal />
        <SmallModal />
      </CommonCardWrapper>
    </Col>
  );
};
export default SizeModal;
