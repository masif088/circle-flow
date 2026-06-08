"use client";
import Category from "@/components/ecommerce/category";
import Filter from "@/components/ecommerce/category/Filter";
import React from "react";
import { Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container fluid className="e-category">
      <Row>
        <Filter />
        <Category />
      </Row>
    </Container>
  );
};

export default Page;
