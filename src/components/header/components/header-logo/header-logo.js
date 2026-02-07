import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { Icon } from '../../../../utils';

const LogoText = styled.div`
	margin-left: 7px;
	`;


const LogoLargeText = styled.div`
	font-size: 37px;
	font-weight: 700;
    line-height: 1;
`;

const LogoSmallText = styled.div`
	font-size: 15px;
	font-weight: 700;
`;

const LogoContainer = ({ className }) => (
	<Link className={className} to="/">
		<Icon iconClass="fa-code" size="65px" />
		<LogoText>
			<LogoLargeText>Блог</LogoLargeText>
			<LogoSmallText>веб-разработчика</LogoSmallText>
		</LogoText>
	</Link>
);

export const Logo = styled(LogoContainer)`
	text-decoration: none;
	color: inherit;
	display: flex;
	align-items: center;
`;
