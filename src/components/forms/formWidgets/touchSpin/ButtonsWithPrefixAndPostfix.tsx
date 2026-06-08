import CommonCardHeader from "@/components/shared/CommonCardHeader";
import { ButtonsWithPrefixAndPostfixs, PostText, PreText } from "@/constants";
import { TouchSpinData4 } from "@/data/forms/FormWidget";
import { useState } from "react";
import { Button, Card, CardBody, Col, Input, InputGroup } from "reactstrap";

const ButtonsWithPrefixAndPostfix = () => {
  const [values, setValues] = useState([0, 0]);
  const handleIncrement = (index: number) => {
    setValues((previousValues) => {
      return previousValues.map((value, i) => (i === index ? value + 1 : value));
    });
  };
  const handleDecrement = (index: number) => {
    setValues((previousValues) => {
      return previousValues.map((value, i) => (i === index && value > 0 ? value - 1 : value));
    });
  };

  return (
    <Col xl="6">
      <Card className="title-line Prefix-card">
        <CommonCardHeader title={ButtonsWithPrefixAndPostfixs} span={TouchSpinData4} />
        <CardBody className="common-flex pre-post-touchspin bg-touchspin">
          <InputGroup>
            <Button color="warning" className="decrement-touchspin btn-touchspin" onClick={() => handleDecrement(0)}>
              <i className="fa fa-minus"></i>
            </Button>
            <Button color="warning" outline id="button-addon1" className="px-2" type="button">
              {PreText}
            </Button>
            <Input className="input-touchspin spin-outline-primary" type="number" value={values[0]} readOnly />
            <Button color="warning" className="increment-touchspin btn-touchspin" onClick={() => handleIncrement(0)}>
              <i className="fa fa-plus"> </i>
            </Button>
          </InputGroup>
          <InputGroup>
            <Button color="warning" className="decrement-touchspin btn-touchspin" onClick={() => handleDecrement(1)}>
              <i className="fa fa-minus"></i>
            </Button>
            <Input className="input-touchspin spin-outline-primary" type="number" value={values[1]} readOnly />
            <Button color="warning" outline id="button-addon2" className="px-2" type="button">
              {PostText}
            </Button>
            <Button color="warning" className="increment-touchspin btn-touchspin" onClick={() => handleIncrement(1)}>
              <i className="fa fa-plus"></i>
            </Button>
          </InputGroup>
        </CardBody>
      </Card>
    </Col>
  );
};

export default ButtonsWithPrefixAndPostfix;
