"use client";
import CalendarEvents from "@/components/calendar/CalendarEvents";
import DragCalendar from "@/components/calendar/DragCalendar";
import { Card, CardBody, Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container fluid className="calendar-basic">
      <Card>
        <CardBody>
          <Row>
            <CalendarEvents />
            <DragCalendar />
          </Row>
        </CardBody>
      </Card>
    </Container>
  );
};

export default Page;
