'use client';

interface Props
{
	title?: string;
	description?: string;
}

export default function EmptyState({
	title = 'No se encontraron turnos',
	description = 'Intentá modificar los filtros de búsqueda o probá con otro criterio.'
}: Props)
{
	return (
		<div className='flex flex-col items-center justify-center py-20 gap-3 text-center'>
			<div className='w-16 h-16 rounded-full bg-surface flex items-center justify-center mb-2'>
				<svg
					xmlns='http://www.w3.org/2000/svg'
					className='w-8 h-8 text-muted'
					fill='none'
					viewBox='0 0 24 24'
					stroke='currentColor'
					strokeWidth={1.5}
				>
					<path
						strokeLinecap='round'
						strokeLinejoin='round'
						d='M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z'
					/>
				</svg>
			</div>
			<h3 className='text-lg font-semibold text-foreground'>{title}</h3>
			<p className='text-muted text-sm max-w-md'>{description}</p>
		</div>
	);
}
