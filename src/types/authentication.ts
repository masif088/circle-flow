import { ChangeEvent } from "react";

export interface LoginFormProp {
  logoClass?: string;
   showAlertOnSubmit?: boolean; 
}

export interface SocialLinksProp {
  logtext?: string;
  btntext?: string;
  register?:boolean
}

export interface RegisterWizardProp {
  level: number;
}

interface FormValueInterFace {
  firstName: string;
  lastName: string;
  contactNumber: string;
  email: string;
  password: string;
  confirmPassword: string;
  birthDate: string;
  country: string;
  age: string;
  havePassport:string;
  state:string;
  city:string;
}

export interface RegisterWizardForm {
  updateUserData: (event: ChangeEvent<HTMLInputElement>) => void;
  formValue: FormValueInterFace;
}
