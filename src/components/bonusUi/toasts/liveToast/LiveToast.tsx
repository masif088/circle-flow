import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData } from "@/data/bonusUi/Toasts";
import { Col } from "reactstrap";
import BottomLeftToast from "./BottomLeftToast";
import BottomRightToast from "./BottomRightToast";
import TopLeftToast from "./TopLeftToast";
import TopRightToast from "./TopRightToast";

const LiveToast = () => {
  return (
    <Col md="6">
      <CommonCardWrapper heading={CardHeaderData.LiveToast} bodyClass="position-relative common-flex live-toast">
        <TopRightToast />
        <BottomRightToast />
        <TopLeftToast />
        <BottomLeftToast />
      </CommonCardWrapper>
    </Col>
  );
};
export default LiveToast;
