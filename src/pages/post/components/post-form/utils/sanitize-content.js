export const sanitizeContent = (html) => {
	const temp = document.createElement('div');
	temp.innerHTML = html;

	return temp.innerText
		.replace(/\u00A0/g, ' ')
		.replace(/[ \t]+/g, ' ')
		.replace(/\n{4,}/g, '\n\n\n')
		.trim();
};
