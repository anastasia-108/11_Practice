import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useDispatch, useStore, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { authValidationSchema } from './auth-validation-schema';
import { authorizeRequest } from '../../api';
import { setUser, selectUserRole } from '../../store/user';
import {
	FormLayout,
	FormError,
	Input,
	PrimaryButton,
	PrimaryLinkButton,
	H2,
} from '../../utils';
import { ROLE } from '../../constants';

export const Authorization = () => {
	const {
		register,
		reset,
		handleSubmit,
		formState: { errors, isSubmitting, isValid },
	} = useForm({
		defaultValues: {
			login: '',
			password: '',
		},
		mode: 'onChange',
		resolver: yupResolver(authValidationSchema),
	});

	const [serverError, setServerError] = useState(null);

	const dispatch = useDispatch();

	const navigate = useNavigate();

	const store = useStore();

	const roleId = useSelector(selectUserRole);

	useEffect(() => {
		let currentWasLogout = store.getState().app.wasLogout;

		return store.subscribe(() => {
			let previousWasLogout = currentWasLogout;
			currentWasLogout = store.getState().app.wasLogout;

			if (currentWasLogout !== previousWasLogout) {
				reset();
			}
		});
	}, [reset, store]);

	const onSubmit = async ({ login, password }) => {
		const { error, res } = await authorizeRequest(login, password);
		if (error) {
			setServerError(`Ошибка запроса: ${error}`);
			return;
		}
		dispatch(setUser(res));
	};

	if (roleId !== ROLE.GUEST) {
		navigate('/');
	}

	const errorMessage = errors.login?.message || errors.password?.message || serverError;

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
					Регистрация
				</PrimaryLinkButton>
				{errorMessage && <FormError>{errorMessage}</FormError>}
			</FormLayout>
		</>
	);
};
