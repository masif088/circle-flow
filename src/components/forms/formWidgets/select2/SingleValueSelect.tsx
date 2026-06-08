import CommonCardHeader from "@/components/shared/CommonCardHeader";
import { SingleValueSelectTitle } from "@/constants";
import { SingleValueSelectData, SingleValueSelectSubtitle } from "@/data/forms/FormWidget";
import { Select } from "antd";
import { Card, CardBody, Col, Form, Row } from "reactstrap";

const SingleValueSelect = () => {
  return (
    <Col md="12">
      <Card className="title-line">
        <CommonCardHeader title={SingleValueSelectTitle} span={SingleValueSelectSubtitle} />
        <CardBody>
          <Form>
            <Row className="g-3">
              {SingleValueSelectData.map((item, index) => (
                <Col xl="3" sm="6" key={index}>
                  <Select className="selectMode bg-light-primary w-100" defaultValue={item[0]} options={item} />
                </Col>
              ))}
            </Row>
          </Form>
        </CardBody>
      </Card>
    </Col>
  );
};

export default SingleValueSelect;
