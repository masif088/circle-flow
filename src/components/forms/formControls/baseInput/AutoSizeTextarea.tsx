import CommonCardHeader from "@/components/shared/CommonCardHeader";
import { AutoSizeTextareaTitle } from "@/constants";
import { AutoSizeTextareaSubTitle } from "@/data/forms/FormControls";
import { Card, CardBody, Col, Form, Label, Row } from "reactstrap";

const AutoSizeTextarea = () => {
  return (
    <Col lg="6">
      <Card>
        <CommonCardHeader title={AutoSizeTextareaTitle} span={AutoSizeTextareaSubTitle} />
        <CardBody className="autosize-textarea">
          <Form onSubmit={(e) => e.preventDefault()}>
            <Row className="g-3">
              <Col xs="12">
                <Label>Using SPAN Tag</Label>
                <span className="textarea" contentEditable></span>
              </Col>
              <Col xs="12">
                <Label>Using Javascript</Label>
                <textarea className="textarea autosize-area" rows={2} placeholder="Enter your message..."></textarea>
              </Col>
            </Row>
          </Form>
        </CardBody>
      </Card>
    </Col>
  );
};

export default AutoSizeTextarea;
