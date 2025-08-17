import { ILoginErrors, ILoginProps } from "@/types";
import * as Yup from 'yup';

export const validateFormLogin = (values?: ILoginProps): ILoginErrors => {
  const errors: ILoginErrors = {};

  if (!values) {
    return {
      email: 'Email is required',
      password: 'Password is required',
    };
  }

  if (!values.email) {
    errors.email = 'Email is required';
  } else if (
    !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(values.email)
  ) {
    errors.email = 'Invalid email address';
  }

  if (!values.password) {
    errors.password = 'Password is required';
  }

  return errors;
};

export const validationSchema = Yup.object().shape({
  email: Yup.string()
    .email('Invalid email address')
    .required('Email is required'),

  password: Yup.string()
    .min(8, 'Password must be at least 8 characters long')
    .required('Password is required'),

  name: Yup.string()
    .min(3, 'Name must be at least 3 characters long')
    .required('Name is required'),

  address: Yup.string()
    .min(5, 'Address must be at least 5 characters long')
    .required('Address is required'),

  phone: Yup.string()
    .required('Phone number is required'),
});
