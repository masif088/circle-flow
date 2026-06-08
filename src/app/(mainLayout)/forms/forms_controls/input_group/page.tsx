"use client";
import BasicInputGroups from "@/components/forms/formControls/inputGroup/basicInputGroups";
import ButtonAddons from "@/components/forms/formControls/inputGroup/ButtonAddons";
import ButtonsWithDropdowns from "@/components/forms/formControls/inputGroup/buttonsWithDropdowns";
import CheckboxesAndRadios from "@/components/forms/formControls/inputGroup/CheckboxesAndRadios";
import CustomFileInput from "@/components/forms/formControls/inputGroup/CustomFileInput";
import CustomForms from "@/components/forms/formControls/inputGroup/customForms";
import MultipleInputs from "@/components/forms/formControls/inputGroup/MultipleInputs";
import SegmentedButtons from "@/components/forms/formControls/inputGroup/SegmentedButtons";
import Sizing from "@/components/forms/formControls/inputGroup/Sizing";
import VariationOfAddons from "@/components/forms/formControls/inputGroup/variationOfAddons";
import React from "react";
import { Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container fluid>
      <Row>
        <ButtonAddons />
        <CustomForms />
        <CustomFileInput />
        <ButtonsWithDropdowns />
        <SegmentedButtons />
        <CheckboxesAndRadios />
        <Sizing />
        <MultipleInputs />
        <BasicInputGroups />
        <VariationOfAddons />
      </Row>
    </Container>
  );
};

export default Page;
