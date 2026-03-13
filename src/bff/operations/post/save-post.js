import * as api from '../../api';
import { ROLE } from '../../constants';
import { sessions } from '../../sessions';
import { generateDate } from '../../utils';

export const savePost = async (hash, postId, newPostData) => {
	const accessRole = [ROLE.ADMIN];

	const access = await sessions.access(hash, accessRole);
	if (!access) {
		return {
			error: 'Доступ запрещен',
			res: null,
		};
	}

	if (postId === '') {
		const { data: postData, error } = await api.createPost({
			title: newPostData.title,
			image_url: newPostData.imageUrl,
			content: newPostData.content,
			published_at: generateDate(),
		});

		if (error) {
			return {
				error: 'Не удалось создать статью',
				res: null,
			};
		}
		return {
			error: null,
			res: {
				id: postData.id,
				title: postData.title,
				imageUrl: postData.image_url,
				content: postData.content,
				publishedAt: generateDate(),
			},
		};
	} else {
		const { data: postData, error } = await api.updatePost(postId, newPostData);
		if (error) {
			return {
				error: 'Не удалось сохранить статью',
				res: null,
			};
		}
		return {
			error: null,
			res: {
				id: postData.id,
				title: postData.title,
				imageUrl: postData.image_url,
				content: postData.content,
				publishedAt: postData.published_at,
			},
		};
	}
};
