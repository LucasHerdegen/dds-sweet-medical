'use client';
import Button from '@/components/ui/Button';
import { Toast } from '@/components/ui/CustomToast';
import IconTextItem from '@/components/ui/IconTextItem';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import Popup from '@/components/ui/Popup';
import TurnoCard from '@/components/ui/TurnoCard';
import { useUser } from '@/custom-hooks/useUser';
import { eliminarFecha, getTurno, marcarTurnoRealizado, modificarFecha, proponerFecha } from '@/services/turnos.service';
import { Turno } from '@/utils/types/Turno';
import { ConfigProvider, Spin } from 'antd';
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
	const [loading, setLoading] = useState(false);
	const [popupProps, setPopupProps] = useState<PopupProps>({
		open: false,
		title: '',
		onConfirm: () =>
		{}
	});

	const { user, isLoaded } = useUser();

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
		setLoading(true);
		const fechaPropuesta = new Date(fecha).toISOString();
		try
		{
			const data = await proponerFecha(user.rolId || 'N/A', turno?.id || '', {
				fechaPropuesta,
				usuario: user.id
			});
			console.log(data);
			if (data.stat === 'success')
				Toast.fire({ title: 'Propuesta añadida!', icon: 'success' }).then(() =>
				{
					window.location.reload();
				});
		} catch (error: any)
		{
			const data = error.response.data;

			if (data.reason == 'CONFLICT')
				Toast.fire({ title: 'Tenés propuestas pendientes', icon: 'error' });
		} finally
		{
			setLoading(false);
		}
	};

	const aceptarPropuesta = async (idPropuesta: string) =>
	{
		setLoading(true);
		try
		{
			const data = await modificarFecha(user.rolId || 'N/A', turno?.id || '', idPropuesta, true);

			if (data.stat === 'success')
				Toast.fire({ title: 'Propuesta aceptada!', icon: 'success' }).then(() =>
				{
					window.location.reload();
				});
		} catch (error: any)
		{
			console.log(error);
		} finally
		{
			setLoading(false);
		}
	};

	const rechazarPropuesta = async (idPropuesta: string) =>
	{
		setLoading(true);
		try
		{
			const data = await modificarFecha(user.rolId || '', turno?.id || '', idPropuesta, false);

			if (data.stat === 'success')
				Toast.fire({ title: 'Propuesta rechazada.', icon: 'success' }).then(() =>
				{
					window.location.reload();
				});
		} catch (error: any)
		{
			console.log(error);
		} finally
		{
			setLoading(false);
		}
	};

	const eliminarPropuesta = async (idPropuesta: string) =>
	{
		setLoading(true);
		try
		{
			await eliminarFecha(user.rolId || '', turno?.id || '', idPropuesta);
			Toast.fire({ title: 'Propuesta eliminada!', icon: 'success' }).then(() =>
			{
				window.location.reload();
			});
		} catch (error: any)
		{
			console.log(error);
		} finally
		{
			setLoading(false);
		}
	};

	const marcarRealizado = async () =>
	{
		setLoading(true);

		try
		{
			const data = await marcarTurnoRealizado(user.rolId || '', turno?.id || '');

			if (data.stat === 'success')
				Toast.fire({ title: 'El turno fue marcado como realizado!', icon: 'success' }).then(() =>
				{
					window.location.reload();
				});
		} catch (error: any)
		{
			console.log(error);
		} finally
		{
			setLoading(false);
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
		if (!isLoaded || !user.rolId)
			return;

		const fetchTurno = async () =>
		{
			const turnoEncontrado = await getTurno(user.rolId || '', idDelTurno);
			console.log(turnoEncontrado.data);
			setTurno(turnoEncontrado.data);
		};
		fetchTurno();
	}, [isLoaded, user, idDelTurno]);

	/* useEffect(() =>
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
	}, []); */

	if (!turno)
	{
		return <p>Cargando...</p>;
	}

	return (
		<div className='p-8 max-w-2xl mx-auto'>
			<ConfigProvider theme={{ token: { colorPrimary: '#D31245', borderRadius: 8, fontFamily: 'inherit' } }}>
				<Spin spinning={loading} description='Cargando...' size='large'>
					<Button text='Volver' onClick={() => router.back()} className='mb-6' />

					<TurnoCard turno={turno} />

					{user.rol == 'MEDICO'
						&& (
							<Button
								text='Marcar como Realizado'
								className='my-4'
								onClick={() =>
									setPopupProps({
										open: true,
										title: '¿Marcar turno como realizado?',
										onConfirm: () =>
										{
											marcarRealizado();
										}
									})}
							>
							</Button>
						)}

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
									text='Agregar'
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
							<h2 className='text-lg mt-3 mb-3'>Propuestas pendientes</h2>

							{turno.propuestasFecha.filter(p => p.confirmador.id == user.id && p.pendiente).length == 0
								? <h1 className='text-sm text-muted'>No hay propuestas pendientes de confirmacion</h1>
								: turno.propuestasFecha.filter(p => p.confirmador.id == user.id && p.pendiente).map(p =>
								{
									return (
										<div className='my-2' key={p.id}>
											<IconTextItem
												textoPrincipal={formatearFecha(p.fechaPropuesta)}
												textoSecundario={formatearHora(p.fechaPropuesta)}
												Icon={IoCalendarClearOutline}
											>
												<Button
													text=''
													className='!bg-green-400'
													icono={<FaCheckCircle />}
													onClick={() =>
														setPopupProps({
															open: true,
															title: '¿Aceptar esta propuesta?',
															onConfirm: () =>
															{
																aceptarPropuesta(p.id);
															}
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
															{
																rechazarPropuesta(p.id);
															}
														})}
												/>
											</IconTextItem>
										</div>
									);
								})}

							<h2 className='text-lg mt-5 mb-3'>Tus propuestas</h2>

							{turno.propuestasFecha.filter(p => p.propuestoPor.id == user.id && p.pendiente).length == 0
								? <h1 className='text-sm text-muted'>No propusiste fechas todavía.</h1>
								: turno.propuestasFecha.filter(p => p.propuestoPor.id == user.id && p.pendiente).map(p =>
								{
									return (
										<div key={p.id} className='my-2'>
											<IconTextItem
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
															{
																eliminarPropuesta(p.id);
															}
														})}
												/>
											</IconTextItem>
										</div>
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
						{turno.historialEstados.map((cambio, index) => (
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
				</Spin>
			</ConfigProvider>
		</div>
	);
}
