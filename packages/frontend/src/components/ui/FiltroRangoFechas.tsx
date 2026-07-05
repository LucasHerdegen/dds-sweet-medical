'use client';

interface Props {
	inicio: string;
	fin: string;
	onChange: (inicio: string, fin: string) => void;
	loading?: boolean;
}

export default function DateRangeFilter({ inicio, fin, onChange, loading = false }: Props) {
	let error = '';

	if (inicio && fin && new Date(inicio) > new Date(fin)) {
		error = 'La fecha de inicio debe ser anterior a la de fin.';
	}

	return (
		<div className='flex flex-col sm:flex-row gap-3 w-full'>
			<div className='flex flex-col gap-1 flex-1'>
				<label htmlFor='fecha-inicio' className='text-xs font-semibold text-muted uppercase tracking-wide'>
					Desde
				</label>
				<input
					id='fecha-inicio'
					type='date'
					value={inicio}
					onChange={e => onChange(e.target.value, fin)}
					disabled={loading}
					className='w-full px-4 py-3 rounded-xl border border-border bg-white text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-swiss/40 focus:border-swiss disabled:opacity-60 disabled:cursor-not-allowed transition-all'
				/>
			</div>

			<div className='flex flex-col gap-1 flex-1'>
				<label htmlFor='fecha-fin' className='text-xs font-semibold text-muted uppercase tracking-wide'>
					Hasta
				</label>
				<input
					id='fecha-fin'
					type='date'
					value={fin}
					onChange={e => onChange(inicio, e.target.value)}
					disabled={loading}
					className='w-full px-4 py-3 rounded-xl border border-border bg-white text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-swiss/40 focus:border-swiss disabled:opacity-60 disabled:cursor-not-allowed transition-all'
				/>
			</div>

			{error && (
				<p className='text-danger text-xs font-medium sm:col-span-full mt-1' role='alert'>
					{error}
				</p>
			)}
		</div>
	);
}
