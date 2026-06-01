'use client';

import Button from '@/components/ui/Button';
import CarritoCard from '@/components/ui/CarritoCard';
import InformationSpan from '@/components/ui/InformationSpan';
import { useCarrito } from '@/custom-hooks/useCarrito';
import { useEffect, useState } from 'react';
import { FaTrashAlt } from 'react-icons/fa';
import { FaCheckCircle } from 'react-icons/fa';

export default function Carrito()
{
	const {
		carrito,
		removeFromCarrito,
		replaceTurnoCarrito,
		cleanCarrito,
		totalCarrito,
		cantidadTurnos,
		turnosDisponibles
	} = useCarrito();
	const [turnosYaReservados, setTurnosYaReservados] = useState(0);

	const actualizarCarrito = () =>
	{
	};

	const handleReservarTodos = () =>
	{
	};

	useEffect(() =>
	{
		actualizarCarrito();
	}, []);

	return (
		<div className='grid grid-container grid-cols-5 gap-8 items-start'>
			<div className='col-span-3 bg-slate-50 rounded-xl p-4'>
				<div className='flex'>
					<h1 className='text-3xl font-bold'>Tu carrito ({cantidadTurnos()})</h1>
					<Button text='Vaciar' onClick={cleanCarrito} className='ml-3' icono={<FaTrashAlt />} />
				</div>

				{carrito.map(turno => <CarritoCard key={turno.id} turno={turno} />)}
			</div>
			<div className='col-span-2 bg-slate-50 p-4 rounded-xl sticky'>
				<h1 className='text-3xl font-bold mb-4'>Resumen</h1>
				<hr />
				<div className='grid grid-container grid-cols-5 mt-4 items-center'>
					<div className='col-span-2'>
						<h1 className='text-lg'>Total</h1>
						<h1 className='text-swiss font-bold text-xl'>${totalCarrito()}</h1>
					</div>
					<div className='col-span-3'>
						<Button
							text={`Reservar Disponibles (${turnosDisponibles().length})`}
							onClick={() => handleReservarTodos()}
							icono={<FaCheckCircle />}
						/>
					</div>
				</div>
				<br />
				<InformationSpan texto='Se reservarán solamente los turnos disponibles' />
			</div>
		</div>
	);
}
