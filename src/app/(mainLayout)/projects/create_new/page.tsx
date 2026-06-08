"use client";
import ProjectCreate from "@/components/projects/projectCreate";
import React from "react";
import { Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container fluid>
      <Row>
        <ProjectCreate />
      </Row>
    </Container>
  );
};

export default Page;
