"use client";
import OrderHistory from "@/components/ecommerce/order/orderHistory";
import OrderHistoryFilter from "@/components/ecommerce/order/orderHistory/Filter";
import React from "react";
import { Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container fluid className="common-order-history">
      <Row className="seller-wrapper">
        <OrderHistoryFilter />
        <OrderHistory />
      </Row>
    </Container>
  );
};

export default Page;
