'use client';
import { AppError } from '@/errors/base.errors';
import { obtenerSedes } from '@/services/sedes.service';
import { servicesService } from '@/services/services.service';
import { obtenerServicios, Servicio } from '@/services/servicios';
import { convertirAMinutos } from '@/utils/gestionHorarios';
import { HORARIOS } from '@/utils/gestionHorarios';
import { State } from '@/utils/State';
import { DisponibilidadHoraria } from '@/utils/types/DisponibilidadHoraria';
import { Sede } from '@/utils/types/Sede';
import { User } from '@/utils/types/User';
import { AppstoreOutlined, EnvironmentOutlined } from '@ant-design/icons';
import { Modal } from 'antd';
import { Select } from 'antd';
import { NotificationInstance } from 'antd/es/notification/interface';
import { useEffect, useState } from 'react';
import type { DisponibilidadesClientWrapper } from '../wrappers/DIsponibilidadesClientWrapper';
import ModalAdevertenciaSedes from './ModalAdvertenciaSedes';
import ModalErrorDeSolapamiento, { existeErrorDeSolapamiento } from './ModalErrorDeSolapamiento';
import ModalItem from './ModalItem';
import ModalSelect from './ModalSelect';
import SelectLabel from './SelectLabel';

interface ModalProps
{
	user: User;
	estadoModal: State<boolean>;
	estadoDisponibilidades: State<DisponibilidadHoraria[]>;
	estadoNuevaDisponibilidad: State<DisponibilidadHoraria>;
	disponibilidadesClient: DisponibilidadesClientWrapper;
	notificacion: NotificationInstance;
}

function ModalDisponibilidad(
	{ user, estadoModal, estadoDisponibilidades, estadoNuevaDisponibilidad, notificacion, disponibilidadesClient }:
		ModalProps
)
{
	const estadoMontado = new State(useState(false));
	const estadoCarga = new State(useState<boolean>(true));
	const estadoSedes = new State(useState<Sede[]>([]));
	const estadoServicio = new State(useState<Servicio[]>([]));

	useEffect(() =>
	{
		async function obtenerSedesYServicios(medicoId: string)
		{
			console.log(user);
			try
			{
				const sedes = await obtenerSedes();
				const servicios = await servicesService.getServices();

				estadoSedes.setValor(sedes);
				estadoServicio.setValor(servicios.data);
			} catch (error)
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

		if (estadoModal.valor && user.rolId)
			obtenerSedesYServicios(user.rolId);
		else
			estadoCarga.setValor(true);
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
		&& estadoNuevaDisponibilidad.valor.horaDesde !== estadoNuevaDisponibilidad.valor.horaHasta
		&& !existeErrorDeSolapamiento(estadoDisponibilidades.valor, estadoNuevaDisponibilidad.valor);
	return (
		<Modal
			title={<span className='text-lg font-bold'>Definir Disponibilidad</span>}
			open={estadoModal.valor}
			onOk={() => disponibilidadesClient.guardar(estadoNuevaDisponibilidad.valor, estadoModal)}
			onCancel={() => estadoModal.setValor(false)}
			okText='Guardar Disponibilidad'
			cancelText='Cancelar'
			loading={estadoCarga.valor}
			okButtonProps={{ disabled: !isFormularioCompleto }}
			centered
			width={450}
		>
			<div className='py-4 space-y-4'>
				<ModalAdevertenciaSedes
					disponibilidades={estadoDisponibilidades.valor}
					nuevaDisponibilidad={estadoNuevaDisponibilidad.valor}
				/>
				<ModalErrorDeSolapamiento
					disponibildiades={estadoDisponibilidades.valor}
					disponibilidad={estadoNuevaDisponibilidad.valor}
				/>

				<div className='p-3 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-600 flex items-center gap-3'>
					<span className='text-xl'>📅</span>
					<div>
						Día: <strong className='text-gray-800'>{estadoNuevaDisponibilidad.valor.dia}</strong>
					</div>
				</div>
				<ModalItem titulo='Sede'>
					<ModalSelect
						aria_label='Sede'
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
						aria_label='Servicio'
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
							aria-label='Hora Desde'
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
							aria-label='Hora Hasta'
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
