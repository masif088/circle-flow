"use client";
import CollapseAccordion from "@/components/uiKits/accordion/CollapseAccordion";
import FlushAccordion from "@/components/uiKits/accordion/FlushAccordion";
import HorizontalAccordion from "@/components/uiKits/accordion/HorizontalAccordion";
import IconAccordion from "@/components/uiKits/accordion/IconAccordion";
import MultipleCollapse from "@/components/uiKits/accordion/MultipleCollapse";
import OutlineAccordion from "@/components/uiKits/accordion/OutlineAccordion";
import SimpleAccordion from "@/components/uiKits/accordion/SimpleAccordion";
import React from "react";
import { Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container fluid>
      <Row>
        <SimpleAccordion />
        <FlushAccordion />
        <MultipleCollapse />
        <IconAccordion />
        <OutlineAccordion />
        <HorizontalAccordion />
        <CollapseAccordion />
      </Row>
    </Container>
  );
};

export default Page;
