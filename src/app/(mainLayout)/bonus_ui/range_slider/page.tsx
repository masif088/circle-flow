"use client";
import DefaultRangeSlider from "@/components/bonusUi/rangeSlider/defaultRangeSlider";
import Disabled from "@/components/bonusUi/rangeSlider/disabled";
import FormateLabel from "@/components/bonusUi/rangeSlider/formateLabel";
import MinMaxValue from "@/components/bonusUi/rangeSlider/minMaxValue";
import NegativeValue from "@/components/bonusUi/rangeSlider/negativeValue";
import Prefix from "@/components/bonusUi/rangeSlider/prefix";
import React from "react";
import { Container, Row } from "reactstrap";

const page = () => {
  return (
    <Container fluid>
      <Row>
        <DefaultRangeSlider />
        <MinMaxValue />
        <NegativeValue />
        <Disabled />
        <Prefix />
        <FormateLabel />
      </Row>
    </Container>
  );
};

export default page;
