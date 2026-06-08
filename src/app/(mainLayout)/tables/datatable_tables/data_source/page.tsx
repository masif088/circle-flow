"use client";
import AjaxSourcedData from "@/components/tables/dataTables/dataSource/AjaxSourcedData";
import HtmlSourcedData from "@/components/tables/dataTables/dataSource/HtmlSourcedData";
import JavaScriptSourcedData from "@/components/tables/dataTables/dataSource/JavaScriptSourcedData";
import ServerSideProcessing from "@/components/tables/dataTables/dataSource/ServerSideProcessing";
import React from "react";
import { Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container fluid className="data-source-wrapper">
      <Row>
        <HtmlSourcedData />
        <AjaxSourcedData />
        <JavaScriptSourcedData />
        <ServerSideProcessing />
      </Row>
    </Container>
  );
};

export default Page;
