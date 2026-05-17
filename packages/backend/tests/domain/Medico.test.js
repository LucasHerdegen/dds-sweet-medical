import { describe, expect, jest, test } from '@jest/globals';
import { Medico } from '../../models/usuarios/Medico.js';

/**
 * Mocks para las clases relacionadas
 */
class MockEspecialidad
{
	constructor(id = '1', nombre = 'Cardiología', costoConsulta = 500, duracionEnMins = 30)
	{
		this.id = id;
		this.nombre = nombre;
		this.costoConsulta = costoConsulta;
		this.duracionEnMins = duracionEnMins;
	}
}

class MockPractica
{
	constructor(id = '1', nombre = 'ECG', costoConsulta = 300, duracionEnMins = 20)
	{
		this.id = id;
		this.nombre = nombre;
		this.costoConsulta = costoConsulta;
		this.duracionEnMins = duracionEnMins;
	}
}

describe('Medico', () =>
{
	describe('agregarEspecialidad', () =>
	{
		test('debe agregar una especialidad al arreglo de especialidades', () =>
		{
			const medico = new Medico({
				usuario: 'dr.juan@hospital.com',
				matricula: 'MAT-12345',
				nombre: 'Juan Pérez'
			});
			const especialidad = new MockEspecialidad('esp-1', 'Cardiología');

			medico.agregarEspecialidad(especialidad);

			expect(medico.especialidades).toHaveLength(1);
			expect(medico.especialidades[0]).toBe(especialidad);
		});

		test('debe permitir agregar múltiples especialidades', () =>
		{
			const medico = new Medico({
				usuario: 'dr.juan@hospital.com',
				matricula: 'MAT-12345',
				nombre: 'Juan Pérez'
			});
			const esp1 = new MockEspecialidad('esp-1', 'Cardiología');
			const esp2 = new MockEspecialidad('esp-2', 'Neurología');

			medico.agregarEspecialidad(esp1);
			medico.agregarEspecialidad(esp2);

			expect(medico.especialidades).toHaveLength(2);
			expect(medico.especialidades).toContain(esp1);
			expect(medico.especialidades).toContain(esp2);
		});
	});

	describe('agregarPractica', () =>
	{
		test('debe agregar una práctica al arreglo de prácticas', () =>
		{
			const medico = new Medico({
				usuario: 'dr.juan@hospital.com',
				matricula: 'MAT-12345',
				nombre: 'Juan Pérez'
			});
			const practica = new MockPractica('prac-1', 'ECG');

			medico.agregarPractica(practica);

			expect(medico.practicas).toHaveLength(1);
			expect(medico.practicas[0]).toBe(practica);
		});

		test('debe permitir agregar múltiples prácticas', () =>
		{
			const medico = new Medico({
				usuario: 'dr.juan@hospital.com',
				matricula: 'MAT-12345',
				nombre: 'Juan Pérez'
			});
			const prac1 = new MockPractica('prac-1', 'ECG');
			const prac2 = new MockPractica('prac-2', 'Ecocardiograma');

			medico.agregarPractica(prac1);
			medico.agregarPractica(prac2);

			expect(medico.practicas).toHaveLength(2);
			expect(medico.practicas).toContain(prac1);
			expect(medico.practicas).toContain(prac2);
		});
	});

	describe('tieneServicio', () =>
	{
		test('debe retornar true si el médico tiene la especialidad solicitada', () =>
		{
			const medico = new Medico({
				usuario: 'dr.juan@hospital.com',
				matricula: 'MAT-12345',
				nombre: 'Juan Pérez'
			});
			const especialidad = new MockEspecialidad('esp-1', 'Cardiología');
			const servicio = { nombre: 'Cardiología' };

			medico.agregarEspecialidad(especialidad);

			expect(medico.tieneServicio(servicio)).toBe(true);
		});

		test('debe retornar true si el médico tiene la práctica solicitada', () =>
		{
			const medico = new Medico({
				usuario: 'dr.juan@hospital.com',
				matricula: 'MAT-12345',
				nombre: 'Juan Pérez'
			});
			const practica = new MockPractica('prac-1', 'ECG');
			const servicio = { nombre: 'ECG' };

			medico.agregarPractica(practica);

			expect(medico.tieneServicio(servicio)).toBe(true);
		});

		test('debe retornar false si el médico no tiene el servicio solicitado', () =>
		{
			const medico = new Medico({
				usuario: 'dr.juan@hospital.com',
				matricula: 'MAT-12345',
				nombre: 'Juan Pérez'
			});
			const servicio = { nombre: 'Servicio No Existente' };

			expect(medico.tieneServicio(servicio)).toBe(false);
		});

		test('debe buscar en especialidades y prácticas', () =>
		{
			const medico = new Medico({
				usuario: 'dr.juan@hospital.com',
				matricula: 'MAT-12345',
				nombre: 'Juan Pérez'
			});
			const especialidad = new MockEspecialidad('esp-1', 'Cardiología');
			const practica = new MockPractica('prac-1', 'ECG');

			medico.agregarEspecialidad(especialidad);
			medico.agregarPractica(practica);

			expect(medico.tieneServicio({ nombre: 'Cardiología' })).toBe(true);
			expect(medico.tieneServicio({ nombre: 'ECG' })).toBe(true);
			expect(medico.tieneServicio({ nombre: 'Otros' })).toBe(false);
		});
	});

	describe('eliminarPractica', () =>
	{
		test('debe eliminar una práctica existente', () =>
		{
			const medico = new Medico({
				usuario: 'dr.juan@hospital.com',
				matricula: 'MAT-12345',
				nombre: 'Juan Pérez'
			});
			const practica = new MockPractica('prac-1', 'ECG');
			medico.agregarPractica(practica);

			const resultado = medico.eliminarPractica('prac-1');

			expect(resultado).toBe(true);
			expect(medico.practicas).toHaveLength(0);
		});

		test('debe retornar true cuando se elimina exitosamente', () =>
		{
			const medico = new Medico({
				usuario: 'dr.juan@hospital.com',
				matricula: 'MAT-12345',
				nombre: 'Juan Pérez'
			});
			const practica = new MockPractica('prac-1', 'ECG');
			medico.agregarPractica(practica);

			const resultado = medico.eliminarPractica('prac-1');

			expect(resultado).toBe(true);
		});

		test('debe retornar false cuando la práctica no existe', () =>
		{
			const medico = new Medico({
				usuario: 'dr.juan@hospital.com',
				matricula: 'MAT-12345',
				nombre: 'Juan Pérez'
			});
			const resultado = medico.eliminarPractica('prac-inexistente');

			expect(resultado).toBe(false);
		});

		test('debe eliminar solo la práctica solicitada', () =>
		{
			const medico = new Medico({
				usuario: 'dr.juan@hospital.com',
				matricula: 'MAT-12345',
				nombre: 'Juan Pérez'
			});
			const prac1 = new MockPractica('prac-1', 'ECG');
			const prac2 = new MockPractica('prac-2', 'Ecocardiograma');

			medico.agregarPractica(prac1);
			medico.agregarPractica(prac2);

			medico.eliminarPractica('prac-1');

			expect(medico.practicas).toHaveLength(1);
			expect(medico.practicas[0]).toBe(prac2);
		});
	});

	describe('eliminarEspecialidad', () =>
	{
		test('debe eliminar una especialidad existente', () =>
		{
			const medico = new Medico({
				usuario: 'dr.juan@hospital.com',
				matricula: 'MAT-12345',
				nombre: 'Juan Pérez'
			});
			const especialidad = new MockEspecialidad('esp-1', 'Cardiología');
			medico.agregarEspecialidad(especialidad);

			const resultado = medico.eliminarEspecialidad('esp-1');

			expect(resultado).toBe(true);
			expect(medico.especialidades).toHaveLength(0);
		});

		test('debe retornar true cuando se elimina exitosamente', () =>
		{
			const medico = new Medico({
				usuario: 'dr.juan@hospital.com',
				matricula: 'MAT-12345',
				nombre: 'Juan Pérez'
			});
			const especialidad = new MockEspecialidad('esp-1', 'Cardiología');
			medico.agregarEspecialidad(especialidad);

			const resultado = medico.eliminarEspecialidad('esp-1');

			expect(resultado).toBe(true);
		});

		test('debe retornar false cuando la especialidad no existe', () =>
		{
			const medico = new Medico({
				usuario: 'dr.juan@hospital.com',
				matricula: 'MAT-12345',
				nombre: 'Juan Pérez'
			});
			const resultado = medico.eliminarEspecialidad('esp-inexistente');

			expect(resultado).toBe(false);
		});

		test('debe eliminar solo la especialidad solicitada', () =>
		{
			const medico = new Medico({
				usuario: 'dr.juan@hospital.com',
				matricula: 'MAT-12345',
				nombre: 'Juan Pérez'
			});
			const esp1 = new MockEspecialidad('esp-1', 'Cardiología');
			const esp2 = new MockEspecialidad('esp-2', 'Neurología');

			medico.agregarEspecialidad(esp1);
			medico.agregarEspecialidad(esp2);

			medico.eliminarEspecialidad('esp-1');

			expect(medico.especialidades).toHaveLength(1);
			expect(medico.especialidades[0]).toBe(esp2);
		});
	});

	describe('actualizarPractica', () =>
	{
		test('debe actualizar el nombre de una práctica', () =>
		{
			const medico = new Medico({
				usuario: 'dr.juan@hospital.com',
				matricula: 'MAT-12345',
				nombre: 'Juan Pérez'
			});
			const practica = new MockPractica('prac-1', 'ECG', 300, 20);
			medico.agregarPractica(practica);

			const resultado = medico.actualizarPractica('prac-1', { nombre: 'Electrocardiograma' });

			expect(resultado.nombre).toBe('Electrocardiograma');
		});

		test('debe actualizar el costo de consulta de una práctica', () =>
		{
			const medico = new Medico({
				usuario: 'dr.juan@hospital.com',
				matricula: 'MAT-12345',
				nombre: 'Juan Pérez'
			});
			const practica = new MockPractica('prac-1', 'ECG', 300, 20);
			medico.agregarPractica(practica);

			const resultado = medico.actualizarPractica('prac-1', { costoConsulta: 400 });

			expect(resultado.costoConsulta).toBe(400);
		});

		test('debe actualizar la duración en minutos de una práctica', () =>
		{
			const medico = new Medico({
				usuario: 'dr.juan@hospital.com',
				matricula: 'MAT-12345',
				nombre: 'Juan Pérez'
			});
			const practica = new MockPractica('prac-1', 'ECG', 300, 20);
			medico.agregarPractica(practica);

			const resultado = medico.actualizarPractica('prac-1', { duracionEnMins: 45 });

			expect(resultado.duracionEnMins).toBe(45);
		});

		test('debe actualizar múltiples campos de una práctica', () =>
		{
			const medico = new Medico({
				usuario: 'dr.juan@hospital.com',
				matricula: 'MAT-12345',
				nombre: 'Juan Pérez'
			});
			const practica = new MockPractica('prac-1', 'ECG', 300, 20);
			medico.agregarPractica(practica);

			const resultado = medico.actualizarPractica('prac-1', {
				nombre: 'Electrocardiograma',
				costoConsulta: 400,
				duracionEnMins: 45
			});

			expect(resultado.nombre).toBe('Electrocardiograma');
			expect(resultado.costoConsulta).toBe(400);
			expect(resultado.duracionEnMins).toBe(45);
		});

		test('debe retornar false si la práctica no existe', () =>
		{
			const medico = new Medico({
				usuario: 'dr.juan@hospital.com',
				matricula: 'MAT-12345',
				nombre: 'Juan Pérez'
			});
			const resultado = medico.actualizarPractica('prac-inexistente', { nombre: 'Nuevo' });

			expect(resultado).toBe(false);
		});

		test('debe no modificar otros campos si no son especificados', () =>
		{
			const medico = new Medico({
				usuario: 'dr.juan@hospital.com',
				matricula: 'MAT-12345',
				nombre: 'Juan Pérez'
			});
			const practica = new MockPractica('prac-1', 'ECG', 300, 20);
			medico.agregarPractica(practica);

			medico.actualizarPractica('prac-1', { nombre: 'Electrocardiograma' });

			expect(practica.costoConsulta).toBe(300);
			expect(practica.duracionEnMins).toBe(20);
		});
	});

	describe('actualizarEspecialidad', () =>
	{
		test('debe actualizar el nombre de una especialidad', () =>
		{
			const medico = new Medico({
				usuario: 'dr.juan@hospital.com',
				matricula: 'MAT-12345',
				nombre: 'Juan Pérez'
			});
			const especialidad = new MockEspecialidad('esp-1', 'Cardiología', 500, 30);
			medico.agregarEspecialidad(especialidad);

			const resultado = medico.actualizarEspecialidad('esp-1', { nombre: 'Cardiología Clínica' });

			expect(resultado.nombre).toBe('Cardiología Clínica');
		});

		test('debe actualizar el costo de consulta de una especialidad', () =>
		{
			const medico = new Medico({
				usuario: 'dr.juan@hospital.com',
				matricula: 'MAT-12345',
				nombre: 'Juan Pérez'
			});
			const especialidad = new MockEspecialidad('esp-1', 'Cardiología', 500, 30);
			medico.agregarEspecialidad(especialidad);

			const resultado = medico.actualizarEspecialidad('esp-1', { costoConsulta: 600 });

			expect(resultado.costoConsulta).toBe(600);
		});

		test('debe actualizar la duración en minutos de una especialidad', () =>
		{
			const medico = new Medico({
				usuario: 'dr.juan@hospital.com',
				matricula: 'MAT-12345',
				nombre: 'Juan Pérez'
			});
			const especialidad = new MockEspecialidad('esp-1', 'Cardiología', 500, 30);
			medico.agregarEspecialidad(especialidad);

			const resultado = medico.actualizarEspecialidad('esp-1', { duracionEnMins: 60 });

			expect(resultado.duracionEnMins).toBe(60);
		});

		test('debe actualizar múltiples campos de una especialidad', () =>
		{
			const medico = new Medico({
				usuario: 'dr.juan@hospital.com',
				matricula: 'MAT-12345',
				nombre: 'Juan Pérez'
			});
			const especialidad = new MockEspecialidad('esp-1', 'Cardiología', 500, 30);
			medico.agregarEspecialidad(especialidad);

			const resultado = medico.actualizarEspecialidad('esp-1', {
				nombre: 'Cardiología Pediátrica',
				costoConsulta: 700,
				duracionEnMins: 45
			});

			expect(resultado.nombre).toBe('Cardiología Pediátrica');
			expect(resultado.costoConsulta).toBe(700);
			expect(resultado.duracionEnMins).toBe(45);
		});

		test('debe retornar false si la especialidad no existe', () =>
		{
			const medico = new Medico({
				usuario: 'dr.juan@hospital.com',
				matricula: 'MAT-12345',
				nombre: 'Juan Pérez'
			});
			const resultado = medico.actualizarEspecialidad('esp-inexistente', { nombre: 'Nuevo' });

			expect(resultado).toBe(false);
		});

		test('debe no modificar otros campos si no son especificados', () =>
		{
			const medico = new Medico({
				usuario: 'dr.juan@hospital.com',
				matricula: 'MAT-12345',
				nombre: 'Juan Pérez'
			});
			const especialidad = new MockEspecialidad('esp-1', 'Cardiología', 500, 30);
			medico.agregarEspecialidad(especialidad);

			medico.actualizarEspecialidad('esp-1', { nombre: 'Cardiología Clínica' });

			expect(especialidad.costoConsulta).toBe(500);
			expect(especialidad.duracionEnMins).toBe(30);
		});
	});
});
