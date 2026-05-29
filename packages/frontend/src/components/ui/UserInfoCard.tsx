import React from 'react';

interface UserInfoCardProps {
	username: string;
	rol: string;
	id: string;
}

export default function UserInfoCard({ username, rol, id }: UserInfoCardProps) {
	return (
		<div className='bg-white rounded-lg shadow-md border border-gray-200 p-6 w-full max-w-sm'>
			<div className='flex items-center justify-between mb-4'>
				<h3 className='text-xl font-bold text-swiss'>Perfil de Usuario</h3>
				<span className='px-3 py-1 bg-gray-100 text-gray-700 text-xs font-semibold rounded-full uppercase tracking-wide'>
					{rol}
				</span>
			</div>

			<div className='flex flex-col gap-3'>
				<div className='flex flex-col'>
					<span className='text-sm text-gray-500 uppercase font-semibold'>Nombre de Usuario</span>
					<span className='text-lg text-gray-900'>{username}</span>
				</div>

				<div className='flex flex-col'>
					<span className='text-sm text-gray-500 uppercase font-semibold'>ID de Sistema</span>
					<span className='text-sm font-mono bg-gray-50 p-2 rounded-md border border-gray-100 text-gray-600 truncate'>
						{id}
					</span>
				</div>
			</div>
		</div>
	);
}
