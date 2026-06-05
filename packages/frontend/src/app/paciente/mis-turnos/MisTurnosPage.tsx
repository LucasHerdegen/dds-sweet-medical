'use client';
import { CambioEstadoTurno } from '@/app/types/Turno';
import Button from '@/components/ui/Button';
import { Toast } from '@/components/ui/CustomToast';
import EmptyState from '@/components/ui/EmptyState';
import Modal from '@/components/ui/Modal';
import TurnoCard from '@/components/ui/TurnoCard';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { turnosEj } from './mockdata/TurnosEj';
export default function MisTurnosPage()
{
	const router = useRouter();
	const [motivo, setMotivo] = useState('');
	const [idTurnoACancelar, setIdTurnoACancelar] = useState('');
	const [turnos, setTurnos] = useState(turnosEj);

	if (turnos.length === 0)
	{
		return (
			<div className='flex flex-col items-center gap-4'>
				<EmptyState title='No tienes turnos reservados' description='Reserve tus primeros turnos para verlo aca' />
				<Button
					text='Reservar turnos'
					onClick={() => router.push('/paciente/buscar-turnos')}
				/>
			</div>
		);
	}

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

			<div className='grid gap-6 grid-cols-1 md:grid-cols-3'>
				{turnos.map(turno => (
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
				))}
				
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
