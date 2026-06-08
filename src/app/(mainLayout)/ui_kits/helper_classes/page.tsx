"use client";
import BackgroundColors from "@/components/uiKits/helper_classes/BackgroundColors";
import BorderColors from "@/components/uiKits/helper_classes/BorderColors";
import DashedBorder from "@/components/uiKits/helper_classes/DashedBorder";
import DottedBorder from "@/components/uiKits/helper_classes/DottedBorder";
import FontSizes from "@/components/uiKits/helper_classes/FontSizes";
import FontStyle from "@/components/uiKits/helper_classes/FontStyle";
import FontWeight from "@/components/uiKits/helper_classes/FontWeight";
import GrooveBorder from "@/components/uiKits/helper_classes/GrooveBorder";
import ImagesSizes from "@/components/uiKits/helper_classes/ImagesSizes";
import JustOneSideMargin from "@/components/uiKits/helper_classes/JustOneSideMargin";
import Margins from "@/components/uiKits/helper_classes/Margins";
import OnlyOneSidePadding from "@/components/uiKits/helper_classes/OnlyOneSidePadding";
import Padding from "@/components/uiKits/helper_classes/Padding";
import RidgeBorder from "@/components/uiKits/helper_classes/RidgeBorder";
import StyledBorders from "@/components/uiKits/helper_classes/StyledBorders";
import TextColors from "@/components/uiKits/helper_classes/TextColors";
import VariationBordersDisplays from "@/components/uiKits/helper_classes/VariationBordersDisplays";
import React from "react";
import { Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container className="main-accordion" fluid>
      <Row>
        <StyledBorders />
        <VariationBordersDisplays />
        <BackgroundColors />
        <BorderColors />
        <ImagesSizes />
        <FontStyle />
        <FontWeight />
        <TextColors />
        <Padding />
        <DashedBorder />
        <DottedBorder />
        <GrooveBorder />
        <RidgeBorder />
        <OnlyOneSidePadding />
        <Margins />
        <JustOneSideMargin />
        <FontSizes />
      </Row>
    </Container>
  );
};

export default Page;
