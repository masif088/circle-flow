"use client";
import ScrollVerticalDynamicHeight from "@/components/tables/dataTables/basicInit/ScrollVerticalDynamicHeight";
import StateSaving from "@/components/tables/dataTables/basicInit/stateSaving";
import { ZeroConfigurationTable } from "@/components/tables/dataTables/basicInit/ZeroConfigurationTable";
import React from "react";
import { Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container fluid className="datatable-init">
      <Row>
        <ZeroConfigurationTable />
        <StateSaving />
        <ScrollVerticalDynamicHeight />
      </Row>
    </Container>
  );
};

export default Page;
