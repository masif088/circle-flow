"use client";
import AnimatedRibbons from "@/components/bonusUi/ribbons/AnimatedRibbons/AnimatedRibbons";
import LeftSideRibbons from "@/components/bonusUi/ribbons/LeftSideRibbons";
import RightSideRibbon from "@/components/bonusUi/ribbons/RightSideRibbon";
import { Container } from "reactstrap";

const page = () => {
  return (
    <Container fluid>
      <LeftSideRibbons />
      <RightSideRibbon />
      <AnimatedRibbons />
    </Container>
  );
};

export default page;
