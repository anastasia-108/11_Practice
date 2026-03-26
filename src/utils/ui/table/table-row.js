import styled from 'styled-components';

export const TableRow = styled.div`
	display: grid;
	align-items: center;
	gap: ${({ gap = '16px' }) => gap};
	grid-template-columns: ${({ $columns = '1fr' }) => $columns};
	padding: ${({ padding = '12px 16px' }) => padding};
`;
