"use client";
import EnableFlexBehaviors from "@/components/uiKits/grid/EnableFlexBehaviors";
import GridForColumns from "@/components/uiKits/grid/GridForColumns";
import GridOptions from "@/components/uiKits/grid/GridOptions";
import HorizontalAlignment from "@/components/uiKits/grid/HorizontalAlignment";
import HorizontalGutters from "@/components/uiKits/grid/HorizontalGutters";
import Nesting from "@/components/uiKits/grid/Nesting";
import NoGutters from "@/components/uiKits/grid/NoGutters";
import Offset from "@/components/uiKits/grid/Offset";
import Order from "@/components/uiKits/grid/Order";
import RowColumnsGutters from "@/components/uiKits/grid/RowColumnsGutters";
import VerticalAlignment from "@/components/uiKits/grid/VerticalAlignment";
import VerticalGutters from "@/components/uiKits/grid/VerticalGutters";
import React from "react";
import { Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container className="main-accordion" fluid>
      <Row>
        <GridOptions />
        <GridForColumns />
        <EnableFlexBehaviors />
        <HorizontalGutters />
        <VerticalGutters />
        <RowColumnsGutters />
        <NoGutters />
        <VerticalAlignment />
        <HorizontalAlignment />
        <Nesting />
        <Order />
        <Offset />
      </Row>
    </Container>
  );
};

export default Page;
