import PropTypes from 'prop-types';
import styled from 'styled-components';
import { PrimaryButton } from '../../../../utils';

const PaginationContainer = styled.div`
	display: flex;
	justify-content: center;
	margin: 20px 0;
	gap: 7px;
`;

export const MainPagination = ({ page, lastPage, setPage }) => {
	return (
		<PaginationContainer>
			<PrimaryButton disabled={page === 1} onClick={() => setPage(1)}>
				В начало
			</PrimaryButton>
			<PrimaryButton disabled={page === 1} onClick={() => setPage(page - 1)}>
				Предыдущая
			</PrimaryButton>
			<PrimaryButton opacity="0.5" cursor="default">
				Страница: {page}
			</PrimaryButton>
			<PrimaryButton disabled={page === lastPage} onClick={() => setPage(page + 1)}>
				Следующая
			</PrimaryButton>
			<PrimaryButton disabled={page === lastPage} onClick={() => setPage(lastPage)}>
				В конец
			</PrimaryButton>
		</PaginationContainer>
	);
};

MainPagination.propTypes = {
	page: PropTypes.number,
	lastPage: PropTypes.number,
	setPage: PropTypes.func,
};
