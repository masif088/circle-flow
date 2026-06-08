import CommonCardHeader from "@/components/shared/CommonCardHeader";
import {
  DateWithTime,
  HourPicker,
  PreloadingTime,
  TimePickerLimits,
  TimePickerMinMaxRange,
  TimePickerRange,
  TimePickerTitle,
} from "@/constants";
import { TimePickerSubtitle } from "@/data/forms/FormWidget";
import React from "react";
import { Card, CardBody, Col, Form, InputGroup, Label, Row } from "reactstrap";
import HourPickerComponent from "./HourPickerComponent";
import TimePickerComponent from "./TimePickerComponent";
import TimePickerWithLimitedTime from "./TimePickerWithLimitedTime";

const TimePicker = () => {
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => event.preventDefault();

  return (
    <Col xl="6">
      <Card>
        <CommonCardHeader title={TimePickerTitle} span={TimePickerSubtitle} />
        <CardBody className="main-flatpickr">
          <div className="card-wrapper border rounded-3">
            <Form className="timepicker-wrapper" onSubmit={handleSubmit}>
              <Row>
                <Col xxl="3" className="box-col-12 text-start">
                  <Label>{TimePickerTitle}</Label>
                </Col>
                <Col xxl="9" className="box-col-12">
                  <InputGroup>
                    <TimePickerComponent />
                  </InputGroup>
                </Col>
              </Row>
              <Row>
                <Col xxl="3" className="box-col-12 text-start">
                  <Label>{HourPicker}</Label>
                </Col>
                <Col xxl="9" className="box-col-12">
                  <InputGroup className="flatpicker-calender">
                    <HourPickerComponent />
                  </InputGroup>
                </Col>
              </Row>
              <Row>
                <Col xxl="3" className="box-col-12 text-start">
                  <Label>{TimePickerLimits}</Label>
                </Col>
                <Col xxl="9" className="box-col-12">
                  <InputGroup>
                    <TimePickerComponent />
                  </InputGroup>
                </Col>
              </Row>
              <Row>
                <Col xxl="3" className="box-col-12 text-start">
                  <Label>{PreloadingTime}</Label>
                </Col>
                <Col xxl="9" className="box-col-12">
                  <InputGroup>
                    <TimePickerComponent />
                  </InputGroup>
                </Col>
              </Row>
              <Row>
                <Col xxl="3" className="box-col-12 text-start">
                  <Label>{TimePickerRange}</Label>
                </Col>
                <Col xxl="9" className="box-col-12">
                  <InputGroup>
                    <TimePickerWithLimitedTime />
                  </InputGroup>
                </Col>
              </Row>
              <Row>
                <Col xxl="3" className="box-col-12 text-start">
                  <Label>{TimePickerMinMaxRange}</Label>
                </Col>
                <Col xxl="9" className="box-col-12">
                  <InputGroup className="flatpicker-calender">
                    <TimePickerWithLimitedTime />
                  </InputGroup>
                </Col>
              </Row>
              <Row>
                <Col xxl="3" className="box-col-12 text-start">
                  <Label>{DateWithTime}</Label>
                </Col>
                <Col xxl="9" className="box-col-12">
                  <InputGroup className="flatpicker-calender">
                    <TimePickerWithLimitedTime />
                  </InputGroup>
                </Col>
              </Row>
            </Form>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};
export default TimePicker;
