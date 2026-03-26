import PropTypes from 'prop-types';
import styled from 'styled-components';
import { IconButton } from '../..';

const RowContent = styled.div`
	flex: 1;
	border: 1px solid #000000;
	border-radius: 5px;
	background-color: #fff;
`;

const RowWithActionContainer = ({
	className,
	onClick,
	children,
	title,
	iconClass,
	iconSize,
	disabledIcon = true,
}) => (
	<div className={className}>
		<RowContent>{children}</RowContent>
		{disabledIcon ? (
			<IconButton
				onClick={onClick}
				title={title}
				iconClass={`fa ${iconClass}`}
				aria-hidden="true"
				size={iconSize}
			/>
		) : (
			<></>
		)}
	</div>
);

export const RowWithAction = styled(RowWithActionContainer)`
	display: flex;
	align-items: stretch;
	gap: 6px;
	width: 100%;
	margin: 6px 0;

	cursor: default;
`;

RowWithAction.propTypes = {
	onClick: PropTypes.func,
	title: PropTypes.string,
	iconClass: PropTypes.string,
	iconSize: PropTypes.string,
	disabledIcon: PropTypes.bool,
};
