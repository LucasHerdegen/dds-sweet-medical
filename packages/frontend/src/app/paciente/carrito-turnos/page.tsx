'use client';

import CarritoCard from '@/components/carrito/CarritoItem';
import ResumenReserva from '@/components/carrito/ResumenReserva';
import Button from '@/components/ui/Button';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import Popup from '@/components/ui/Popup';
import { useCarrito } from '@/custom-hooks/useCarrito';
import { useUser } from '@/custom-hooks/useUser';
import { ReservaTurno, Turno } from '@/utils/types/Turno';
import axios from 'axios';
import { ReactNode, useEffect, useState } from 'react';
import { FaTrashAlt } from 'react-icons/fa';
import { FaCheckCircle } from 'react-icons/fa';
import { buscarTurnosPorCriterio, reservarTurno } from '../../../services/turnos.service';

interface PopupProps
{
	open: boolean;
	title: string;
	descripcion?: string;
	onConfirm: () => void;
	icono?: ReactNode;
}

export default function Carrito()
{
	const {
		carrito,
		replaceTurnoCarrito,
		cleanCarrito,
		cantidadTurnos
	} = useCarrito();

	const [idsDisponibles, setIdsDisponibles] = useState<Set<string>>(new Set());
	const [turnosSeleccionados, setTurnosSeleccionados] = useState<Turno[]>([]);
	const [turnosReservados, setTurnosReservados] = useState<ReservaTurno[]>([]);
	const [visible, setVisible] = useState<boolean>(false);
	const [selected, setSelected] = useState<boolean>(false);
	const [loading, setLoading] = useState<boolean>(false);
	const turnosDisponiblesActuales = () =>
	{
		return carrito.filter(t => idsDisponibles.has(t.id));
	};
	const { user, isLoaded } = useUser();
	const [popupProps, setPopupProps] = useState<PopupProps>({
		open: false,
		title: '',
		onConfirm: () =>
		{}
	});

	const hayTurnosMismoHorario = () =>
	{
		const set = new Set(turnosSeleccionados.map(t => t.fechaHora));
		return set.size !== turnosSeleccionados.length;
	};

	const cerrarPopup = () =>
	{
		setPopupProps(prev => ({
			...prev,
			open: false
		}));
	};

	const handleVaciarClick = () =>
	{
		setPopupProps({
			open: true,
			title: '¿Vaciar el carrito?',
			descripcion: 'Si confirma, se eliminarán todos los turnos del carrito',
			onConfirm: cleanCarrito
		});
	};

	const handleReservarClick = () =>
	{
		setPopupProps({
			open: true,
			title: '¿Reservar los turnos seleccionados?',
			descripcion: 'Si confirma, se reservarán todos los turnos seleccionados que se encuentren disponibles.',
			onConfirm: handleReservarTodos
		});
	};

	const handleCheckChange = (e: React.ChangeEvent<HTMLInputElement>) =>
	{
		setSelected(e.target.checked);
		if (e.target.checked)
			setTurnosSeleccionados(turnosDisponiblesActuales());
		else
			setTurnosSeleccionados([]);
	};

	const handleReservarTodos = async () =>
	{
		document.body.style.overflow = 'hidden';
		setLoading(true);
		const responses = await Promise.allSettled(
			turnosSeleccionados.map(t => reservarTurno(user.rolId || '', t.id))
		);
		setLoading(false);
		document.body.style.overflow = 'visible';

		responses.forEach((r, i) =>
		{
			if (r.status === 'fulfilled')
			{
				setTurnosReservados(prev => [
					...prev,
					{
						practica: turnosSeleccionados[i].practica?.nombre,
						reservado: true
					}
				]);
			} else
			{
				const mensaje = axios.isAxiosError(r.reason)
					? r.reason.response?.data?.message
					: 'Ocurrió un error inesperado';

				setTurnosReservados(prev => [
					...prev,
					{
						practica: turnosSeleccionados[i].practica?.nombre,
						reservado: false,
						mensaje
					}
				]);
			}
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
		if (!isLoaded) return;
		const fetch = async () =>
		{
			try
			{
				const criterios = { inicio: (new Date()).toISOString() };
				const data = await buscarTurnosPorCriterio(user.rolId || '', criterios, 1, 200000, 'asc');
				setIdsDisponibles(new Set(data.turnos.map(t => t.id)));
			} catch (error)
			{
				if (axios.isAxiosError(error) && error.response?.status === 404)
				{
					setIdsDisponibles(new Set());
				} else
				{
					throw error;
				}
			}
		};
		fetch();
	}, [isLoaded, replaceTurnoCarrito, user.rolId]);

	return (
		<div className='grid grid-container grid-cols-5 gap-8 items-start'>
			<div className='col-span-3 bg-slate-50 rounded-xl p-4'>
				<div className='flex mb-5 gap-x-5'>
					<h1 className='text-3xl font-bold'>Tu carrito ({cantidadTurnos()})</h1>
					<input
						type='checkbox'
						checked={selected
							|| turnosDisponiblesActuales().length == turnosSeleccionados.length
								&& turnosSeleccionados.length > 0}
						className='accent-swiss w-6.5'
						onChange={handleCheckChange}
					/>
					<Button
						text='Vaciar'
						onClick={handleVaciarClick}
						icono={<FaTrashAlt />}
						disabled={cantidadTurnos() == 0 || loading}
					/>
				</div>

				<h1 className='text-muted'>Seleccione los turnos que quiera reservar:</h1>

				<div className='grid gap-y-5 mt-2'>
					{carrito.map(turno => (
						<div key={turno.id}>
							<CarritoCard
								turno={turno}
								setTurnos={setTurnosSeleccionados}
								selected={turnosSeleccionados.some(t => t.id == turno.id)}
								disabled={turno.estado != 'disponible' || !turnosDisponiblesActuales().includes(turno)
									|| loading}
							/>
							{!turnosDisponiblesActuales().includes(turno) && (
								<h1 className='text-swiss'>Este turno ya no se encuentra disponible.</h1>
							)}
						</div>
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
							onClick={handleReservarClick}
							icono={<FaCheckCircle />}
							disabled={turnosSeleccionados.length == 0 || loading || hayTurnosMismoHorario()}
						/>
					</div>
				</div>
				{hayTurnosMismoHorario() && <span className='text-swiss'>Seleccionaste turnos en el mismo horario</span>}
			</div>

			<Popup
				isOpen={popupProps.open}
				title={popupProps.title}
				description={popupProps.descripcion}
				buttons={[
					{
						text: 'Volver',
						onClick: cerrarPopup,
						className: '!bg-gray-200 !text-gray-700'
					},
					{
						text: 'Confirmar',
						onClick: () =>
						{
							cerrarPopup();
							popupProps.onConfirm();
						}
					}
				]}
			/>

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
