import { useMemo, useEffect, useState } from 'react';
import styled from 'styled-components';
import { useServerRequest } from '../../hooks';
import { MainSearch, MainPostCard, MainPagination } from './components';
import { PAGINATION_LIMIT } from '../../constants';
import { debounce, getLastPageFromLink } from './utils';

const MainContainer = styled.div`
	display: flex;
	height: 100%;
	flex-direction: column;
	justify-content: space-between;
	align-items: center;
`;

const MainSearchAndPosts = styled.div``;

const MainList = styled.div`
	display: flex;
	width: 100%;
	flex-wrap: wrap;
	gap: 20px;
`;

const PostsError = styled.div`
	text-align: center;
	font-sixe: 18px;
`;

export const Main = () => {
	const [posts, setPosts] = useState([]);
	const [page, setPage] = useState(1);
	const [lastPage, setLastPage] = useState(1);
	const [shouldSearch, setShouldSearch] = useState(false);
	const [searchPhrase, setSearchPhrase] = useState('');

	const requestServer = useServerRequest();

	useEffect(() => {
		requestServer('fetchPosts', searchPhrase, page, PAGINATION_LIMIT).then(
			({ posts, links }, error) => {
				if (error) {
					return;
				}
				setPosts(posts);
				console.log(links);
				setLastPage(getLastPageFromLink(links));
			},
		);
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [requestServer, page, shouldSearch]);

	const startDelayedSearch = useMemo(() => debounce(setShouldSearch, 2000), []);

	const onSearch = ({ target }) => {
		setSearchPhrase(target.value);
		startDelayedSearch(!shouldSearch);
	};
	return (
		<MainContainer>
			<MainSearchAndPosts>
				<MainSearch searchPhrase={searchPhrase} onChange={onSearch} />
				{posts.length ? (
					<MainList>
						{posts.map(
							({ id, title, imageUrl, publishedAt, commentsCount }) => (
								<MainPostCard
									key={id}
									id={id}
									title={title}
									imageUrl={imageUrl}
									publishedAt={publishedAt}
									commentsCount={commentsCount}
								/>
							),
						)}
					</MainList>
				) : (
					<PostsError>Статьи не найдены</PostsError>
				)}
			</MainSearchAndPosts>
			{lastPage > 1 && (
				<MainPagination page={page} lastPage={lastPage} setPage={setPage} />
			)}
		</MainContainer>
	);
};
