import { H2 } from '../../utils';

export const Content = ({ children, error }) => {
	return error ? (
		<>
			<H2>Ошибка</H2>
			<div>{error}</div>
		</>
	) : (
		children
	);
};
