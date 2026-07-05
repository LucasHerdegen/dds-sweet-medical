'use client';

import Button from '@/components/ui/Button';
import Popup from '@/components/ui/Popup';
import UserInfoCard from '@/components/ui/UserInfoCard';
import { useDashboard } from '@/custom-hooks/useDashboard';

export default function DashboardPage()
{
	const {
		user,
		isLoaded,
		handleLogoutClick,
		handleLogoutCancel,
		confirmLogout,
		isLogoutPopupOpen
	} = useDashboard();

	if (!isLoaded || !user.logged)
	{
		return (
			<div className='flex justify-center items-center h-screen'>
				<div className='text-swiss font-semibold text-xl animate-pulse'>Cargando...</div>
			</div>
		);
	}

	return (
		<div className='max-w-4xl mx-auto mt-10 p-6 flex flex-col gap-8 items-center'>
			<div className='text-center'>
				<h1 className='text-3xl font-bold text-gray-800 mb-2'>
					¡Bienvenido, <span className='text-swiss'>{user.username}</span>!
				</h1>
				<p className='text-gray-500'>Este es tu panel principal de gestión.</p>
			</div>

			<UserInfoCard
				username={user.username || 'Desconocido'}
				rol={user.rol || 'Sin rol'}
				id={user.id || 'N/A'}
			/>

			<Button
				text='Cerrar sesión'
				onClick={handleLogoutClick}
				className='bg-red-500! hover:bg-red-600! px-8'
			/>

			<Popup
				isOpen={isLogoutPopupOpen}
				title='Cerrar sesión'
				description='¿Estás seguro de que deseas cerrar sesión?'
				buttons={[
					{
						text: 'Cancelar',
						onClick: handleLogoutCancel,
						bgColor: 'bg-gray-300 hover:bg-gray-400',
						textColor: 'text-gray-800'
					},
					{
						text: 'Cerrar sesión',
						onClick: confirmLogout,
						bgColor: 'bg-red-500 hover:bg-red-600',
						textColor: 'text-white'
					}
				]}
			/>
		</div>
	);
}
