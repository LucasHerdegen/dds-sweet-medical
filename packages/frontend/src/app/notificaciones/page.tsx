'use client';

import { Notificacion } from '@/utils/types/notificacion';
import { useCallback, useEffect, useState } from 'react';
import ListaNotificaciones from '../../components/notificaciones/ListaNotificaciones';
import ModalNotificacion from '../../components/notificaciones/ModalNotificacion';
import PaginacionNotificacion from '../../components/notificaciones/PaginacionNotificacion';
import PanelNotificacion from '../../components/notificaciones/PanelNotificacion';
import SkeletonNotificacion from '../../components/notificaciones/skeletonNotificacion';
import { getNotifications, markAllNotificationsAsRead, markNotificationAsRead } from '../../services/notificacion.service';

const USER_ID = '66461a2b8f1a2c3d4e5f6011';

export default function NotificacionesPage()
{
	const [notificaciones, setNotificaciones] = useState<Notificacion[]>([]);
	const [loading, setLoading] = useState<boolean>(true);
	const [totalPaginas, setTotalPaginas] = useState<number>(1);
	const [filtroActual, setFiltroActual] = useState<'todas' | 'leidas' | 'no-leidas'>('todas');
	const [ordenActual, setOrdenActual] = useState<'recientes' | 'antiguas'>('recientes');
	const [busqueda, setBusqueda] = useState<string>('');
	const [paginaActual, setPaginaActual] = useState<number>(1);
	const [notificacionSeleccionada, setNotificacionSeleccionada] = useState<Notificacion | null>(null);
	const [limitePorPagina, setLimitePorPagina] = useState<number>(10);
	const [notificacionesNoLeidas, setNotificacionesNoLeidas] = useState<number>(0);

	const cargarNotificaciones = useCallback(async () =>
	{
		try
		{
			setLoading(true);
			let leidaParam: boolean | undefined = undefined;
			if (filtroActual === 'leidas') leidaParam = true;
			if (filtroActual === 'no-leidas') leidaParam = false;

			const sortParam = ordenActual === 'recientes' ? 'desc' : 'asc';

			const resultado = await getNotifications(USER_ID, leidaParam, paginaActual, limitePorPagina, sortParam);

			if (resultado.success)
			{
				setNotificaciones(resultado.data);
				setTotalPaginas(resultado.paginacion.totalPaginas);
				setNotificacionesNoLeidas(resultado.paginacion.totalNoLeidas);
			}
		} catch (error)
		{
			console.error('Error al traer notificaciones:', error);
			setNotificaciones([]);
			setTotalPaginas(1);
		} finally
		{
			setLoading(false);
		}
	}, [paginaActual, filtroActual, ordenActual, limitePorPagina]);

	useEffect(() =>
	{
		let activo = true;

		const timer = setTimeout(() =>
		{
			if (activo)
			{
				cargarNotificaciones();
			}
		}, 0);

		return () =>
		{
			activo = false;
			clearTimeout(timer);
		};
	}, [cargarNotificaciones]);

	const handleMarkAsRead = async (id: string) =>
	{
		try
		{
			const resultado = await markNotificationAsRead(id);
			if (resultado.success)
			{
				setNotificaciones(prev => prev.map(noti => noti.id === id ? { ...noti, leida: true } : noti));
				setNotificacionesNoLeidas(prev => Math.max(0, prev - 1));

				if (notificacionSeleccionada?.id === id)
				{
					setNotificacionSeleccionada(prev => prev ? { ...prev, leida: true } : null);
				}
			}
		} catch (error)
		{
			console.error('Error al marcar como leida:', error);
		}
	};

	const notificacionesFiltradas = notificaciones.filter(noti =>
	{
		const termino = busqueda.toLowerCase().trim();
		if (!termino) return true;

		const nombreRemitente = noti.remitente?.nombreUsuario?.toLowerCase() || '';
		const mensajeTexto = noti.mensaje?.toLowerCase() || '';

		return nombreRemitente.includes(termino) || mensajeTexto.includes(termino);
	});

	const handleMarkAllAsRead = async () =>
	{
		try
		{
			const resultado = await markAllNotificationsAsRead(USER_ID);
			if (resultado.success)
			{
				setNotificaciones(prev => prev.map(noti => ({ ...noti, leida: true })));
				setNotificacionesNoLeidas(0);
			}
		} catch (error)
		{
			console.error('Error al marcar todas como leídas:', error);
		}
	};

	return (
		<main className='min-h-screen bg-gray-50 py-8'>
			<div className='max-w-5xl mx-auto bg-white rounded-lg shadow-md overflow-hidden border border-gray-200 mt-4'>
				<div className='p-6 bg-swiss text-white border-b'>
					<div className='flex items-center gap-3'>
						<h1 className='text-2xl font-bold tracking-tight'>Bandeja de notificaciones</h1>
						{notificacionesNoLeidas > 0 && (
							<span className='bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full animate-pulse'>
								{notificacionesNoLeidas}
							</span>
						)}
					</div>
				</div>

				<PanelNotificacion
					filtroActual={filtroActual}
					onFiltroChange={f =>
					{
						setFiltroActual(f);
						setPaginaActual(1);
					}}
					ordenActual={ordenActual}
					onOrdenChange={o =>
					{
						setOrdenActual(o);
						setPaginaActual(1);
					}}
					busqueda={busqueda}
					onBusquedaChange={setBusqueda}
					limiteActual={limitePorPagina}
					onLimiteChange={l =>
					{
						setLimitePorPagina(l);
						setPaginaActual(1);
					}}
					onMarkAllAsRead={handleMarkAllAsRead}
					notificacionesNoLeidas={notificacionesNoLeidas}
				/>

				{loading ? <SkeletonNotificacion cantidad={limitePorPagina} /> : (
					<ListaNotificaciones
						notificaciones={notificacionesFiltradas}
						onNotificacionClick={setNotificacionSeleccionada}
					/>
				)}

				<PaginacionNotificacion
					paginaActual={paginaActual}
					totalPaginas={totalPaginas}
					onPageChange={setPaginaActual}
				/>

				<ModalNotificacion
					notificacion={notificacionSeleccionada}
					onClose={() => setNotificacionSeleccionada(null)}
					onMarkAsRead={handleMarkAsRead}
				/>
			</div>
		</main>
	);
}
