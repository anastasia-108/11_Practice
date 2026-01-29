import styled from 'styled-components';
import { Link } from 'react-router-dom';
import { Icon } from '../icon/icon';

const IconLinkButtonContainer = ({
	className,
	to,
	title,
	iconClass,
	iconMargin,
	children,
}) => (
	<Link to={to} className={className} title={title}>
		{children}
		<Icon iconClass={iconClass} margin={iconMargin} />
	</Link>
);

export const IconLinkButton = styled(IconLinkButtonContainer)`
	display: inline-flex;
	align-items: center;
	justify-content: center;
	padding: 5px;
	gap: 7px;

	background: none;
	border: none;
	color: #000;
	cursor: pointer;
	font-size: ${({ size = '18px' }) => size};
	text-decoration: none;

	&:hover {
		opacity: 0.7;
	}
`;
