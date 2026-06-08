"use client";
import AddRows from "@/components/tables/dataTables/apiTable/AddRows";
import ChildRows from "@/components/tables/dataTables/apiTable/childRows";
import CustomFiltering from "@/components/tables/dataTables/apiTable/customFiltering";
import RowSelectionAndDeletion from "@/components/tables/dataTables/apiTable/rowSelectionAndDeletion";
import React from "react";
import { Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container fluid className="datatable-api-wrapper">
      <Row>
        <AddRows />
        <ChildRows />
        <RowSelectionAndDeletion />
        <CustomFiltering />
      </Row>
    </Container>
  );
};

export default Page;
