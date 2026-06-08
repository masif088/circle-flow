"use client";
import CompaniesCards from "@/components/jobs/companies/CompaniesCards";
import LeftSide from "@/components/jobs/companies/leftSide";
import React from "react";
import { Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container fluid className="main-companies">
      <Row>
        <LeftSide />
        <CompaniesCards />
      </Row>
    </Container>
  );
};

export default Page;
