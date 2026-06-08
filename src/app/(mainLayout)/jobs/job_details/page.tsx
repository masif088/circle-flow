"use client";
import LeftSidebar from "@/components/jobs/common/leftSidebar";
import JobDetailsRightCards from "@/components/jobs/jobDetails";
import React from "react";
import { Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container fluid className="job-details-wrapper">
      <Row>
        <LeftSidebar />
        <JobDetailsRightCards />
      </Row>
    </Container>
  );
};

export default Page;
