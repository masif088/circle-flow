"use client";
import MasonryDescription from "@/components/gallery/MasonryDescription";
import React from "react";
import { Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container fluid>
      <Row>
        <MasonryDescription />
      </Row>
    </Container>
  );
};

export default Page;
