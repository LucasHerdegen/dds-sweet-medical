import { Dispatch, SetStateAction } from 'react';
import { generarHorarioPorIntervalo } from './horarios';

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

export const INTERVALO_HORARIO = 30;
export const HORARIOS = generarHorarioPorIntervalo(INTERVALO_HORARIO);
export const LONGITUD_TIEMPO = 80;
