import React, { useState } from "react";
import CommonDropdown from "../default/CommonDropdown";
import Flatpickr from "react-flatpickr";
import { Card, CardHeader, CardBody, Col, InputGroup } from "reactstrap";

const SchoolCalendar = () => {
  const [date, setDate] = useState<Date | Date[]>(new Date());
  return (
    <Col xl="4" sm="6" className="order-0">
      <Card className="default-inline-calender">
        <CardHeader className="card-no-border">
          <div className="header-top">
            <h5>School Calendar</h5>
            <CommonDropdown />
          </div>
        </CardHeader>
        <CardBody className="pt-0 school-calender">
          <InputGroup className="main-inline-calender">
            <Flatpickr
              options={{
                inline: true,
                defaultDate: "2025-09-03",
              }}
              value={date}
              onChange={(selectedDates) => setDate(selectedDates)}
              render={({}, ref) => <div ref={ref} />}
            />
          </InputGroup>
        </CardBody>
      </Card>
    </Col>
  );
};

export default SchoolCalendar;
