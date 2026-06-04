import { DiaSemana, DisponibilidadHoraria } from '@/clients/disponibilidadHoraria';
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
