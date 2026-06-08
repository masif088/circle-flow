"use client";
import Sales from "@/components/reports/sales";
import React from "react";
import { Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container fluid className="sale-report-wrapper">
      <Row>
        <Sales />
      </Row>
    </Container>
  );
};

export default Page;
