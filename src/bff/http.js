const BASE_URL = 'http://localhost:3005';

const request = async (url, options = {}) => {
	try {
		const response = await fetch(`${BASE_URL}${url}`, {
			headers: {
				'Content-Type': 'application/json; charset=utf-8',
			},
			...options,
		});
		if (!response.ok) {
			return {
				data: null,
				error: `HTTP error: ${response.status}`,
			};
		}
		if (response.status === 204) {
			return {
				data: true,
				links: null,
				error: null,
			};
		}
		const data = await response.json();
		const links = response.headers.get('Link');
		return {
			data,
			links,
			error: null,
		};
	} catch (e) {
		return {
			data: null,
			links: null,
			error: 'Ошибка сети или сервера',
		};
	}
};

export const get = (url) => request(url);

export const post = (url, body) =>
	request(url, {
		method: 'POST',
		body: JSON.stringify(body),
	});

export const del = (url) =>
	request(url, {
		method: 'DELETE',
	});

export const patch = (url, body) =>
	request(url, {
		method: 'PATCH',
		body: JSON.stringify(body),
	});
