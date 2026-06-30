'use client';

import { useUser } from '@/custom-hooks/useUser';
import Image from 'next/image';
import Link from 'next/link';
import NavLink from './NavLink';

export default function Navbar()
{
	const { user, isLoaded } = useUser();

	if (!isLoaded)
		return <nav className='bg-swiss text-white shadow-md h-16' />;

	return (
		<nav className='bg-swiss text-white shadow-md'>
			<div className='max-w-8xl mx-auto px-4 sm:px-6 lg:px-8'>
				<div className='flex items-center justify-between h-16'>
					<div className='flex items-center'>
						<Link href='/' className='font-bold text-xl'>
							<Image
								src='/logo.png'
								alt='Sweet Medical Logo'
								width={150}
								height={40}
								className='h-auto'
							/>
						</Link>
					</div>
					<div className='overflow-x-auto'>
						<div className='ml-10 flex items-baseline space-x-4 whitespace-nowrap'>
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

							<NavLink
								condition={user.logged && user.rol == 'MEDICO'}
								href='/medico/servicios'
								text='Servicios'
							/>

							<NavLink
								condition={user.logged && user.rol == 'MEDICO'}
								href='/medico/mis-turnos'
								text='Historial de turnos'
							/>

							<NavLink
								condition={user.logged && user.rol == 'PACIENTE'}
								href='/paciente/carrito-turnos'
								text='Carrito de turnos'
							/>

							<NavLink condition={user.logged} href='/dashboard' text='Mi perfil' />

							<NavLink condition={!user.logged} href='/login' text='Iniciar sesion' />
						</div>
					</div>
				</div>
			</div>
		</nav>
	);
}
