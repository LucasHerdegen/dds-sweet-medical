'use client';
import { Turno } from '@/app/types/Turno';
import Button from '@/components/ui/Button';
import IconTextItem from '@/components/ui/IconTextItem';
import ModalConfirmacion from '@/components/ui/Modal';
import TurnoCard from '@/components/ui/TurnoCard';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { FaCheckCircle } from 'react-icons/fa';
import { IoCalendarClearOutline } from 'react-icons/io5';
import { IoAddCircle } from 'react-icons/io5';
import { RiCloseCircleFill } from 'react-icons/ri';
import { TbCancel } from 'react-icons/tb';
import { turnosEj } from '../mis-turnos/mockdata/TurnosEj';
import { colorPorEstado } from '../utils/ColorPorEstado';

export default function HistorialTurnoPage({ idDelTurno }: { idDelTurno: string; })
{
	const [turno, setTurno] = useState<Turno | null>(null);
	const [abierto, setAbierto] = useState(false);
	const [tituloModal, setTituloModal] = useState('');
	const [fecha, setFecha] = useState('');

	const router = useRouter();

	const handleModal = (titulo: string) =>
	{
		setAbierto(true);
		setTituloModal(titulo);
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
					onClick={() => handleModal('¿Proponer nueva fecha?')}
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
								onClick={() => handleModal('¿Aceptar Fecha?')}
							/>
							<Button text='' icono={<TbCancel />} onClick={() => handleModal('¿Rechazar Fecha?')} />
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
								onClick={() => handleModal('¿Eliminar Propuesta?')}
							/>
						</IconTextItem>
					);
				})}

			<ModalConfirmacion
				estaAbierto={abierto}
				titulo={tituloModal}
				onCancelar={() => setAbierto(false)}
				onConfirmar={() => setAbierto(false)}
			/>

			<ModalConfirmacion
				estaAbierto={false}
				titulo='Proponer nueva fecha'
				onCancelar={() => setAbierto(false)}
				onConfirmar={() => setAbierto(false)}
			>
			</ModalConfirmacion>

			<br />
			<hr />
			<br />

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
