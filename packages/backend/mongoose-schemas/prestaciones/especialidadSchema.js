import mongoose from 'mongoose';

const especialidadSchema = new mongoose.Schema({
	nombre: { type: String, required: true, unique: true },
	duracionEnMins: { type: Number, required: true },
	costoConsulta: { type: Number, required: true }
});

export const Especialidad = mongoose.model('Especialidad', especialidadSchema);
