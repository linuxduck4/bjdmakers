import { Routes } from '@angular/router';
import { Home } from './home/home';
import { About } from './about/about';
import { Rules } from './rules/rules';
import { Join } from './join/join';

export const routes: Routes = [
	{
		path: '',
		component: Home
	},
	{
		path: 'about',
		component: About
	},
	{
		path: 'rules',
		component: Rules
	},
	{
		path: 'join',
		component: Join
	}
];
