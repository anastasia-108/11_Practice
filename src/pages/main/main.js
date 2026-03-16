import { useEffect, useState } from 'react';
import styled from 'styled-components';
import { useServerRequest } from '../../hooks';
import { PostCard } from './components';

const MainContainer = styled.div`
	display: flex;
	width: 100%;
	flex-wrap: wrap;
	gap: 20px;
`;

export const Main = () => {
	const [posts, setPosts] = useState([]);
	const requestServer = useServerRequest();

	useEffect(() => {
		requestServer('fetchPosts').then((posts) => {
			if (posts.error) {
				return;
			}
			setPosts(posts.res);
		});
	}, [requestServer]);

	return (
		<MainContainer>
			{posts.map(({ id, title, imageUrl, publishedAt, commentsCount }) => (
				<PostCard
					key={id}
					id={id}
					title={title}
					imageUrl={imageUrl}
					publishedAt={publishedAt}
					commentsCount={commentsCount}
				/>
			))}
		</MainContainer>
	);
};
