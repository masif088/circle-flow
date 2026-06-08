"use client";
import CommonCardHeader from "@/components/shared/CommonCardHeader";
import DateFormat from "@/components/forms/formControls/inputMask/DateFormat";
import DefaultInputMask from "@/components/forms/formControls/inputMask/DefaultInputMask";
import TimeFormat from "@/components/forms/formControls/inputMask/TimeFormat";
import { InputMaskTitle } from "@/constants";
import { InputMasksSubTitle } from "@/data/forms/FormControls";
import React from "react";
import { Card, CardBody, Col, Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container fluid>
      <Row>
        <Col xs="12">
          <Card>
            <CommonCardHeader title={InputMaskTitle} span={InputMasksSubTitle} />
            <CardBody className="input-mask">
              <Row className="g-3">
                <DateFormat />
                <TimeFormat />
                <DefaultInputMask />
              </Row>
            </CardBody>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Page;
