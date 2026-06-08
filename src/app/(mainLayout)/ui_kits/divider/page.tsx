import HorizontalSolidDivider from "@/components/uiKits/divider/HorizontalSolidDivider";
import React from "react";
import { Container, Row } from "reactstrap";
import HorizontalDashedDivider from "@/components/uiKits/divider/HorizontalDashedDivider";
import HorizontalDottedDivider from "@/components/uiKits/divider/HorizontalDottedDivider";
import VerticalDashedDivider from "@/components/uiKits/divider/VerticalDashedDivider";
import VerticalDottedDivider from "@/components/uiKits/divider/VerticalDottedDivider";
import VerticalDoubleDivider from "@/components/uiKits/divider/VerticalDoubleDivider";
import AnimatedColorDivider from "@/components/uiKits/divider/AnimatedColorDivider";
import HorizontalEditableDivider from "@/components/uiKits/divider/HorizontalEditableDivider";
import SimpleHorizontalDivider from "@/components/uiKits/divider/SimpleHorizontalDivider";
import SimpleVerticalDivider from "@/components/uiKits/divider/SimpleVerticalDivider";

const page = () => {
  return (
    <Container className="main-accordion" fluid>
      <Row>
        <HorizontalSolidDivider />
        <HorizontalDashedDivider />
        <HorizontalDottedDivider />
        <VerticalDashedDivider />
        <VerticalDottedDivider />
        <VerticalDoubleDivider />
        <AnimatedColorDivider />
        <HorizontalEditableDivider />
        <SimpleHorizontalDivider />
        <SimpleVerticalDivider />
      </Row>
    </Container>
  );
};

export default page;
