import * as yup from "yup";

export const loginSchema = yup.object().shape({
  phone: yup
    .string()
    .required("Phone is required")
    .matches(/^09\d{9}$/, "Phone must be 11 digits and start with 09"),
});
