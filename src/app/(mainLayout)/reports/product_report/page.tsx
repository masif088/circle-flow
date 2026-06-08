"use client";
import Products from "@/components/reports/products";
import React from "react";
import { Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container fluid className="product-report-wrapper">
      <Row>
        <Products />
      </Row>
    </Container>
  );
};

export default Page;
