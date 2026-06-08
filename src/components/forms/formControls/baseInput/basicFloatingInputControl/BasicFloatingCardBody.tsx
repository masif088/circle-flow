import {
  CommentsPlaceholder,
  FloatingComment,
  FloatingCommentLabel,
  FloatingCommentPlaceholder,
  FloatingComments,
  FloatingEmail,
  FloatingEmailLabel,
  FloatingInputGroupLabel,
  FloatingLayout,
  FloatingOpenLabel,
  FloatingPassword,
  FloatingValidInput,
  FloatOpenFloatingLabel,
  InputWithValue,
  InputWithValuePlaceholderValue,
  InvalidInput,
  InvalidInputPlaceholderValue,
  LayOutDefaultValue,
  LayOutPlaceholder,
} from "@/constants";
import { FloatingSelectType, FloatingSelectTypeList } from "@/data/forms/FormControls";
import { CardBody, Col, FormGroup, Input, Label, Row } from "reactstrap";
import CommonFloatingFormGroup from "./common/CommonFloatingFormGroup";
import CommonFloatingInput from "./common/CommonFloatingInput";

export const BasicFloatingCardBody = () => {
  return (
    <CardBody className="custom-input">
      <Row>
        <Col>
          <CommonFloatingInput
            inputType="email"
            label={FloatingValidInput}
            defaultValue={InputWithValuePlaceholderValue}
            floatingLabel={InputWithValue}
          />
          <CommonFloatingInput
            inputType="email"
            label={InvalidInput}
            defaultValue={InvalidInputPlaceholderValue}
            floatingLabel={InvalidInput}
            invalid
          />
          <CommonFloatingInput
            inputType="textarea"
            label={FloatingComments}
            placeholder={CommentsPlaceholder}
            floatingLabel={CommentsPlaceholder}
          />
          <CommonFloatingInput inputType="email" label={FloatingEmail} floatingLabel={FloatingEmailLabel} />
          <CommonFloatingInput inputType="password" label={FloatingPassword} floatingLabel={FloatingPassword} />
          <CommonFloatingInput
            inputType="textarea"
            label={FloatingComment}
            placeholder={FloatingCommentPlaceholder}
            floatingLabel={FloatingCommentLabel}
            height="100px"
          />
          <Row className="mb-1">
            <Col sm="3">
              <Label check>{FloatingOpenLabel}</Label>
            </Col>
            <Col sm="9">
              <FormGroup floating>
                <Input type="select">
                  {FloatingSelectType.map((item, index) => (
                    <option key={index}>{item}</option>
                  ))}
                </Input>
                <Label check>{FloatOpenFloatingLabel}</Label>
              </FormGroup>
            </Col>
          </Row>
          <CommonFloatingFormGroup floatingLabel={FloatingInputGroupLabel} />
          <CommonFloatingFormGroup
            floatingLabel={FloatingInputGroupLabel}
            inputClass="has-validation"
            floatClass=" is-invalid"
            invalid
            required
          />
          <Row className="mb-0">
            <Col sm="3">
              <Label check>{FloatingLayout}</Label>
            </Col>
            <Col sm="9">
              <Row className="g-2">
                <Col xxl="6">
                  <FormGroup floating>
                    <Input type="email" placeholder={LayOutPlaceholder} defaultValue={LayOutDefaultValue} />
                    <Label check>{FloatingEmailLabel}</Label>
                  </FormGroup>
                </Col>
                <Col xxl="6">
                  <FormGroup floating>
                    <Input type="select">
                      {FloatingSelectTypeList.map(({ text }, index) => (
                        <option key={index}>{text}</option>
                      ))}
                    </Input>
                    <Label check>{FloatOpenFloatingLabel}</Label>
                  </FormGroup>
                </Col>
              </Row>
            </Col>
          </Row>
        </Col>
      </Row>
    </CardBody>
  );
};
