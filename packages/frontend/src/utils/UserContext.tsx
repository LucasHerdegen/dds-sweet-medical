'use client';

import { useUserLogic } from '@/custom-hooks/useUser';
import { createContext } from 'react';
import { User } from './User';

type UserContextType = {
	user: User;
	login: () => void;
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
