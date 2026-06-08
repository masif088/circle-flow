"use client";
import BasicPopover from "@/components/uiKits/popover/BasicPopover";
import DelayPopover from "@/components/uiKits/popover/DelayPopover";
import DisabledElements from "@/components/uiKits/popover/DisabledElements";
import DismissPopover from "@/components/uiKits/popover/DismissPopover";
import PopoverDirection from "@/components/uiKits/popover/PopoverDirection";
import PopoverOffset from "@/components/uiKits/popover/PopoverOffset";
import React from "react";
import { Container, Row } from "reactstrap";

const page = () => {
  return (
    <Container className="main-accordion" fluid>
      <Row className="popover-main">
        <BasicPopover />
        <DisabledElements />
        <DelayPopover />
        <DismissPopover />
        <PopoverDirection />
        <PopoverOffset />
      </Row>
    </Container>
  );
};

export default page;
