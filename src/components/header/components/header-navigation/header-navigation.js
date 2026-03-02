import { Link } from 'react-router-dom';
import styled from 'styled-components';

const NavigationContainer = ({ className }) => (
	<div className={className}>
		<Link to="#">Веб-технологии</Link>
		<Link to="#">Написание кода</Link>
		<Link to="#">Разбор ошибок</Link>
	</div>
);

export const Navigation = styled(NavigationContainer)`
	display: flex;
	flex-direction: column;
	align-items: start;

	a {
		text-decoration: none;
		color: inherit;
		font-style: italic;

		&:hover {
			opacity: 0.7;
		}
	}
`;
