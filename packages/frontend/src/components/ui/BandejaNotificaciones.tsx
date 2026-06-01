import { Notificacion } from '@/app/types/notificacion';
import { getNotifications, markNotificationAsRead } from '@/lib/api/notificacionApi';
import React, { useCallback, useEffect, useState } from 'react';
import { ListaNotificaciones } from './ListaNotificaciones';
import { ModalNotificacion } from './ModalNotificacion';
import { PaginacionNotificacion } from './PaginacionNotificacion';
import { PanelNotificacion } from './PanelNotificacion';
import { SkeletonNotificacion } from './skeletonNotificacion';

const USER_ID = '1234567890abcdef';

export const BandejaNotificaciones: React.FC = () =>
{
	const [notificaciones, setNotificaciones] = useState<Notificacion[]>([]);
	const [loading, setLoading] = useState<boolean>(true);
	const [totalPaginas, setTotalPaginas] = useState<number>(1);
	const [filtroActual, setFiltroActual] = useState<'todas' | 'leidas' | 'no-leidas'>('todas');
	const [ordenActual, setOrdenActual] = useState<'recientes' | 'antiguas'>('recientes');
	const [busqueda, setBusqueda] = useState<string>('');
	const [paginaActual, setPaginaActual] = useState<number>(1);
	const [notificacionSeleccionada, setNotificacionSeleccionada] = useState<Notificacion | null>(null);

	const cargarNotificaciones = useCallback(async () =>
	{
		try
		{
			setLoading(true);
			let leidaParam: boolean | undefined = undefined;
			if (filtroActual === 'leidas') leidaParam = true;
			if (filtroActual === 'no-leidas') leidaParam = false;

			const sortParam = ordenActual === 'recientes' ? 'desc' : 'asc';

			// pasarle la busqueda si lo quiero hacer en backend
			const resultado = await getNotifications(USER_ID, leidaParam, paginaActual, 10, sortParam);

			if (resultado.success)
			{
				setNotificaciones(resultado.data);
				setTotalPaginas(resultado.paginacion.totalPaginas);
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
	}, [paginaActual, filtroActual, ordenActual]);

	useEffect(() =>
	{
		cargarNotificaciones();
	}, [cargarNotificaciones]);

	const handleMarkAsRead = async (id: string) =>
	{
		try
		{
			const resultado = await markNotificationAsRead(id);
			if (resultado.success)
			{
				setNotificaciones(prev => prev.map(noti => noti.id === id ? { ...noti, leida: true } : noti));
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
		return (noti.remitente?.nombre.toLowerCase().includes(termino) || noti.mensaje.toLowerCase().includes(termino));
	});

	return (
		<div>
			<div>
				<h1>Bandeja de notificaciones</h1>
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
			/>
			{loading
				? <SkeletonNotificacion />
				: (
					<ListaNotificaciones
						notificaciones={notificacionesFiltradas}
						onNotificacionClick={setNotificacionSeleccionada}
					/>
				)}
			<PaginacionNotificacion paginaActual={paginaActual} totalPaginas={totalPaginas} onPageChange={setPaginaActual} />
			<ModalNotificacion
				notificacion={notificacionSeleccionada}
				onClose={() => setNotificacionSeleccionada(null)}
				onMarkAsRead={handleMarkAsRead}
			/>
		</div>
	);
};
