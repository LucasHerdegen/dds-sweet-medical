'use client';

import { ReservaTurno, Turno } from '@/app/types/Turno';
import Button from '@/components/ui/Button';
import CarritoCard from '@/components/ui/CarritoItem';
import { Toast } from '@/components/ui/CustomToast';
import InformationSpan from '@/components/ui/InformationSpan';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import ResumenReserva from '@/components/ui/ResumenReserva';
import { useCarrito } from '@/custom-hooks/useCarrito';
import { reservarTurno } from '@/lib/api/turnosApi';
import { BlobOptions } from 'buffer';
import { useEffect, useState } from 'react';
import { FaTrashAlt } from 'react-icons/fa';
import { FaCheckCircle } from 'react-icons/fa';
import { TurnosDisponibles } from '../reservar-turno/TurnosDisponibles';

export default function Carrito()
{
	const {
		carrito,
		replaceTurnoCarrito,
		cleanCarrito,
		cantidadTurnos,
		turnosDisponibles
	} = useCarrito();

	const [turnosSeleccionados, setTurnosSeleccionados] = useState<Turno[]>([]);
	const [turnosReservados, setTurnosReservados] = useState<ReservaTurno[]>([]);
	const [visible, setVisible] = useState<boolean>(false);
	const [selected, setSelected] = useState<boolean>(false);
	const [loading, setLoading] = useState<boolean>(false);

	const actualizarCarrito = () =>
	{
	};

	const handleCheckChange = (e: React.ChangeEvent<HTMLInputElement>) =>
	{
		setSelected(e.target.checked);
		if (e.target.checked)
			setTurnosSeleccionados(turnosDisponibles());
		else
			setTurnosSeleccionados([]);
	};

	const handleReservarTodos = async () =>
	{
		document.body.style.overflow = 'hidden';
		setLoading(true);
		const responses = await Promise.all(
			turnosSeleccionados.map(t => reservarTurno('una-id', t.id))
		);
		setLoading(false);
		document.body.style.overflow = 'visible';

		responses.forEach((r, i) =>
		{
			setTurnosReservados(prev => [...prev, {
				practica: turnosSeleccionados[i].practica.nombre,
				reservado: r.success
			}]);
		});

		setVisible(true);
	};

	const handleModalClose = () =>
	{
		
		setTurnosReservados([]);
		window.location.reload();
	};

	useEffect(() =>
	{
		actualizarCarrito();
	}, []);

	return (
		<div className='grid grid-container grid-cols-5 gap-8 items-start'>
			<div className='col-span-3 bg-slate-50 rounded-xl p-4'>
				<div className='flex mb-5 gap-x-5'>
					<h1 className='text-3xl font-bold'>Tu carrito ({cantidadTurnos()})</h1>
					<input
						type='checkbox'
						checked={selected
							|| turnosDisponibles().length == turnosSeleccionados.length && turnosSeleccionados.length > 0}
						className='accent-swiss w-6.5'
						onChange={handleCheckChange}
					/>
					<Button
						text='Vaciar'
						onClick={cleanCarrito}
						icono={<FaTrashAlt />}
						disabled={cantidadTurnos() == 0 || loading}
					/>
				</div>

				<h1 className='text-muted'>Seleccione los turnos que quiera reservar: </h1>

				<div className='grid gap-y-5 mt-2'>
					{carrito.map(turno => (
						<CarritoCard
							key={turno.id}
							turno={turno}
							setTurnos={setTurnosSeleccionados}
							selected={turnosSeleccionados.some(t => t.id == turno.id)}
							disabled={turno.estado != 'disponible' || loading}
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
							disabled={turnosSeleccionados.length == 0 || loading}
						/>
					</div>
				</div>
			</div>
			<ResumenReserva
				reservas={turnosReservados}
				visible={visible}
				onClose={() =>
				{
					handleModalClose();
				}}
			/>
			{loading && (
				<div className='fixed inset-0 bg-black/50 cursor-not-allowed z-50 flex items-center justify-center'>
					<LoadingSpinner message='Reservando turnos...' />
				</div>
			)}
		</div>
	);
}
