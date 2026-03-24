import styled from 'styled-components';
import { Icon } from '../../icon/icon';
import { iconButtonStyles } from './icon-button-styles';

const IconButtonContainer = ({
	className,
	onClick,
	children,
	title,
	iconClass,
	size,
	disabled = false,
}) => (
	<button
		className={`${className}`}
		onClick={onClick}
		title={title}
		disabled={disabled}
	>
		{children}
		<Icon iconClass={iconClass} size={size} disabled={disabled} />
	</button>
);

export const IconButton = styled(IconButtonContainer)`
	${iconButtonStyles};
`;
