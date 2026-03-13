import * as api from '../../api';
import { ROLE } from '../../constants';
import { sessions } from '../../sessions';

export const removePost = async (hash, postId) => {
	const accessRole = [ROLE.ADMIN];
	const access = await sessions.access(hash, accessRole);
	if (!access) {
		return {
			error: 'Доступ запрещен',
			res: null,
		};
	}

	const { error } = await api.deletePost(postId);
	if (error) {
		return {
			error: 'Не удалось удалить статью',
			res: null,
		};
	}

	const { data: comments, error: commentsError } = await api.getComments(postId);

	if (commentsError || !comments) {
		return {
			error: 'Комментарии не найдены',
			res: null,
		};
	}

	await Promise.all(comments.map(({ id: commentId }) => api.deleteComment(commentId)));

	return {
		error: null,
		res: true,
	};
};
