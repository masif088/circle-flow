import CommonCardHeader from "@/components/shared/CommonCardHeader";
import { RoundedTouchspins } from "@/constants";
import { DefaultTouchSpinData, TouchSpinData5 } from "@/data/forms/FormWidget";
import { useState } from "react";
import { Card, CardBody, Col } from "reactstrap";
import { CommonTouchspin } from "./common/CommonTouchspin";

const RoundedTouchspin = () => {
  const initialValues = DefaultTouchSpinData.map((data) => data.value);
  const [values, setValues] = useState(initialValues);
  const handleIncrement = (index: number) => {
    setValues((prevValues) => {
      return prevValues.map((value, i) => (i === index ? value + 1 : value));
    });
  };
  const handleDecrement = (index: number) => {
    setValues((prevValues) => {
      return prevValues.map((value, i) => (i === index && value > 0 ? value - 1 : value));
    });
  };
  return (
    <Col xl="12">
      <Card className="title-line">
        <CommonCardHeader title={RoundedTouchspins} span={TouchSpinData5} />
        <CardBody className="common-flex rounded-touchspin">
          {DefaultTouchSpinData.map((data) => (
            <CommonTouchspin
              key={data.id}
              faAngle
              color={data.color}
              value={values[data.id - 1]}
              onIncrement={() => handleIncrement(data.id - 1)}
              onDecrement={() => handleDecrement(data.id - 1)}
            />
          ))}
        </CardBody>
      </Card>
    </Col>
  );
};

export default RoundedTouchspin;
