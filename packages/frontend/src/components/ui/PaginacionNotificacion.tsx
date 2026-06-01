import React from 'react';

interface PaginacionNotificacionProps
{
	paginaActual: number;
	totalPaginas: number;
	onPageChange: (nuevaPagina: number) => void;
}

export const PaginacionNotificacion: React.FC<PaginacionNotificacionProps> = (
	{ paginaActual, totalPaginas, onPageChange }
) =>
{
	if (totalPaginas <= 1) return null;

	return (
		<div className='flex items-center justify-between p-4 border-t border-gray-200 bg-white'>
			<span className='text-sm text-gray-500'>
				Página <span className='font-bold text-gray-900'>{paginaActual}</span> de{' '}
				<span className='font-bold text-gray-900'>{totalPaginas}</span>
			</span>
			<div className='flex gap-2'>
				<button
					onClick={() => onPageChange(paginaActual - 1)}
					disabled={paginaActual === 1}
					className='px-3 py-1 text-sm rounded-md bg-swiss text-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-swiss/60 transition-colors cursor-pointer'
				>
					Anterior
				</button>
				<button
					onClick={() => onPageChange(paginaActual + 1)}
					disabled={paginaActual === totalPaginas}
					className='px-3 py-1 text-sm rounded-md bg-swiss text-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-swiss/60 transition-colors cursor-pointer'
				>
					Siguiente
				</button>
			</div>
		</div>
	);
};
