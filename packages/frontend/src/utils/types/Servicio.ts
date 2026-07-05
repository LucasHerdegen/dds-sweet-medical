const timeoutMock: number = 200;

export type TipoServicio = 'practica' | 'especialidad';

export interface Servicio
{
	id: string;
	nombre: string;
	tipo: TipoServicio;
}
