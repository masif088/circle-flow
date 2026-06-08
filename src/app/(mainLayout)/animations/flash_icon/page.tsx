"use client";
import HeartBeatAnimation from "@/components/animations/flashIcons/HeartBeatAnimation";
import PulseAnimation from "@/components/animations/flashIcons/PulseAnimation";
import PulseColoredAnimation from "@/components/animations/flashIcons/PulseColoredAnimation";
import PulseDoubleBorderAnimation from "@/components/animations/flashIcons/PulseDoubleBorderAnimation";
import PulseRhombusAnimation from "@/components/animations/flashIcons/PulseRhombusAnimation";
import React from "react";
import { Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container fluid>
      <Row>
        <PulseAnimation />
        <PulseDoubleBorderAnimation />
        <PulseRhombusAnimation />
        <PulseColoredAnimation />
        <HeartBeatAnimation />
      </Row>
    </Container>
  );
};

export default Page;
