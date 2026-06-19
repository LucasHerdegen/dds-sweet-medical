'use client';
import Button from '@/components/ui/Button';
import { Toast } from '@/components/ui/CustomToast';
import IconTextItem from '@/components/ui/IconTextItem';
import Popup from '@/components/ui/Popup';
import TurnoCard from '@/components/ui/TurnoCard';
import { useUser } from '@/custom-hooks/useUser';
import { proponerFecha } from '@/services/turnos.service';
import { Turno } from '@/utils/types/Turno';
import { useRouter } from 'next/navigation';
import { ReactNode, useEffect, useState } from 'react';
import { FaCheckCircle } from 'react-icons/fa';
import { IoCalendarClearOutline } from 'react-icons/io5';
import { IoAddCircle } from 'react-icons/io5';
import { RiCloseCircleFill } from 'react-icons/ri';
import { TbCancel } from 'react-icons/tb';
import { colorPorEstado } from '../../../utils/ColorPorEstado';
import { turnosEj } from '../mis-turnos/mockdata/TurnosEj';

interface PopupProps
{
	open: boolean;
	title: string;
	descripcion?: string;
	onConfirm: () => void;
	icono?: ReactNode;
}

export default function HistorialTurnoPage({ idDelTurno }: { idDelTurno: string; })
{
	const [turno, setTurno] = useState<Turno | null>(null);
	const [fecha, setFecha] = useState('');
	const [popupProps, setPopupProps] = useState<PopupProps>({
		open: false,
		title: '',
		onConfirm: () =>
		{}
	});

	const { user } = useUser();
	const PACIENTE_ID = user.rolId ? user.rolId : '6a14a66c93c749b2b2e26630';

	const router = useRouter();

	const cerrarPopup = () =>
	{
		setPopupProps(prev => ({
			...prev,
			open: false
		}));
	};

	const agregarPropuesta = async () =>
	{
		const fechaPropuesta = new Date(fecha).toISOString();
		try
		{
			const data = await proponerFecha(PACIENTE_ID, '6a067dc5a5b61603805a6d86', {
				fechaPropuesta,
				usuario: '6644f1e5e5e5e5e5e5e5e501' /* user.id */
			});
			console.log(data);
			if (data.stat === 'success')
				Toast.fire({ title: 'Propuesta añadida!', icon: 'success' });
		} catch (error: any)
		{
			const data = error.response.data;

			if(data.reason == 'CONFLICT')
				Toast.fire({title: 'Tenés propuestas pendientes', icon: 'error'})
		}
	};

	function formatearFecha(fechaISO: string): string
	{
		const fecha = new Date(fechaISO);
		return fecha.toLocaleDateString('es-AR', {
			weekday: 'long',
			day: 'numeric',
			month: 'long',
			year: 'numeric',
			timeZone: 'America/Argentina/Buenos_Aires'
		});
	}

	function formatearHora(fechaISO: string): string
	{
		const fecha = new Date(fechaISO);
		return fecha.toLocaleTimeString('es-AR', {
			hour: '2-digit',
			minute: '2-digit',
			hour12: false,
			timeZone: 'America/Argentina/Buenos_Aires'
		});
	}

	useEffect(() =>
	{
		const guardado = sessionStorage.getItem(idDelTurno);
		if (!guardado)
		{
			const turno = turnosEj.find(t => t.id === idDelTurno);
			setTurno(turno ?? null);
		} else
		{
			setTurno(JSON.parse(guardado));
		}
	}, []);

	if (!turno)
	{
		return <p>Cargando...</p>;
	}

	return (
		<div className='p-8 max-w-2xl mx-auto'>
			<Button text='Volver' onClick={() => router.back()} className='mb-6' />

			<TurnoCard turno={turno} />

			<br />
			<hr />
			<br />

			{turno.estado != 'cancelado' && turno.estado != 'realizado' && (
				<>
					<h2 className='text-lg font-bold text-gray-800 mb-3'>Modificar la fecha del turno</h2>

					<h1 className='text-sm mt-3 mb-3 text-muted'>Seleccione una nueva fecha:</h1>
					<div className='flex items-center gap-x-2 '>
						<input
							id='fecha-fin'
							type='datetime-local'
							value={fecha}
							onChange={e =>
							{
								setFecha(e.target.value);
							}}
							className='w-full px-4 py-3 rounded-xl border border-border bg-white text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-swiss/40 focus:border-swiss disabled:opacity-60 disabled:cursor-not-allowed transition-all'
						/>
						<Button
							icono={<IoAddCircle />}
							text=''
							disabled={fecha == ''}
							onClick={() =>
								setPopupProps({
									open: true,
									title: '¿Proponer una nueva fecha?',
									onConfirm: () =>
									{
										agregarPropuesta();
									}
								})}
						/>
					</div>
					<h2 className='text-lg mt-3 mb-3'>Propuestas pendientes de confirmación</h2>

					{turno.propuestasFecha.filter(p => p.confirmador.id == turno.paciente?.usuario.id).length == 0
						? <h1 className='text-sm text-muted'>No hay propuestas de fechas</h1>
						: turno.propuestasFecha.filter(p => p.confirmador.id == turno.paciente?.usuario.id).map(p =>
						{
							return (
								<IconTextItem
									key={p.id}
									textoPrincipal={formatearFecha(p.fechaPropuesta)}
									textoSecundario={formatearHora(p.fechaPropuesta)}
									Icon={IoCalendarClearOutline}
								>
									<Button
										text=''
										className='bg-green-500'
										icono={<FaCheckCircle />}
										onClick={() =>
											setPopupProps({
												open: true,
												title: '¿Aceptar esta propuesta?',
												onConfirm: () =>
												{}
											})}
									/>
									<Button
										text=''
										icono={<TbCancel />}
										onClick={() =>
											setPopupProps({
												open: true,
												title: '¿Rechazar esta propuesta?',
												onConfirm: () =>
												{}
											})}
									/>
								</IconTextItem>
							);
						})}

					<h2 className='text-lg mt-5 mb-3'>Tus propuestas</h2>

					{turno.propuestasFecha.filter(p => p.propuestoPor.id == turno.paciente?.usuario.id).length == 0
						? <h1 className='text-sm text-muted'>No hay propuestas de fechas</h1>
						: turno.propuestasFecha.filter(p => p.propuestoPor.id == turno.paciente?.usuario.id).map(p =>
						{
							return (
								<IconTextItem
									key={p.id}
									textoPrincipal={formatearFecha(p.fechaPropuesta)}
									textoSecundario={formatearHora(p.fechaPropuesta)}
									Icon={IoCalendarClearOutline}
								>
									<Button
										text='Eliminar'
										icono={<RiCloseCircleFill />}
										onClick={() =>
											setPopupProps({
												open: true,
												title: '¿Eliminar esta propuesta?',
												onConfirm: () =>
												{}
											})}
									/>
								</IconTextItem>
							);
						})}
					<br />
					<hr />
					<br />
				</>
			)}

			<Popup
				isOpen={popupProps.open}
				title={popupProps.title}
				buttons={[
					{ text: 'Volver', onClick: cerrarPopup, className: '!bg-gray-200 !text-gray-700' },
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

			<h2 className='text-lg font-bold text-gray-800 mb-5'>Historial de cambios</h2>

			<div className='border-l-2 border-gray-200 pl-6 ml-3'>
				{turno.historialEstado.map((cambio, index) => (
					<div key={index} className='flex flex-row gap-4 items-start mb-6'>
						<div
							className={`w-4 h-4 rounded-full ${
								colorPorEstado[cambio.estado].punto
							} mt-1 -ml-[33px] border-2 border-white shrink-0`}
						/>
						<div className='flex flex-col'>
							<span className='font-bold text-lg text-gray-800'>{cambio.estado}</span>
							<span className='text-sm text-gray-500'>
								{new Date(cambio.fechaHoraIngreso).toLocaleString()}
							</span>
							<span className='text-sm text-gray-500'>
								Modificado por: {cambio.usuario?.nombreUsuario ?? 'Sistema'}
							</span>
							<span className='text-sm text-gray-500'>Motivo: {cambio.motivo}</span>
						</div>
					</div>
				))}
			</div>
		</div>
	);
}
