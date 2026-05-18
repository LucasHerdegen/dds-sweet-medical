import mongoose from 'mongoose';

const sedeSchema = new mongoose.Schema({
	nombre: { type: String, required: true, unique: true },
	direccion: { type: String, required: true }
});

export const Sede = mongoose.model('Sede', sedeSchema);
