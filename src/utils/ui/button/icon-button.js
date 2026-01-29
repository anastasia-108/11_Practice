import styled from 'styled-components';
import { Icon } from '../icon/icon';

const IconButtonContainer = ({ className, onClick, children, title, iconClass }) => (
	<button className={`${className}`} onClick={onClick} title={title}>
		{children}
		<Icon iconClass={iconClass} />
	</button>
);

export const IconButton = styled(IconButtonContainer)`
	display: inline-flex;
	align-items: center;
	justify-content: center;
	gap: 7px;
	padding: 5px;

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
