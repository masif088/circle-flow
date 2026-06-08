"use client";
import ButtonsWithPrefixAndPostfix from "@/components/forms/formWidgets/touchSpin/ButtonsWithPrefixAndPostfix";
import DefaultTouchspin from "@/components/forms/formWidgets/touchSpin/DefaultTouchspin";
import IconsWithPrefixAndPostfix from "@/components/forms/formWidgets/touchSpin/IconsWithPrefixAndPostfix";
import OutlinedTouchspin from "@/components/forms/formWidgets/touchSpin/OutlinedTouchspin";
import RoundedTouchspin from "@/components/forms/formWidgets/touchSpin/RoundedTouchspin";
import React from "react";
import { Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container fluid>
      <Row>
        <DefaultTouchspin />
        <OutlinedTouchspin />
        <IconsWithPrefixAndPostfix />
        <ButtonsWithPrefixAndPostfix />
        <RoundedTouchspin  />
      </Row>
    </Container>
  );
};

export default Page;
