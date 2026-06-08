"use client";
import SalesReturn from "@/components/reports/salesReturn";
import React from "react";
import { Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container fluid className="sale-return-wrapper">
      <Row>
        <SalesReturn />
      </Row>
    </Container>
  );
};

export default Page;
