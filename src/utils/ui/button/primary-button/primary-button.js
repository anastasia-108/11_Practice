import styled from 'styled-components';

export const PrimaryButton = styled.button`
	padding: 6px 12px;
	border-radius: 6px;
	background-color: ${({ bgcolor = '#000000' }) => bgcolor};
	color: ${({ color = '#ffffff' }) => color};
	border: ${({ border = '1px solid #000000' }) => border};
	cursor: pointer;
	width: ${({ width = 'auto' }) => width};

	font-size: 14px;
	font-weight: 500;
	text-decoration: none;
	text-align: center;

	&:hover {
		opacity: 0.7;
	}

	&:active {
		transform: translateY(1px);
	}

	&:disabled {
		opacity: 0.4;
		cursor: not-allowed;
		transform: translateY(0px);
	}
`;
