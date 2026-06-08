import { FirstName, LastName, Phone } from "@/constants";
import { RegisterWizardForm } from "@/types/authentication";
import { Fragment } from "react/jsx-runtime";
import { FormGroup, Input, Label } from "reactstrap";

const PersonalForm: React.FC<RegisterWizardForm> = ({ formValue, updateUserData }) => {
  return (
    <Fragment>
      <FormGroup className="mb-3">
        <Label htmlFor="firstname">{FirstName}</Label>
        <Input value={formValue.firstName} name="firstName" onChange={updateUserData} type="text" placeholder="Johan" />
      </FormGroup>
      <FormGroup className="mb-3">
        <Label htmlFor="lastname">{LastName}</Label>
        <Input value={formValue.lastName} name="lastName" onChange={updateUserData} type="text" placeholder="Deo" />
      </FormGroup>
      <FormGroup className="mb-3">
        <Label htmlFor="phone">{Phone}</Label>
        <Input
          value={formValue.contactNumber}
          name="contactNumber"
          onChange={updateUserData}
          type="number"
          placeholder="123456745"
        />
      </FormGroup>
    </Fragment>
  );
};
export default PersonalForm;
