"use client";
import BasicModal from "@/components/uiKits/modal/basicModal";
import CenteredModal from "@/components/uiKits/modal/CenteredModal";
import CustomModals from "@/components/uiKits/modal/customModals";
import FullscreenModal from "@/components/uiKits/modal/fullscreenModal";
import GridModal from "@/components/uiKits/modal/GridModal";
import ScrollingLongContentModal from "@/components/uiKits/modal/ScrollingLongContentModal";
import SizeModal from "@/components/uiKits/modal/sizeModal";
import StaticModal from "@/components/uiKits/modal/StaticModal";
import ToggleModal from "@/components/uiKits/modal/toggleModal";
import React from "react";
import { Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container className="main-accordion" fluid>
      <Row>
        <BasicModal />
        <SizeModal />
        <FullscreenModal />
        <CenteredModal />
        <ToggleModal />
        <StaticModal />
        <GridModal />
        <ScrollingLongContentModal />
        <CustomModals />
      </Row>
    </Container>
  );
};

export default Page;
