"use client";
import MasonryGallery from "@/components/gallery/MasonryGallery";
import React from "react";
import { Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container fluid>
      <Row>
        <MasonryGallery />
      </Row>
    </Container>
  );
};

export default Page;
