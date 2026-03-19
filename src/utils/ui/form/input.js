import { forwardRef } from 'react';
import styled from 'styled-components';

const InputContainer = styled.input`
	height: 30px;
	width: 100%;
	padding: ${({ padding = '0 12px' }) => padding};

	border-radius: 8px;
	border: 1px solid #ccc;

	&:focus {
		outline: none;
		border-color: #000;
	}
`;

export const Input = forwardRef(({ type = 'text', placeholder, ...props }, ref) => (
	<InputContainer type={type} placeholder={placeholder} ref={ref} {...props} />
));
