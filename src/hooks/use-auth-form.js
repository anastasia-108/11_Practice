import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { setUser, selectUserRole } from '../store/user';
import { selectWasLogout } from '../store/app';
import { ROLE } from '../constants';

export const useAuthForm = (validationSchema, defaultValues, submitRequest) => {
	const {
		register,
		reset,
		handleSubmit,
		formState: { errors, isSubmitting, isValid },
	} = useForm({
		defaultValues,
		mode: 'onChange',
		resolver: yupResolver(validationSchema),
	});

	const [serverError, setServerError] = useState(null);
	const dispatch = useDispatch();
	const navigate = useNavigate();
	const roleId = useSelector(selectUserRole);
	const wasLogout = useSelector(selectWasLogout);

	const onSubmit = async (formData) => {
		const { error, res } = await submitRequest(formData);
		if (error) {
			setServerError(`Ошибка запроса: ${error}`);
			return;
		}
		dispatch(setUser(res));
		sessionStorage.setItem('userData', JSON.stringify(res));
	};

	useEffect(() => {
		if (roleId !== ROLE.GUEST) {
			navigate('/');
		}
	}, [roleId, navigate]);

	useEffect(() => {
		if (wasLogout) reset();
	}, [wasLogout, reset]);

	const errorMessage =
		Object.values(errors)
			.map((error) => error?.message)
			.find(Boolean) || serverError;

	return {
		register,
		reset,
		handleSubmit,
		isSubmitting,
		isValid,
		errorMessage,
		onSubmit,
		setServerError,
	};
};
