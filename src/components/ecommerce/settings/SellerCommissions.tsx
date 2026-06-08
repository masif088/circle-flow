import { Col, Form, FormGroup, Input, InputGroup, InputGroupText, Label, Row } from "reactstrap";

const SellerCommissions = () => {
  return (
    <Form>
      <Row className="mb-3">
        <Col md={3}>
          <Label className="mb-0">Status</Label>
        </Col>
        <Col md={9}>
          <FormGroup check inline switch>
            <Input color="primary" type="checkbox" />
          </FormGroup>
        </Col>
      </Row>

      <Row className="mb-3">
        <Col md={3}>
          <Label className="mb-0">Min Withdraw Amount</Label>
        </Col>
        <Col md={9}>
          <InputGroup>
            <InputGroupText>
              <i className="fa fa-dollar-sign"></i>
            </InputGroupText>
            <Input type="number" placeholder="Enter min withdraw amount" />
          </InputGroup>
          <div className="helper-text">
            <p className="fst-italic c-o-light">
              *Payout Minimum for Sellers: Specify the min amount sellers can request for withdrawal.
            </p>
          </div>
        </Col>
      </Row>

      <Row className="mb-3">
        <Col md={3}>
          <Label className="mb-0">Commission Rate</Label>
        </Col>
        <Col md={9}>
          <InputGroup>
            <Input type="number" placeholder="Enter default commission rate" />
            <InputGroupText>%</InputGroupText>
          </InputGroup>
          <div className="helper-text">
            <p className="fst-italic c-o-light">
              *Set the rate at which admin receives a commission from seller earnings.
            </p>
          </div>
        </Col>
      </Row>

      <Row className="mb-3 g-lg-3 g-0">
        <Col md={3}>
          <Label className="mb-0">Category Based Commission</Label>
        </Col>
        <Col md={9}>
          <InputGroup>
            <FormGroup check inline switch>
              <Input color="primary" type="checkbox" />
            </FormGroup>
            <div className="helper-text">
              <p className="fst-italic c-o-light">
                *Enable the functionality to apply commissions based on product categories. To configure, navigate to
                the Product Category module and set the respective commission rates.
              </p>
            </div>
          </InputGroup>
        </Col>
      </Row>
    </Form>
  );
};

export default SellerCommissions;
