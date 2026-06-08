import { CryptoCards } from "@/data/dashboard/Crypto";
import { Button, Card, CardBody, CardHeader, Col, Form, FormGroup, Input, Label } from "reactstrap";
import CommonDropdown from "../default/CommonDropdown";

const BuySellCoins = () => {
  return (
    <>
      {CryptoCards.map((card) => (
        <Col sm="6" key={card.id}>
          <Card>
            <CardHeader className="card-no-border">
              <div className="header-top gap-1">
                <h5>{card.title}</h5>
                <CommonDropdown />
              </div>
            </CardHeader>
            <CardBody className="pt-0">
              <Form className="theme-form crypto-form">
                {card.fields.map((field, i) => (
                  <FormGroup key={i} className="mb-xxl-4 mb-3">
                    <Label className="f-light mt-1" for={field.id}>
                      {field.label}
                    </Label>
                    <div className="position-relative">
                      <Input id={field.id} type="number" placeholder={field.placeholder} />
                      <Input type="select" className={`form-select crypto-select ${field.selectClass}`}>
                        {field.options.map((opt, idx) => (
                          <option key={idx}>{opt}</option>
                        ))}
                      </Input>
                    </div>
                  </FormGroup>
                ))}
                <Button color="primary" className="btn-hover-effect w-100" type="button">
                  {card.buttonText}
                </Button>
              </Form>
            </CardBody>
          </Card>
        </Col>
      ))}
    </>
  );
};

export default BuySellCoins;
