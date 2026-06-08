"use client";
import DatePicker from "@/components/forms/formWidgets/datePicker/datePicker";
import DefaultCalendar from "@/components/forms/formWidgets/datePicker/DefaultCalendar";
import ReactstrapCalendar from "@/components/forms/formWidgets/datePicker/ReactstrapCalendar";
import TimePicker from "@/components/forms/formWidgets/datePicker/timePicker";
import React from "react";
import { Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container fluid>
      <Row>
        <DefaultCalendar />
        <ReactstrapCalendar />
        <DatePicker />
        <TimePicker />
      </Row>
    </Container>
  );
};

export default Page;
