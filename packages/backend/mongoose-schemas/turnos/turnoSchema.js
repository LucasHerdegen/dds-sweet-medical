import mongoose from 'mongoose';
import '../usuarios/medicoSchema.js';
import '../usuarios/pacienteSchema.js';
import '../establecimientos/sedeSchema.js';
import '../prestaciones/practicaSchema.js';
import '../prestaciones/especialidadSchema.js';
import './cambioEstadoTurnoSchema.js';

const estadosTurno = ['disponible', 'reservado', 'confirmado', 'cancelado', 'realizado'];

const turnoSchema = new mongoose.Schema({
	medico: { type: mongoose.Schema.Types.ObjectId, ref: 'Medico', required: true },
	paciente: { type: mongoose.Schema.Types.ObjectId, ref: 'Paciente', required: true },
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
	historialEstados: [{
		type: mongoose.Schema.Types.ObjectId,
		ref: 'CambioEstadoTurno',
		required: true
	}]
});

export const Turno = mongoose.model('Turno', turnoSchema);
