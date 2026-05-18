import mongoose from 'mongoose';

const notificacionSchema = new mongoose.Schema({
	destinatario: { type: mongoose.Schema.Types.ObjectId, ref: 'Usuario', required: true },
	remitente: { type: mongoose.Schema.Types.ObjectId, ref: 'Usuario', required: true },
	mensaje: { type: String, required: true },
	fechaHoraCreacion: { type: Date, default: Date.now },
	fechaHoraLeida: { type: Date },
	leida: { type: Boolean, default: false }
}, {
	collection: 'notificaciones'
});

export const Notificacion = mongoose.model('Notificacion', notificacionSchema);
