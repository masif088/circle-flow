import CommonCardHeader from "@/components/shared/CommonCardHeader";
import { OutlinedTouchspins } from "@/constants";
import { DefaultTouchSpinData, TouchSpinData2 } from "@/data/forms/FormWidget";
import { useState } from "react";
import { Card, CardBody, Col } from "reactstrap";
import { CommonTouchspin } from "./common/CommonTouchspin";

const OutlinedTouchspin = () => {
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
    <Col xl="6">
      <Card className="title-line">
        <CommonCardHeader title={OutlinedTouchspins} span={TouchSpinData2} />
        <CardBody className="common-flex">
          {DefaultTouchSpinData.map((data) => (
            <CommonTouchspin
              key={data.id}
              outline
              color={data.color}
              value={values[data.id - 1]}
              onIncrement={() => handleIncrement(data.id - 1)}
              onDecrement={() => handleDecrement(data.id - 1)}
              btnClass={`spin-border-${data.color}`}
            />
          ))}
        </CardBody>
      </Card>
    </Col>
  );
};

export default OutlinedTouchspin;
