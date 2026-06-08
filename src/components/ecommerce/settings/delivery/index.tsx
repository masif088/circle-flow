import { useState } from "react";
import { Col, Form, FormGroup, Input, Label, Row } from "reactstrap";
import DynamicField from "./DynamicField";

const Delivery = () => {
  const [data, setData] = useState<number[]>([]);

  const addField = () => {
    setData((prev) => [...prev, prev.length + 1]);
  };

  const removeValue = (item: number) => {
    setData(
      data.filter((value) => {
        return value !== item;
      })
    );
  };

  return (
    <Form>
      <Row className="mb-3">
        <Label md={3}>Title</Label>
        <Col md={9}>
          <Input type="text" defaultValue="Standard Delivery" placeholder="Enter title" />
        </Col>
      </Row>

      <Row className="mb-3">
        <Label md={3}>Description</Label>
        <Col md={9}>
          <Input type="text" defaultValue="Approx 2 to 5 Days" placeholder="Enter description" />
        </Col>
      </Row>

      <Row className="mb-3">
        <Col md={3} sm={4} xs="auto">
          <Label className="mb-0">Same Day Delivery</Label>
        </Col>
        <Col md={9} sm={8} xs="auto">
          <FormGroup check inline switch>
            <Input color="primary" type="checkbox" />
          </FormGroup>
        </Col>
      </Row>

      <Row className="mb-3">
        <Col xs={12}>
          <Row className="mb-3">
            <Label md={3}>Title</Label>
            <Col md={9}>
              <Input type="text" defaultValue="Express Delivery" placeholder="Enter title" />
            </Col>
          </Row>

          <Row className="mb-3">
            <Label md={3}>Description</Label>
            <Col md={9}>
              <Input type="text" defaultValue="Schedule" placeholder="Enter description" />
            </Col>
          </Row>

          <Row className="mb-3">
            <Label md={3}>Default Delivery</Label>
            <Col md={9}>
              <div className="panel panel-default">
                <div className="panel-body">
                  <div id="delivery_fields"></div>
                  {data.map((item: number, index: number) => (
                    <DynamicField
                      key={index}
                      remove={(item: number) => removeValue(item)}
                      item={item}
                      btnColor="danger"
                    />
                  ))}
                  <DynamicField add={addField} />
                </div>
              </div>
            </Col>
          </Row>
        </Col>
      </Row>
    </Form>
  );
};

export default Delivery;
