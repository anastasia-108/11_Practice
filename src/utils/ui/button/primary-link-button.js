import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { PrimaryButton } from './primary-button';

export const PrimaryLinkButton = styled(PrimaryButton).attrs({
	as: Link,
})``;
