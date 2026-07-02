import Button from '../ui/Button';

interface PaginacionNotificacionProps
{
	paginaActual: number;
	totalPaginas: number;
	onPageChange: (nuevaPagina: number) => void;
}

export default function PaginacionNotificacion({ paginaActual, totalPaginas, onPageChange }: PaginacionNotificacionProps)
{
	if (totalPaginas <= 1) return null;

	return (
		<div className='flex items-center justify-between p-4 border-t border-gray-200 bg-white'>
			<span className='text-sm text-gray-500'>
				Página <span className='font-bold text-gray-900'>{paginaActual}</span> de{' '}
				<span className='font-bold text-gray-900'>{totalPaginas}</span>
			</span>
			<div className='flex gap-2'>
				<Button
					text='Anterior'
					onClick={() => onPageChange(paginaActual - 1)}
					disabled={paginaActual === 1}
					className='text-sm !py-1 !px-3'
				/>
				<Button
					text='Siguiente'
					onClick={() => onPageChange(paginaActual + 1)}
					disabled={paginaActual === totalPaginas}
					className='text-sm !py-1 !px-3'
				/>
			</div>
		</div>
	);
}
