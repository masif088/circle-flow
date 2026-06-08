"use client";
import ColoredBreadcrumb from "@/components/bonusUi/breadcrumb/ColoredBreadcrumb";
import DefaultBreadcrumb from "@/components/bonusUi/breadcrumb/DefaultBreadcrumb";
import DividerBreadcrumb from "@/components/bonusUi/breadcrumb/DividerBreadcrumb";
import VariationBreadcrumb from "@/components/bonusUi/breadcrumb/VariationBreadcrumb";
import WithIconBreadcrumb from "@/components/bonusUi/breadcrumb/WithIconBreadcrumb";
import React from "react";
import { Container, Row } from "reactstrap";

const page = () => {
  return (
    <Container fluid>
      <Row>
        <DefaultBreadcrumb />
        <DividerBreadcrumb />
        <WithIconBreadcrumb />
        <VariationBreadcrumb />
        <ColoredBreadcrumb />
      </Row>
    </Container>
  );
};

export default page;
