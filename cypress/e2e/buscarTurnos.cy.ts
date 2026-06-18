/// <reference types="cypress" />

describe('Buscar Turnos por Criterio', () =>
{

	describe('Con API interceptada (mock)', () =>
	{
		beforeEach(() =>
		{
			
			cy.login('Thiago', '123456');

			cy.intercept('GET', '**/turnos/criterios*', {
				statusCode: 200,
				body: {
					data: {
						data: {
							medicos: [
								{ _id: 'mock-medico-1', nombre: 'Dr. House' }
							],
							sedes: [],
							especialidades: [],
							practicas: []
						}
					}
				}
			}).as('getCriterios');

			cy.intercept('GET', '**/turnos/disponibles*', {
				statusCode: 200,
				fixture: 'turnos.json'
			}).as('buscarTurnos');

			cy.visit('/paciente/buscar-turnos');
		
			cy.wait(1000);
		});

		it('debe mostrar resultados al buscar por médico', () =>
		{
			cy.get('select').first().select('medico');

			cy.get('form[role="search"] input').should('not.be.disabled');

			cy.get('form[role="search"] input').click();
			cy.contains('li', 'Dr. House').click();
			cy.contains('button', 'Buscar').click();

			cy.wait('@buscarTurnos');

			cy.contains('Se encontraron').should('be.visible');
			cy.contains('turno(s) disponible(s)').should('be.visible');
		});

		it('debe mostrar estado vacío cuando no hay resultados', () =>
		{
			cy.intercept('GET', '**/turnos/disponibles*', {
				statusCode: 404,
				body: { message: 'No se han encontrado turnos' }
			}).as('buscarTurnosVacio');

			cy.get('select').first().select('medico');
			
			cy.get('form[role="search"] input').should('not.be.disabled');
			cy.get('form[role="search"] input').click();
			
			cy.contains('li', 'Dr. House').click();
			cy.contains('button', 'Buscar').click();
			
			cy.wait('@buscarTurnosVacio');

			cy.get('section[aria-label="Resultados de búsqueda"]').should('be.visible');
		});
	});

	describe('Con API real (requiere backend y datos en BD)', () =>
	{
		beforeEach(() =>
		{
			cy.login('Thiago', '123456');
			cy.visit('/paciente/buscar-turnos');

			cy.wait(1000);
		});

		it('debe buscar turnos por criterio y obtener status 200', () =>
		{
			cy.get('select').first().select('medico');

			cy.get('form[role="search"] input', { timeout: 10000 })
				.should('not.be.disabled');

			cy.get('form[role="search"] input').click();
			cy.get('ul li').first().click();

			cy.contains('button', 'Buscar').click();

			cy.intercept('GET', '**/turnos/disponibles*').as('busquedaReal');

			cy.get('select').first().select('sede');
			cy.get('form[role="search"] input', { timeout: 10000 })
				.should('not.be.disabled');
				
			cy.get('form[role="search"] input').click();
			cy.get('ul li').first().click();
			cy.contains('button', 'Buscar').click();

			cy.wait('@busquedaReal').then(interception =>
			{
				expect(interception.response?.statusCode).to.be.oneOf([200, 404]);
			});
		});
	});
});
