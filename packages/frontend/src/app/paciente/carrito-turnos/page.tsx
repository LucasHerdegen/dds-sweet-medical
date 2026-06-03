'use client';

import { Turno } from '@/app/types/Turno';
import Button from '@/components/ui/Button';
import CarritoCard from '@/components/ui/CarritoItem';
import InformationSpan from '@/components/ui/InformationSpan';
import { useCarrito } from '@/custom-hooks/useCarrito';
import { useEffect, useState } from 'react';
import { FaTrashAlt } from 'react-icons/fa';
import { FaCheckCircle } from 'react-icons/fa';
import { TurnosDisponibles } from '../reservar-turno/TurnosDisponibles';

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

	const [turnosSeleccionados, setTurnosSeleccionados] = useState<Turno[]>([]);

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
				<div className='flex mb-5'>
					<h1 className='text-3xl font-bold'>Tu carrito ({cantidadTurnos()})</h1>
					<Button
						text='Vaciar'
						onClick={cleanCarrito}
						className='ml-3'
						icono={<FaTrashAlt />}
						disabled={cantidadTurnos() == 0}
					/>
				</div>

				<div className='grid gap-y-5'>
					{TurnosDisponibles.map(turno => (
						<CarritoCard
							key={turno.id}
							turno={turno}
							setTurnos={setTurnosSeleccionados}
							disabled={turno.estado != 'disponible'}
						/>
					))}
				</div>
			</div>
			<div className='col-span-2 bg-slate-50 p-4 rounded-xl sticky top-4'>
				<h1 className='text-3xl font-bold mb-4'>Resumen</h1>
				<hr />
				<div className='grid grid-container grid-cols-5 mt-4 items-center'>
					<div className='col-span-2'>
						<h1 className='text-lg'>Total</h1>
						<h1 className='text-swiss font-bold text-xl'>
							${turnosSeleccionados.reduce((suma, turno) => suma + turno.costo, 0)}
						</h1>
					</div>
					<div className='col-span-3 justify-end flex'>
						<Button
							text={`Reservar (${turnosSeleccionados.length})`}
							onClick={() => handleReservarTodos()}
							icono={<FaCheckCircle />}
							disabled={turnosSeleccionados.length == 0}
						/>
					</div>
				</div>
			</div>
		</div>
	);
}
