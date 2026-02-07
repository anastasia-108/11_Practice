import styled from 'styled-components';
import { Icon } from '../../icon/icon';
import { iconButtonStyles } from './icon-button-styles'

const IconButtonContainer = ({ className, onClick, children, title, iconClass, size }) => (
	<button className={`${className}`} onClick={onClick} title={title}>
		{children}
		<Icon iconClass={iconClass} size={size} />
	</button>
);

export const IconButton = styled(IconButtonContainer)`
	${iconButtonStyles};
`;
