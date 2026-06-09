'use client';

interface Props
{
	currentPage: number;
	totalPages: number;
	totalItems: number;
	itemsPerPage: number;
	onPageChange: (page: number) => void;
}

export default function Pagination({
	currentPage,
	totalPages,
	totalItems,
	itemsPerPage,
	onPageChange
}: Props)
{
	if (totalPages <= 1) return null;

	const desde = (currentPage - 1) * itemsPerPage + 1;
	const hasta = Math.min(currentPage * itemsPerPage, totalItems);

	return (
		<nav
			className='flex flex-col sm:flex-row items-center justify-between gap-4 pt-6'
			aria-label='Paginación de resultados'
		>
			{/* Info */}
			<p className='text-sm text-muted'>
				Mostrando <span className='font-semibold text-foreground'>{desde}</span>
				{' - '}
				<span className='font-semibold text-foreground'>{hasta}</span>
				{' de '}
				<span className='font-semibold text-foreground'>{totalItems}</span>
				{' turnos'}
			</p>

			{/* Controles */}
			<div className='flex items-center gap-2'>
				<button
					onClick={() => onPageChange(currentPage - 1)}
					disabled={currentPage <= 1}
					aria-label='Página anterior'
					className='px-4 py-2 text-sm font-medium rounded-lg border border-border bg-white text-foreground hover:bg-surface disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer'>
					← Anterior
				</button>

				<span className='px-4 py-2 text-sm font-semibold text-swiss'>
					{currentPage} / {totalPages}
				</span>

				<button
					onClick={() => onPageChange(currentPage + 1)}
					disabled={currentPage >= totalPages}
					aria-label='Página siguiente'
					className='px-4 py-2 text-sm font-medium rounded-lg border border-border bg-white text-foreground hover:bg-surface disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer'>
					Siguiente →
				</button>
			</div>
		</nav>
	);
}
