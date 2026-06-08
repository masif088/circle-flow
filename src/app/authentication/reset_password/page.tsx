"use client";
import ResetPassword from "@/components/authentication/resetPassword";
import React from "react";
import { Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container fluid>
      <Row>
        <ResetPassword />
      </Row>
    </Container>
  );
};

export default Page;
