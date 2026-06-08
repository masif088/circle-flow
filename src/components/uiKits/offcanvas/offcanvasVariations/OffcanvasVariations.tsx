import React from "react";
import { Col } from "reactstrap";
import LeftRightOffcanvas from "../offcanvasDirections/LeftRightOffcanvas";
import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData } from "@/data/uiKits/Offcanvas";

const OffcanvasVariations = () => {
  return (
    <Col xs="12">
      <CommonCardWrapper heading={CardHeaderData.OffcanvasVariations} bodyClass="common-flex common-offcanvas">
        <LeftRightOffcanvas
          title={"Offcanvas body scrolling"}
          direction={"start"}
          color="info"
          data
          scrollable={true}
          backdrop={false}
        />
        <LeftRightOffcanvas
          title={"Enable Both Scrolling & Backdrop"}
          direction={"start"}
          color="warning"
          data
          scrollable={true}
        />
        <LeftRightOffcanvas title={"Toggle Static Offcanvas"} direction={"start"} color="info" data />
      </CommonCardWrapper>
    </Col>
  );
};

export default OffcanvasVariations;
