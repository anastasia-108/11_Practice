import { useSelector } from 'react-redux';
import { useCallback } from 'react';
import { selectUserSession } from '../store/user';
import { server } from '../bff';

export const useServerRequest = (operation, ...params) => {
	const session = useSelector(selectUserSession);

	return useCallback(
		(operation, ...params) => {
			const requestParams = ['register', 'authorize'].includes(operation)
				? params
				: [session, ...params];

			return server[operation](...requestParams);
		},
		[session],
	);
};
