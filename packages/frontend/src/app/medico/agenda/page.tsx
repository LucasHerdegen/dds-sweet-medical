'use client';
import Cabecera from '@/components/agenda/Cabecera';
import ModalDisponibilidad from '@/components/agenda/modal/ModalDisponibilidad';
import { useUser } from '@/custom-hooks/useUser';
import { useWindowSize } from '@/custom-hooks/useWindowSize';
import { medicosService } from '@/services/medicos.service';
import { State } from '@/utils/State';
import { DisponibilidadHoraria } from '@/utils/types/DisponibilidadHoraria';
import { ConfigProvider, notification, Spin } from 'antd';
import { redirect } from 'next/navigation';
import { use, useEffect, useState } from 'react';
import ColumnaHorarios from '../../../components/agenda/columnas/ColumnaHorarios';
import GrillaDias from '../../../components/agenda/columnas/GrillaDias';
import { DisponibilidadesClientWrapper } from '../../../components/agenda/wrappers/DIsponibilidadesClientWrapper';

export default function agenda()
{
	const estadoDisponibilidades = new State(useState<DisponibilidadHoraria[]>([]));
	const estadoCargado = new State(useState<boolean>(true));
	const estadoNuevaDisponibilidad = new State(useState<DisponibilidadHoraria>({
		id: '',
		dia: 'lunes',
		horaDesde: '00:00',
		horaHasta: '00:00',
		sede: { id: '', direccion: '', nombre: '' },
		servicio: { id: '', nombre: '', tipo: 'practica' }
	}));
	const estadoModal = new State(useState(false));

	const [notificacion, contextHolder] = notification.useNotification();
	const { user, isLoaded } = useUser();

	const disponibilidadesClient = new DisponibilidadesClientWrapper(
		estadoCargado,
		estadoDisponibilidades,
		notificacion
	);

	if (isLoaded && !user.logged)
	{
		redirect('/login');
	} else
	{
		disponibilidadesClient.setMedicoId(user.rolId);
	}

	const estadoTelefono = new State(useState(false));
	const tamanioVentana = useWindowSize();
	const limiteAncho = 1050;

	useEffect(() =>
	{
		if (isLoaded && user.logged)
		{
			disponibilidadesClient.cargar();
		}
	}, [isLoaded]);

	useEffect(() =>
	{
		estadoTelefono.setValor(tamanioVentana.width < limiteAncho);
	}, [tamanioVentana.width]);

	return (
		<ConfigProvider theme={{ token: { colorPrimary: '#D31245', borderRadius: 8, fontFamily: 'inherit' } }}>
			{contextHolder}
			<div className='w-full min-h-screen bg-gray-50 text-gray-900 p-4 md:p-8 font-sans'>
				<Cabecera />
				<Spin spinning={estadoCargado.valor} description='Cargando disponibilidades...' size='large'>
					<div className=' mx-auto bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden'>
						<div className='overflow-x-auto overflow-y-auto max-h-[70vh] custom-scrollbar'>
							<section aria-label='Calendario de agenda' className='columnas-container flex min-w-[250px]'>
								<ColumnaHorarios />

								<GrillaDias
									disponibilidadesClient={disponibilidadesClient}
									estadoDisponibilidades={estadoDisponibilidades}
									estadoNuevaDisponibilidad={estadoNuevaDisponibilidad}
									setEstadoModal={estadoModal.setValor}
									esTelefono={estadoTelefono.valor}
								>
								</GrillaDias>
							</section>
						</div>
					</div>
				</Spin>
				<ModalDisponibilidad
					user={user}
					disponibilidadesClient={disponibilidadesClient}
					estadoDisponibilidades={estadoDisponibilidades}
					estadoModal={estadoModal}
					notificacion={notificacion}
					estadoNuevaDisponibilidad={estadoNuevaDisponibilidad}
				/>
			</div>
		</ConfigProvider>
	);
}
