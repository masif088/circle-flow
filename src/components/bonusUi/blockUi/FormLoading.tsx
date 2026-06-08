import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData } from "@/data/bonusUi/BlockUi";
import { LoaderVariant } from "@/types/bonusUi";
import { useEffect, useState } from "react";
import { OrbitProgress } from "react-loading-indicators";
import { Button, Col, Form, FormGroup, Input, Label, Row } from "reactstrap";

const FormLoading = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [variant, setVariant] = useState<LoaderVariant>(undefined);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isLoading) {
      timer = setTimeout(() => {
        setIsLoading(false);
        setVariant(undefined);
      }, 1500);
    }
    return () => clearTimeout(timer);
  }, [isLoading]);

  const triggerLoading = (loaderVariant?: LoaderVariant) => {
    setIsLoading(true);
    setVariant(loaderVariant);
  };

  return (
    <Col xl="12">
      <CommonCardWrapper heading={CardHeaderData.FormLoading} className="block-header">
        <div className="form-main-wrapper">
          <div className={`form-block-wrapper position-relative`}>
            <div className="card-wrapper border rounded-3 pay-info light-card">
              <Form className="needs-validation" noValidate>
                <Row className="g-3">
                  <Col md="12">
                    <Label htmlFor="placeholdername">Card Holder</Label>
                    <Input id="placeholdername" type="text" required placeholder="Enter card holder name" />
                  </Col>
                  <Col md="4">
                    <Label htmlFor="holdernumber">Card Number</Label>
                    <Input id="holdernumber" type="number" required placeholder="xxxx xxxx xxxx xxxx" />
                  </Col>
                  <Col md="4">
                    <Label htmlFor="expirationdates">Expiration(MM/YY)</Label>
                    <Input id="expirationdates" type="number" required placeholder="xx/xx" />
                  </Col>
                  <Col md="4">
                    <Label htmlFor="cvvNumber-c">CVV</Label>
                    <Input id="cvvNumber-c" type="number" required />
                  </Col>
                  <Col xs="12">
                    <FormGroup check>
                      <Input className="checkbox-primary" id="invalidCheck-c" type="checkbox" required />
                      <Label check htmlFor="invalidCheck-c">
                        All the above information is correct
                      </Label>
                    </FormGroup>
                  </Col>
                </Row>
              </Form>
            </div>
            {isLoading && (
              <div
                className={`${
                  variant === "spokes" || variant === "dotted" ? "loader-overlay-bg-dark" : "loader-overlay-bg"
                } loader-overlay`}
              >
                <OrbitProgress
                  variant={variant}
                  color={`${variant === "spokes" || variant === "dotted" ? "white" : "#a3a4a3"}`}
                  size="small"
                />
              </div>
            )}
          </div>

          <div className="common-flex mt-3">
            <Button color="primary" onClick={() => triggerLoading(undefined)}>
              Block Loader 1
            </Button>
            <Button color="primary" onClick={() => triggerLoading("spokes")}>
              Block Loader 2
            </Button>
            <Button color="primary" onClick={() => triggerLoading("dotted")}>
              Block Loader 3
            </Button>
          </div>
        </div>
      </CommonCardWrapper>
    </Col>
  );
};

export default FormLoading;
