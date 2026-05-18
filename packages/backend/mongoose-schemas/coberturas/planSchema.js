import mongoose from 'mongoose';

const nivelCobertura = ['total', 'parcial', 'no_cubierta'];

const coberturaPracticaSchema = new mongoose.Schema({
	practica: { type: mongoose.Schema.Types.ObjectId, ref: 'Practica', required: true },
	nivel: { type: String, enum: nivelCobertura, required: true }
});

const coberturaEspecialidadSchema = new mongoose.Schema({
	especialidad: { type: mongoose.Schema.Types.ObjectId, ref: 'Especialidad', required: true },
	nivel: { type: String, enum: nivelCobertura, required: true }
});

const planSchema = new mongoose.Schema({
	nombre: { type: String, required: true, unique: true },
	coberturasEspecialidad: [coberturaEspecialidadSchema],
	coberturasPractica: [coberturaPracticaSchema]
});

export const Plan = mongoose.model('Plan', planSchema);
