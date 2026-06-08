import React from "react";
import { Col, Row } from "reactstrap";
import IconWrapper from "./common/IconWrapper";
import CommonCardWrapper from "@/components/shared/CardWrapper";
import { IconCategories, PulseAnimationTitle } from "@/data/animations/FlashIcons";
import { IconCategory } from "@/types/animations";

const PulseAnimation: React.FC = () => {
  return (
    <Col xs="12">
      <CommonCardWrapper heading={PulseAnimationTitle} bodyClass="pulse-wrapper main-animate">
        <Row className="g-3">
          {IconCategories.map((category: IconCategory, index: number) => (
            <IconWrapper key={index} item={category} />
          ))}
        </Row>
      </CommonCardWrapper>
    </Col>
  );
};

export default PulseAnimation;
