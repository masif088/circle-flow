"use client";
import DefaultStyle from "@/components/forms/formControls/megaOption/defaultStyle";
import HorizontalStyle from "@/components/forms/formControls/megaOption/horizontalStyle";
import InlineStyle from "@/components/forms/formControls/megaOption/inlineStyle";
import OfferStyleBorder from "@/components/forms/formControls/megaOption/offerStyleBorder";
import SolidBorderStyle from "@/components/forms/formControls/megaOption/solidBorderStyle";
import VariationCheckbox from "@/components/forms/formControls/megaOption/variationCheckbox";
import VariationRadio from "@/components/forms/formControls/megaOption/VariationRadio";
import VerticalStyle from "@/components/forms/formControls/megaOption/verticalStyle";
import WithoutBordersStyle from "@/components/forms/formControls/megaOption/withoutBordersStyle";
import React from "react";
import { Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container fluid>
      <Row>
        <VariationRadio />
        <VariationCheckbox />
        <DefaultStyle />
        <WithoutBordersStyle />
        <SolidBorderStyle />
        <OfferStyleBorder />
        <InlineStyle />
        <VerticalStyle />
        <HorizontalStyle />
      </Row>
    </Container>
  );
};

export default Page;
