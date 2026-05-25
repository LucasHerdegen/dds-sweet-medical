'use client';

import Button from '@/components/ui/Button';

export default function Home()
{
	return (
		<div className='flex flex-col items-center justify-center h-full gap-6 text-center'>
			<h1 className='text-4xl font-bold text-swiss'>Bienvenido a la clinica!</h1>
			<p className='text-lg text-gray-600 max-w-2xl'>Tu plataforma plataformistica</p>
			<Button onClick={() => console.log('Hola')} text='Jeje' />
		</div>
	);
}
