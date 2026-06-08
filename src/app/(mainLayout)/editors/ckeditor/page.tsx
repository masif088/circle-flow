"use client";
import Editor from "@/components/editors/ckEditor/Editor";
import InlineEditor from "@/components/editors/ckEditor/InlineEditor";
import React from "react";
import { Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container fluid>
      <Row>
        <Editor />
        <InlineEditor />
      </Row>
    </Container>
  );
};

export default Page;
