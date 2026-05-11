import mongoose from 'mongoose';
<<<<<<< HEAD
import { Turno } from '../../models/turnos/Turno.js';
=======
import { propuestaFechaTurnoSchema } from './propuestaFechaTurnoSchema.js';
>>>>>>> 8a8181d5be74baa3314b3026cb082d104704ff5c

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

turnoSchema.loadClass(Turno);

export const TurnoModel = mongoose.model('Turno', turnoSchema);
