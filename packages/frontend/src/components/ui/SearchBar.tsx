'use client';

import { useState } from 'react';

interface Props
{
	onSearch: (criterio: string) => void;
	loading?: boolean;
	placeholder?: string;
}

export default function SearchBar({
	onSearch,
	loading = false,
	placeholder = 'Ingresá el ID de médico, especialidad, práctica o sede...'
}: Props)
{
	const [value, setValue] = useState('');

	const handleSubmit = (e: React.FormEvent) =>
	{
		e.preventDefault();
		const trimmed = value.trim();
		if (trimmed.length > 0)
		{
			onSearch(trimmed);
		}
	};

	return (
		<form onSubmit={handleSubmit} className='flex gap-3 w-full' role='search'>
			<div className='relative flex-1'>
				{/* Ícono de búsqueda */}
				<svg
					xmlns='http://www.w3.org/2000/svg'
					className='absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-muted pointer-events-none'
					fill='none'
					viewBox='0 0 24 24'
					stroke='currentColor'
					strokeWidth={2}
				>
					<path
						strokeLinecap='round'
						strokeLinejoin='round'
						d='M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z'
					/>
				</svg>

				<input
					id='search-criterio'
					type='text'
					value={value}
					onChange={e => setValue(e.target.value)}
					placeholder={placeholder}
					disabled={loading}
					aria-label='Criterio de búsqueda'
					className='w-full pl-11 pr-4 py-3 rounded-xl border border-border bg-white text-foreground text-sm placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-swiss/40 focus:border-swiss disabled:opacity-60 disabled:cursor-not-allowed transition-all'
				/>
			</div>

			<button
				type='submit'
				disabled={loading || value.trim().length === 0}
				className='px-6 py-3 rounded-xl bg-swiss text-white text-sm font-semibold hover:bg-swiss-dark active:scale-[0.97] disabled:opacity-50 disabled:cursor-not-allowed transition-all cursor-pointer shrink-0'>
				{loading ? 'Buscando...' : 'Buscar'}
			</button>
		</form>
	);
}
