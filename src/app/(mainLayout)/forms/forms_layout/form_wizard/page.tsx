"use client";
import NumberingWizard from "@/components/forms/formLayout/formWizard1/numberingWizard";
import ShippingForm from "@/components/forms/formLayout/formWizard1/shippingForm";
import StudentValidationForm from "@/components/forms/formLayout/formWizard1/studentValidationForm";
import VerticalValidationWizard from "@/components/forms/formLayout/formWizard1/verticalValidationWizard";
import React from "react";
import { Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container fluid>
      <Row>
        <NumberingWizard />
        <StudentValidationForm />
        <VerticalValidationWizard />
        <ShippingForm />
      </Row>
    </Container>
  );
};

export default Page;
