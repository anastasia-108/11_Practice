import { useEffect, useState } from 'react';
import styled from 'styled-components';

const FooterMetaContainer = ({ className }) => {
	const [city, setCity] = useState('');
	const [temperature, setTemperature] = useState('');
	const [weather, setWeather] = useState('');

	useEffect(() => {
		fetch(
			'https://api.openweathermap.org/data/2.5/weather?q=Moscow&units=metric&lang=ru&appid=3dd3b08b8c3408ac0e0dd24f9f87bd28',
		)
			.then((res) => res.json())
			.then(({ name, main, weather }) => {
				setCity(name);
				setTemperature(Math.round(main.temp));
				setWeather(weather[0].description);
			});
	}, []);
	return (
		<div className={className}>
			<p>
				{city},{' '}
				{new Date().toLocaleString('ru', { day: 'numeric', month: 'long' })}
			</p>
			<p>
				{temperature} градусов, {weather}
			</p>
		</div>
	);
};

export const FooterMeta = styled(FooterMetaContainer)`
	display: flex;
	flex-direction: column;
	text-align: end;
`;
