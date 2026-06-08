"use client";
import AnimatedButtons from "@/components/forms/formControls/radioCheckbox/animatedButtons";
import BasicRadioAndCheckbox from "@/components/forms/formControls/radioCheckbox/basicRadioAndCheckbox";
import CustomCheckbox from "@/components/forms/formControls/radioCheckbox/customCheckbox";
import CustomRadio from "@/components/forms/formControls/radioCheckbox/customRadio";
import DefaultCheckbox from "@/components/forms/formControls/radioCheckbox/defaultCheckbox";
import DefaultRadio from "@/components/forms/formControls/radioCheckbox/defaultRadio";
import DefaultSwitches from "@/components/forms/formControls/radioCheckbox/defaultSwitches";
import ImagesWithCheckbox from "@/components/forms/formControls/radioCheckbox/imagesWithCheckbox";
import ImagesWithRadio from "@/components/forms/formControls/radioCheckbox/imagesWithRadio";
import InlineInputTypes from "@/components/forms/formControls/radioCheckbox/inlineInputTypes";
import OutlinedCheckboxStyles from "@/components/forms/formControls/radioCheckbox/OutlinedCheckboxStyles";
import RadioToggleButtons from "@/components/forms/formControls/radioCheckbox/RadioToggleButtons";
import React from "react";
import { Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container fluid>
      <Row>
        <DefaultCheckbox />
        <CustomCheckbox />
        <DefaultRadio />
        <ImagesWithCheckbox />
        <ImagesWithRadio />
        <CustomRadio />
        <DefaultSwitches />
        <InlineInputTypes />
        <AnimatedButtons />
        <BasicRadioAndCheckbox />
        <RadioToggleButtons />
        <OutlinedCheckboxStyles />
      </Row>
    </Container>
  );
};

export default Page;
