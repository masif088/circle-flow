"use client";
import GalleryDescription from "@/components/gallery/GalleryDescription";
import React from "react";
import { Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container fluid>
      <Row>
        <GalleryDescription />
      </Row>
    </Container>
  );
};

export default Page;
