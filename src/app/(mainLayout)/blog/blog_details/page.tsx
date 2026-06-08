"use client";
import React from "react";
import { Container, Row } from "reactstrap";
import BlogDetails from "@/components/blog/blogDetails/BlogBoxSingle";

const Page = () => {
  return (
    <Container fluid>
      <Row>
        <BlogDetails />
      </Row>
    </Container>
  );
};

export default Page;
