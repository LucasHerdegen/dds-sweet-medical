import mongoose from 'mongoose';

const obraSocialSchema = new mongoose.Schema({
	nombre: { type: String, required: true, unique: true },
	planes: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Plan', required: true }]
});

export const ObraSocial = mongoose.model('ObraSocial', obraSocialSchema);
