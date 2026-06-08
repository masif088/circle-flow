"use client";
import OrderDetails from "@/components/ecommerce/checkout/orderDetails";
import ShippingForm from "@/components/ecommerce/checkout/shippingForm";
import React from "react";
import { Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container fluid className="common-cart">
      <Row className="shipping-form">
        <ShippingForm />
        <OrderDetails />
      </Row>
    </Container>
  );
};

export default Page;
