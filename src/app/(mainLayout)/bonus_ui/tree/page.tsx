"use client";
import DisabledLists from "@/components/bonusUi/tree/DisabledLists";
import DraggableFiltering from "@/components/bonusUi/tree/DraggableFiltering";
import RandomSortable from "@/components/bonusUi/tree/RandomSortable";
import SharedLists from "@/components/bonusUi/tree/SharedLists";
import SimpleLists from "@/components/bonusUi/tree/SimpleLists";
import SortableHandleList from "@/components/bonusUi/tree/SortableHandleList";
import SortableSwapLists from "@/components/bonusUi/tree/SortableSwapLists";
import StackableSortableLists from "@/components/bonusUi/tree/StackableSortableLists";
import { InitialData, SwapData } from "@/data/bonusUi/Tree";
import React from "react";
import { Container, Row } from "reactstrap";

const page = () => {
  return (
    <Container fluid className="tree-view">
      <Row>
        <StackableSortableLists items={InitialData} />
        <SortableSwapLists items={SwapData} />
        <SimpleLists />
        <SharedLists />
        <DisabledLists />
        <SortableHandleList />
        <DraggableFiltering />
        <RandomSortable />
      </Row>
    </Container>
  );
};

export default page;
