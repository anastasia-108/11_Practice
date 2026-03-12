import * as api from '../../api';
import { ROLE } from '../../constants';
import { sessions } from '../../sessions';

export const savePost = async (hash, postId, postData) => {
	const accessRole = [ROLE.ADMIN];

	const access = await sessions.access(hash, accessRole);
	if (!access) {
		return {
			error: 'Доступ запрещен',
			res: null,
		};
	}

	const { data, error } = await api.updatePost(postId, postData);
	if (error) {
		return { error: 'Не удалось сохранить статью', res: null };
	}
	return {
		error: null,
		res: data,
	};
};
