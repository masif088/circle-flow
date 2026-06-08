import { PaymentMethods, PaymentStatus } from "@/data/ecommerce/Order";
import { useState } from "react";
import { Typeahead } from "react-bootstrap-typeahead";
import DatePicker from "react-datepicker";
import { Button, Card, CardBody, Col, InputGroup, Label, Row } from "reactstrap";

const OrderHistoryFilter = () => {
  const [startDate, setStartDate] = useState<Date | null>(new Date());
  const handleChange = (date: Date | null) => setStartDate(date);

  return (
    <Col xs="12">
      <Card>
        <CardBody>
          <Row className="g-3 custom-input">
            <Col md="6" xl>
              <Label>From:</Label>
              <InputGroup className="flatpicker-calender">
                <DatePicker className="form-control flatpickr-input" selected={startDate} onChange={handleChange} />
              </InputGroup>
            </Col>
            <Col md="6" xl>
              <Label>To:</Label>
              <InputGroup className="flatpicker-calender">
                <DatePicker className="form-control flatpickr-input" selected={startDate} onChange={handleChange} />
              </InputGroup>
            </Col>
            <Col md="6" xl>
              <Label>Payment Status</Label>
              <Typeahead id="basic-typeahead" labelKey="name" placeholder="Payment Status" options={PaymentStatus} />
            </Col>
            <Col md="6" xl>
              <Label>Payment Methods</Label>
              <Typeahead id="basic-typeahead" labelKey="name" placeholder="Payment Methods" options={PaymentMethods} />
            </Col>
            <Col className="d-flex justify-content-start align-items-center m-t-40">
              <Button color="primary" className="f-w-500">
                Submit
              </Button>
            </Col>
          </Row>
        </CardBody>
      </Card>
    </Col>
  );
};

export default OrderHistoryFilter;
