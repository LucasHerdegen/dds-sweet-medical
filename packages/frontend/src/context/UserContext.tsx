'use client';

import { useUserLogic } from '@/custom-hooks/useUser';
import { createContext } from 'react';
import { Rol, User } from '../utils/types/User';

type UserContextType = {
	user: User;
	login: (rol: Rol, username: string, id: string, rolId: string) => void;
	logout: () => void;
	setUser: React.Dispatch<React.SetStateAction<User>>;
	isLoaded: boolean;
};

export const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider = ({ children }: { children: React.ReactNode; }) =>
{
	const userLogic = useUserLogic();

	return (
		<UserContext.Provider value={userLogic}>
			{children}
		</UserContext.Provider>
	);
};
