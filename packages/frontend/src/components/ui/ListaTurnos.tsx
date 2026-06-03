'use client';

import { Turno } from '@/app/types/Turno';
import { useCarrito } from '@/custom-hooks/useCarrito';
import { FaCartPlus } from 'react-icons/fa';
import { toast, ToastContainer } from 'react-toastify';
import Swal from 'sweetalert2';
import Button from './Button';
import { Toast } from './CustomToast';
import TurnoCard from './TurnoCard';

interface Props
{
	turnos: Turno[];
}

export default function TurnoList({ turnos }: Props)
{
	const { addToCarrito, turnoEstaAgregado } = useCarrito();

	const handleAddCarrito = (turno: Turno) =>
	{
		addToCarrito(turno);
		Toast.fire({ title: 'Turno agregado al carrito.', icon: 'success' });
	};

	return (
		<div className='grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5'>
			{turnos.map(turno => (
				<div key={turno.id} className='animate-fade-in-up'>
					<TurnoCard turno={turno}>
						<Button
							text='Agregar'
							icono={<FaCartPlus />}
							onClick={() => handleAddCarrito(turno)}
							disabled={turnoEstaAgregado(turno)}
						/>
					</TurnoCard>
				</div>
			))}
			<ToastContainer />
		</div>
	);
}
