'use client';
import { DisponibilidadHoraria } from '@/clients/disponibilidadHoraria';
import ErrorSnackbar from '@/components/ui/manejoDeErrores/ErrorSnackbar';
import { useWindowSize } from '@/hooks/useWindowSize';
import { useEffect, useState } from 'react';
import { OverlayCarga } from '../../../components/ui/cargas/OverlayCarga';
import ColumnaHorarios from './_components/columnas/ColumnaHorarios';
import GrillaDias from './_components/GrillaDias';
import { generarHorarioPorIntervalo } from './_components/utils/generadorHorario';
import { EstadoAviso, State } from './_components/utils/types';

export default function agenda()
{
	const estadoDisponibilidades = new State(useState<DisponibilidadHoraria[]>([]));
	const estadoCargado = new State(useState<boolean>(false));
	const estadoError = new State(useState<EstadoAviso>({ activo: false, mensaje: '' }));
	const estadoAdvertencia = new State(useState<EstadoAviso>({ activo: false, mensaje: '' }));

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
		<div className='w-full min-h-screen bg-gray-50 text-gray-900 p-4 md:p-8 font-sans'>
			<div className='flex flex-col sm:flex-row justify-between items-center mb-6 gap-4 bg-white p-6 rounded-xl shadow-sm border border-gray-100'>
				<h1 className='text-3xl font-bold text-[#D31245] tracking-wide capitalize flex items-center gap-3'>
					<svg
						xmlns='http://www.w3.org/2000/svg'
						width='28'
						height='28'
						viewBox='0 0 24 24'
						fill='none'
						stroke='currentColor'
						strokeWidth='2'
						strokeLinecap='round'
						strokeLinejoin='round'
					>
						<rect x='3' y='4' width='18' height='18' rx='2' ry='2'></rect>
						<line x1='16' y1='2' x2='16' y2='6'></line>
						<line x1='8' y1='2' x2='8' y2='6'></line>
						<line x1='3' y1='10' x2='21' y2='10'></line>
					</svg>
					Agenda Semanal
				</h1>
			</div>
			<div className=' mx-auto bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden'>
				<div className='overflow-x-auto overflow-y-auto max-h-[70vh] custom-scrollbar'>
					<div className='columnas-container flex min-w-[250px]'>
						<ColumnaHorarios horarios={horarios} longitudTiempo={longitudTiempo} />
						{estadoCargado.valor
							&& (
								<OverlayCarga>
									<span className='text-sm font-bold text-gray-700'>Cargando Disponibilidades</span>
								</OverlayCarga>
							)}
						<GrillaDias
							estadoCarga={estadoCargado}
							estadoDisponibilidades={estadoDisponibilidades}
							esTelefono={estadoTelefono.valor}
							estadoError={estadoError}
							horarios={horarios}
							longitudTiempo={longitudTiempo}
						>
						</GrillaDias>
					</div>
				</div>
				<div className='fixed bottom-6 right-6 z-[100] flex flex-col gap-3 w-[90%] sm:w-auto max-w-md'>
					{estadoError.valor.activo
						&& (
							<ErrorSnackbar
								mensaje={estadoError.valor.mensaje}
								cerrar={() =>
								{
									estadoError.setValor({ activo: false, mensaje: '' });
								}}
							>
							</ErrorSnackbar>
						)}
				</div>
			</div>
		</div>
	);
}
