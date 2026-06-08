import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData } from "@/data/uiKits/Modal";
import { Col } from "reactstrap";
import ScrollingModal from "./ScrollingModal";
import SimpleModal from "./SimpleModal";
import ThemeModal from "./themeModal";
import TooltipModal from "./tooltipModal";

const BasicModal = () => {
  return (
    <Col lg="6">
      <CommonCardWrapper heading={CardHeaderData.BasicModal} bodyClass="common-flex">
        <SimpleModal />
        <ScrollingModal />
        <TooltipModal />
        <ThemeModal />
      </CommonCardWrapper>
    </Col>
  );
};
export default BasicModal;
