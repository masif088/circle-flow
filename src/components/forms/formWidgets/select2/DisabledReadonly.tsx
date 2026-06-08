import CommonCardHeader from "@/components/shared/CommonCardHeader";
import { DisabledReadonlyTitle } from "@/constants";
import { DisabledReadonlySubtitle } from "@/data/forms/FormWidget";
import { Select } from "antd";
import { Card, CardBody, Col, Form, Row } from "reactstrap";

const DisabledReadonly = () => {
  return (
    <Col sm="6">
      <Card className="title-line">
        <CommonCardHeader title={DisabledReadonlyTitle} span={DisabledReadonlySubtitle} />
        <CardBody>
          <Form>
            <Row className="g-3">
              <Col xl="3" sm="6">
                <Select className="w-100" mode="tags" value={["tag1", "tag2", "Accent"]} disabled />
              </Col>
            </Row>
          </Form>
        </CardBody>
      </Card>
    </Col>
  );
};

export default DisabledReadonly;
