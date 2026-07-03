'use client';

import { UserContext } from '@/context/UserContext';
import { defaultUser, Rol, User } from '@/utils/types/User';
import { useContext, useEffect, useState } from 'react';

export const useUserLogic = () =>
{
	const [user, setUser] = useState<User>(defaultUser);
	const [isLoaded, setIsLoaded] = useState(false);

	useEffect(() =>
	{
		const storedUser = localStorage.getItem('user');
		if (storedUser)
		{
			try
			{
				// eslint-disable-next-line react-hooks/set-state-in-effect
				setUser(JSON.parse(storedUser));
			} catch (error)
			{
				console.error('Error parsing user from localStorage:', error);
			}
		}
		setIsLoaded(true);
	}, []);

	const login = (rol: Rol, username: string, id: string, rolId: string) =>
	{
		const updatedUser: User = { ...user, logged: true, rol, username, id, rolId };
		setUser(updatedUser);
		localStorage.setItem('user', JSON.stringify(updatedUser));
	};

	const logout = () =>
	{
		const updatedUser = { ...user, logged: false };
		setUser(updatedUser);
		localStorage.setItem('user', JSON.stringify(updatedUser));
		localStorage.removeItem('carrito');
	};

	return { user, setUser, login, logout, isLoaded };
};

export const useUser = () =>
{
	const context = useContext(UserContext);

	if (!context)
		throw new Error('useUser must be used within a UserProvider');

	return context;
};
