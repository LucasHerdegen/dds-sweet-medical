'use client';

import { useUser } from '@/custom-hooks/useUser';
import { useRouter } from 'next/navigation';
import { ReactNode, useEffect } from 'react';
import LoadingSpinner from '../ui/LoadingSpinner';

interface PublicRouteProps
{
	children: ReactNode;
}

export default function PublicRoute({ children }: PublicRouteProps)
{
	const { user, isLoaded } = useUser();
	const router = useRouter();

	useEffect(() =>
	{
		if (isLoaded)
		{
			if (user.logged)
				router.replace('/dashboard');
		}
	}, [isLoaded, user.logged, router]);

	if (!isLoaded || user.logged)
		return (
			<div className='flex h-[80vh] items-center justify-center'>
				<LoadingSpinner />
			</div>
		);

	return <>{children}</>;
}
