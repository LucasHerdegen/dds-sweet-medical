export type Rol = 'MEDICO' | 'PACIENTE';

export interface User
{
	logged: boolean;
	rol?: Rol;
	username?: string;
	id?: string;
	rolId?: string;
}

export const defaultUser: User = { logged: false, rol: undefined, username: undefined, id: undefined, rolId: undefined };

export const defaultStringUser = JSON.stringify(defaultUser);
