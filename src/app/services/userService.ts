import { Injectable } from "@angular/core";
import { User } from "../common/models/user";

@Injectable({
  providedIn: 'root' // Makes the service available everywhere
})
export class UserService {
	user: User;

	constructor() {
		this.user = new User({
			theme: 'dark'
		});
		this.getUserTheme();
		this.updateUserThemeStorage();
	}

	getUserTheme(): void {
		this.user.theme = localStorage.getItem('theme') || 'dark';
	}

	toggleUserTheme(): void {
		this.user.theme = this.user.theme === 'light' ? 'dark' : 'light';
		this.updateUserThemeStorage();
	}

	updateUserThemeStorage(): void {
		localStorage.setItem('theme', this.user.theme);
	}
}