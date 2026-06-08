"use client";
import SamplePageContainer from "@/components/samplePage/SamplePageContainer";
import React from "react";
import { Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container fluid>
      <Row>
        <SamplePageContainer />
      </Row>
    </Container>
  );
};

export default Page;
