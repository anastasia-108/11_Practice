const BASE_URL = 'http://localhost:3005';

const request = async (url, options = {}) => {
	try {
		const response = await fetch(`${BASE_URL}${url}`, {
			headers: {
				'Content-Type': 'application/json; charset=utf-8',
			},
			...options,
		});

		const data = await response.json();

		if (!response.ok) {
			const error = new Error(
				response.status === 404
					? 'Такая страница не существует'
					: 'Что-то пошло не так. Попробуйте еще раз позднее',
			);
			error.status = response.status;
			error.data = data;

			throw error;
		}

		return {
			data,
			links: response.headers.get('Link'),
		};
	} catch (error) {
		if (error.status) {
			throw error;
		}

		const networkError = new Error('Ошибка сети или сервера');
		networkError.status = null;
		throw networkError;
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
