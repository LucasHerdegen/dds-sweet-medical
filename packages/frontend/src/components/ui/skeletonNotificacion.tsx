import React from 'react';

interface SkeletonNotificacionProps
{
	cantidad?: number;
}

export const SkeletonNotificacion: React.FC<SkeletonNotificacionProps> = ({ cantidad = 10 }) =>
{
	const filas = Array.from({ length: cantidad });

	return (
		<div className='w-full bg-white'>
			{filas.map((_, i) => (
				<div key={i} className='flex items-center gap-4 p-4 border-b border-gray-100 animate-pulse'>
					<div className='w-2 h-2 rounded-full bg-gray-300 shrink-0 ml-2'></div>
					<div className='w-40 h-5 bg-gray-200 rounded shrink-0'></div>
					<div className='flex-1 h-4 bg-gray-100 rounded'></div>
					<div className='w-24 h-4 bg-gray-200 rounded shrink-0'></div>
				</div>
			))}
		</div>
	);
};
