"use client";
import ManageReview from "@/components/ecommerce/manageReview";
import React from "react";
import { Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container fluid className="manage-review-wrapper">
      <Row>
        <ManageReview />
      </Row>
    </Container>
  );
};

export default Page;
