"use client";
import AspectRatios from "@/components/bonusUi/ratios/AspectRatios";
import CustomRatio from "@/components/bonusUi/ratios/CustomRatio";
import DefaultRatio from "@/components/bonusUi/ratios/DefaultRatio";
import React from "react";
import { Container, Row } from "reactstrap";

const page = () => {
  return (
    <Container fluid>
      <Row>
        <AspectRatios />
        <CustomRatio />
        <DefaultRatio />
      </Row>
    </Container>
  );
};

export default page;
