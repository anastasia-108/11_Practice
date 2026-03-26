import PropTypes from 'prop-types';
import styled from 'styled-components';
import { Link } from 'react-router-dom';
import { Icon } from '../../icon/icon';
import { iconButtonStyles } from './icon-button-styles';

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
	${iconButtonStyles};
`;

IconLinkButton.propTypes = {
	to: PropTypes.string,
	title: PropTypes.string,
	iconClass: PropTypes.string,
	iconMargin: PropTypes.string,
};
