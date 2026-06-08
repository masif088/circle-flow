"use client";
import LeftSidebar from "@/components/fileManager/LeftSidebar";
import React from "react";
import { Container, Row } from "reactstrap";
import AllFiles from "./allFiles";

const Page = () => {
  return (
    <Container fluid>
      <Row className="main-file-sidebar">
        <LeftSidebar />
        <AllFiles />
      </Row>
    </Container>
  );
};

export default Page;
