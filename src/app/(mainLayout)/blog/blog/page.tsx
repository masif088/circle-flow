"use client";
import BlogBoxGrid from "@/components/blog/blog/BlogBoxGrid";
import BlogBoxList from "@/components/blog/blog/BlogBoxList";
import BlogBoxShadow from "@/components/blog/blog/BlogBoxShadow";
import React from "react";
import { Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container fluid>
      <Row>
        <BlogBoxShadow />
        <BlogBoxList />
        <BlogBoxGrid />
      </Row>
    </Container>
  );
};

export default Page;
