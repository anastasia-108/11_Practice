import { Routes, Route } from 'react-router-dom';
import { Header, Footer } from './components';
import styled from 'styled-components';

const Page = styled.div`
	display: flex;
	flex-direction: column;
	min-height: 100%;
	max-width: 1000px;
	margin: 0 auto;
`;

const Content = styled.div`
	flex: 1;
	padding: 120px 0;
`;

const H2 = styled.h2`
	text-align: center;
`;

export const Blog = () => (
	<Page>
		<Header />
		<Content>
			<h2>Контекст страницы</h2>
			<Routes>
				<Route path="/" element={<div>Главная страница</div>}></Route>
				<Route path="/login" element={<div>Авторизация</div>}></Route>
				<Route path="/register" element={<div>Регистрация</div>}></Route>
				<Route path="/users" element={<div>Пользователи</div>}></Route>
				<Route path="/post/:post_id" element={<div>Статья</div>}></Route>
				<Route path="/post" element={<div>Новая статья</div>}></Route>
				<Route path="*" element={<div>Ошибка</div>}></Route>
			</Routes>
		</Content>
		<Footer />
	</Page>
);
