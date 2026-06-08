"use client";
import CustomerOrder from "@/components/reports/customerOrder";
import React from "react";
import { Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container fluid className="customer-order-wrapper">
      <Row>
        <CustomerOrder />
      </Row>
    </Container>
  );
};

export default Page;
