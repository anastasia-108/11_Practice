import styled from 'styled-components';

export const PrimaryButton = styled.button`
	width: ${({ width = 'auto' }) => width};
	padding: 6px 12px;
	border: ${({ border = '1px solid #000000' }) => border};
	border-radius: 6px;
	background-color: ${({ bgcolor = '#000000' }) => bgcolor};
	color: ${({ color = '#ffffff' }) => color};
	opacity: ${({ opacity = '1' }) => opacity};

	cursor: ${({ cursor = 'pointer' }) => cursor};

	font-size: 14px;
	font-weight: 500;
	text-decoration: none;
	text-align: center;

	&:hover {
		opacity: 0.5;
	}

	&:disabled {
		opacity: 0.2;
		cursor: default;
	}
`;
