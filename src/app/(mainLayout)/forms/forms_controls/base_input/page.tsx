"use client";
import AutoSizeTextarea from "@/components/forms/formControls/baseInput/AutoSizeTextarea";
import BasicFloatingInputControl from "@/components/forms/formControls/baseInput/basicFloatingInputControl";
import BasicForm from "@/components/forms/formControls/baseInput/BasicForm";
import BasicHtmlInputControl from "@/components/forms/formControls/baseInput/basicHtmlInputControl";
import DynamicFormField from "@/components/forms/formControls/baseInput/dynamicFormField";
import EdgesInputStyle from "@/components/forms/formControls/baseInput/edgesInputStyle";
import FileInput from "@/components/forms/formControls/baseInput/fileInput";
import FlatInputStyle from "@/components/forms/formControls/baseInput/FlatInputStyle";
import FloatingForm from "@/components/forms/formControls/baseInput/FloatingForm";
import FormControlSizing from "@/components/forms/formControls/baseInput/FormControlSizing";
import MaxLengthElements from "@/components/forms/formControls/baseInput/maxLengthElements/input";
import RaiseInputStyle from "@/components/forms/formControls/baseInput/raiseInputStyle";
import SelectSizing from "@/components/forms/formControls/baseInput/SelectSizing";
import React from "react";
import { Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container fluid>
      <Row>
        <BasicForm />
        <FloatingForm />
        <SelectSizing />
        <FormControlSizing />
        <FileInput />
        <FlatInputStyle />
        <BasicHtmlInputControl />
        <BasicFloatingInputControl />
        <EdgesInputStyle />
        <RaiseInputStyle />
        <DynamicFormField />
        <AutoSizeTextarea />
        <MaxLengthElements />
      </Row>
    </Container>
  );
};

export default Page;
