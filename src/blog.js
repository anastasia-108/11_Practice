import { Routes, Route } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { useLayoutEffect } from 'react';
import styled from 'styled-components';
import { Header, Footer, Modal, PrivateContent } from './components';
import { Authorization, Registration, Users, Post, Main } from './pages';
import { setUser } from './store/user';
import { ERROR } from './constants';

const Page = styled.div`
	display: flex;
	flex-direction: column;

	min-height: 100%;
	max-width: 1000px;
	margin: 0 auto;
`;

const ContentContainer = styled.div`
	height: 100%;
	width: 880px;
	margin: 175px auto 30px;
`;

export const Blog = () => {
	const dispatch = useDispatch();

	useLayoutEffect(() => {
		const currentUserDataJSON = sessionStorage.getItem('userData');

		if (!currentUserDataJSON) {
			return;
		}
		const currentUserData = JSON.parse(currentUserDataJSON);
		dispatch(
			setUser({
				...currentUserData,
				roleId: Number(currentUserData.roleId),
			}),
		);
	}, [dispatch]);

	return (
		<Page>
			<Header />
			<ContentContainer>
				<Routes>
					<Route path="/" element={<Main />} />
					<Route path="/login" element={<Authorization />} />
					<Route path="/register" element={<Registration />} />
					<Route path="/users" element={<Users />} />
					<Route path="/post/:postId" element={<Post />} />
					<Route path="/post/:postId/edit" element={<Post />} />
					<Route path="/post" element={<Post />} />
					<Route
						path="*"
						element={<PrivateContent error={ERROR.PAGE_NOT_EXIST} />}
					/>
				</Routes>
			</ContentContainer>
			<Footer />
			<Modal />
		</Page>
	);
};

