'use client';
import Button from '@/components/ui/Button';
import { Toast } from '@/components/ui/CustomToast';
import EmptyState from '@/components/ui/EmptyState';
import Modal from '@/components/ui/Modal';
import TurnoCard from '@/components/ui/TurnoCard';
import { CambioEstadoTurno } from '@/utils/types/Turno';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { turnosEj } from './mockdata/TurnosEj';
export default function MisTurnosPage()
{
	const router = useRouter();
	const [motivo, setMotivo] = useState('');
	const [idTurnoACancelar, setIdTurnoACancelar] = useState('');
	const [turnos, setTurnos] = useState(turnosEj);
	const [solapa, setSolapa] = useState<'activos' | 'terminados'>('activos');
	const estadosVisibles = solapa === 'activos' ? ['reservado', 'confirmado'] : ['cancelado', 'realizado'];
	const textoVacio = solapa === 'activos'
		? { title: 'No tienes turnos activos', description: 'Reservá tu primer turno para verlo acá' }
		: { title: 'No tienes turnos finalizados', description: 'Acá vas a ver tus turnos completados o cancelados' };

	const turnosVisibles = turnos
		.filter(t => estadosVisibles.includes(t.estado))
		.sort((a, b) => new Date(a.fechaHora).getTime() - new Date(b.fechaHora).getTime());

	const cancelarTurno = (idACancelar: string, motivo: string) =>
	{
		const turnoEncontrado = turnosEj.find(t => t.id === idACancelar);
		if (!turnoEncontrado)
		{
			return null;
		}

		const nuevoCambio: CambioEstadoTurno = {
			fechaHoraIngreso: new Date().toISOString(),
			estado: 'cancelado',
			turno: null as any,
			usuario: null as any,
			motivo: motivo
		};

		turnoEncontrado.estado = 'cancelado';
		turnoEncontrado.historialEstado.push(nuevoCambio);

		sessionStorage.setItem(`${idACancelar}`, JSON.stringify(turnoEncontrado));

		setTurnos([...turnosEj]);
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
						cancelarTurno(idTurnoACancelar, motivo);
						setIdTurnoACancelar('');
						setMotivo('');
						Toast.fire({ title: 'Turno cancelado.', icon: 'success' });
					}}
					disabledConfirmar={motivo.trim() === ''}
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
