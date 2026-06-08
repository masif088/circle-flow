"use client";
import AccountRestricted from "@/components/authentication/accountRestricted";
import React from "react";
import { Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container fluid className="p-0">
      <Row className="m-0">
        <AccountRestricted />
      </Row>
    </Container>
  );
};

export default Page;
