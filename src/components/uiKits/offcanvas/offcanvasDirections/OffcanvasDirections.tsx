import { Col } from "reactstrap";
import TopOffcanvas from "./TopBottomOffcanvas";
import LeftRightOffcanvas from "./LeftRightOffcanvas";
import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData } from "@/data/uiKits/Offcanvas";

const OffcanvasDirections = () => {
  return (
    <Col xs="12">
      <CommonCardWrapper heading={CardHeaderData.OffcanvasDirections} bodyClass="common-flex common-offcanvas">
        <TopOffcanvas title={"Top Offcanvas"} direction={"top"} color="primary" />
        <LeftRightOffcanvas title={"Right Offcanvas"} direction={"end"} color="secondary" />
        <TopOffcanvas title={"Bottom Offcanvas"} direction={"bottom"} color="dark" />
        <LeftRightOffcanvas title={"Left Offcanvas"} direction={"start"} color="success" />
      </CommonCardWrapper>
    </Col>
  );
};

export default OffcanvasDirections;
