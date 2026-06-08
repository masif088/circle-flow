import { Col, Form, Input, InputGroup, InputGroupText, Label, Row } from "reactstrap";

const WalletPoints = () => {
  return (
    <Form>
      <Row className="mb-3">
        <Label md={3}>Signup Points</Label>
        <Col md={9}>
          <InputGroup>
            <InputGroupText>
              <i className="fa fa-gem"></i>
            </InputGroupText>
            <Input type="number" defaultValue="150" placeholder="Enter signup points" />
          </InputGroup>
          <div className="helper-text">
            <p className="fst-italic c-o-light">*Provide points to new users as a signup incentive.</p>
          </div>
        </Col>
      </Row>

      <Row className="mb-3">
        <Label md={3}>Min Per Order Amount</Label>
        <Col md={9}>
          <InputGroup>
            <InputGroupText>
              <i className="fa fa-dollar"></i>
            </InputGroupText>
            <Input type="number" defaultValue="100" placeholder="Enter min per order amount" />
          </InputGroup>
          <div className="helper-text">
            <p className="fst-italic c-o-light">*Collect points when orders meet or exceed the minimum value.</p>
          </div>
        </Col>
      </Row>

      <Row className="mb-3">
        <Label md={3}>Point Currency Ratio</Label>
        <Col md={9}>
          <Input type="number" defaultValue="30" placeholder="Enter point current ratio" />
          <div className="helper-text">
            <p className="fst-italic c-o-light">*Determine the conversion factor from points to currency.</p>
          </div>
        </Col>
      </Row>

      <Row className="mb-3">
        <Label md={3}>Reward Per Order Point</Label>
        <Col md={9}>
          <Input type="number" defaultValue="10" placeholder="Enter reward per order point" />
          <div className="helper-text">
            <p className="fst-italic c-o-light">
              *Earn reward points based on each orders value.
              <br />
              (Rewards Points = (Total Order Amount / Min Per Order Amount) * Reward Per Order Point)
            </p>
          </div>
        </Col>
      </Row>
    </Form>
  );
};

export default WalletPoints;
