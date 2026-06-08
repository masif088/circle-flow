"use client";
import FooterCallback from "@/components/tables/dataTables/advanceInit/FooterCallback";
import RowCreateCallback from "@/components/tables/dataTables/advanceInit/RowCreateCallback";
import StockResult from "@/components/tables/dataTables/advanceInit/StockResult";
import React from "react";
import { Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container fluid className="datatable-advance-wrapper">
      <Row>
        <StockResult />
        <RowCreateCallback />
        <FooterCallback />
      </Row>
    </Container>
  );
};

export default Page;
