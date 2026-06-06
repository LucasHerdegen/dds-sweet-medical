import { describe, expect, jest, test } from '@jest/globals';
import { TurnoService } from '../../services/TurnoService.js';

const idTurnoReal = '66461a2b8f1a2c3d4e5f6000';
const idDoctorTenma = '66461a2b8f1a2c3d4e5f6001';
const idPacientePerez = '66461a2b8f1a2c3d4e5f6002';

describe('Capa de Service: Turno (Cancelacion por Medico)', () =>
{
	test('Debe cancelar el turno exitosamente si cumple todas las condiciones de negocio', async () =>
	{
		const mockTurno = {
			id: idTurnoReal,
			medico: { id: idDoctorTenma },
			paciente: { id: idPacientePerez },
			estado: 'confirmado',
			verificarCondicionParaCancelar: jest.fn().mockReturnValue(false),
			actualizarEstado: jest.fn()
		};

		const mockRepo = {
			getTurno: jest.fn().mockResolvedValue(mockTurno),
			guardarTurno: jest.fn().mockResolvedValue(mockTurno)
		};

		const service = new TurnoService({ turnoRepository: mockRepo });

		service.verificarEstadoParaCancelar = jest.fn().mockReturnValue(false);
		service.createAndSaveNotificacion = jest.fn().mockResolvedValue(true);

		const motivo = 'Urgencia medica';
		const resultado = await service.cancelarTurnoMedico(idDoctorTenma, idTurnoReal, motivo);

		expect(resultado.success).toBe(true);
		expect(resultado.data).toBe(mockTurno);
		expect(mockRepo.getTurno).toHaveBeenCalledWith(idTurnoReal);
		expect(mockTurno.verificarCondicionParaCancelar).toHaveBeenCalledWith(expect.any(Date));
		expect(mockTurno.actualizarEstado).toHaveBeenCalledWith(expect.anything(), idDoctorTenma, motivo);
		expect(mockRepo.guardarTurno).toHaveBeenCalledWith(mockTurno);
		expect(service.createAndSaveNotificacion).toHaveBeenCalledWith(
			mockTurno,
			mockTurno.paciente,
			mockTurno.medico
		);
	});

	test('Debe devolver NOT_FOUND si el turno no existe', async () =>
	{
		const mockRepo = {
			getTurno: jest.fn().mockResolvedValue(null)
		};

		const service = new TurnoService({ turnoRepository: mockRepo });

		const resultado = await service.cancelarTurnoMedico(idDoctorTenma, idTurnoReal, 'me quede dormido, perdon');

		expect(resultado.success).toBe(false);
		expect(resultado.reason).toBe('NOT_FOUND');
		expect(resultado.message).toContain(idTurnoReal);
	});

	test('Debe devolver NOT_FOUND si el turno no pertenece al medico', async () =>
	{
		const mockTurno = {
			id: idTurnoReal,
			medico: { id: 'OTRO_MEDICO_ID' }
		};

		const mockRepo = {
			getTurno: jest.fn().mockResolvedValue(mockTurno)
		};

		const service = new TurnoService({ turnoRepository: mockRepo });

		const resultado = await service.cancelarTurnoMedico(idDoctorTenma, idTurnoReal, 'Tengo suenio, no atiendo');

		expect(resultado.success).toBe(false);
		expect(resultado.reason).toBe('NOT_FOUND');
	});

	test('Debe devolver CONFLICT si el turno ya se encontraba cancelado', async () =>
	{
		const mockTurno = {
			id: idTurnoReal,
			medico: { id: idDoctorTenma }
		};

		const mockRepo = {
			getTurno: jest.fn().mockResolvedValue(mockTurno)
		};

		const service = new TurnoService({ turnoRepository: mockRepo });

		service.verificarEstadoParaCancelar = jest.fn().mockReturnValue(true);

		const resultado = await service.cancelarTurnoMedico(idDoctorTenma, idTurnoReal, 'Motivo');

		expect(resultado.success).toBe(false);
		expect(resultado.reason).toBe('CONFLICT');
		expect(resultado.message).toContain(idTurnoReal);
	});

	test('Debe devolver LATE_CANCELLATION si se intenta cancelar con menos de 1 hora de anticipacion', async () =>
	{
		const mockTurno = {
			id: idTurnoReal,
			medico: { id: idDoctorTenma },
			verificarCondicionParaCancelar: jest.fn().mockReturnValue(true)
		};

		const mockRepo = {
			getTurno: jest.fn().mockResolvedValue(mockTurno)
		};

		const service = new TurnoService({ turnoRepository: mockRepo });
		service.verificarEstadoParaCancelar = jest.fn().mockReturnValue(false);

		const resultado = await service.cancelarTurnoMedico(idDoctorTenma, idTurnoReal, 'Sobre la hora');

		expect(resultado.success).toBe(false);
		expect(resultado.reason).toBe('LATE_CANCELLATION');
		expect(resultado.message).toContain(idTurnoReal);
	});
});
