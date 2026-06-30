'use client';
import MisTurnosComponent from '@/components/ui/MisTurnos';
import { cancelarTurno, getTurnosDelPaciente } from '@/services/turnos.service';
import MisTurnosPage from './MisTurnosPage';

export default function MisTurnos()
{
	return (
		<div className='p-8 max-w-6xl mx-auto bg-white rounded-xl shadow-md mt-10'>
			<MisTurnosComponent getTurnos={getTurnosDelPaciente} cancelarTurno={cancelarTurno} />
		</div>
	);
}
