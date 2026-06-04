import { Dispatch, SetStateAction } from 'react';

export class State<T>
{
	public valor: T;
	public setValor: Dispatch<SetStateAction<T>>;
	constructor([valor, setValor]: [T, Dispatch<SetStateAction<T>>])
	{
		this.valor = valor;
		this.setValor = setValor;
	}
}

export interface EstadoAviso
{
	activo: boolean;
	mensaje: string;
}
