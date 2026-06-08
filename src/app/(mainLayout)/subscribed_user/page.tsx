"use client";
import SubscribedUser from "@/components/subscribedUser";
import React from "react";
import { Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container fluid>
      <Row>
        <SubscribedUser />
      </Row>
    </Container>
  );
};

export default Page;
