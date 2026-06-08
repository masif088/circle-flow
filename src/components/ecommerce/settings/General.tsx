import { YourContent } from "@/constants";
import { Cities } from "@/data/ecommerce/Settings";
import { Typeahead } from "react-bootstrap-typeahead";
import SimpleMdeReact from "react-simplemde-editor";
import { Col, Form, Input, InputGroup, InputGroupText, Label, Row } from "reactstrap";

const General = () => {
  return (
    <Form>
      <Row className="mb-3">
        <Label md={3}>Meta Title</Label>
        <Col md={9}>
          <Input type="text" placeholder="Enter meta title" required />
        </Col>
      </Row>

      <Row className="mb-3">
        <Label md={3}>Meta Description</Label>
        <Col md={9}>
          <div className="toolbar-box">
            <SimpleMdeReact
              id="editor_container"
              placeholder={YourContent}
              options={{ autofocus: true, spellChecker: false }}
            />
          </div>
        </Col>
      </Row>

      <Row className="mb-3">
        <Label md={3}>Currency</Label>
        <Col md={9}>
          <Input type="select">
            <option value="usd">USD</option>
            <option value="inr">INR</option>
            <option value="gbp">GBP</option>
            <option value="eur">EUR</option>
          </Input>
        </Col>
      </Row>

      <Row className="mb-3">
        <Label md={3}>Timezone</Label>
        <Col md={9}>
          <Typeahead className="custom-scrollbar" labelKey="name" placeholder="Timezone" options={Cities} />
        </Col>
      </Row>

      <Row className="mb-3">
        <Label md={3}>Min Order Amount</Label>
        <Col md={9}>
          <InputGroup>
            <InputGroupText>
              <i className="fa-solid fa-dollar-sign"></i>
            </InputGroupText>
            <Input type="number" defaultValue="0" placeholder="Enter min order amount" />
          </InputGroup>
          <div className="helper-text">
            <p className="fst-italic c-o-light">
              *Please enter the minimum amount required for an order to be processed.
            </p>
          </div>
        </Col>
      </Row>

      <Row className="mb-3">
        <Label md={3}>Min Order Free Shipping</Label>
        <Col md={9}>
          <InputGroup>
            <InputGroupText>
              <i className="fa-solid fa-dollar-sign"></i>
            </InputGroupText>
            <Input type="number" defaultValue="55" placeholder="Enter min order free shipping" />
          </InputGroup>
          <div className="helper-text">
            <p className="fst-italic c-o-light">*Please enter the minimum order amount for free shipping.</p>
          </div>
        </Col>
      </Row>
    </Form>
  );
};

export default General;
