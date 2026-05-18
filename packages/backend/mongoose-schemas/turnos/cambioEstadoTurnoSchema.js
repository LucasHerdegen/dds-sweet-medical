import mongoose from 'mongoose';

const estadosTurno = ['disponible', 'reservado', 'confirmado', 'cancelado', 'realizado'];

export const cambioEstadoTurnoSchema = new mongoose.Schema({
	fechaHoraIngreso: { type: Date, required: true },
	estado: { type: String, required: true, enum: estadosTurno },
	usuario: { type: mongoose.Schema.Types.ObjectId, required: false, ref: 'Usuario' },
	motivo: { type: String }
});

/* export const CambioEstadoTurno = mongoose.model('CambioEstadoTurno', cambioEstadoTurnoSchema);
 */
