import { ConfirmPassword, EmailAddress, Password } from "@/constants";
import { RegisterWizardForm } from "@/types/authentication";
import React, { Fragment } from "react";
import { FormGroup, Input, Label } from "reactstrap";

const AddressForm: React.FC<RegisterWizardForm> = ({ formValue, updateUserData }) => {
  return (
    <Fragment>
      <FormGroup>
        <Label className="col-form-label">{EmailAddress}</Label>
        <Input
          name="email"
          onChange={updateUserData}
          value={formValue.email}
          type="email"
          placeholder="name@example.com"
        />
      </FormGroup>
      <FormGroup>
        <Label className="col-form-label">{Password}</Label>
        <Input
          name="password"
          onChange={updateUserData}
          value={formValue.password}
          type="password"
          placeholder="Password"
        />
      </FormGroup>
      <FormGroup>
        <Label className="col-form-label">{ConfirmPassword}</Label>
        <Input
          name="confirmPassword"
          onChange={updateUserData}
          value={formValue.confirmPassword}
          type="password"
          placeholder="Enter confirm password"
        />
      </FormGroup>
    </Fragment>
  );
};
export default AddressForm;
