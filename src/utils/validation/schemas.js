import * as yup from 'yup';
import { LOGIN_REGEX, PASSWORD_REGEX } from '../../utils';

export const loginSchema = yup
	.string()
	.required('Заполните логин')
	.matches(
		LOGIN_REGEX,
		'Неверно заполнен логин. В логине могут использоваться только буквы и цифры',
	)
	.min(3, 'Неверно заполнен логин. Логин должен содержать минимум 3 символа')
	.max(15, 'Неверно заполнен логин. Логин должен содержать максимум 15 символов');

export const passwordSchema = yup
	.string()
	.required('Заполните пароль')
	.matches(
		PASSWORD_REGEX,
		'Неверно заполнен пароль. В пароле могут использоваться только буквы, цифры, и знаки #, %',
	)
	.min(6, 'Неверно заполнен пароль. Пароль должен содержать минимум 6 символов')
	.max(30, 'Неверно заполнен пароль. Пароль должен содержать максимум 30 символов');

export const passcheckSchema = yup
	.string()
	.required('Заполните повтор пароля')
	.oneOf([yup.ref('password'), null], 'Пароль не совпадает');
