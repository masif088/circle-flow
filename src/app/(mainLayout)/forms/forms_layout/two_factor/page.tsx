"use client";
import EmailVerification from "@/components/forms/formLayout/twoFactor/emailVerification";
import TwoFactorAuthentication from "@/components/forms/formLayout/twoFactor/twoFactorAuthentication";
import React from "react";
import { Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container fluid>
      <Row>
        <TwoFactorAuthentication />
        <EmailVerification />
      </Row>
    </Container>
  );
};

export default Page;
