"use client";
import BasicTooltip from "@/components/uiKits/tooltip/BasicTooltip";
import ColoredTooltip from "@/components/uiKits/tooltip/ColoredTooltip";
import DisabledTooltip from "@/components/uiKits/tooltip/DisabledTooltip";
import HtmlTooltip from "@/components/uiKits/tooltip/HtmlTooltip";
import IconsTooltip from "@/components/uiKits/tooltip/IconsTooltip";
import LightTooltips from "@/components/uiKits/tooltip/LightTooltips";
import OutlinedTooltip from "@/components/uiKits/tooltip/OutlinedTooltip";
import SVGTooltip from "@/components/uiKits/tooltip/SVGTooltip";
import TooltipDirection from "@/components/uiKits/tooltip/TooltipDirection";
import React from "react";
import { Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container fluid>
      <Row>
        <BasicTooltip />
        <ColoredTooltip />
        <LightTooltips />
        <TooltipDirection />
        <HtmlTooltip />
        <OutlinedTooltip />
        <DisabledTooltip />
        <SVGTooltip />
        <IconsTooltip />
      </Row>
    </Container>
  );
};

export default Page;
