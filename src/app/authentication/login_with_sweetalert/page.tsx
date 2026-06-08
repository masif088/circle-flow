"use client";
import LoginForm from "@/components/authentication/common/LoginForm";
import React from "react";
import { Col, Container, Row } from "reactstrap";

const loginWithSweetalert = () => {
  return (
    <Container fluid>
      <Row>
        <Col xs="12" className="p-0">
          <div className="login-card login-dark">
            <LoginForm showAlertOnSubmit={true} />
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default loginWithSweetalert;
