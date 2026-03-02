export const iconButtonStyles = `
	display: inline-flex;
	align-items: center;
	justify-content: center;
	gap: 7px;
	padding: 3px;

	background: none;
	border: none;
	color: #000;
	cursor: pointer;
	font-size: ${({ size = '18px' }) => size};
	line-height: 1;
	text-decoration: none;

	&:hover {
		opacity: 0.7;
	}

	&:disabled {
	opacity: 0.3;
    cursor: not-allowed;
}
`;
