"use client";
import ActiveTables from "@/components/tables/reactstrapTables/basicTables/ActiveTables";
import Anatomy from "@/components/tables/reactstrapTables/basicTables/Anatomy";
import BasicTableWithBorder from "@/components/tables/reactstrapTables/basicTables/BasicTableWithBorder";
import BreakPointSpecific from "@/components/tables/reactstrapTables/basicTables/BreakpointSpecific";
import CaptionTable from "@/components/tables/reactstrapTables/basicTables/CaptionTable";
import CustomColorHoverStripped from "@/components/tables/reactstrapTables/basicTables/CustomColorHoverStripped";
import DashedBorder from "@/components/tables/reactstrapTables/basicTables/DashedBorder";
import HoverableRows from "@/components/tables/reactstrapTables/basicTables/HoverableRows";
import InverseTable from "@/components/tables/reactstrapTables/basicTables/InverseTable";
import InverseTablePrimary from "@/components/tables/reactstrapTables/basicTables/InverseTablePrimary";
import NestingTable from "@/components/tables/reactstrapTables/basicTables/Nesting";
import ReactstrapTableWithVariants from "@/components/tables/reactstrapTables/basicTables/ReactstrapTableWithVariants";
import ResponsiveLightBackground from "@/components/tables/reactstrapTables/basicTables/ResponsiveLightBackground";
import SizingTables from "@/components/tables/reactstrapTables/basicTables/SizingTables";
import StripedColumns from "@/components/tables/reactstrapTables/basicTables/StripedColumns";
import StripedRowInverseTable from "@/components/tables/reactstrapTables/basicTables/StripedRowInverseTable";
import TableBorders from "@/components/tables/reactstrapTables/basicTables/TableBorders";
import TableFoot from "@/components/tables/reactstrapTables/basicTables/TableFoot";
import TableGroupDividers from "@/components/tables/reactstrapTables/basicTables/TableGroupDividers";
import TableHeadOptions from "@/components/tables/reactstrapTables/basicTables/TableHeadOptions";
import TableWithoutBorders from "@/components/tables/reactstrapTables/basicTables/TableWithoutBorders";
import Verticalalignment from "@/components/tables/reactstrapTables/basicTables/Verticalalignment";
import React from "react";
import { Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container fluid className="basic_table">
      <Row>
        <BasicTableWithBorder />
        <ReactstrapTableWithVariants />
        <InverseTable />
        <HoverableRows />
        <InverseTablePrimary />
        <CaptionTable />
        <TableHeadOptions />
        <StripedRowInverseTable />
        <StripedColumns />
        <ActiveTables />
        <TableBorders />
        <TableWithoutBorders />
        <Verticalalignment />
        <NestingTable />
        <Anatomy />
        <TableFoot />
        <TableGroupDividers />
        <BreakPointSpecific />
        <ResponsiveLightBackground />
        <SizingTables />
        <CustomColorHoverStripped />
        <DashedBorder />
      </Row>
    </Container>
  );
};

export default Page;
