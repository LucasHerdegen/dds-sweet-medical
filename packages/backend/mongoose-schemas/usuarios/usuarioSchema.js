import mongoose from 'mongoose';

const usuarioSchema = new mongoose.Schema({
	nombreUsuario: { type: String, required: true, unique: true },
	password: { type: String, required: true }
});

export const Usuario = mongoose.model('Usuario', usuarioSchema);
