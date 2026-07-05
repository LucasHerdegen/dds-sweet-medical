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
				<div
					key={turno.id}
					className={`animate-fade-in-up ${
						onTurnoClick
							? 'cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-swiss rounded-2xl'
							: ''
					}`}
					onClick={() => onTurnoClick?.(turno)}
					onKeyDown={e =>
					{
						if (onTurnoClick && (e.key === 'Enter' || e.key === ' '))
						{
							e.preventDefault();
							onTurnoClick(turno);
						}
					}}
					role={onTurnoClick ? 'button' : undefined}
					tabIndex={onTurnoClick ? 0 : undefined}
					aria-label={onTurnoClick
						? `Seleccionar turno ${turno.especialidad?.nombre || turno.practica?.nombre}`
						: undefined}
				>
					<TurnoCard turno={turno} />
				</div>
			))}
			{/* <ToastContainer /> */}
		</div>
	);
}
