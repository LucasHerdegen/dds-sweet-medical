'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { useUser } from './useUser';

export function useDashboard()
{
	const { user, logout, isLoaded } = useUser();
	const router = useRouter();

	useEffect(() =>
	{
		if (isLoaded && !user.logged)
			router.push('/login');
	}, [isLoaded, user.logged, router]);

	const handleLogout = () =>
	{
		logout();
		router.push('/login');
	};

	return { user, isLoaded, handleLogout };
}
