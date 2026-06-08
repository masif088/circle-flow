"use client";
import UnlockUser from "@/components/authentication/unlockUser";
import React from "react";
import { Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container fluid>
      <Row>
        <UnlockUser />
      </Row>
    </Container>
  );
};

export default Page;
