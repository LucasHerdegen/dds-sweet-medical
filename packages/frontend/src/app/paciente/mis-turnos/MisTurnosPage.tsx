'use client';
import Button from '@/components/ui/Button';
import { Toast } from '@/components/ui/CustomToast';
import EmptyState from '@/components/ui/EmptyState';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import Modal from '@/components/ui/Modal';
import TurnoCard from '@/components/ui/TurnoCard';
import { useUser } from '@/custom-hooks/useUser';
import { cancelarTurno, getTurnosDelPaciente } from '@/services/turnos.service';
import { CambioEstadoTurno, Turno } from '@/utils/types/Turno';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
export default function MisTurnosPage()
{
	const router = useRouter();
	const [motivo, setMotivo] = useState('');
	const [idTurnoACancelar, setIdTurnoACancelar] = useState('');
	const [isCanceling, setIsCanceling] = useState(false);
	const [turnos, setTurnos] = useState<Turno[] | null>();
	const [solapa, setSolapa] = useState<'activos' | 'terminados'>('activos');
	const estadosVisibles = solapa === 'activos' ? ['reservado', 'confirmado'] : ['cancelado', 'realizado'];
	const textoVacio = solapa === 'activos'
		? { title: 'No tienes turnos activos', description: 'Reservá tu primer turno para verlo acá' }
		: { title: 'No tienes turnos finalizados', description: 'Acá vas a ver tus turnos completados o cancelados' };
	const { user } = useUser();

	const PACIENTE_ID = user.rolId || '';
	useEffect(() =>
	{
		const fetchTurnos = async () =>
		{
			try
			{
				const turnosEncontrados = await getTurnosDelPaciente();
				setTurnos(turnosEncontrados.data);
			} catch (error)
			{
				console.log(error);
			}
		};

		fetchTurnos();
	}, []);

	if (!turnos)
	{
		return <LoadingSpinner message='Cargando tus turnos' />;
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
			const turnosActualizado = await getTurnosDelPaciente();
			setTurnos(turnosActualizado.data);
			Toast.fire({ title: 'Turno Cancelado', icon: 'success' });
			setIdTurnoACancelar('');
			setMotivo('');
		} catch (error: any)
		{
			const mensaje = error?.response?.data?.message ?? 'No se pudo cancelar el turno';
			Toast.fire({ title: mensaje, icon: 'error' });
		} finally
		{
			setIsCanceling(false);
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
								onClick={() => router.push(`/paciente/historial-turnos/${turno.id}`)}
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
						</TurnoCard>
					))
					: (
						<div className='flex flex-col items-center gap-4 col-span-full'>
							<EmptyState
								title={textoVacio.title}
								description={textoVacio.description}
							/>
							{solapa === 'activos' && (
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
			</div>
		</div>
	);
}
