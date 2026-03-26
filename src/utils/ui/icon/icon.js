import PropTypes from 'prop-types';
import styled from 'styled-components';

const IconContainer = ({ className, iconClass }) => (
	<i className={`${className} fa ${iconClass}`} aria-hidden="true" />
);

export const Icon = styled(IconContainer)`
	font-size: ${({ size }) => size || 'inherit'};
	height: ${({ size }) => size || 'inherit'};
	width: ${({ size }) => size || 'inherit'};
`;

Icon.propTypes = {
	iconClass: PropTypes.string,
};
