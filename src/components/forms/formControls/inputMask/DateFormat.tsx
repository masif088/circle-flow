import { Date, DateFormatTitle, DateFormatType } from "@/constants";
import Cleave from "cleave.js/react";
import { Col, Form, Label, Row } from "reactstrap";

const DateFormat = () => {
  return (
    <Col sm="6">
      <div className="card-wrapper border rounded-3 light-card checkbox-checked">
        <h6 className="sub-title">{DateFormatTitle}</h6>
        <Form>
          <Row className="g-3">
            <Col xs="12">
              <Label className="col-form-label">{Date}</Label>
              <Cleave
                className="form-control"
                options={{ date: true, delimiter: "-", datePattern: ["d", "m", "Y"] }}
                placeholder="DD-MM-YYYY"
              />
            </Col>
            <Col xs="12">
              <Label className="col-form-label">{DateFormatType}</Label>
              <Cleave
                className="form-control"
                options={{ date: true, delimiter: "-", datePattern: ["m", "Y"] }}
                placeholder="MM-YYYY"
              />
            </Col>
          </Row>
        </Form>
      </div>
    </Col>
  );
};
export default DateFormat;
