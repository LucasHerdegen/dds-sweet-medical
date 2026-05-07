import { Turno } from '../../models/turnos/Turno.js';

export class TurnoMapper
{
	/**
	 * @param {Object} documentoMongo
	 * @returns {Turno}
	 */

	static toDomain(documentoMongo)
	{
		if (!documentoMongo)
		{
			return null;
		}

		const turno = new Turno({
			medico: documentoMongo.medico,
			paciente: documentoMongo.paciente,
			fechaHora: documentoMongo.fechaHora,
			sede: documentoMongo.sede,
			practica: documentoMongo.practica,
			especialidad: documentoMongo.especialidad
		});
		turno.id = documentoMongo._id?.toString() || documentoMongo._id;
		turno.medico = documentoMongo.medico || null;
		turno.paciente = documentoMongo.paciente || null;
		turno.sede = documentoMongo.sede || null;
		turno.practica = documentoMongo.practica || null;
		turno.especialidad = documentoMongo.especialidad || null;
		turno.estado = documentoMongo.estado || null;
		turno.historialEstados = documentoMongo.historialEstados || [];
		turno.costo = documentoMongo.costo || null;
		turno.fechaHora = documentoMongo.fechaHora || null;

		return turno;
	}

	/**
	 * @param {Turno} turno
	 * @returns {Object}
	 */
	static toPersistence(turno)
	{
		return {
			medico: turno.medico,
			paciente: turno.paciente,
			fechaHora: turno.fechaHora,
			sede: turno.sede,
			practica: turno.practica,
			especialidad: turno.especialidad,
			estado: turno.estado,
			historialEstados: turno.historialEstados,
			costo: turno.costo
		};
	}
}
