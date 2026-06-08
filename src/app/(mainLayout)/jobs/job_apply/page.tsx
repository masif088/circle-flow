"use client";
import ApplyForm from "@/components/jobs/applyJobs/ApplyForm";
import LeftSidebar from "@/components/jobs/common/leftSidebar";
import React from "react";
import { Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container fluid>
      <Row>
        <LeftSidebar />
        <ApplyForm />
      </Row>
    </Container>
  );
};

export default Page;
