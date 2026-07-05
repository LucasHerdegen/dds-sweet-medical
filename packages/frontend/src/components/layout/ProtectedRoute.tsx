'use client';

import { useUser } from '@/custom-hooks/useUser';
import { useRouter } from 'next/navigation';
import { ReactNode, useEffect } from 'react';
import LoadingSpinner from '../ui/LoadingSpinner';

interface ProtectedRouteProps
{
	children: ReactNode;
	allowedRoles?: string[];
}

export default function ProtectedRoute({ children, allowedRoles }: ProtectedRouteProps)
{
	const { user, isLoaded } = useUser();
	const router = useRouter();

	useEffect(() =>
	{
		if (isLoaded)
		{
			if (!user.logged)
				router.replace('/login');
			else if (allowedRoles && allowedRoles.length > 0 && !allowedRoles.includes(user.rol || ''))
				router.replace('/dashboard');
		}
	}, [isLoaded, user.logged, user.rol, allowedRoles, router]);

	if (!isLoaded || !user.logged || (allowedRoles && allowedRoles.length > 0 && !allowedRoles.includes(user.rol || '')))
		return (
			<div className='flex h-[80vh] items-center justify-center'>
				<LoadingSpinner />
			</div>
		);

	return <>{children}</>;
}
