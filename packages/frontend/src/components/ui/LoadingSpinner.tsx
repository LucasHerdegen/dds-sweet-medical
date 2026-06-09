'use client';

interface Props
{
	message?: string;
}

export default function LoadingSpinner({ message = 'Buscando turnos disponibles...' }: Props)
{
	return (
		<div className='flex flex-col items-center justify-center py-20 gap-4'>
			<div className='relative w-12 h-12'>
				<div className='absolute inset-0 rounded-full border-4 border-swiss/20' />
				<div className='absolute inset-0 rounded-full border-4 border-transparent border-t-swiss animate-spin' />
			</div>
			<p className='text-muted text-sm font-medium'>{message}</p>
		</div>
	);
}
