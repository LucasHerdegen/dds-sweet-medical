'use client';

interface Props
{
	currentPage: number;
	totalPages: number;
	totalItems: number;
	itemsPerPage: number;
	onPageChange: (page: number) => void;
	onLimitChange?: (limit: number) => void;
}

export default function Pagination({
	currentPage,
	totalPages,
	totalItems,
	itemsPerPage,
	onPageChange,
	onLimitChange
}: Props)
{
	if (totalPages <= 0) return null;

	const desde = (currentPage - 1) * itemsPerPage + 1;
	const hasta = Math.min(currentPage * itemsPerPage, totalItems);

	return (
		<nav
			className='flex flex-col sm:flex-row items-center justify-between gap-4 pt-6'
			aria-label='Paginación de resultados'
		>
			<p className='text-sm text-muted'>
				Mostrando <span className='font-semibold text-foreground'>{desde}</span> -{' '}
				<span className='font-semibold text-foreground'>{hasta}</span> de{' '}
				<span className='font-semibold text-foreground'>{totalItems}</span> turnos
			</p>

			<div className='flex flex-col sm:flex-row items-center gap-4'>
				{onLimitChange && (
					<div className='flex items-center gap-2'>
						<label htmlFor='limit-select' className='text-sm font-medium text-muted'>
							Por página:
						</label>
						<select
							id='limit-select'
							value={itemsPerPage}
							onChange={e => onLimitChange(Number(e.target.value))}
							className='px-2 py-1.5 text-sm border border-border rounded-lg bg-white text-foreground focus:outline-none focus:ring-2 focus:ring-swiss/40 cursor-pointer'
						>
							<option value={5}>5</option>
							<option value={10}>10</option>
							<option value={20}>20</option>
							<option value={50}>50</option>
						</select>
					</div>
				)}

				<div className='flex items-center gap-2'>
					<button
						onClick={() => onPageChange(currentPage - 1)}
						disabled={currentPage <= 1}
						aria-label='Página anterior'
						className='px-4 py-2 text-sm font-medium rounded-lg border border-border bg-white text-foreground hover:bg-surface disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer'
					>
						←
					</button>

					<div className='flex items-center gap-1 text-sm font-semibold text-swiss px-2'>
						Pág.
						<input
							type='number'
							min={1}
							max={totalPages}
							value={currentPage}
							onChange={e =>
							{
								const val = Number(e.target.value);
								if (val >= 1 && val <= totalPages)
								{
									onPageChange(val);
								}
							}}
							className='w-14 px-2 py-1 text-center border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-swiss/40 font-semibold'
						/>
						de {totalPages}
					</div>

					<button
						onClick={() => onPageChange(currentPage + 1)}
						disabled={currentPage >= totalPages}
						aria-label='Página siguiente'
						className='px-4 py-2 text-sm font-medium rounded-lg border border-border bg-white text-foreground hover:bg-surface disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer'
					>
						→
					</button>
				</div>
			</div>
		</nav>
	);
}
