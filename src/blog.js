import { Routes, Route } from 'react-router-dom';
import { Header, Footer } from './components';
import styled from 'styled-components';
import { Authorization, Registration } from './pages';


const Page = styled.div`
	display: flex;
	flex-direction: column;
	min-height: 100%;
	max-width: 1000px;
	margin: 0 auto;
`;

const Content = styled.div`
	flex: 1;
	padding: 175px 0 0;
	display: flex;
	flex-direction: column;
	align-items: center;
`;

export const Blog = () => (
	<Page>
		<Header />
		<Content>
			<Routes>
				<Route path="/" element={<div>Главная страница</div>}></Route>
				<Route path="/login" element={<Authorization />}></Route>
				<Route path="/register" element={<Registration />}></Route>
				<Route path="/users" element={<div>Пользователи</div>}></Route>
				<Route path="/post/:post_id" element={<div>Статья</div>}></Route>
				<Route path="/post" element={<div>Новая статья</div>}></Route>
				<Route path="*" element={<div>Ошибка</div>}></Route>
			</Routes>
		</Content>
		<Footer />
	</Page>
);
