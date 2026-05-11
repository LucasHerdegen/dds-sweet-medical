import { TurnoMapper } from './mappers/TurnoMapper.js';

export class TurnoRepository
{
	/** @type {import('mongoose').Model} */
	modelTurnos;

	constructor(modelTurnos)
	{
		this.modelTurnos = modelTurnos;
	}

	async getTurno(idTurno)
	{
		const turno = await this.modelTurno.findById(idTurno);

		return turno;
	}

	async save(turno)
	{
	}

	saveTurnos = async turnos =>
	{
	};

	obtenerTurnosConEstadoDeMedico = async (estado, medico) =>
	{
		const turnos = this.modelTurnos.find(
			{
				medico: medico.id,
				estado: estado
			}
		).populate('medico sede especialidad practica paciente').lean();

		return turnos.map(t => TurnoMapper.toDomain(t));
	};
}
