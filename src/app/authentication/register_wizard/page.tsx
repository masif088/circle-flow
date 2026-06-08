"use client";
import RegisterWizard from "@/components/authentication/registerWizard";
import React from "react";
import { Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container fluid>
      <Row>
        <RegisterWizard />
      </Row>
    </Container>
  );
};

export default Page;
