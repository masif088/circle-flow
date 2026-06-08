import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData, ToastPlacementOptions } from "@/data/bonusUi/Toasts";
import React, { useState } from "react";
import { Col, Form, FormGroup, Input } from "reactstrap";
import ToastPlacementContent from "./ToastPlacementContent";

const ToastPlacement = () => {
  const [selectedPosition, setSelectedPosition] = useState("");
  const handlePositionChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSelectedPosition(event.target.value);
  };
  return (
    <Col sm="12">
      <CommonCardWrapper heading={CardHeaderData.ToastPlacement} bodyClass="toast-rtl toast-dark">
        <Form>
          <FormGroup className="mb-3">
            <Input
              className="mt-2"
              name="toastPlacement"
              type="select"
              value={selectedPosition}
              onChange={handlePositionChange}
            >
              {ToastPlacementOptions.map((options, index) => (
                <option value={options.value} key={index}>
                  {options.label}
                </option>
              ))}
            </Input>
          </FormGroup>
        </Form>
        <ToastPlacementContent selectedPosition={selectedPosition} />
      </CommonCardWrapper>
    </Col>
  );
};
export default ToastPlacement;
