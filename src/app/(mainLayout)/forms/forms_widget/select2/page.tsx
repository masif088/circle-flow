"use client";
import AutocompleteWords from "@/components/forms/formWidgets/select2/AutocompleteWords";
import ColorsSelectOptions from "@/components/forms/formWidgets/select2/ColorsSelectOptions";
import CustomizeEmails from "@/components/forms/formWidgets/select2/CustomizeEmails";
import DefaultSelect from "@/components/forms/formWidgets/select2/DefaultSelect";
import DisabledReadonly from "@/components/forms/formWidgets/select2/DisabledReadonly";
import FlagsSelection from "@/components/forms/formWidgets/select2/FlagsSelection";
import MovieSuggestions from "@/components/forms/formWidgets/select2/MovieSuggestions";
import RandomSuggestions from "@/components/forms/formWidgets/select2/RandomSuggestions";
import ReadonlyOptions from "@/components/forms/formWidgets/select2/ReadonlyOptions";
import ReadWriteOptions from "@/components/forms/formWidgets/select2/ReadWriteOptions";
import SelectInputUsingSearch from "@/components/forms/formWidgets/select2/SelectInputUsingSearch";
import SingleValueSelect from "@/components/forms/formWidgets/select2/SingleValueSelect";
import TelephoneInput from "@/components/forms/formWidgets/select2/TelephoneInput";
import React from "react";
import { Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container fluid>
      <div className="select2-drpdwn">
        <Row>
          <SingleValueSelect />
          <DefaultSelect />
          <RandomSuggestions />
          <ColorsSelectOptions />
          <FlagsSelection />
          <ReadonlyOptions />
          <ReadWriteOptions />
          <DisabledReadonly />
          <CustomizeEmails />
          <TelephoneInput />
          <MovieSuggestions />
          <AutocompleteWords />
          <SelectInputUsingSearch />
        </Row>
      </div>
    </Container>
  );
};

export default Page;
