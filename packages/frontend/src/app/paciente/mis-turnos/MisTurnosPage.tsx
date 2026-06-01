'use client';
import { CambioEstadoTurno } from '@/app/types/Turno';
import Button from '@/components/ui/Button';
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

	const cancelarTurno = (idACancelar: string, motivo: string) =>
	{
		const turnoEncontrado = turnosEj.find(t => t.id === idACancelar);
		if (!turnoEncontrado)
		{
			return null;
		}

		const nuevoCambio: CambioEstadoTurno = {
			fechaHoraIngreso: new Date().toISOString(),
			estado: 'CANCELADO',
			turno: null as any,
			usuario: null as any,
			motivo: motivo
		};

		turnoEncontrado.estado = 'CANCELADO';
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
						{turno.estado !== 'CANCELADO' && turno.estado !== 'REALIZADO' && (
							<Button
								text='Cancelar'
								onClick={() =>
								{
									setIdTurnoACancelar(turno.id);
								}}
							/>
						)}
					</TurnoCard>
				))}
				<Modal
					motivo={motivo}
					estaAbierto={idTurnoACancelar !== ''}
					onChangeMotivo={setMotivo}
					onConfirmar={() =>
					{
						cancelarTurno(idTurnoACancelar, motivo);
						setIdTurnoACancelar('');
						setMotivo('');
					}}
					onCancelar={() =>
					{
						setIdTurnoACancelar('');
						setMotivo('');
					}}
				/>
			</div>
		</div>
	);
}
