import CommonCardWrapper from "@/components/shared/CardWrapper";
import { IconCategories, PulseColoredAnimationTitle } from "@/data/animations/FlashIcons";
import { IconCategory } from "@/types/animations";
import React from "react";
import { Col, Row } from "reactstrap";
import IconWrapper from "./common/IconWrapper";

const PulseDoubleBorderAnimation: React.FC = () => {
  return (
    <Col xs="12">
      <CommonCardWrapper
        heading={PulseColoredAnimationTitle}
        bodyClass="pulse-wrapper main-animate border-pulse-wrapper"
      >
        <Row className="g-3">
          {IconCategories.map((category: IconCategory, index: number) => (
            <IconWrapper key={index} item={category} />
          ))}
        </Row>
      </CommonCardWrapper>
    </Col>
  );
};

export default PulseDoubleBorderAnimation;
