import React from "react";
import { Col, Row } from "reactstrap";
import IconWrapper from "./common/IconWrapper";
import { IconCategories, PulseRhombusAnimationTitle } from "@/data/animations/FlashIcons";
import { IconCategory } from "@/types/animations";
import CommonCardWrapper from "@/components/shared/CardWrapper";

const PulseRhombusAnimation: React.FC = () => {
  return (
    <Col xs="12">
      <CommonCardWrapper heading={PulseRhombusAnimationTitle} bodyClass="pulse-wrapper main-animate pulse-rhombus">
        <Row className="g-3">
          {IconCategories.map((category: IconCategory, index: number) => (
            <IconWrapper key={index} item={category} />
          ))}
        </Row>
      </CommonCardWrapper>
    </Col>
  );
};

export default PulseRhombusAnimation;
