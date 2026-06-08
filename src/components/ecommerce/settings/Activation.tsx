import { Col, FormGroup, Input, Label, Row } from "reactstrap";

const Activation = () => {
  return (
    <>
      <Row className="mb-3">
        <Col md={3}>
          <Label className="mb-0">Multivendor</Label>
        </Col>
        <Col md={9}>
          <FormGroup check inline switch>
            <Input color="primary" type="checkbox" />
            <p>
              <i data-feather="info"></i>*Enable or disable external vendors access to our online store.
            </p>
          </FormGroup>
        </Col>
      </Row>

      <Row className="mb-3">
        <Col md={3}>
          <Label className="mb-0">Enable Wallet</Label>
        </Col>
        <Col md={9}>
          <FormGroup check inline switch>
            <Input color="primary" type="checkbox" />
            <p>
              <i data-feather="info"></i>*Enable the use of wallet balance for payment during checkout.
            </p>
          </FormGroup>
        </Col>
      </Row>

      <Row className="mb-3">
        <Col md={3}>
          <Label className="mb-0">Enable Point</Label>
        </Col>
        <Col md={9}>
          <FormGroup check inline switch>
            <Input color="primary" type="checkbox" />
            <p>
              <i data-feather="info"></i>*Enable the use of points for payment during checkout.
            </p>
          </FormGroup>
        </Col>
      </Row>

      <Row className="mb-3">
        <Col md={3}>
          <Label className="mb-0">Coupon Enable</Label>
        </Col>
        <Col md={9}>
          <FormGroup check inline switch>
            <Input color="primary" type="checkbox" />
            <p>
              <i data-feather="info"></i>*Allow customers to use coupons for payment at checkout.
            </p>
          </FormGroup>
        </Col>
      </Row>

      <Row className="mb-3">
        <Col md={3}>
          <Label className="mb-0">Hide Stock Product</Label>
        </Col>
        <Col md={9}>
          <FormGroup check inline switch>
            <Input color="primary" type="checkbox" />
            <p>
              <i data-feather="info"></i>*Decide whether to show product stock or not.
            </p>
          </FormGroup>
        </Col>
      </Row>
    </>
  );
};

export default Activation;
