/// <reference types="cypress" />
// ***********************************************
// This example commands.ts shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })
//
// declare global {
//   namespace Cypress {
//     interface Chainable {
//       login(email: string, password: string): Chainable<void>
//       drag(subject: string, options?: Partial<TypeOptions>): Chainable<Element>
//       dismiss(subject: string, options?: Partial<TypeOptions>): Chainable<Element>
//       visit(originalFn: CommandOriginalFn, url: string, options: Partial<VisitOptions>): Chainable<Element>
//     }
//   }
// }

/// <reference types="cypress" />

declare namespace Cypress
{
	interface Chainable
	{
		login(username: string, password: string): Chainable<void>;
	}
}

Cypress.Commands.add('login', (username: string, password: string) =>
{
	const apiUrl = 'http://localhost:8000/api';

	cy.request('POST', `${apiUrl}/usuarios/login`, {
		username,
		password
	}).then(response =>
	{
		expect(response.status).to.eq(200);

		const token = response.body.token;

		// Decodificar el JWT para extraer los datos
		const payload = JSON.parse(atob(token.split('.')[1]));

		const user = {
			logged: true,
			rol: payload.rol,
			username: username,
			id: payload.id,
			rolId: payload.rolId
		};

		// Guardar en localStorage como lo hace la app
		window.localStorage.setItem('token', token);
		window.localStorage.setItem('user', JSON.stringify(user));
	});
});
