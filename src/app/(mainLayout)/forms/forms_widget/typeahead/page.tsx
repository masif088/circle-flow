"use client";
import BasicTypeAhead from "@/components/forms/formWidgets/typeahead/BasicTypeAhead";
import BloodHound from "@/components/forms/formWidgets/typeahead/BloodHound";
import CustomTemplates from "@/components/forms/formWidgets/typeahead/CustomTemplates";
import MultipleSectionsWithHeaders from "@/components/forms/formWidgets/typeahead/MultipleSectionsWithHeaders";
import PreFetch from "@/components/forms/formWidgets/typeahead/PreFetch";
import RemoteTypeAhead from "@/components/forms/formWidgets/typeahead/RemoteTypeAhead";
import RtlSupport from "@/components/forms/formWidgets/typeahead/RtlSupport";
import ScrollableDropdownMenu from "@/components/forms/formWidgets/typeahead/ScrollableDropdownMenu";
import React from "react";
import { Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container fluid>
      <Row>
        <BasicTypeAhead />
        <PreFetch />
        <BloodHound />
        <RemoteTypeAhead />
        <CustomTemplates />
        <MultipleSectionsWithHeaders />
        <ScrollableDropdownMenu />
        <RtlSupport />
      </Row>
    </Container>
  );
};

export default Page;
