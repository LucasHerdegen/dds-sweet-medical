'use client';

import { useUser } from '@/custom-hooks/useUser';
import { Rol } from '@/utils/User';
import Image from 'next/image';
import Link from 'next/link';
import NavLink from './NavLink';

export default function Navbar()
{
	const { user, login, logout, isLoaded } = useUser();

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
					<div className='hidden md:block'>
						<div className='ml-10 flex items-baseline space-x-4'>
							<NavLink condition={true} href='/' text='Inicio' />

							<NavLink condition={!user.logged} href='/about' text='Sobre nuestro trabajo' />

							<NavLink condition={!user.logged} href='/contact' text='Contacto' />

							<NavLink condition={user.logged} href='/notificaciones' text='Notificaciones' />

							<NavLink
								condition={user.logged && user.rol == Rol.PACIENTE}
								href='/busqueda-turnos'
								text='Busqueda de turnos'
							/>

							<NavLink
								condition={user.logged && user.rol == Rol.PACIENTE}
								href='/historial-turnos'
								text='Historial de turnos'
							/>

							<NavLink condition={user.logged && user.rol == Rol.MEDICO} href='/agenda' text='Agenda' />

							<NavLink
								condition={user.logged && user.rol == Rol.MEDICO}
								href='/medico/servicios'
								text='Servicios'
							/>

							<NavLink condition={user.logged} href='/' text='Cerrar sesion' onClick={logout} />

							<NavLink condition={!user.logged} href='/' text='Iniciar sesion' onClick={login} />
						</div>
					</div>
				</div>
			</div>
		</nav>
	);
}
