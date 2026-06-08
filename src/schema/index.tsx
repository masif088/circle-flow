import * as yup from "yup";

export const addApiSchema = yup.object().shape({
  apiName: yup.string().required("Please enter an API name."),
  apiKey: yup.string().required("Please enter an API Key."),
});

export const validationSchema = yup.object({
    firstName: yup.string().required("First name is required"),
    lastName: yup.string().required("Last name is required"),
    email: yup.string().email("Invalid email").required("Email is required"),
    terms: yup.boolean().oneOf([true], "You must accept the terms"),
  });