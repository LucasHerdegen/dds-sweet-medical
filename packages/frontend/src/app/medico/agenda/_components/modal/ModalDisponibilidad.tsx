'use client';
import { definirDisponibilidad, DisponibilidadHoraria, modificarDisponibilidad } from '@/clients/disponibilidadHoraria';
import { obtenerSedes, Sede } from '@/clients/sedes';
import { obtenerServicios, Servicio } from '@/clients/servicios';
import { AppError } from '@/errors/base.errors';
import { AppstoreOutlined, DeleteOutlined, EnvironmentOutlined } from '@ant-design/icons';
import { Modal } from 'antd';
import { Select } from 'antd';
import { NotificationInstance } from 'antd/es/notification/interface';
import { useEffect, useState } from 'react';
import { convertirAMinutos, generarHorarioPorIntervalo, haySolapamiento } from '../utils/horarios';

import { HORARIOS, State } from '../utils/types';
import ModalItem from './ModalItem';
import ModalSelect from './ModalSelect';
import SelectLabel from './SelectLabel';

interface ModalProps
{
	estadoModal: State<boolean>;
	estadoDisponibilidades: State<DisponibilidadHoraria[]>;
	estadoNuevaDisponibilidad: State<DisponibilidadHoraria>;
	estadoCargando: State<boolean>;
	notificacion: NotificationInstance;
}

const guardarDisponibilidad = (
	estadoCargando: State<boolean>,
	estadoModal: State<boolean>,
	estadoDisponibilidades: State<DisponibilidadHoraria[]>,
	disponibilidad: DisponibilidadHoraria,
	notificacion: NotificationInstance
) =>
async () =>
{
	if (
		disponibilidad.id === ''
		&& estadoDisponibilidades.valor.some(d =>
			d.dia == disponibilidad.dia
			&& haySolapamiento(d.horaDesde, d.horaHasta, disponibilidad.horaDesde, disponibilidad.horaHasta)
		)
	)
	{
		notificacion.error({
			title: 'Error',
			description: 'Existe un solapamiento entre disponibilidades',
			placement: 'bottomRight'
		});
		return;
	}
	estadoCargando.setValor(true);
	estadoModal.setValor(false);

	let disponibilidadesActualizadas;

	const operarDisponibilidad = disponibilidad.id !== '' ? modificarDisponibilidad : definirDisponibilidad;

	try
	{
		disponibilidadesActualizadas = await operarDisponibilidad(disponibilidad);
		estadoDisponibilidades.setValor(disponibilidadesActualizadas);
	} catch (error: any)
	{
		if (error instanceof AppError)
		{
			notificacion.error({
				title: 'Error',
				description: error.message,
				placement: 'bottomRight'
			});
			estadoModal.setValor(true);
		}
	} finally
	{
		estadoCargando.setValor(false);
	}

	if (
		estadoDisponibilidades.valor.some(d =>
			d.dia === disponibilidad.dia
			&& (d.horaDesde == disponibilidad.horaHasta || d.horaHasta == disponibilidad.horaDesde)
			&& d.sede !== disponibilidad.sede
		)
	)
	{
		notificacion.warning({
			title: 'Advertencia',
			description: 'Existen dos disponibilidades continuas en distintas sedes',
			duration: 15,
			placement: 'bottomRight'
		});
	}
};

