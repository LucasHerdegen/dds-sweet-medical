'use client';

import { useCarrito } from '@/custom-hooks/useCarrito';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useUser } from './useUser';

export function useDashboard()
{
	const { user, logout, isLoaded } = useUser();
	const router = useRouter();
	const [isLogoutPopupOpen, setIsLogoutPopupOpen] = useState(false);
	const { cleanCarrito } = useCarrito();

	const handleLogoutClick = () => setIsLogoutPopupOpen(true);
	const handleLogoutCancel = () => setIsLogoutPopupOpen(false);

	const confirmLogout = () =>
	{
		cleanCarrito();
		logout();
		setIsLogoutPopupOpen(false);
		router.push('/login');
	};

	return { user, isLoaded, handleLogoutClick, handleLogoutCancel, confirmLogout, isLogoutPopupOpen };
}
