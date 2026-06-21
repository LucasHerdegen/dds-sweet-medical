'use client';

import { Turno } from '@/utils/types/Turno';
// import { toast, ToastContainer } from 'react-toastify';
import TurnoCard from './TurnoCard';

interface Props
{
	turnos: Turno[];
	onTurnoClick?: (turno: Turno) => void;
}

export default function TurnoList({ turnos, onTurnoClick }: Props)
{
	return (
		<div className='grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5'>
			{turnos.map(turno => (
				<div key={turno.id} className='animate-fade-in-up' onClick={() => onTurnoClick?.(turno)}>
					<TurnoCard turno={turno} />
				</div>
			))}
			{/* <ToastContainer /> */}
		</div>
	);
}
