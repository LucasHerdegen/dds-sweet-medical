export enum Rol
{
	MEDICO,
	PACIENTE
}

export interface User
{
	logged: boolean;
	rol?: Rol;
	userName?: string;
}

export const defaultUser: User = { logged: false, rol: undefined, userName: undefined };

export const defaultStringUser = JSON.stringify(defaultUser);
