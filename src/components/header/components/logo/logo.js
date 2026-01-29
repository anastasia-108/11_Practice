import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { Icon } from '../../../../utils';

const LogoLargeText = styled.div`
	font-size: 37px;
	font-weight: 700;
	line-height: 40px;
`;

const LogoSmallText = styled.div`
	font-size: 15px;
	font-weight: 700;
`;

const LogoContainer = ({ className }) => (
	<Link className={className} to="/">
		<Icon iconClass="fa-code" size="65px" margin="0 7px 0 0" />
		<div>
			<LogoLargeText>Блог</LogoLargeText>
			<LogoSmallText>веб-разработчика</LogoSmallText>
		</div>
	</Link>
);

export const Logo = styled(LogoContainer)`
	text-decoration: none;
	color: inherit;
	display: flex;
	align-items: center;
`;
