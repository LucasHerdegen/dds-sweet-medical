import { useState } from 'react';
import Button from './Button';
import Popup from './Popup';

interface ServiceCardProps
{
	id: string;
	nombre: string;
	costoConsulta: number;
	duracionEnMins: number;
	tipo: 'especialidad' | 'practica';
	codigo?: string;
	onDelete: (id: string, tipo: 'especialidad' | 'practica') => void;
}

export default function ServiceCard({ id, nombre, costoConsulta, duracionEnMins, tipo, codigo, onDelete }: ServiceCardProps)
{
	const [showConfirm, setShowConfirm] = useState(false);

	return (
		<div className='bg-white border border-gray-200 rounded-lg shadow-sm p-4 hover:shadow-md transition-shadow'>
			<div className='flex justify-between items-start mb-2'>
				<h3 className='text-lg font-bold text-gray-800 capitalize'>{nombre}</h3>
				<span className='px-2 py-1 bg-swiss/10 text-swiss text-[10px] font-bold rounded uppercase tracking-wider'>
					{tipo}
				</span>
			</div>

			<div className='text-sm text-gray-600 flex flex-col gap-1 mb-4 mt-3'>
				{codigo && (
					<div>
						<span className='font-semibold text-gray-500 uppercase text-[11px]'>Código:</span> {codigo}
					</div>
				)}
				<div>
					<span className='font-semibold text-gray-500 uppercase text-[11px]'>Duración:</span> {duracionEnMins}
					{' '}
					mins
				</div>
				<div>
					<span className='font-semibold text-gray-500 uppercase text-[11px]'>Costo:</span>{' '}
					${costoConsulta.toFixed(2)}
				</div>
			</div>

			<div className='flex justify-end gap-2 mt-auto border-t border-gray-100 pt-3'>
				<Button
					text='Eliminar'
					onClick={() => setShowConfirm(true)}
					className='bg-red-500! hover:bg-red-600! text-xs py-1 px-3 w-fit'
				/>
			</div>

			<Popup
				isOpen={showConfirm}
				title='Confirmar eliminación'
				description={`¿Estás seguro de que deseas eliminar ${tipo === 'especialidad' ? 'la especialidad' : 'la práctica'} "${nombre}"?`}
				icon={
					<div className='w-16 h-16 bg-red-100 rounded-full flex items-center justify-center text-red-500'>
						<svg className='w-8 h-8' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
							<path strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' d='M6 18L18 6M6 6l12 12' />
						</svg>
					</div>
				}
				buttons={[
					{ text: 'Cancelar', onClick: () => setShowConfirm(false), bgColor: 'bg-gray-300 hover:bg-gray-400', textColor: 'text-gray-800' },
					{ text: 'Eliminar', onClick: () => { onDelete(id, tipo); setShowConfirm(false); }, bgColor: 'bg-red-500 hover:bg-red-600', textColor: 'text-white' }
				]}
			/>
		</div>
	);
}
