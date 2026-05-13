import { describe, expect, jest, test } from '@jest/globals';
import { Especialidad } from '../../models/prestaciones/Especialidad.js';
import { Medico } from '../../models/usuarios/Medico.js';
import { ServicesService } from '../../services/ServicesService.js';

const idValido = '507f1f77bcf86cd799439011';

describe('create service tests', () =>
{
	test('createService should return NOT_FOUND as reason if Medico does not exist', async () =>
	{
		const mockMedicoRepository = {
			getById: jest.fn()
		};

		mockMedicoRepository.getById.mockResolvedValue(null);
		const service = new ServicesService(mockMedicoRepository, null, null);

		const result = await service.createService(idValido, {});

		expect(result.reason).toBe('NOT_FOUND');
	});

	test('createService should return CONFLICT as reason if Medico already has it', async () =>
	{
		const mockMedicoRepository = {
			getById: jest.fn()
		};

		const medico = new Medico({
			usuario: { mock: 'mock' },
			matricula: 'mock',
			nombre: 'Lucas'
		});

		const especialidad = new Especialidad({ nombre: 'Traumatologia', duracionEnMins: 4, costoConsulta: 10 });
		medico.agregarEspecialidad(especialidad);

		mockMedicoRepository.getById.mockResolvedValue(medico);
		const service = new ServicesService(mockMedicoRepository, null, null);

		const result = await service.createService(idValido, especialidad);

		expect(result.reason).toBe('CONFLICT');
	});

	test('createService should return success if Medico and Service are correct', async () =>
	{
		const mockMedicoRepository = {
			getById: jest.fn(),
			save: jest.fn()
		};

		const mockEspecialidadRepository = {
			save: jest.fn()
		};

		const medico = new Medico({
			usuario: { mock: 'mock' },
			matricula: 'mock',
			nombre: 'Lucas'
		});

		const especialidad = new Especialidad({ nombre: 'Traumatologia', duracionEnMins: 4, costoConsulta: 10 });
		const postServiceSchema = {
			...especialidad,
			tipo: 'especialidad'
		};

		mockMedicoRepository.getById.mockResolvedValue(medico);
		mockEspecialidadRepository.save.mockResolvedValue({ ...especialidad, id: idValido });

		const service = new ServicesService(mockMedicoRepository, {}, mockEspecialidadRepository);

		const result = await service.createService(idValido, postServiceSchema);

		expect(result.success).toBe(true);
		expect(mockMedicoRepository.save).toHaveBeenCalledTimes(1);
		expect(mockMedicoRepository.save).toHaveBeenCalledWith(medico);
		expect(mockEspecialidadRepository.save).toHaveBeenCalledTimes(1);
		expect(mockEspecialidadRepository.save).toHaveBeenCalledWith(postServiceSchema);
	});
});

describe('delete service tests', () =>
{
	test('deleteService should return NOT_FOUND as reason if Medico does not exist', async () =>
	{
		const mockMedicoRepository = {
			getById: jest.fn()
		};

		mockMedicoRepository.getById.mockResolvedValue(null);
		const service = new ServicesService(mockMedicoRepository, null, null);

		const result = await service.deleteService(idValido, undefined, undefined);

		expect(result.reason).toBe('NOT_FOUND');
	});

	test('deleteService should return NOT_FOUND as reason if Medico does not have it', async () =>
	{
		const mockMedicoRepository = {
			getById: jest.fn()
		};

		const medico = new Medico({
			usuario: { mock: 'mock' },
			matricula: 'mock',
			nombre: 'Lucas'
		});

		const tipo = 'especialidad';

		mockMedicoRepository.getById.mockResolvedValue(medico);
		const service = new ServicesService(mockMedicoRepository, null, null);

		const result = await service.deleteService(idValido, undefined, tipo);

		expect(result.reason).toBe('NOT_FOUND');
	});

	test('deleteService should return success if Medico has it', async () =>
	{
		const mockMedicoRepository = {
			getById: jest.fn(),
			save: jest.fn()
		};

		const mockEspecialidadRepository = {
			delete: jest.fn()
		};

		const medico = new Medico({
			usuario: { mock: 'mock' },
			matricula: 'mock',
			nombre: 'Lucas'
		});

		const especialidad = new Especialidad({ nombre: 'mock', duracionEnMins: 2, costoConsulta: 3 });
		especialidad.id = idValido;

		medico.agregarEspecialidad(especialidad);

		const tipo = 'especialidad';

		mockMedicoRepository.getById.mockResolvedValue(medico);
		mockEspecialidadRepository.delete.mockResolvedValue(true);

		const service = new ServicesService(mockMedicoRepository, null, mockEspecialidadRepository);

		const result = await service.deleteService(idValido, idValido, tipo);

		expect(result.success).toBe(true);
		expect(mockMedicoRepository.save).toHaveBeenCalledTimes(1);
		expect(mockMedicoRepository.save).toHaveBeenCalledWith(medico);
		expect(mockEspecialidadRepository.delete).toHaveBeenCalledTimes(1);
	});
});

describe('update service tests', () =>
{
	test('updateService should return NOT_FOUND as reason if Medico does not exist', async () =>
	{
		const mockMedicoRepository = {
			getById: jest.fn()
		};

		mockMedicoRepository.getById.mockResolvedValue(null);
		const service = new ServicesService(mockMedicoRepository, null, null);

		const result = await service.updateService(idValido, undefined, {});

		expect(result.reason).toBe('NOT_FOUND');
	});

	test('updateService should return NOT_FOUND as reason if Medico does not have it', async () =>
	{
		const mockMedicoRepository = {
			getById: jest.fn()
		};

		const medico = new Medico({
			usuario: { mock: 'mock' },
			matricula: 'mock',
			nombre: 'Lucas'
		});

		const tipo = 'especialidad';

		mockMedicoRepository.getById.mockResolvedValue(medico);
		const service = new ServicesService(mockMedicoRepository, null, null);

		const result = await service.updateService(idValido, idValido, {});

		expect(result.reason).toBe('NOT_FOUND');
	});

	test('updateService should return success if Medico has it', async () =>
	{
		const mockMedicoRepository = {
			getById: jest.fn(),
			save: jest.fn()
		};

		const mockEspecialidadRepository = {
			save: jest.fn()
		};

		const medico = new Medico({
			usuario: { mock: 'mock' },
			matricula: 'mock',
			nombre: 'Lucas'
		});

		const tipo = 'especialidad';
		const especialidad = new Especialidad({ nombre: 'mock', duracionEnMins: 2, costoConsulta: 3 });
		especialidad.id = idValido;

		const putServiceSchema = {
			...especialidad,
			tipo
		};

		medico.agregarEspecialidad(especialidad);

		mockMedicoRepository.getById.mockResolvedValue(medico);
		const service = new ServicesService(mockMedicoRepository, null, mockEspecialidadRepository);

		const result = await service.updateService(idValido, idValido, putServiceSchema);

		expect(result.success).toBe(true);
		expect(mockMedicoRepository.save).toHaveBeenCalledTimes(1);
		expect(mockMedicoRepository.save).toHaveBeenCalledWith(medico);
		expect(mockEspecialidadRepository.save).toHaveBeenCalledTimes(1);
	});
});
