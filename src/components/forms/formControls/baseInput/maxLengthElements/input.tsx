import CommonCardHeader from "@/components/shared/CommonCardHeader";
import { MaxLengthElementsTitle } from "@/constants";
import { MaxLengthElementsSubTitle } from "@/data/forms/FormControls";
import { Card, CardBody, Col, Form, Label, Row } from "reactstrap";
import MaxLengthInput from "./MaxLengthInput";

const MaxLengthElements = () => {
  return (
    <Col md="12">
      <Card>
        <CommonCardHeader title={MaxLengthElementsTitle} span={MaxLengthElementsSubTitle} />
        <CardBody>
          <Form onSubmit={(e) => e.preventDefault()}>
            <Row className="g-3 custom-input">
              <Col sm="6">
                <Label>Basic Maxlength</Label>
                <MaxLengthInput maxLength={10} badgePosition="bottom-right" color="info" />
              </Col>
              <Col sm="6">
                <Label>Change the threshold value</Label>
                <MaxLengthInput maxLength={10} badgePosition="bottom-right" color="warning" />
              </Col>
              <Col sm="6">
                <Label>Show</Label>
                <MaxLengthInput maxLength={10} badgePosition="bottom-right" color="success" endColor="danger" />
              </Col>
              <Col sm="6">
                <Label>Customized Text</Label>
                <MaxLengthInput maxLength={10} badgePosition="bottom-right" color="warning" customizedText={true} />
              </Col>
              <Col xs="12">
                <Label>Basic Textarea</Label>
                <MaxLengthInput
                  type="textarea"
                  maxLength={25}
                  rows={3}
                  badgePosition="bottom-right"
                  color="warning"
                  className="custom-scrollbar"
                />
              </Col>
              <Col xs="12">
                <Row className="g-3">
                  <Col xs="12">
                    <Label>Badge Positions: (top-left ,top-right,bottom-left,bottom-right)</Label>
                  </Col>
                  <Col sm="6" lg="3">
                    <MaxLengthInput
                      placeholder="Position top-left"
                      maxLength={15}
                      badgePosition="top-left"
                      color="primary"
                    />
                  </Col>
                  <Col sm="6" lg="3">
                    <MaxLengthInput
                      placeholder="Position top-right"
                      maxLength={15}
                      badgePosition="top-right"
                      color="secondary"
                    />
                  </Col>
                  <Col sm="6" lg="3">
                    <MaxLengthInput
                      placeholder="Position bottom-right"
                      maxLength={15}
                      badgePosition="bottom-right"
                      color="warning"
                    />
                  </Col>
                  <Col sm="6" lg="3">
                    <MaxLengthInput
                      placeholder="Position bottom-left"
                      maxLength={15}
                      badgePosition="bottom-left"
                      color="info"
                    />
                  </Col>
                </Row>
              </Col>
            </Row>
          </Form>
        </CardBody>
      </Card>
    </Col>
  );
};

export default MaxLengthElements;
