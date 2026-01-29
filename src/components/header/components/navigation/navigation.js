import styled from 'styled-components';

const NavigationContainer = ({ className }) => (
	<div className={className}>
		<a href="#">Веб-технологии</a>
		<a href="#">Написание кода</a>
		<a href="#">Разбор ошибок</a>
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
