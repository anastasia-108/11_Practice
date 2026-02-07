import * as yup from 'yup';
import { loginSchema, passwordSchema, passcheckSchema } from '.';

export const regValidationSchema = yup.object().shape({
	login: loginSchema,
	password: passwordSchema,
	passcheck: passcheckSchema,
});
