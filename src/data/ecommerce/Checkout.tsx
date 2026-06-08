import { StepperItem } from "@/types/ecommerceType";
import { AddressItems } from "@/types/forms";

export const StepperData: StepperItem[] = [
  {
    id: 1,
    stepNumber: 1,
    title: "Information",
    className: "stepper-one stepper step editing active",
  },
  {
    id: 2,
    stepNumber: 2,
    title: "Shipping",
    className: "stepper-two step",
  },
  {
    id: 3,
    stepNumber: 3,
    title: "Payment",
    className: "stepper-three step",
  },
  {
    id: 4,
    stepNumber: 4,
    title: "Completed",
    className: "stepper-four step",
  },
];

export const HomeAndOfficeAddressData: AddressItems[] = [
  {
    value: "shipping-choose1",
    label: "Home",
    name: "Filomena Green ",
    address: "2211 Fruitville Rd, Sarasota, Florida, US 34237",
    contact: "(941) 321-5643",
    pincode: 123456,
  },
  {
    value: "shipping-choose2",
    label: "Work",
    name: "Ms. Ila Runte DDS",
    address: " 1531 E 23rd St S, Independence, Mississippi, US 64055",
    contact: "(816) 252-4500",
    check: "checked",
    pincode: 321644,
  },
];
