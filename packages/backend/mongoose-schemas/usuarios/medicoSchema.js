import mongoose from 'mongoose';

const agendaSchema = new mongoose.Schema({
	proximaFecha: { type: Date, required: true, default: Date.now },
	ultimaFecha: { type: Date, required: true, default: Date.now }
});

export const disponibilidadesSchema = new mongoose.Schema({
	horaDesde: { type: String, required: true },
	horaHasta: { type: String, required: true },
	diaSemana: {
		type: String,
		enum: ['lunes', 'martes', 'miercoles', 'jueves', 'viernes', 'sabado', 'domingo'],
		required: true
	},
	usado: { type: Boolean, default: false },
	especialidad: { type: mongoose.Schema.Types.ObjectId, ref: 'Especialidad', required: false },
	practica: { type: mongoose.Schema.Types.ObjectId, ref: 'Practica', required: false },
	sede: { type: mongoose.Schema.Types.ObjectId, ref: 'Sede', required: true }
});

const medicoSchema = new mongoose.Schema({
	usuario: { type: mongoose.Schema.Types.ObjectId, ref: 'Usuario', required: true },
	matricula: { type: String, required: true },
	nombre: { type: String, required: true },
	especialidades: {
		type: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Especialidad' }],
		validate: {
			validator: function(array)
			{
				return array.length > 0 || this.practicas.length > 0;
			},
			message: 'El médico debe tener al menos una especialidad.'
		}
	},
	practicas: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Practica', required: true }],
	sedes: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Sede', required: true }],
	disponibilidades: [disponibilidadesSchema],
	agenda: agendaSchema
}, { timestamps: true });

export const Medico = mongoose.model('Medico', medicoSchema);
