"use client";
import CustomHeightProgressBars from "@/components/uiKits/progress_bar/CustomHeightProgress";
import InitialProgressBars from "@/components/uiKits/progress_bar/InitialProgressBars";
import StepProgressbar from "@/components/uiKits/progress_bar/StepProgressbar";
import React from "react";
import { Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container className="main-accordion" fluid>
      <Row>
        <InitialProgressBars />
        <CustomHeightProgressBars />
        <StepProgressbar />
      </Row>
    </Container>
  );
};

export default Page;
