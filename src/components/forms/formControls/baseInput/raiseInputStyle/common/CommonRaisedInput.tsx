import { CommonEdgeRaisedInputProp } from "@/types/commonType";
import { Col, FormGroup, Input, Label, Row } from "reactstrap";

const CommonRaisedInput: React.FC<CommonEdgeRaisedInputProp> = ({
  inputType,
  label,
  placeholder,
  inputClass,
  rows,
}) => {
  return (
    <Row>
      <Col>
        <FormGroup>
          <Label check>{label}</Label>
          <Input className={`input-air-primary ${inputClass}`} type={inputType} placeholder={placeholder} rows={rows} />
        </FormGroup>
      </Col>
    </Row>
  );
};

export default CommonRaisedInput;
