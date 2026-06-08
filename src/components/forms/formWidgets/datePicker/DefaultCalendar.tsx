import CommonCardHeader from "@/components/shared/CommonCardHeader";
import { DefaultCalendarTitle } from "@/constants";
import { DefaultCalendarSubtitle } from "@/data/forms/FormWidget";
import { useState } from "react";
import Calendar from "react-calendar";
import { Card, CardBody, Col, Input, InputGroup, Row } from "reactstrap";

const DefaultCalendar = () => {
  const [date, setDate] = useState<Date>(new Date());
  const formattedDate = `${date.getDate()} - ${date.getMonth() + 1} - ${date.getFullYear()}`;
  return (
    <Col xl="6">
      <Card>
        <CommonCardHeader title={DefaultCalendarTitle} span={DefaultCalendarSubtitle} />
        <CardBody className="card-wrapper">
          <Row className="g-3">
            <Col xs="12">
              <InputGroup className="main-inline-calender">
                <Input className="mb-2" placeholder={formattedDate} readOnly />
                <Calendar onChange={(value) => setDate(value as Date)} value={date} className="w-100" />
              </InputGroup>
            </Col>
          </Row>
        </CardBody>
      </Card>
    </Col>
  );
};
export default DefaultCalendar;
