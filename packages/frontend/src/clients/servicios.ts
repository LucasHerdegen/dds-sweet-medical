const timeoutMock: number = 200;

export type TipoServicio = 'practica' | 'especialidad';

export interface Servicio
{
	id: string;
	nombre: string;
	tipo: TipoServicio;
}

const serviciosMock: Servicio[] = [
	{
		id: '1290esdafhjj4',
		nombre: 'Cardiologia',
		tipo: 'practica'
	},
	{
		id: 'sfjdsfsdfjñafafñasfhbas',
		nombre: 'Psiquiatria',
		tipo: 'especialidad'
	},
	{
		id: '213984wefmsdfhynjkfyuf',
		nombre: 'Psicologia',
		tipo: 'practica'
	}
];

export function obtenerServicios(): Promise<Servicio[]>
{
	return new Promise(resolve =>
		setTimeout(() =>
		{
			resolve(serviciosMock);
		}, timeoutMock)
	);
}
