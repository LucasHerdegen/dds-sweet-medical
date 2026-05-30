import Button from './Button';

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
					onClick={() => onDelete(id, tipo)}
					className='bg-red-500! hover:bg-red-600! text-xs py-1 px-3 w-fit'
				/>
			</div>
		</div>
	);
}
