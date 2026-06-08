"use client";
import ClipboardOnParagraph from "@/components/forms/formWidgets/clipboard/ClipboardOnParagraph";
import ClipboardOnTextArea from "@/components/forms/formWidgets/clipboard/ClipboardOnTextArea";
import ClipboardOnTextInput from "@/components/forms/formWidgets/clipboard/ClipboardOnTextInput";
import CopyPortionFromParagraph from "@/components/forms/formWidgets/clipboard/CopyPortionFromParagraph";
import React from "react";
import { Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container fluid>
      <Row>
        <ClipboardOnTextInput />
        <ClipboardOnTextArea />
        <ClipboardOnParagraph />
        <CopyPortionFromParagraph />
      </Row>
    </Container>
  );
};

export default Page;
