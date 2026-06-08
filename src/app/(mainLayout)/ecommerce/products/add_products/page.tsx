"use client";
import AddProduct from "@/components/ecommerce/products/addProducts";
import React from "react";
import { Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container fluid>
      <Row>
        <AddProduct />
      </Row>
    </Container>
  );
};

export default Page;