function ModalDisponibilidad(
	{ estadoModal, estadoDisponibilidades, estadoCargando, estadoNuevaDisponibilidad, notificacion }: ModalProps
)
{
	const estadoMontado = new State(useState(false));
	const estadoCarga = new State(useState<boolean>(true));
	const estadoSedes = new State(useState<Sede[]>([]));
	const estadoServicio = new State(useState<Servicio[]>([]));

	useEffect(() =>
	{
		async function obtenerSedesYServicios()
		{
			try
			{
				const sedes = await obtenerSedes();
				const servicios = await obtenerServicios();

				estadoSedes.setValor(sedes);
				estadoServicio.setValor(servicios);
			} catch (error: any)
			{
				if (error instanceof AppError)
				{
					notificacion.error({
						title: 'Error a la hora de obtener sedes y servicios',
						description: error.message,
						placement: 'bottomRight'
					});
				}
			} finally
			{
				estadoCarga.setValor(false);
			}
		}

		estadoModal.valor ? obtenerSedesYServicios() : estadoCarga.setValor(true);
	}, [estadoModal]);

	useEffect(() =>
	{
		estadoMontado.setValor(true);
	}, []);

	if (!estadoMontado.valor)
		return;

	const opcionHorarios = HORARIOS.map(h => ({ value: h, label: h }));

	const isFormularioCompleto = estadoNuevaDisponibilidad.valor.horaDesde !== ''
		&& estadoNuevaDisponibilidad.valor.horaHasta !== ''
		&& estadoNuevaDisponibilidad.valor.sede.nombre !== ''
		&& estadoNuevaDisponibilidad.valor.servicio.nombre !== ''
		&& estadoNuevaDisponibilidad.valor.horaDesde !== estadoNuevaDisponibilidad.valor.horaHasta;
	return (
		<Modal
			title={<span className='text-lg font-bold'>Definir Disponibilidad</span>}
			open={estadoModal.valor}
			onOk={guardarDisponibilidad(
				estadoCargando,
				estadoModal,
				estadoDisponibilidades,
				estadoNuevaDisponibilidad.valor,
				notificacion
			)}
			onCancel={() => estadoModal.setValor(false)}
			okText='Guardar Disponibilidad'
			cancelText='Cancelar'
			loading={estadoCarga.valor}
			okButtonProps={{ disabled: !isFormularioCompleto }}
			centered
			width={450}
		>
			<div className='py-4 space-y-4'>
				<div className='p-3 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-600 flex items-center gap-3'>
					<span className='text-xl'>📅</span>
					<div>
						Día: <strong className='text-gray-800'>{estadoNuevaDisponibilidad.valor.dia}</strong>
					</div>
				</div>
				<ModalItem titulo='Sede'>
					<ModalSelect
						value={estadoNuevaDisponibilidad.valor.sede.nombre}
						onChange={(id: string) =>
						{
							const sede: Sede | undefined = estadoSedes.valor.find(sede => sede.id == id);
							if (sede)
								estadoNuevaDisponibilidad.setValor({ ...estadoNuevaDisponibilidad.valor, sede: sede });
						}}
						options={estadoSedes.valor.map(sede => ({
							value: sede.id,
							label: (
								<SelectLabel
									titulo={sede.nombre}
									subTitulo={sede.direccion}
									iconoSubTitulo={<EnvironmentOutlined />}
								/>
							),
							nombre: sede.nombre
						}))}
					/>
				</ModalItem>
				<ModalItem titulo='Servicio'>
					<ModalSelect
						value={estadoNuevaDisponibilidad.valor.servicio.nombre}
						onChange={(id: string) =>
						{
							const servicio: Servicio | undefined = estadoServicio.valor.find(sede => sede.id == id);
							if (servicio)
								estadoNuevaDisponibilidad.setValor({
									...estadoNuevaDisponibilidad.valor,
									servicio: servicio
								});
						}}
						options={estadoServicio.valor.map(servicio => ({
							value: servicio.id,
							label: (
								<SelectLabel
									titulo={servicio.nombre}
									subTitulo={servicio.tipo}
									iconoSubTitulo={<AppstoreOutlined />}
								/>
							),
							nombre: servicio.nombre
						}))}
					/>
				</ModalItem>
				<div className='flex gap-4'>
					<ModalItem className='w-1/2' titulo='Hora Desde'>
						<Select
							virtual={false}
							value={estadoNuevaDisponibilidad.valor.horaDesde}
							options={opcionHorarios}
							size='large'
							className='w-full'
							onChange={(nuevaHoraDesde: string) =>
							{
								const nuevoEstado = {
									...estadoNuevaDisponibilidad.valor,
									horaDesde: nuevaHoraDesde
								};

								if (
									convertirAMinutos(nuevaHoraDesde)
										> convertirAMinutos(estadoNuevaDisponibilidad.valor.horaHasta)
								)
								{
									nuevoEstado.horaHasta = nuevaHoraDesde;
								}

								estadoNuevaDisponibilidad.setValor(nuevoEstado);
							}}
						/>
					</ModalItem>
					<ModalItem className='w-1/2' titulo='Hora Hasta'>
						<Select
							virtual={false}
							value={estadoNuevaDisponibilidad.valor.horaHasta}
							options={opcionHorarios.filter(opcion =>
							{
								if (!estadoNuevaDisponibilidad.valor.horaDesde) return true;
								return convertirAMinutos(opcion.value)
									> convertirAMinutos(estadoNuevaDisponibilidad.valor.horaDesde);
							})}
							size='large'
							className='w-full'
							onChange={(nuevaHoraHasta: string) =>
							{
								estadoNuevaDisponibilidad.setValor({
									...estadoNuevaDisponibilidad.valor,
									horaHasta: nuevaHoraHasta
								});
							}}
						/>
					</ModalItem>
				</div>
			</div>
		</Modal>
	);
}

export default ModalDisponibilidad;
