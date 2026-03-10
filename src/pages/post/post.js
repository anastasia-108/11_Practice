import styled from 'styled-components';
import { useDispatch, useSelector } from 'react-redux';
import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useServerRequest } from '../../hooks';
import { PostContent, PostComments } from './components';
import { loadPostAsync, selectPost } from '../../store/post';

const PostContainer = () => {
	const dispatch = useDispatch();
	const { postId } = useParams();
	const requestServer = useServerRequest();
	const post = useSelector(selectPost);
	useEffect(() => {
		dispatch(loadPostAsync(requestServer, postId));
	}, [dispatch, requestServer, postId]);

	if (!post) return <div>Загрузка...</div>;

	return (
		<>
			<PostContent {...post} />
			<PostComments comments={post?.comments || []} postId={post.id} />
		</>
	);
};

export const Post = styled(PostContainer)``;
