import { useEffect, useState } from 'react';
import styled from 'styled-components';
import { useServerRequest } from '../../hooks';
import { PostCard, Pagination } from './components';
import { PAGINATION_LIMIT } from '../../constants';
import { getLastPageFromLink } from './utils';

const MainContainer = styled.div`
	display: flex;
	width: 100%;
	flex-wrap: wrap;
	gap: 20px;
`;

export const Main = () => {
	const [posts, setPosts] = useState([]);
	const [page, setPage] = useState(1);
	const [lastPage, setLastPage] = useState(1);
	const requestServer = useServerRequest();

	useEffect(() => {
		requestServer('fetchPosts', page, PAGINATION_LIMIT).then(
			({ posts, links }, error) => {
				if (error) {
					return;
				}
				setPosts(posts);
				setLastPage(getLastPageFromLink(links));
			},
		);
	}, [requestServer, page]);

	return (
		<>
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
			{lastPage > 1 && (
				<Pagination page={page} lastPage={lastPage} setPage={setPage} />
			)}
		</>
	);
};
