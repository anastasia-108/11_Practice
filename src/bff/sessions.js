export const sessions = {
	list: {},

	create(user) {
		const hash = Math.random().toString(36).slice(2);
		this.list[hash] = user;
		return hash;
	},

	get(hash) {
		return this.list[hash] || null;
	},

	remove(hash) {
		delete this.list[hash];
	},

	access(hash, accessRoles) {
		const user = this.list[hash];
		return !!user && !accessRoles.includes(user.roleId);
	},
};
