import styled from 'styled-components';
import { FooterInfo } from './components/footer-info/footer-info';
import { FooterMeta } from './components/footer-meta/footer-meta';

const FooterContainer = ({ className }) => (
	<footer className={className}>
		<FooterInfo />
		<FooterMeta />
	</footer>
);

export const Footer = styled(FooterContainer)`
	height: 120px;
	width: 1000px;
	bottom: 0;
	margin-top: auto;
	padding: 0 54px;
	box-shadow: 0 -7px 10px rgba(155, 155, 155, 0.3);
	background-color: #fff;

	border-radius: 8px 8px 0 0;
	display: flex;
	justify-content: space-between;
	align-items: center;

	font-size: 15px;
	font-weight: 700;

	p {
		margin: 0px;
	}
`;
