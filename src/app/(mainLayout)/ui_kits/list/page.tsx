"use client";
import ActiveList from "@/components/uiKits/lists/ActiveList";
import ContextualClass from "@/components/uiKits/lists/ContextualClass";
import CustomList from "@/components/uiKits/lists/CustomList";
import DefaultList from "@/components/uiKits/lists/DefaultList";
import DisableList from "@/components/uiKits/lists/DisableList";
import FlushList from "@/components/uiKits/lists/FlushList";
import HorizontalList from "@/components/uiKits/lists/HorizontalList";
import JsBehavior from "@/components/uiKits/lists/JsBehavior";
import ListWithCheckbox from "@/components/uiKits/lists/ListWithCheckbox";
import ListWithNumber from "@/components/uiKits/lists/ListWithNumber";
import ListWithRadio from "@/components/uiKits/lists/ListWithRadio";
import NumberedBadgeList from "@/components/uiKits/lists/NumberedBadgeList";
import ScrollableList from "@/components/uiKits/lists/ScrollableList";
import React from "react";
import { Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container fluid>
      <Row>
        <DefaultList />
        <ActiveList />
        <FlushList />
        <ContextualClass />
        <HorizontalList />
        <CustomList />
        <ListWithCheckbox />
        <ListWithRadio />
        <ListWithNumber />
        <JsBehavior />
        <NumberedBadgeList />
        <DisableList />
        <ScrollableList />
      </Row>
    </Container>
  );
};

export default Page;
