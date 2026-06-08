import React from "react";
import { Button, Card, CardBody, CardHeader, Col } from "reactstrap";

const Summary = () => {
  return (
    <Col xs="12">
      <Card>
        <CardHeader className="card-no-border">
          <div className="header-top summary-header">
            <h5>Summary</h5>
            <div className="card-header-right-icon">
              <Button color="primary" href="/ecommerce/invoices/invoice_2" target="_blank">
                <i className="fa fa-file pe-2 f-14"></i>Invoice
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardBody className="pt-0">
          <ul className="tracking-total">
            <li>
              <h6>Subtotal </h6>
              <span> $775.00</span>
            </li>
            <li>
              <h6>Coupon Discount</h6>
              <span>(-)0.00</span>
            </li>
            <li>
              <h6>Shipping </h6>
              <span className="txt-primary">Free</span>
            </li>
            <li>
              <h6>Total</h6>
              <span>$775.00</span>
            </li>
          </ul>
        </CardBody>
      </Card>
    </Col>
  );
};

export default Summary;
