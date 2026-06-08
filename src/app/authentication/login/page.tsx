"use client";
import LoginForm from "@/components/authentication/common/LoginForm";
import React from "react";
import { Col, Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container className="p-0" fluid>
      <Row className="m-0">
        <Col xs="12" className="p-0">
          <div className="login-card login-dark">
            <LoginForm />
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default Page;
