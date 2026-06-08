"use client";
import AddBlog from "@/components/blog/addBlog";
import React from "react";
import { Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container fluid>
      <Row>
        <AddBlog />
      </Row>
    </Container>
  );
};

export default Page;
