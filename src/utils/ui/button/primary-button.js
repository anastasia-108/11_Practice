import styled from 'styled-components';

export const PrimaryButton = styled.button`
	padding: 6px 12px;
	border-radius: 6px;
	background-color: #000000;
	color: #fff;
	border: none;
	cursor: pointer;

	font-size: 14px;
	font-weight: 500;
	text-decoration: none;

	&:hover {
		opacity: 0.7;
	}

	&:active {
		transform: translateY(1px);
	}
`;
