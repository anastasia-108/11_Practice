import styled from 'styled-components';

export const FormError = styled.div`
	padding: 6px 12px;
	border-radius: 6px;
	background-color: #c00000;
	color: #fff;
	border: none;
	cursor: pointer;
	width: ${({ width = '100%' }) => width};

	font-size: 14px;
	font-weight: 500;
	text-decoration: none;
	text-align: center;
`;
