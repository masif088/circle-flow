"use client";
import ProjectDetails from "@/components/projects/projectDetails";
import React from "react";
import { Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container fluid className="main-scope-project">
      <Row className="scope-bottom-wrapper">
        <ProjectDetails />
      </Row>
    </Container>
  );
};

export default Page;
