"use client";
import GalleryGrid from "@/components/gallery/GalleryGrid";
import React from "react";
import { Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container fluid>
      <Row>
        <GalleryGrid />
      </Row>
    </Container>
  );
};

export default Page;
