'use client';
import Button from '@/components/ui/Button';
import { Toast } from '@/components/ui/CustomToast';
import EmptyState from '@/components/ui/EmptyState';
import Modal from '@/components/ui/Modal';
import TurnoCard from '@/components/ui/TurnoCard';
import { useUser } from '@/custom-hooks/useUser';
import { actualizarTurno } from '@/services/turnos.service';
import { getTurnosResponse, Turno } from '@/utils/types/Turno';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import Popup from './Popup';

interface Props
{
	getTurnos: () => Promise<getTurnosResponse>;
	cancelarTurno: (
		turnoId: string,
		motivo: string
	) => Promise<void>;
}

export default function MisTurnosComponent({ getTurnos, cancelarTurno }: Props)
{
	const router = useRouter();
	const [motivo, setMotivo] = useState('');
	const [idTurnoACancelar, setIdTurnoACancelar] = useState('');
	const [idTurnoAConfirmar, setIdTurnoAConfirmar] = useState('');
	const [isCanceling, setIsCanceling] = useState(false);
	const [turnos, setTurnos] = useState<Turno[] | null>(null);
	const [solapa, setSolapa] = useState<'activos' | 'terminados'>('activos');
	const { user } = useUser();
	const estadosVisibles = solapa === 'activos' ? ['reservado', 'confirmado', 'pendiente'] : ['cancelado', 'realizado'];
	const textoVacio = solapa === 'activos'
		? {
			title: user.rol === 'MEDICO' ? 'No tienes turnos programados' : 'No tienes turnos activos',
			description: user.rol === 'MEDICO'
				? 'Aquí verás los turnos que los pacientes te hayan reservado'
				: 'Reservá tu primer turno para verlo acá'
		}
		: {
			title: 'No tienes turnos finalizados',
			description: 'Acá vas a ver tus turnos completados o cancelados'
		};

	useEffect(() =>
	{
		const fetchTurnos = async () =>
		{
			try
			{
				console.log(user.rolId);
				const turnosEncontrados = await getTurnos();
				console.log(turnosEncontrados);
				setTurnos(turnosEncontrados.data);
			} catch (error)
			{
				console.log(error);
			}
		};
		fetchTurnos();
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [user.rolId]);

	if (!turnos)
	{
		return (
			<div className='flex h-[50vh] items-center justify-center'>
				<LoadingSpinner message='Cargando tus turnos...' />
			</div>
		);
	}

	const turnosVisibles = turnos
		.filter(t => estadosVisibles.includes(t.estado))
		.sort((a, b) => new Date(a.fechaHora).getTime() - new Date(b.fechaHora).getTime());

	const handleCancelarTurno = async (idACancelar: string, motivo: string) =>
	{
		setIsCanceling(true);
		try
		{
			await cancelarTurno(idACancelar, motivo);
			const turnosActualizado = await getTurnos();
			setTurnos(turnosActualizado.data);
			Toast.fire({ title: 'Turno Cancelado', icon: 'success' });
			setIdTurnoACancelar('');
			setMotivo('');
		} catch (error: unknown)
		{
			const mensaje = (() =>
			{
				if (typeof error !== 'object' || error === null)
					return 'No se pudo cancelar el turno';

				const err = error as { response?: unknown; };
				if (typeof err.response !== 'object' || err.response === null)
					return 'No se pudo cancelar el turno';

				const response = err.response as { data?: unknown; };
				if (typeof response.data !== 'object' || response.data === null)
					return 'No se pudo cancelar el turno';

				const data = response.data as { message?: unknown; };
				return typeof data.message === 'string' ? data.message : 'No se pudo cancelar el turno';
			})();
			Toast.fire({ title: mensaje, icon: 'error' });
		} finally
		{
			setIsCanceling(false);
		}
	};

	const handleConfirmarTurno = async (id: string) =>
	{
		try
		{
			await actualizarTurno(id, 'confirmado');
			const turnosActualizado = await getTurnos();
			setTurnos(turnosActualizado.data);
			Toast.fire({ title: 'Turno Confirmado', icon: 'success' });
			// eslint-disable-next-line @typescript-eslint/no-unused-vars
		} catch (error)
		{
			Toast.fire({ title: 'Error al confirmar el turno', icon: 'error' });
		}
	};

	return (
		<div className='p-8 max-w-6xl mx-auto'>
			<h1 className='text-3xl font-bold mb-6 text-gray-800'>Mis Turnos</h1>

			<div className='flex justify-center gap-4 mb-12'>
				<button
					onClick={() => setSolapa('activos')}
					className={`px-8 py-3 rounded-lg font-semibold text-lg transition-all ${
						solapa === 'activos'
							? 'bg-swiss text-white shadow-lg'
							: 'bg-gray-200 text-gray-700 hover:bg-gray-300'
					}`}
				>
					Turnos Activos
				</button>
				<button
					onClick={() => setSolapa('terminados')}
					className={`px-8 py-3 rounded-lg font-semibold text-lg transition-all ${
						solapa === 'terminados'
							? 'bg-swiss text-white shadow-lg'
							: 'bg-gray-200 text-gray-700 hover:bg-gray-300'
					}`}
				>
					Turnos Terminados
				</button>
			</div>

			<div className='grid gap-6 grid-cols-1 md:grid-cols-3'>
				{turnosVisibles.length !== 0
					? turnosVisibles.map(turno => (
						<TurnoCard key={turno.id} turno={turno}>
							<Button
								text='Ver'
								onClick={() =>
								{
									if (user.rol == 'MEDICO')
										router.push(`/medico/historial-turnos/${turno.id}`);
									else
										router.push(`/paciente/historial-turnos/${turno.id}`);
								}}
							/>
							{turno.estado !== 'cancelado' && turno.estado !== 'realizado' && (
								<Button
									text='Cancelar Turno'
									onClick={() =>
									{
										setIdTurnoACancelar(turno.id);
									}}
								/>
							)}
							{turno.estado === 'reservado' && user.rol === 'MEDICO' && (
								<Button
									text='Confirmar'
									onClick={() => setIdTurnoAConfirmar(turno.id)}
								/>
							)}
						</TurnoCard>
					))
					: (
						<div className='flex flex-col items-center gap-4 col-span-full'>
							<EmptyState
								title={textoVacio.title}
								description={textoVacio.description}
							/>
							{solapa === 'activos' && user.rol !== 'MEDICO' && (
								<Button
									text='Reservar turnos'
									onClick={() => router.push('/paciente/buscar-turnos')}
								/>
							)}
						</div>
					)}

				<Modal
					titulo='Cancelar Turno'
					estaAbierto={idTurnoACancelar !== ''}
					onCancelar={() =>
					{
						setIdTurnoACancelar('');
						setMotivo('');
					}}
					onConfirmar={() =>
					{
						handleCancelarTurno(idTurnoACancelar, motivo);
					}}
					disabledConfirmar={motivo.trim() === ''}
					isLoading={isCanceling}
				>
					<textarea
						value={motivo}
						onChange={e => setMotivo(e.target.value)}
						placeholder='Escribe el motivo...'
						className='w-full border border-gray-300 rounded-md p-3 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-swiss resize-none'
					/>
				</Modal>

				<Popup
					isOpen={idTurnoAConfirmar !== ''}
					title='Confirmar Turno'
					buttons={[
						{
							text: 'Volver',
							onClick: () => setIdTurnoAConfirmar(''),
							className: '!bg-gray-200 !text-gray-700'
						},
						{
							text: 'Confirmar',
							onClick: () =>
							{
								handleConfirmarTurno(idTurnoAConfirmar);
								setIdTurnoAConfirmar('');
							}
						}
					]}
				/>
			</div>
		</div>
	);
}
