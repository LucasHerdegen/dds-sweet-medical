import { Turno } from '@/app/types/Turno';
import { useCarrito } from '@/custom-hooks/useCarrito';
import { useContext } from 'react';
import { FaTimes } from 'react-icons/fa';
import Button from './Button';
import InformationSpan from './InformationSpan';
import TurnoCard from './TurnoCard';

interface Props
{
	turno: Turno;
}

export default function CarritoCard({ turno }: Props)
{
	const { removeFromCarrito } = useCarrito();

	return (
		<div className={`my-5 rounded-xl ${turno.estado.toLowerCase() != 'disponible' ? 'border-swiss border-1' : ''}`}>
			{turno.estado.toLowerCase() != 'disponible'
				&& <InformationSpan texto='Este turno ya no se encuentra disponible' />}
			<TurnoCard key={turno.id} turno={turno}>
				<Button
					text='Eliminar'
					onClick={() => removeFromCarrito(turno.id)}
					icono={<FaTimes />}
				/>
			</TurnoCard>
		</div>
	);
}
