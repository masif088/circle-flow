"use client";
import HaveCouponSummary from "@/components/ecommerce/cart/CouponSummary";
import ShoppingCart from "@/components/ecommerce/cart/ShoppingCart";
import React from "react";
import { Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container fluid className="common-cart">
      <Row>
        <ShoppingCart />
        <HaveCouponSummary />
      </Row>
    </Container>
  );
};

export default Page;
