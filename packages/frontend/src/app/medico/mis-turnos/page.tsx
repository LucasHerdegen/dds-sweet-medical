'use client';
import MisTurnosComponent from '@/components/ui/MisTurnos';
import { cancelarTurnoMedico, getTurnosDelMedico } from '@/services/turnos.service';

export default function MisTurnos()
{
	return (
		<div className='p-8 max-w-6xl mx-auto bg-white rounded-xl shadow-md mt-10'>
			<MisTurnosComponent getTurnos={getTurnosDelMedico} cancelarTurno={cancelarTurnoMedico} />
		</div>
	);
}
