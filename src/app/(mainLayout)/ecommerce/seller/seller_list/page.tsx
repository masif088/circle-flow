"use client";
import SellerList from "@/components/ecommerce/seller/sellerList";
import React from "react";
import { Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container fluid>
      <Row className="seller-wrapper">
        <SellerList />
      </Row>
    </Container>
  );
};

export default Page;
