import styled from 'styled-components';

export const FormLayout = styled.form`
	display: flex;
	flex-direction: column;
	align-items: center;
	padding: 0 0 25px;
	gap: 8px;

	width: ${({ width = '360px' }) => width};

	margin: 0px auto;
`;
