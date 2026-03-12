import { Routes, Route } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { useLayoutEffect } from 'react';
import styled from 'styled-components';
import { Header, Footer, Modal } from './components';
import { Authorization, Registration, Users, Post } from './pages';
import { setUser } from './store/user';

const Page = styled.div`
	display: flex;
	flex-direction: column;

	min-height: 100%;
	max-width: 1000px;
	margin: 0 auto;
`;

const Content = styled.div`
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
			<Content>
				<Routes>
					<Route path="/" element={<div>Главная страница</div>} />
					<Route path="/login" element={<Authorization />} />
					<Route path="/register" element={<Registration />} />
					<Route path="/users" element={<Users />} />
					<Route path="/post/:postId" element={<Post />} />
					<Route path="/post/:postId/edit" element={<Post />} />
					<Route path="/post" element={<div>Новая статья</div>} />
					<Route path="*" element={<div>Ошибка</div>} />
				</Routes>
			</Content>
			<Footer />
			<Modal />
		</Page>
	);
};
