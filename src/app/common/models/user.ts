export class User {
	theme: string;

	constructor(user: User) {
		user.theme = this.theme;
	}
}