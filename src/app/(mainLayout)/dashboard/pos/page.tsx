"use client";
import ProductCategories from "@/components/dashboard/pos/ProductCategories";
import Products from "@/components/dashboard/pos/Products";
import Sidebar from "@/components/dashboard/pos/Sidebar";
import React from "react";
import { Col, Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container fluid>
      <Row>
        <Col xxl="9" xl="8" className="box-col-8">
          <Row>
            <ProductCategories />
            <Products />
          </Row>
        </Col>
        <Col xxl="3" xl="4" className="box-col-4e">
          <Sidebar />
        </Col>
      </Row>
    </Container>
  );
};  

export default Page;
