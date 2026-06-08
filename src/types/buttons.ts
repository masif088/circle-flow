import { JSX, ReactNode } from "react";

export type ButtonItem = {
  variant: string;
  label: string;
};

export type DefaultButtonsType = {
  id:string
  variant: string;
  label: string;
};

export type ButtonSizesType = {
  id: string;
  label: string;
  variant: string; 
  size?: "lg" | "sm" | "xs"; 
  borderRadiusClass: string;
};

export type OutlineButton = {
  id: string;
  label: string;
  color: "primary" | "secondary" | "warning" | "success";
  size?: "lg" | "sm" | "xs";
  borderRadiusClass: string;
};

export type PillButtonType = {
  id: string;
  label: string;
  theme: string; 
};

export type PillButton = {
  id: string;
  label: string;
  color: string;
  size?: "lg" | "sm" | "xs";
};

export type DisabledButton = {
  id: string;
  label: string;
  color: string;
  outline?: boolean;
  pill?: boolean;
};

export interface IconButtonConfig {
  icon: ReactNode;
  className: string;
  color?: string;
}

export interface IconsTitleButtonsType {
  icon: JSX.Element;
  className: string;
  text: string;
    color?: string;
}

export interface LoaderButtonsType {
  text: string;
  iconClass: string;
  className: string;
  color?: string;
}

type ButtonItemType = {
  text: string;
  className: string;
};

export type ButtonGroup = {
  classes: string;
  buttons: ButtonItemType[];
};

export interface ButtonGroupsIconType{
  groupClass:string
  buttons:ReactNode[]
}

export interface ButtonGroupData {
  groupClass: string;
  btnSize: string;
  ariaLabel: string;
  labels: string[];
}

export interface ButtonBlockGroup {
  title: string;
  wrapperClass: string;
  buttons: {
    label: string;
    className: string;
  }[];
}

export interface SimpleButton {
  label: string;
  className: string;
}

export interface BaseButton {
  label: string;
  className: string;
  type?: "button" | "submit" | "reset";
}

export interface DropdownButton extends BaseButton {
  isDropdown: true;
  direction?: "dropup" | "dropstart" | "dropend"; 
  menuItems: string[];
}

export interface SimpleButton extends BaseButton {
  isDropdown?: false;
}

export type ButtonItemVertical = SimpleButton | DropdownButton;

export type ButtonDropdownItem = {
  label: string;
  className: string;
  hasDropdown: boolean;
  direction?: 'down' | 'up' | 'start' | 'end';
};

export interface DropdownItemType {
  label: string;
  href: string;
}

export interface HorizontalButtonItemType {
  label: string;
  color: string;
  isDropdown?: boolean;
  dropdownItems?: DropdownItemType[];
}

export interface CheckboxItemType {
  id: string;
  label: string;
  color: string;
}

export interface ButtonGroupToolbarDataType {
  groupLabel: string;
  buttons: {
    label: string;
    color: "primary" | "warning";
  }[];
}

export interface OutlineButtonType {
  label: string;
  color:string
  extraClass?: string;
}

export interface RadioButtonOption {
  id: string;
  label: string;
  value: string;
  checked?: boolean;
}

export interface CheckboxOption {
  id: string;
  label: string;
  checked?: boolean;
}

export interface StyledButton {
  id: string;
  label: string;
  className: string;
  dataText?: string;
}

export interface GradientButton {
  id: string;
  label: string;
  className: string;
}

export interface SquareGradientButton {
  id: string;
  label: string;
  className: string;
}

export interface PillAirGradientButton {
  id: string;
  label: string;
  className: string;
}