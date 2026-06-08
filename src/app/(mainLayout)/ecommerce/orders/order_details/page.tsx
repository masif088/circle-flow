"use client";
import CustomerDetails from "@/components/ecommerce/order/orderDetails/CustomerDetails";
import OrderNumber from "@/components/ecommerce/order/orderDetails/OrderNumber";
import OrderStatus from "@/components/ecommerce/order/orderDetails/OrderStatus";
import Summary from "@/components/ecommerce/order/orderDetails/Summary";
import React from "react";
import { Col, Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container fluid className="common-order-history">
      <Row className="seller-wrapper">
        <Col xxl="9" xl="8" className="box-col-8e">
          <Row>
            <OrderStatus />
            <OrderNumber />
          </Row>
        </Col>
        <Col xxl="3" xl="4" className="box-col-4">
          <Row>
            <Summary />
            <CustomerDetails />
          </Row>
        </Col>
      </Row>
    </Container>
  );
};

export default Page;
