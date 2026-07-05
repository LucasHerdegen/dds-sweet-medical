import { ReservaTurno } from '@/utils/types/Turno';
import { FaCheckCircle } from 'react-icons/fa';
import { MdError } from 'react-icons/md';

import Modal from '../ui/Modal';

interface Props
{
	reservas: ReservaTurno[];
	visible: boolean;
	onClose: () => void;
}

export default function ResumenReserva({ reservas, visible, onClose }: Props)
{
	if (!visible)
		return null;

	return (
		<Modal titulo='Resumen reserva' onCancelar={onClose} onConfirmar={onClose} estaAbierto={visible}>
			<div className='mt-2 grid gap-y-4'>
				{reservas.map((r, i) => (
					<div key={i} className='bg-slate-300 rounded-xl p-3'>
						<span className='font-bold'>{r.servicio}</span>
						<br />
						{r.reservado
							? (
								<div className='flex items-center gap-x-2 text-green-600'>
									<FaCheckCircle />
									<span>Turno reservado</span>
								</div>
							)
							: (
								<div className='flex items-center gap-x-2 text-swiss'>
									<MdError />
									<span>{r.mensaje}</span>
								</div>
							)}
					</div>
				))}
			</div>
		</Modal>
	);
}
