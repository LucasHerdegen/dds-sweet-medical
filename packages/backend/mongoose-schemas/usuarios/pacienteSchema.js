import mongoose from 'mongoose';

const pacienteSchema = new mongoose.Schema({
	dni: { type: String, required: true, unique: true },
	nombre: { type: String, required: true },
	usuario: { type: mongoose.Schema.Types.ObjectId, ref: 'Usuario', required: true },
	obraSocial: { type: mongoose.Schema.Types.ObjectId, ref: 'ObraSocial', required: true },
	plan: { type: mongoose.Schema.Types.ObjectId, ref: 'Plan', required: true }
}, { timestamps: true });

export const Paciente = mongoose.model('Paciente', pacienteSchema);
