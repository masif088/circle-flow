"use client";
import InitialOffcanvas from "@/components/uiKits/offcanvas/InitialOffcanvas";
import OffcanvasDirections from "@/components/uiKits/offcanvas/offcanvasDirections/OffcanvasDirections";
import OffcanvasVariations from "@/components/uiKits/offcanvas/offcanvasVariations/OffcanvasVariations";
import React from "react";
import { Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container fluid className="main-offcanvas-wrapper">
      <Row>
        <InitialOffcanvas />
        <OffcanvasDirections />
        <OffcanvasVariations />
      </Row>
    </Container>
  );
};

export default Page;
