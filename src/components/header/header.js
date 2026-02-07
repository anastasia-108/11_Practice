import styled from 'styled-components';
import { Logo, Navigation, UserActions } from './components';

const HeaderContainer = ({ className }) => (
	<header className={className}>
		<Logo/>
		<Navigation/>
		<UserActions/>
	</header>
);

export const Header = styled(HeaderContainer)`
	position: fixed;
	top: 0;
	height: 120px;
	width: 1000px;
	padding: 0 54px;
	box-shadow: 0 7px 10px rgba(155, 155, 155, 0.3);
	background-color: #fff;
	border-radius: 0 0 8px 8px;

	display: flex;
	justify-content: space-between;
	align-items: center;
`;
