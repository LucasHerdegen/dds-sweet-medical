import mongoose from 'mongoose';
import { Turno } from '../../models/turnos/Turno.js';
import { Especialidad } from '../prestaciones/especialidadSchema.js';
import { Practica } from '../prestaciones/practicaSchema.js';
import { Paciente } from '../usuarios/pacienteSchema.js';
import { cambioEstadoTurnoSchema } from './cambioEstadoTurnoSchema.js';
import { propuestaFechaTurnoSchema } from './propuestaFechaTurnoSchema.js';

const estadosTurno = ['disponible', 'reservado', 'confirmado', 'cancelado', 'realizado'];

const turnoSchema = new mongoose.Schema({
	medico: { type: mongoose.Schema.Types.ObjectId, ref: 'Medico', required: true },
	paciente: { type: mongoose.Schema.Types.ObjectId, ref: 'Paciente', required: false },
	fechaHora: { type: Date, required: true },
	sede: { type: mongoose.Schema.Types.ObjectId, ref: 'Sede', required: true },
	practica: {
		type: mongoose.Schema.Types.ObjectId,
		ref: 'Practica',
		validate: {
			validator: function(practica)
			{
				return practica != undefined || this.especialidad != undefined;
			},
			message: 'El turno debe tener o una especialidad o una practica'
		}
	},
	especialidad: { type: mongoose.Schema.Types.ObjectId, ref: 'Especialidad' },
	costo: { type: Number, required: true },
	estado: {
		type: String,
		required: true,
		enum: estadosTurno
	},
	historialEstados: [cambioEstadoTurnoSchema],
	propuestasFecha: [propuestaFechaTurnoSchema],
	disponibilidadHoraria: { type: String, required: false }
});

turnoSchema.loadClass(Turno);

export const TurnoModel = mongoose.model('Turno', turnoSchema);
