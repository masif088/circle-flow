"use client";
import AnimatedTabs from "@/components/uiKits/tabs/AnimatedTabs";
import ArrowTabs from "@/components/uiKits/tabs/ArrowTabs";
import BackgroundPillTabs from "@/components/uiKits/tabs/BackgroundPillTabs";
import BorderTabs from "@/components/uiKits/tabs/BorderTabs";
import BottomTabs from "@/components/uiKits/tabs/BottomTabs";
import IconTabs from "@/components/uiKits/tabs/IconTabs";
import JustifyTab from "@/components/uiKits/tabs/justifyTab";
import MaterialLeftStyleTab from "@/components/uiKits/tabs/MaterialLeftStyleTab";
import MaterialStyleTab from "@/components/uiKits/tabs/MaterialStyleTab";
import PillsTab from "@/components/uiKits/tabs/PillsTab";
import SimpleTab from "@/components/uiKits/tabs/SimpleTab";
import VerticalTab from "@/components/uiKits/tabs/VerticalTab";
import React from "react";
import { Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container fluid>
      <Row>
        <SimpleTab />
        <IconTabs />
        <VerticalTab />
        <PillsTab />
        <JustifyTab />
        <MaterialLeftStyleTab />
        <MaterialStyleTab />
        <BorderTabs />
        <BackgroundPillTabs />
        <ArrowTabs />
        <BottomTabs />
        <AnimatedTabs />
      </Row>
    </Container>
  );
};

export default Page;
