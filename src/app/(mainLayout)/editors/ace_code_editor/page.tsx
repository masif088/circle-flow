"use client";
import CssMode from "@/components/editors/aceCodeEditor/CssMode";
import HtmlMode from "@/components/editors/aceCodeEditor/HtmlMode";
import JavascriptMode from "@/components/editors/aceCodeEditor/JavascriptMode";
import PhpMode from "@/components/editors/aceCodeEditor/PhpMode";
import React from "react";
import { Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container fluid>
      <Row>
        <JavascriptMode />
        <HtmlMode />
        <CssMode />
        <PhpMode />
      </Row>
    </Container>
  );
};

export default Page;
