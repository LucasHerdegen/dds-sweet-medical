const timeoutMock: number = 200;
const sedes: Sede[] = [
	{
		id: 'xjkfsfhiperfgisdfsdfu3r2613',
		nombre: 'Hospital Dr Dennis Ritchie',
		direccion: 'Av de C'
	},
	{
		id: '412314343tret325dsgs354wefsdf1',
		nombre: 'Hospital Dr Bjarne Stroustrup',
		direccion: 'Av de C++'
	},
	{
		id: 'fkojafklsdfjkl09843984jhsdf',
		nombre: 'Hospital Dra Liskov',
		direccion: 'Av de los principios SOLID'
	}
];

export interface Sede
{
	id: string;
	nombre: string;
	direccion: string;
}

export async function obtenerSedes(): Promise<Sede[]>
{
	return new Promise(resolve =>
		setTimeout(() =>
		{
			resolve(sedes);
		}, timeoutMock)
	);
}
