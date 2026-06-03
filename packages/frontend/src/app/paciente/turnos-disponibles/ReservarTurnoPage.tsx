'use client';

import Button from '@/components/ui/Button';
import TurnoCard from '@/components/ui/TurnoCard';
import { useRouter } from 'next/navigation';
import { TurnosDisponibles } from '../reservar-turno/TurnosDisponibles';

export function TurnosDisponiblesPage()
{
	const router = useRouter();
	return (
		<div>
			{TurnosDisponibles.map(turno => (
				<TurnoCard key={turno.id} turno={turno}>
					<Button text='Ver' onClick={() => router.push(`/paciente/reservar-turno/${turno.id}`)}></Button>
				</TurnoCard>
			))}
		</div>
	);
}
