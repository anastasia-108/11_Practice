import { regValidationSchema } from '../../utils/validation';
import { server } from '../../bff';
import { FormLayout, FormError, Input, PrimaryButton, H2 } from '../../utils';
import { useAuthForm } from '../../hooks';

export const Registration = () => {
	const {
		register,
		handleSubmit,
		isSubmitting,
		isValid,
		errorMessage,
		onSubmit,
		setServerError,
	} = useAuthForm(
		regValidationSchema,
		{ login: '', password: '', passcheck: '' },
		server.registerRequest,
	);

	return (
		<>
			<H2>Регистрация</H2>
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
				<Input
					type="password"
					placeholder="Проверка пароля"
					{...register('passcheck', { onChange: () => setServerError(null) })}
				></Input>
				<PrimaryButton
					type="submit"
					width="100%"
					disabled={!isValid || isSubmitting}
				>
					Зарегистрироваться
				</PrimaryButton>
				{errorMessage && <FormError>{errorMessage}</FormError>}
			</FormLayout>
		</>
	);
};
