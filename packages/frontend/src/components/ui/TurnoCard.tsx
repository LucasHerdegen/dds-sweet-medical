import { Turno } from '@/types/Turno';
import { ReactNode } from 'react';
import { FaClock } from 'react-icons/fa';
import { FaCheckCircle } from 'react-icons/fa';
import { FaUserDoctor } from 'react-icons/fa6';
import { FaLocationDot } from 'react-icons/fa6';
import Button from './Button';
import IconTextItem from './IconTextItem';

interface Props
{
	turno: Turno;
	ButtonCarrito: ReactNode;
}

export default function TurnoCard({ turno, ButtonCarrito }: Props)
{
	const handleReservar = (turnoId: string) =>
	{
	};

	return (
		<div className='bg-slate-100 p-4 rounded-xl'>
			<h1 className='text-2xl font-bold'>{turno.practica.nombre}</h1>
			<IconTextItem texto={`${turno.sede.nombre} - ${turno.sede.direccion}`} Icon={FaLocationDot} />
			<IconTextItem texto={turno.fechaHora.toString()} Icon={FaClock} />
			<IconTextItem texto={turno.medico.nombre} Icon={FaUserDoctor} />
			<hr className='my-2' />
			<div className='grid grid-cols-2 gap-4'>
				<div className='col-start-1 col-end-2 flex items-center'>{turno.estado.toString()}</div>
				<div className='col-start-3 col-end-4 text-right flex items-center gap-x-2'>
					<h1>{`$${turno.costo}`}</h1>
					<Button
						text='Reservar'
						onClick={() => handleReservar(turno.id)}
						icono={<FaCheckCircle />}
					/>
					{ButtonCarrito}
				</div>
			</div>
		</div>
	);
}
