"use client";
import BecomeMember from "@/components/pricing/BecomeMember";
import SimplePricingCard from "@/components/pricing/SimplePricingCard";
import React from "react";
import { Col, Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container fluid>
      <Row>
        <Col sm="12">
          <BecomeMember />
          <SimplePricingCard />
        </Col>
      </Row>
    </Container>
  );
};

export default Page;
