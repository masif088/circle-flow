"use client";
import Animations from "@/components/uiKits/placeholders/Animations";
import Colors from "@/components/uiKits/placeholders/Colors";
import CustomAnimationPlaceholder from "@/components/uiKits/placeholders/CustomAnimationPlaceholder";
import PlaceholderCards from "@/components/uiKits/placeholders/PlaceholderCards";
import WidthSizing from "@/components/uiKits/placeholders/WidthSizing";
import React from "react";
import { Container, Row } from "reactstrap";

const page = () => {
  return (
    <Container className="main-accordion" fluid>
      <Row>
        <PlaceholderCards />
        <WidthSizing />
        <Animations />
        <CustomAnimationPlaceholder />
        <Colors />
      </Row>
    </Container>
  );
};

export default page;
