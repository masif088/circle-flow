"use client";
import Candidates from "@/components/jobs/candidates";
import React from "react";
import { Container } from "reactstrap";

const Page = () => {
  return (
    <Container fluid className="candidate-wrapper">
      <Candidates />
    </Container>
  );
};

export default Page;
