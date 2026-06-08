import {
  FlatStyle,
  JointAddon,
  LeftAddon,
  LeftAddonPlaceholder,
  LeftAndRight,
  LeftAndRightAddon,
  RaiseStyle,
  RightAddon,
  RightAddonPlaceholder,
  SolidStyle,
} from "@/constants";
import { Form, Input, InputGroup, InputGroupText, Label } from "reactstrap";

const VariationAddonsFormContent = () => {
  return (
    <Form>
      <div className="mb-3 m-form__group">
        <Label>{LeftAddon}</Label>
        <InputGroup>
          <InputGroupText className="list-light-primary">
            <i className="icofont icofont-pencil-alt-5 txt-primary"></i>
          </InputGroupText>
          <Input type="text" placeholder={LeftAddonPlaceholder} />
        </InputGroup>
      </div>
      <div className="mb-3">
        <Label>{RightAddon}</Label>
        <InputGroup>
          <Input type="text" placeholder={RightAddonPlaceholder} />
          <InputGroupText className="list-light-secondary">
            <i className="icofont icofont-ui-dial-phone txt-secondary"></i>
          </InputGroupText>
        </InputGroup>
      </div>
      <div className="mb-3">
        <Label>{JointAddon}</Label>
        <InputGroup>
          <InputGroupText className="list-light-primary">
            <i className="icofont icofont-unlink txt-primary"></i>
          </InputGroupText>
          <InputGroupText>{"0.00"}</InputGroupText>
          <Input type="text" />
        </InputGroup>
      </div>
      <div className="mb-3">
        <Label>{LeftAndRightAddon}</Label>
        <InputGroup className="mb-3">
          <InputGroupText className="list-light-secondary">
            <i className="icofont icofont-ui-zoom-out txt-secondary"></i>
          </InputGroupText>
          <Input type="text" />
          <InputGroupText className="list-light-secondary">
            <i className="icofont icofont-ui-zoom-in txt-secondary"></i>
          </InputGroupText>
        </InputGroup>
      </div>
      <div className="mb-3 input-group-solid">
        <Label>{SolidStyle}</Label>
        <InputGroup>
          <InputGroupText className="list-light-primary">
            <i className="icofont icofont-users txt-primary"></i>
          </InputGroupText>
          <Input type="text" placeholder="999999" />
        </InputGroup>
      </div>
      <div className="mb-3 input-group-square">
        <Label>{FlatStyle}</Label>
        <InputGroup>
          <InputGroupText className="list-light-secondary">
            <i className="icofont icofont-credit-card txt-secondary"></i>
          </InputGroupText>
          <Input type="text" placeholder="" />
        </InputGroup>
      </div>
      <div className="mb-3 input-group-square">
        <Label>{RaiseStyle}</Label>
        <InputGroup>
          <InputGroupText className="list-light-primary">
            <i className="icofont icofont-download txt-primary"></i>
          </InputGroupText>
          <Input className="input-group-air" type="text" placeholder="https://www.example.com" />
        </InputGroup>
      </div>
      <div className="mb-3 input-group-square">
        <Label>{LeftAndRight}</Label>
        <InputGroup className="pill-input-group">
          <InputGroupText className="list-light-secondary">
            <i className="icofont icofont-ui-copy txt-secondary"></i>
          </InputGroupText>
          <Input type="text" />
          <InputGroupText className="list-light-secondary">
            <i className="icofont icofont-stock-search txt-secondary"></i>
          </InputGroupText>
        </InputGroup>
      </div>
    </Form>
  );
};

export default VariationAddonsFormContent;
