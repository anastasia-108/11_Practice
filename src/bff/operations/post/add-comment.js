import * as api from '../../api';
import { sessions } from '../../sessions';
import { ROLE } from '../../constants';
import { generateDate } from '../../utils';
import { fetchPostWithComments } from './fetch-post-with-comments';

export const addComment = async (hash, userId, postId, content) => {
	const accessRole = [ROLE.ADMIN, ROLE.MODERATOR, ROLE.READER];

	const access = await sessions.access(hash, accessRole);
	if (!access) {
		return {
			error: 'Доступ запрещен',
			res: null,
		};
	}

	const { data: newComment, error: newCommentError } = await api.createComment({
		post_id: postId,
		author_id: userId,
		published_at: generateDate(),
		content,
	});
	if (newCommentError || !newComment) {
		return {
			error: 'Не удалось создать комментарий',
			res: null,
		};
	}

	return fetchPostWithComments(postId);
};
