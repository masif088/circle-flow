"use client";
import BadgesScrollbar from "@/components/bonusUi/scrollable/BadgesScrollbar";
import BothSideScrollbar from "@/components/bonusUi/scrollable/BothSideScrollbar";
import CustomScrollbar from "@/components/bonusUi/scrollable/CustomScrollbar";
import HorizontalScrollbar from "@/components/bonusUi/scrollable/HorizontalScrollbar";
import ProfileScrollable from "@/components/bonusUi/scrollable/ProfileScrollable";
import ScrollableContent from "@/components/bonusUi/scrollable/ScrollableContent";
import SmallSizeScroll from "@/components/bonusUi/scrollable/SmallSizeScroll";
import React from "react";
import { Container, Row } from "reactstrap";

const page = () => {
  return (
    <Container fluid>
      <Row>
        <CustomScrollbar />
        <SmallSizeScroll />
        <BadgesScrollbar />
        <ProfileScrollable />
        <ScrollableContent />
        <HorizontalScrollbar />
        <BothSideScrollbar />
      </Row>
    </Container>
  );
};

export default page;
