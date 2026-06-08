import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData, CheckboxOptions, RadioButtonOptions, StyledButtons } from "@/data/buttons/Buttons";
import { useState } from "react";
import { Button, ButtonGroup, Col, Input, Label, Row } from "reactstrap";

const RadioCheckboxGroups = () => {
  const [selectedValue, setSelectedValue] = useState(RadioButtonOptions.find((opt) => opt.checked)?.value || "");
  const [checkedItems, setCheckedItems] = useState<string[]>(
    CheckboxOptions.filter((item) => item.checked).map((item) => item.id)
  );

  const handleChange = (value: string) => {
    setSelectedValue(value);
  };

  const handleCheckboxChange = (id: string) => {
    setCheckedItems((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  return (
    <Col xs="12">
      <CommonCardWrapper heading={CardHeaderData.RadioCheckboxGroups}>
        <Row className="g-3">
          <Col xxl="4" md="6" className="box-col-6">
            <div className="card-wrapper border rounded-3 bg-light">
              <h6 className="sub-title fw-bold">Radio Buttons</h6>
              <div className="btn-radio">
                <ButtonGroup>
                  {RadioButtonOptions.map((option) => (
                    <Button key={option.id} className="button-light-primary" color="transparent">
                      <div className="radio radio-primary">
                        <Input
                          type="radio"
                          id={option.id}
                          name="radio1"
                          value={option.value}
                          checked={selectedValue === option.value}
                          onChange={() => handleChange(option.value)}
                        />
                        <Label className="mb-0" htmlFor={option.id}>
                          {option.label}
                        </Label>
                      </div>
                    </Button>
                  ))}
                </ButtonGroup>
              </div>
            </div>
          </Col>
          <Col xxl="4" md="6" className="box-col-6">
            <div className="card-wrapper border rounded-3 bg-light">
              <h6 className="sub-title fw-bold">Checkbox Buttons</h6>
              <ButtonGroup className="btn-option">
                {CheckboxOptions.map((option) => (
                  <Button key={option.id} className="button-light-dark" color="transparent">
                    <div className="checkbox checkbox-dark">
                      <Input
                        type="checkbox"
                        id={option.id}
                        checked={checkedItems.includes(option.id)}
                        onChange={() => handleCheckboxChange(option.id)}
                      />
                      <Label className="mb-0" htmlFor={option.id}>
                        {option.label}
                      </Label>
                    </div>
                  </Button>
                ))}
              </ButtonGroup>
            </div>
          </Col>
          <Col xxl="4" md="6" className="box-col-12 xl-100">
            <div className="card-wrapper border rounded-3 bg-light">
              <h6 className="sub-title fw-bold">Animated Buttons</h6>
              <div className="common-flex mix-hover-btn">
                {StyledButtons.map((btn) => (
                  <Button
                    key={btn.id}
                    className={btn.className}
                    {...(btn.dataText && { "data-text": btn.dataText })}
                    color="transparent"
                  >
                    {btn.dataText ? <span>{btn.label}</span> : btn.label}
                  </Button>
                ))}
              </div>
            </div>
          </Col>
        </Row>
      </CommonCardWrapper>
    </Col>
  );
};
export default RadioCheckboxGroups;
