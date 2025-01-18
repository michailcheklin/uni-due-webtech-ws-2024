import { inject } from '@angular/core';
import { Router } from '@angular/router';

export const LABEL_OF_EXERCISE_TYPES_TO_LINKS_MAP = [
	{ label: 'Binary to Decimal', link: '/bin-to-dec' },
	{ label: 'Binary to Hexadecimal', link: '/bin-to-hex' },
	{ label: 'Decimal to Binary', link: '/dec-to-bin' },
	{ label: 'Decimal to Hexadecimal', link: '/dec-to-hex' },
	{ label: 'Hexadecimal to Binary', link: '/hex-to-bin' },
	{ label: 'Hexadecimal to Decimal', link: '/hex-to-dec' },
];

export const changeRoute = (
	router: Router,
	newRoute: string,
	queryParams: Object
) => {
	console.log(
		`Attempting to navigate to ${newRoute} with the params ${queryParams}`
	);

	router.navigate([newRoute], { queryParams }).then(
		(success) => console.log('Navigation success:', success),
		(error) => console.error('Navigation error:', error)
	);
};
