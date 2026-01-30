import styled from 'styled-components';

const FooterInfoContainer = ({ className }) => (
	<div className={className}>
		<p>Блог веб-разработчика</p>
		<a href="mailto:web@developer.ru">web@developer.ru</a>
	</div>
);

export const FooterInfo = styled(FooterInfoContainer)`
	a {
		text-decoration: none;
		color: inherit;

		&:hover {
			opacity: 0.7;
		}
	}
`;
