import { useSelector } from 'react-redux';
import { useCallback } from 'react';
import { selectUserSessionHash } from '../store/user';
import { server } from '../bff';

export const useServerRequest = () => {
	const session = useSelector(selectUserSessionHash);

	return useCallback(
		(operation, ...params) => {
			const requestParams = [
				'register',
				'authorize',
				'fetchPostWithComments',
				'fetchPosts',
			].includes(operation)
				? params
				: [session, ...params];

			return server[operation](...requestParams);
		},
		[session],
	);
};
