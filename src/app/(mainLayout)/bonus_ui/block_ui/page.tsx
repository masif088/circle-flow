"use client";
import BlockLoading from "@/components/bonusUi/blockUi/BlockLoading";
import CardLoading from "@/components/bonusUi/blockUi/CardLoading";
import FormLoading from "@/components/bonusUi/blockUi/FormLoading";
import React from "react";
import { Container, Row } from "reactstrap";

const page = () => {
  return (
    <Container fluid>
      <div className="user-profile">
        <Row>
          <BlockLoading />
          <CardLoading />
          <FormLoading />
        </Row>
      </div>
    </Container>
  );
};

export default page;
