"use client";
import MailBox from "@/components/mailBox";
import React from "react";
import { Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container fluid>
      <div className="email-wrap email-main-wrapper">
        <Row>
          <MailBox />
        </Row>
      </div>
    </Container>
  );
};

export default Page;
