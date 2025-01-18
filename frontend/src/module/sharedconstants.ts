import { Router } from '@angular/router';

/*
 * This map serves the purpose to associate the link list items
 * in the homepage and in the sidebar to the appropriate routes.
 */
export const LABEL_OF_EXERCISE_TYPES_TO_LINKS_MAP = [
	{ label: 'Binary to Decimal', link: '/bin-to-dec' },
	{ label: 'Binary to Hexadecimal', link: '/bin-to-hex' },
	{ label: 'Decimal to Binary', link: '/dec-to-bin' },
	{ label: 'Decimal to Hexadecimal', link: '/dec-to-hex' },
	{ label: 'Hexadecimal to Binary', link: '/hex-to-bin' },
	{ label: 'Hexadecimal to Decimal', link: '/hex-to-dec' },
];

/*
 * This method declaration serves as a reusable method to implement linking behavior
 * Params:
 * router: The router that has been injected in the component which contains elements that navigate you around the application
 * newRoute: The destination path of the routing
 * queryParams: The query parameters that supply the routing (written after ? in key=value pairs combined with &)
 *
 * To use this method, do following steps:
 * 1. If not done already, inject the Router service in the component where you want to use this method
 * 2. Import this method by writing import { changeRoute } from '../../module/sharedconstants';.
 * 	Note that the amount of "../" in the folder path depends on how deeply the component is nested in the folder structure.
 * 3. To make the function callable from the HTML file in event bindings such as (click),
 *  write methodName = () => changeRoute(this.router, wantedRoute, wantedQueryParams) inside the class
 */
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
