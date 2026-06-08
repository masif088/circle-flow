import CommonCardHeader from "@/components/shared/CommonCardHeader";
import { DefaultSelectTitle } from "@/constants";
import { DefaultSelectSubtitle } from "@/data/forms/FormWidget";
import { Select } from "antd";
import { Card, CardBody, Col, Form, Row } from "reactstrap";

const DefaultSelect = () => {
  return (
    <Col sm="6">
      <Card className="title-line">
        <CommonCardHeader title={DefaultSelectTitle} span={DefaultSelectSubtitle} />
        <CardBody>
          <Form>
            <Row className="g-3">
              <Col xl="3" sm="6">
                <Select
                  className="w-100"
                  defaultValue={[
                    { label: "tag1", value: "tag1" },
                    { label: "tag2", value: "tag2" },
                  ]}
                  mode="tags"
                />
              </Col>
            </Row>
          </Form>
        </CardBody>
      </Card>
    </Col>
  );
};

export default DefaultSelect;
