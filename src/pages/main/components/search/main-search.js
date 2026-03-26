import PropTypes from 'prop-types';
import styled from 'styled-components';
import { Input, Icon } from '../../../../utils';

const MainSearchContainer = styled.div`
	display: flex;
	width: 320px;
	height: 40px;
	margin: 0 auto 20px;
	position: relative;

	& > i {
		position: absolute;
		right: 5px;
		top: 6px;
	}
`;

export const MainSearch = ({ searchPhrase, onChange }) => {
	return (
		<MainSearchContainer>
			<Input
				placeholder="Поиск по заголовкам..."
				value={searchPhrase}
				onChange={onChange}
				padding="0 30px 0 12px"
			/>
			<Icon iconClass="fa-search" size="18px" />
		</MainSearchContainer>
	);
};

MainSearch.propTypes = {
	searchPhrase: PropTypes.string,
	onChange: PropTypes.func,
};
