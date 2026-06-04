'use client';
import { DisponibilidadHoraria } from '@/clients/disponibilidadHoraria';
import { useWindowSize } from '@/hooks/useWindowSize';
import { ConfigProvider, notification, Spin } from 'antd';
import { useEffect, useState } from 'react';
import Cabecera from './_components/Cabecera';
import ColumnaHorarios from './_components/columnas/ColumnaHorarios';
import GrillaDias from './_components/GrillaDias';
import ModalDisponibilidad from './_components/modal/ModalDisponibilidad';
import { generarHorarioPorIntervalo } from './_components/utils/horarios';
import { State } from './_components/utils/types';

export default function agenda()
{
	const estadoDisponibilidades = new State(useState<DisponibilidadHoraria[]>([]));
	const estadoCargado = new State(useState<boolean>(false));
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

	const estadoTelefono = new State(useState(false));
	const tamanioVentana = useWindowSize();
	const limiteAncho = 1050;

	useEffect(() =>
	{
		estadoTelefono.setValor(tamanioVentana.width < limiteAncho ? true : false);
	}, [tamanioVentana]);

	const horarios = generarHorarioPorIntervalo(30);
	const longitudTiempo = 80;

	return (
		<ConfigProvider theme={{ token: { colorPrimary: '#D31245', borderRadius: 8, fontFamily: 'inherit' } }}>
			{contextHolder}
			<div className='w-full min-h-screen bg-gray-50 text-gray-900 p-4 md:p-8 font-sans'>
				<Cabecera />
				<Spin spinning={estadoCargado.valor} description='Cargando disponibilidades...' size='large'>
					<div className=' mx-auto bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden'>
						<div className='overflow-x-auto overflow-y-auto max-h-[70vh] custom-scrollbar'>
							<div className='columnas-container flex min-w-[250px]'>
								<ColumnaHorarios horarios={horarios} longitudTiempo={longitudTiempo} />

								<GrillaDias
									estadoCarga={estadoCargado}
									estadoDisponibilidades={estadoDisponibilidades}
									estadoNuevaDisponibilidad={estadoNuevaDisponibilidad}
									setEstadoModal={estadoModal.setValor}
									esTelefono={estadoTelefono.valor}
									notificacion={notificacion}
									horarios={horarios}
									longitudTiempo={longitudTiempo}
								>
								</GrillaDias>
							</div>
						</div>
					</div>
				</Spin>
				<ModalDisponibilidad
					estadoCargando={estadoCargado}
					estadoDisponibilidades={estadoDisponibilidades}
					estadoModal={estadoModal}
					horarios={horarios}
					notificacion={notificacion}
					estadoNuevaDisponibilidad={estadoNuevaDisponibilidad}
				/>
			</div>
		</ConfigProvider>
	);
}
