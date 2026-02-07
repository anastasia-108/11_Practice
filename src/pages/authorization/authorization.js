import { authValidationSchema } from '../../utils/validation';
import { authorizeRequest } from '../../api';
import {
	FormLayout,
	FormError,
	Input,
	PrimaryButton,
	PrimaryLinkButton,
	H2,
} from '../../utils';
import { useAuthForm } from '../../hooks';

export const Authorization = () => {
	const {
		register,
		handleSubmit,
		isSubmitting,
		isValid,
		errorMessage,
		onSubmit,
		setServerError,
	} = useAuthForm(authValidationSchema, { login: '', pasword: '' }, authorizeRequest);
	return (
		<>
			<H2>Авторизация</H2>
			<FormLayout onSubmit={handleSubmit(onSubmit)}>
				<Input
					type="text"
					placeholder="Логин"
					{...register('login', { onChange: () => setServerError(null) })}
				></Input>
				<Input
					type="password"
					placeholder="Пароль"
					{...register('password', { onChange: () => setServerError(null) })}
				></Input>
				<PrimaryButton
					type="submit"
					width="100%"
					disabled={!isValid || isSubmitting}
				>
					Войти
				</PrimaryButton>
				<PrimaryLinkButton
					to="/register"
					width="100%"
					bgcolor="#ffffff"
					color="#000000"
				>
					Зарегистрироваться
				</PrimaryLinkButton>
				{errorMessage && <FormError>{errorMessage}</FormError>}
			</FormLayout>
		</>
	);
};
