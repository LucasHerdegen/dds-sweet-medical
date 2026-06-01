'use client';
import Button from '@/components/ui/Button';
import TurnoCard from '@/components/ui/TurnoCard';
import { TurnosDisponibles } from '../turnos-disponibles/TurnosDisponibles';

export default function ReservarTurnoPage({ id }: { id: string; })
{
	const idReservado = id;
	const turnoDisponible = TurnosDisponibles.find(t => t.id == idReservado);

	if (!turnoDisponible)
	{
		return (
			<div>
				<h1>El turno que queres reservar no se encuentra disponible</h1>
			</div>
		);
	}

	return (
		<TurnoCard key={turnoDisponible.id} turno={turnoDisponible}>
			<Button text='Reservar' onClick={() => null}>
			</Button>
		</TurnoCard>
	);
}
