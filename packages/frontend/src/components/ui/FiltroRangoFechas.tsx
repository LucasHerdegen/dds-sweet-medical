'use client';

import { useState } from 'react';

interface Props
{
	onFilter: (inicio: string, fin: string) => void;
	loading?: boolean;
}

export default function DateRangeFilter({ onFilter, loading = false }: Props)
{
	const [inicio, setInicio] = useState('');
	const [fin, setFin] = useState('');
	const [error, setError] = useState('');

	const handleSubmit = (e: React.FormEvent) =>
	{
		e.preventDefault();
		setError('');

		if (!inicio || !fin)
		{
			setError('Ambas fechas son obligatorias.');
			return;
		}

		if (new Date(inicio) > new Date(fin))
		{
			setError('La fecha de inicio debe ser anterior a la de fin.');
			return;
		}

		onFilter(inicio, fin);
	};

	return (
		<form onSubmit={handleSubmit} className='flex flex-col sm:flex-row gap-3 w-full'>
			<div className='flex flex-col gap-1 flex-1'>
				<label htmlFor='fecha-inicio' className='text-xs font-semibold text-muted uppercase tracking-wide'>
					Desde
				</label>
				<input
					id='fecha-inicio'
					type='date'
					value={inicio}
					onChange={e =>
					{
						setInicio(e.target.value);
						setError('');
					}}
					disabled={loading}
					className='w-full px-4 py-3 rounded-xl border border-border bg-white text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-swiss/40 focus:border-swiss disabled:opacity-60 disabled:cursor-not-allowed transition-all'/>
			</div>

			<div className='flex flex-col gap-1 flex-1'>
				<label htmlFor='fecha-fin' className='text-xs font-semibold text-muted uppercase tracking-wide'>
					Hasta
				</label>
				<input
					id='fecha-fin'
					type='date'
					value={fin}
					onChange={e =>
					{
						setFin(e.target.value);
						setError('');
					}}
					disabled={loading}
					className='w-full px-4 py-3 rounded-xl border border-border bg-white text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-swiss/40 focus:border-swiss disabled:opacity-60 disabled:cursor-not-allowed transition-all'/>
			</div>

			<div className='flex flex-col justify-end'>
				<button
					type='submit'
					disabled={loading || !inicio || !fin}
					className='px-6 py-3 rounded-xl bg-swiss text-white text-sm font-semibold hover:bg-swiss-dark active:scale-[0.97] disabled:opacity-50 disabled:cursor-not-allowed transition-all cursor-pointer whitespace-nowrap'>
					{loading ? 'Filtrando...' : 'Filtrar por fecha'}
				</button>
			</div>

			{error && (
				<p className='text-danger text-xs font-medium sm:col-span-full mt-1' role='alert'>
					{error}
				</p>
			)}
		</form>
	);
}
