"use client";
import Settings from "@/components/ecommerce/settings";
import React from "react";
import { Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container fluid className="main-setting">
      <Row>
        <Settings />
      </Row>
    </Container>
  );
};

export default Page;
