"use client";
import BusinessWizard from "@/components/forms/formLayout/formWizard2/businessWizard";
import CustomWizard from "@/components/forms/formLayout/formWizard2/customWizard";
import { BusinessVerticalTitle, BusinessWizardTitle, CustomHorizontalTitle, CustomVerticalTitle } from "@/constants";
import React from "react";
import { Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container fluid>
      <Row>
        <CustomWizard title={CustomHorizontalTitle} navColClass="col-12" tabColClass="col-12" differentId />
        <BusinessWizard
          title={BusinessVerticalTitle}
          divClass="vertical-options"
          navColClass="col-xl-3"
          tabColClass="col-xl-9"
        />
        <CustomWizard
          title={CustomVerticalTitle}
          divClass="vertical-options"
          navColClass="col-md-3"
          tabColClass="col-md-9"
        />
        <BusinessWizard title={BusinessWizardTitle} navColClass="col-12" tabColClass="col-12" />
      </Row>
    </Container>
  );
};

export default Page;
