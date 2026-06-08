"use client";
import BlockLevelButtons from "@/components/buttons/BlockLevelButtons";
import BoldBorderOutlineButtons from "@/components/buttons/BoldBorderOutlineButtons";
import ButtonGroups from "@/components/buttons/ButtonGroups";
import ButtonSizes from "@/components/buttons/ButtonSizes";
import ButtonVariations from "@/components/buttons/buttonVariations";
import DashedBorder from "@/components/buttons/DashedBorder";
import DefaultButtons from "@/components/buttons/DefaultButtons";
import DisabledButtons from "@/components/buttons/DisabledButtons";
import FlatButtons from "@/components/buttons/FlatButtons";
import IconsButtons from "@/components/buttons/IconsButtons";
import IconsTitleButtons from "@/components/buttons/IconsTitleButtons";
import LoaderButtons from "@/components/buttons/LoaderButtons";
import OutlineButtonSizes from "@/components/buttons/OutlineButtonSizes";
import OutlineRoundedButtons from "@/components/buttons/OutlineRoundedButtons";
import OutlineRoundedSizes from "@/components/buttons/OutlineRoundedSizes";
import RadialButtons from "@/components/buttons/RadialButtons";
import RadioCheckboxGroups from "@/components/buttons/RadioCheckboxGroups";
import RippleButton from "@/components/buttons/RippleButton";
import RoundedButtons from "@/components/buttons/RoundedButtons";
import RoundedSizes from "@/components/buttons/RoundedSizes";
import React from "react";
import { Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container fluid>
      <Row>
        <FlatButtons />
        <DefaultButtons />
        <ButtonSizes />
        <OutlineButtonSizes />
        <RoundedButtons />
        <OutlineRoundedButtons />
        <RoundedSizes />
        <OutlineRoundedSizes />
        <DisabledButtons />
        <IconsButtons />
        <IconsTitleButtons />
        <DashedBorder />
        <LoaderButtons />
        <RippleButton />
        <ButtonGroups />
        <BlockLevelButtons />
        <ButtonVariations />
        <BoldBorderOutlineButtons />
        <RadioCheckboxGroups />
        <RadialButtons />
      </Row>
    </Container>
  );
};

export default Page;
