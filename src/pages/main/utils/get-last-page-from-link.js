export const getLastPageFromLink = (links) => {
	const result = links.match(/_page=(\d+)[^>]*>; rel="last"/);
	return result ? Number(result[1]) : null;
};
