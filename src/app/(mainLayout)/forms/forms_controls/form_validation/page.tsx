"use client";
import BrowserDefaults from "@/components/forms/formControls/formValidation/BrowserDefaults";
import FormValidationEffects from "@/components/forms/formControls/formValidation/FormValidationEffects";
import PasswordStrengthValidation from "@/components/forms/formControls/formValidation/PasswordStrengthValidation";
import TooltipFormValidation from "@/components/forms/formControls/formValidation/tooltipFormValidation";
import ValidationForm from "@/components/forms/formControls/formValidation/validationForm";
import React from "react";
import { Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container fluid>
      <Row>
        <TooltipFormValidation />
        <BrowserDefaults />
        <ValidationForm />
        <FormValidationEffects />
        <PasswordStrengthValidation />
      </Row>
    </Container>
  );
};

export default Page;
