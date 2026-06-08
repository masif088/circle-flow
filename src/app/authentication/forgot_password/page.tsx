"use client";
import ForgetPassword from "@/components/authentication/forgetPassword";
import React from "react";
import { Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container fluid>
      <Row>
        <ForgetPassword />
      </Row>
    </Container>
  );
};

export default Page;
