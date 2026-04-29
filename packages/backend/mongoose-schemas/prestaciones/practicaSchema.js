import mongoose from 'mongoose';

const practicaSchema = new mongoose.Schema({
	nombre: { type: String, required: true, unique: true },
	duracionEnMins: { type: Number, required: true },
	costoConsulta: { type: Number, required: true },
	codigo: { type: String, required: true, unique: true }
});

export const Practica = mongoose.model('Practica', practicaSchema);
