"use client";
import LeftSidebar from "@/components/jobs/common/leftSidebar";
import RightSidebarCards from "@/components/jobs/common/rightSidebarCards";
import React from "react";
import { Col, Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container fluid>
      <Row>
        <LeftSidebar />
        <Col xl="9" className="box-col-12">
          <RightSidebarCards startLimit={0} endLimit={8} ribbonColor="secondary" />
        </Col>
      </Row>
    </Container>
  );
};

export default Page;
