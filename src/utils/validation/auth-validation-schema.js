import * as yup from 'yup';
import { loginSchema, passwordSchema } from '.';

export const authValidationSchema = yup.object().shape({
	login: loginSchema,
	password: passwordSchema,
});
