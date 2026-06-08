"use client";
import ProjectList from "@/components/projects/projectList/projectList";
import ProjectsOverview from "@/components/projects/projectList/projectsOverview";
import React from "react";
import { Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container fluid>
      <Row className="project-cards">
        <ProjectsOverview />
        <ProjectList />
      </Row>
    </Container>
  );
};

export default Page;
