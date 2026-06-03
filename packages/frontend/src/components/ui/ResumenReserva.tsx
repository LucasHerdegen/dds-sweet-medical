import { ReservaTurno } from '@/app/types/Turno';
import { RiCloseCircleFill } from 'react-icons/ri';
import { FaCheckCircle } from "react-icons/fa";
import { MdError } from "react-icons/md";

import Button from './Button';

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
		<div className='fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4'>
			<div className='bg-white rounded-xl shadow-lg p-6 w-full max-w-md' onClick={e => e.stopPropagation()}>
				<div className='flex items-center justify-between mb-2'>
					<h2 className='text-xl font-bold text-gray-800'>Resumen reserva</h2>
					<Button text='' icono={<RiCloseCircleFill />} onClick={() => onClose()} />
				</div>
				<hr />
				<div className='mt-2 grid gap-y-4'>
					{reservas.map((r, i) => (
						<div key={i} className='bg-slate-300 rounded-xl p-3'>
							<span className='font-bold'>{r.practica}</span>
							<br />
							{r.reservado ?
								<div className='flex items-center gap-x-2 text-green-600'> 
									<FaCheckCircle />
									<span>Turno Reservado</span>
								</div> :
								<div className='flex items-center gap-x-2 text-swiss'> 
									<MdError />
									<span className=''>El turno está tomado por otra persona </span>
								</div> 
							}
						</div>
					))}
				</div>
			</div>
		</div>
	);
}
