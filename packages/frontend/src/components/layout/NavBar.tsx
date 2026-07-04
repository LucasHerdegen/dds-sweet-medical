'use client';

import { useUser } from '@/custom-hooks/useUser';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import NavLink from './NavLink';

export default function Navbar()
{
	const { user, isLoaded } = useUser();
	const [isOpen, setIsOpen] = useState(false);

	if (!isLoaded)
		return <nav className='bg-swiss text-white shadow-md h-16' />;

	const navLinks = (
		<>
			<NavLink condition={true} href='/' text='Inicio' />
			<NavLink condition={!user.logged} href='/about' text='Sobre nuestro trabajo' />
			<NavLink condition={!user.logged} href='/contact' text='Contacto' />
			<NavLink condition={user.logged} href='/notificaciones' text='Notificaciones' />
			<NavLink
				condition={user.logged && user.rol == 'PACIENTE'}
				href='/paciente/buscar-turnos'
				text='Busqueda de turnos'
			/>
			<NavLink
				condition={user.logged && user.rol == 'PACIENTE'}
				href='/paciente/mis-turnos'
				text='Historial de turnos'
			/>
			<NavLink condition={user.logged && user.rol == 'MEDICO'} href='/medico/agenda' text='Agenda' />
			<NavLink condition={user.logged && user.rol == 'MEDICO'} href='/medico/servicios' text='Servicios' />
			<NavLink condition={user.logged && user.rol == 'MEDICO'} href='/medico/mis-turnos' text='Historial de turnos' />
			<NavLink
				condition={user.logged && user.rol == 'PACIENTE'}
				href='/paciente/carrito-turnos'
				text='Carrito de turnos'
			/>
			<NavLink condition={user.logged} href='/dashboard' text='Mi perfil' />
			<NavLink condition={!user.logged} href='/login' text='Iniciar sesion' />
		</>
	);

	return (
		<nav className='bg-swiss text-white shadow-md relative z-50'>
			<div className='max-w-8xl mx-auto px-4 sm:px-6 lg:px-8'>
				<div className='flex items-center justify-between h-16'>
					<div className='flex items-center'>
						<Link href='/' className='font-bold text-xl group'>
							<Image
								src='/logo.png'
								alt='Sweet Medical Logo'
								width={150}
								height={40}
								className='h-auto transition-all duration-300 group-hover:scale-105 group-hover:drop-shadow-[0_0_12px_rgba(255,255,255,0.7)]'
							/>
						</Link>
					</div>

					<div className='hidden md:block'>
						<div className='ml-10 flex items-baseline space-x-4'>
							{navLinks}
						</div>
					</div>

					<div className='md:hidden flex items-center'>
						<button
							onClick={() => setIsOpen(!isOpen)}
							className='inline-flex items-center justify-center p-2 rounded-md text-white hover:bg-swiss/80 focus:outline-hidden'
						>
							<span className='sr-only'>Open main menu</span>
							{!isOpen
								? (
									<svg
										className='block h-6 w-6'
										xmlns='http://www.w3.org/2000/svg'
										fill='none'
										viewBox='0 0 24 24'
										stroke='currentColor'
										aria-hidden='true'
									>
										<path
											strokeLinecap='round'
											strokeLinejoin='round'
											strokeWidth='2'
											d='M4 6h16M4 12h16M4 18h16'
										/>
									</svg>
								)
								: (
									<svg
										className='block h-6 w-6'
										xmlns='http://www.w3.org/2000/svg'
										fill='none'
										viewBox='0 0 24 24'
										stroke='currentColor'
										aria-hidden='true'
									>
										<path
											strokeLinecap='round'
											strokeLinejoin='round'
											strokeWidth='2'
											d='M6 18L18 6M6 6l12 12'
										/>
									</svg>
								)}
						</button>
					</div>
				</div>
			</div>

			{isOpen && (
				<div className='md:hidden bg-swiss absolute w-full left-0 shadow-lg border-t border-white/10'>
					<div className='px-2 pt-2 pb-3 space-y-1 sm:px-3 flex flex-col' onClick={() => setIsOpen(false)}>
						{navLinks}
					</div>
				</div>
			)}
		</nav>
	);
}
