import { DayList, MonthList } from "@/data/Contacts";
import { Col, Input, Label, Row } from "reactstrap";

export default function MoreInfoDrop() {
  return (
    <>
      <Col md={12}>
        <Row className="g-3">
          <Col sm={4}>
            <Input type="select" id="birth_day">
              <option className="f-w-600">{"Day"}</option>
              {DayList.map((list, i) => (
                <option key={i}>{list}</option>
              ))}
            </Input>
          </Col>
          <Col sm={4}>
            <Input type="select">
              <option className="f-w-600">{"Month"}</option>
              {MonthList.map((list, index) => (
                <option key={index}>{list}</option>
              ))}
            </Input>
          </Col>
          <Col sm={4}>
            <Input id="birth_year" type="text" placeholder="year" />
          </Col>
        </Row>
      </Col>
      <Col md={12}>
        <Row className="g-3">
          <Col sm={6}>
            <Label>{"Personality"}</Label>
            <Input type="text" required />
          </Col>
          <Col sm={6}>
            <Label>{"Interest"}</Label>
            <Input type="text" required />
          </Col>
        </Row>
      </Col>
    </>
  );
}
