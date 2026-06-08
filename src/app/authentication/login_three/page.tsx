"use client";
import LoginForm from "@/components/authentication/common/LoginForm";
import React from "react";
import { Col, Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container fluid>
      <Row>
        <Col xl="7" className="order-1 b-center bg-size loginImageBg1" />
        <Col xl="5" className="p-0">
          <div className="login-card login-dark">
            <LoginForm />
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default Page;
