import CommonCardHeader from "@/components/shared/CommonCardHeader";
import { BootstrapCalendarTitle } from "@/constants";
import { ReactstrapCalendarData, ReactstrapCalendarSubtitle } from "@/data/forms/FormWidget";
import { Card, CardBody, Col, Input, Label, Row } from "reactstrap";

const ReactstrapCalendar = () => {
  return (
    <Col xl="6">
      <Card className="bootstrap-calendar">
        <CommonCardHeader title={BootstrapCalendarTitle} span={ReactstrapCalendarSubtitle} />
        <CardBody className="card-wrapper timepicker-wrapper">
          {ReactstrapCalendarData.map((data) => (
            <Row key={data.id}>
              <Col md="3">
                <Label className="col-form-label">{data.labelText}</Label>
              </Col>
              <Col md="9">
                <Input type={data.type} defaultValue={data.value} />
              </Col>
            </Row>
          ))}
        </CardBody>
      </Card>
    </Col>
  );
};
export default ReactstrapCalendar;
