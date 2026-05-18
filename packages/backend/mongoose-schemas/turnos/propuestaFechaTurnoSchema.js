import mongoose from 'mongoose';

export const propuestaFechaTurnoSchema = new mongoose.Schema({
	fechaPropuesta: { type: Date, required: true },
	pendiente: { type: Boolean },
	aceptado: { type: Boolean },
	propuestoPor: { type: mongoose.Schema.Types.ObjectId, ref: 'Usuario', required: true },
	confirmador: { type: mongoose.Schema.Types.ObjectId, ref: 'Usuario', required: true }
});
