"use client";
import AnimatedModalContainer from "@/components/bonusUi/animatedModal";
import React from "react";
import { Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container fluid>
      <Row>
        <AnimatedModalContainer />
      </Row>
    </Container>
  );
};

export default Page;
