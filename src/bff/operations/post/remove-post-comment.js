import * as api from '../../api';
import { ROLE } from '../../constants';
import { sessions } from '../../sessions';
import { fetchPostWithComments } from './fetch-post-with-comments';

export const removePostComment = async (hash, postId, commentId) => {
	const accessRole = [ROLE.ADMIN, ROLE.MODERATOR];
	const access = await sessions.access(hash, accessRole);
	if (!access) {
		return {
			error: 'Доступ запрещен',
			res: null,
		};
	}

	const { error } = await api.deleteComment(commentId);
	if (error) {
		return {
			error: 'Не удалось удалить комментарий',
			res: null,
		};
	}

	return await fetchPostWithComments(postId);
};
