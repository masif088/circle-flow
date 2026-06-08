"use client";
import CommonTableComponent from "@/components/tables/reactstrapTables/tableComponents/CommonTableComponent";
import { AlertTitle, BadgesTitle, CheckboxTitle, Inputs, ProgressbarTitle, RadioButtonsTitle, Select, SwitchTitle, TooltipTriggersTitle, UIComponentsTitle } from "@/constants";
import { AlertTableData, BadgesTableData, CheckboxTableData, InputTableData, ProgressTableData, RadioBoxTableData, SelectBoxTableData, SwitchTableData, ToolTipTriggersData, UiComponentTableData } from "@/data/tables/reactstrapTables/TableComponents";
import React from "react";
import { Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container fluid>
      <Row>
        <CommonTableComponent title={UIComponentsTitle} data={UiComponentTableData} />
        <CommonTableComponent title={AlertTitle} data={AlertTableData} />
        <CommonTableComponent title={ProgressbarTitle} data={ProgressTableData} tableClass="checkbox-td-width" />
        <CommonTableComponent title={CheckboxTitle} data={CheckboxTableData} tableClass="checkbox-td-width" />
        <CommonTableComponent title={RadioButtonsTitle} data={RadioBoxTableData} tableClass="radio-first-col-width" />
        <CommonTableComponent title={Select} data={SelectBoxTableData} tableClass="checkbox-td-width" />
        <CommonTableComponent title={Inputs} data={InputTableData} tableClass="checkbox-td-width" />
        <CommonTableComponent title={BadgesTitle} data={BadgesTableData} />
        <CommonTableComponent title={TooltipTriggersTitle} data={ToolTipTriggersData} />
        <CommonTableComponent title={SwitchTitle} data={SwitchTableData} />
      </Row>
    </Container>
  );
};

export default Page;
